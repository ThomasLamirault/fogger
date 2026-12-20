import type { NodePath } from "@babel/traverse";
import * as t from "@babel/types";
import { parse } from "@babel/parser";
import { traverse } from "../babel-compat.js";
import { insertRuntimeStatements } from "../ast-helpers.js";
import { getEffectiveTier, type TierMap } from "../directives.js";
import { type SeededPrng } from "../prng.js";
import { runMbaConstantsPass } from "./mba-constants.js";
import { runOpaquePredicatesPass } from "./opaque-predicates.js";
import type { SymbolEntry, Tier, VmFallback } from "../types.js";

export class VmUnsupportedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "VmUnsupportedError";
  }
}

const LOGICAL_OPCODES = [
  "PUSH_CONST",
  "PUSH_UNDEF",
  "PUSH_NULL",
  "PUSH_TRUE",
  "PUSH_FALSE",
  "DUP",
  "POP",
  "LOAD_LOCAL",
  "STORE_LOCAL",
  "LOAD_ENV",
  "STORE_ENV",
  "NEW_ARRAY",
  "NEW_OBJ",
  "GET_PROP",
  "SET_PROP",
  "CALL",
  "CALL_METHOD",
  "NEW_CALL",
  "BIN_OP",
  "UN_OP",
  "JMP",
  "JMP_IF_FALSE",
  "JMP_IF_TRUE",
  "JMP_IF_NOT_NULLISH",
  "PUSH_TRY",
  "POP_TRY",
  "THROW",
  "RETURN",
] as const;

type OpName = (typeof LOGICAL_OPCODES)[number];

const BIN_OPS = [
  "+",
  "-",
  "*",
  "/",
  "%",
  "**",
  "|",
  "&",
  "^",
  "<<",
  ">>",
  ">>>",
  "==",
  "!=",
  "===",
  "!==",
  "<",
  "<=",
  ">",
  ">=",
  "in",
  "instanceof",
] as const;

const UN_OPS = ["!", "-", "+", "~", "typeof", "void"] as const;

type BinOp = (typeof BIN_OPS)[number];
type UnOp = (typeof UN_OPS)[number];

interface VmEncodingConfig {
  opMap: Record<OpName, number>;
  binOpMap: Record<BinOp, number>;
  unOpMap: Record<UnOp, number>;
  opMaskInit: number;
  opMaskStride: number;
  hdrMask0: number;
  hdrMask1: number;
  hashInit: number;
  hashPrime: number;
}

function computeSeededHash(data: Uint8Array, hashInit: number, hashPrime: number): number {
  let h = hashInit >>> 0;
  for (let i = 0; i < data.length; i++) {
    h ^= data[i];
    h = Math.imul(h, hashPrime);
  }
  return h >>> 0;
}

interface LoopContext {
  breakPatches: number[];
  continuePatches: number[];
}

class FunctionCompiler {
  private readonly code: number[] = [];
  private readonly consts: Array<number | string | boolean | null | undefined> = [];
  private readonly locals = new Map<string, number>();
  private readonly envNames: string[] = [];
  private readonly envIndex = new Map<string, number>();
  private readonly envWritable = new Set<string>();
  private readonly loops: LoopContext[] = [];

  constructor(
    private readonly enc: VmEncodingConfig,
    private readonly fnName: string
  ) {}

  compile(fnPath: NodePath<t.Function>): {
    numLocals: number;
    consts: Array<number | string | boolean | null | undefined>;
    bytecode: Uint8Array;
    envBindings: Array<{ name: string; writable: boolean }>;
  } {
    const fn = fnPath.node;
    if (fn.async) {
      throw new VmUnsupportedError(`VM does not support async function '${this.fnName}'`);
    }
    if (fn.generator) {
      throw new VmUnsupportedError(`VM does not support generator function '${this.fnName}'`);
    }

    for (const param of fn.params) {
      if (t.isIdentifier(param)) {
        this.allocLocal(param.name);
      } else if (t.isAssignmentPattern(param) && t.isIdentifier(param.left)) {
        const slot = this.allocLocal(param.left.name);
        // if (param === undefined) param = defaultExpr
        this.emitOp("LOAD_LOCAL");
        this.emitU16(slot);
        this.emitOp("PUSH_UNDEF");
        this.emitBinOpCode("===");
        const skipPatch = this.emitJumpPlaceholder("JMP_IF_FALSE");
        this.compileExpr(param.right);
        this.emitOp("STORE_LOCAL");
        this.emitU16(slot);
        this.emitOp("POP");
        this.patchJump(skipPatch, this.code.length);
      } else {
        throw new VmUnsupportedError(
          `VM does not support parameter syntax '${param.type}' in '${this.fnName}'`
        );
      }
    }

    // Collect local declarations inside function body so hoisting/scoping is consistent
    if (t.isBlockStatement(fn.body)) {
      this.predeclareLocals(fn.body);
      for (const stmt of fn.body.body) {
        this.compileStmt(stmt);
      }
    } else {
      this.compileExpr(fn.body);
      this.emitOp("RETURN");
    }

    // Implicit return undefined
    this.emitOp("PUSH_UNDEF");
    this.emitOp("RETURN");

    return {
      numLocals: this.locals.size,
      consts: this.consts,
      bytecode: new Uint8Array(this.code),
      envBindings: this.envNames.map((name) => ({
        name,
        writable: this.envWritable.has(name),
      })),
    };
  }

  private allocLocal(name: string): number {
    const existing = this.locals.get(name);
    if (existing !== undefined) return existing;
    const slot = this.locals.size;
    this.locals.set(name, slot);
    return slot;
  }

  private getOrAddEnv(name: string, writable: boolean): number {
    if (writable) this.envWritable.add(name);
    const existing = this.envIndex.get(name);
    if (existing !== undefined) return existing;
    const idx = this.envNames.length;
    this.envNames.push(name);
    this.envIndex.set(name, idx);
    return idx;
  }

  private addConst(val: number | string | boolean | null | undefined): number {
    const idx = this.consts.findIndex((c) => Object.is(c, val));
    if (idx !== -1) return idx;
    this.consts.push(val);
    return this.consts.length - 1;
  }

  private emitOp(op: OpName): void {
    const offset = this.code.length;
    const mask = (this.enc.opMaskInit + Math.imul(offset, this.enc.opMaskStride)) & 0xff;
    this.code.push((this.enc.opMap[op] ^ mask) & 0xff);
  }

  private emitBinOpCode(op: BinOp): void {
    this.emitOp("BIN_OP");
    this.emitU8(this.enc.binOpMap[op]);
  }

  private emitUnOpCode(op: UnOp): void {
    this.emitOp("UN_OP");
    this.emitU8(this.enc.unOpMap[op]);
  }

  private emitU8(v: number): void {
    this.code.push(v & 0xff);
  }

  private emitU16(v: number): void {
    this.code.push((v >>> 8) & 0xff, v & 0xff);
  }

  private emitJumpPlaceholder(op: "JMP" | "JMP_IF_FALSE" | "JMP_IF_TRUE" | "JMP_IF_NOT_NULLISH" | "PUSH_TRY"): number {
    this.emitOp(op);
    const pos = this.code.length;
    this.code.push(0, 0);
    return pos;
  }

  private patchJump(pos: number, target: number): void {
    this.code[pos] = (target >>> 8) & 0xff;
    this.code[pos + 1] = target & 0xff;
  }

  private predeclareLocals(node: t.Node): void {
    const walk = (n: t.Node | null | undefined) => {
      if (!n) return;
      if (t.isVariableDeclaration(n)) {
        for (const decl of n.declarations) {
          if (t.isIdentifier(decl.id)) {
            this.allocLocal(decl.id.name);
          } else {
            throw new VmUnsupportedError(
              `VM does not support destructuring '${decl.id.type}' in '${this.fnName}'`
            );
          }
        }
        return;
      }
      if (t.isCatchClause(n) && n.param) {
        if (t.isIdentifier(n.param)) {
          this.allocLocal(n.param.name);
        } else {
          throw new VmUnsupportedError(`VM does not support catch destructuring in '${this.fnName}'`);
        }
      }
      if (t.isBlockStatement(n)) {
        n.body.forEach(walk);
      } else if (t.isIfStatement(n)) {
        walk(n.consequent);
        walk(n.alternate);
      } else if (t.isWhileStatement(n) || t.isDoWhileStatement(n)) {
        walk(n.body);
      } else if (t.isForStatement(n)) {
        walk(n.init);
        walk(n.body);
      } else if (t.isSwitchStatement(n)) {
        for (const c of n.cases) c.consequent.forEach(walk);
      } else if (t.isTryStatement(n)) {
        walk(n.block);
        if (n.handler) walk(n.handler);
      }
    };
    walk(node);
  }

  private compileStmt(stmt: t.Statement): void {
    if (t.isEmptyStatement(stmt)) return;

    if (t.isBlockStatement(stmt)) {
      for (const s of stmt.body) this.compileStmt(s);
      return;
    }

    if (t.isVariableDeclaration(stmt)) {
      for (const decl of stmt.declarations) {
        if (!t.isIdentifier(decl.id)) {
          throw new VmUnsupportedError(`VM does not support destructuring in '${this.fnName}'`);
        }
        const slot = this.allocLocal(decl.id.name);
        if (decl.init) {
          this.compileExpr(decl.init);
        } else {
          this.emitOp("PUSH_UNDEF");
        }
        this.emitOp("STORE_LOCAL");
        this.emitU16(slot);
        this.emitOp("POP");
      }
      return;
    }

    if (t.isExpressionStatement(stmt)) {
      this.compileExpr(stmt.expression);
      this.emitOp("POP");
      return;
    }

    if (t.isReturnStatement(stmt)) {
      if (stmt.argument) {
        this.compileExpr(stmt.argument);
      } else {
        this.emitOp("PUSH_UNDEF");
      }
      this.emitOp("RETURN");
      return;
    }

    if (t.isThrowStatement(stmt)) {
      this.compileExpr(stmt.argument);
      this.emitOp("THROW");
      return;
    }

    if (t.isIfStatement(stmt)) {
      this.compileExpr(stmt.test);
      const elsePatch = this.emitJumpPlaceholder("JMP_IF_FALSE");
      this.compileStmt(stmt.consequent);
      if (stmt.alternate) {
        const endPatch = this.emitJumpPlaceholder("JMP");
        this.patchJump(elsePatch, this.code.length);
        this.compileStmt(stmt.alternate);
        this.patchJump(endPatch, this.code.length);
      } else {
        this.patchJump(elsePatch, this.code.length);
      }
      return;
    }

    if (t.isWhileStatement(stmt)) {
      const loopStart = this.code.length;
      const ctx: LoopContext = { breakPatches: [], continuePatches: [] };
      this.loops.push(ctx);
      this.compileExpr(stmt.test);
      const exitPatch = this.emitJumpPlaceholder("JMP_IF_FALSE");
      this.compileStmt(stmt.body);
      for (const p of ctx.continuePatches) this.patchJump(p, loopStart);
      this.emitOp("JMP");
      this.emitU16(loopStart);
      const loopEnd = this.code.length;
      this.patchJump(exitPatch, loopEnd);
      for (const p of ctx.breakPatches) this.patchJump(p, loopEnd);
      this.loops.pop();
      return;
    }

    if (t.isDoWhileStatement(stmt)) {
      const bodyStart = this.code.length;
      const ctx: LoopContext = { breakPatches: [], continuePatches: [] };
      this.loops.push(ctx);
      this.compileStmt(stmt.body);
      const testStart = this.code.length;
      for (const p of ctx.continuePatches) this.patchJump(p, testStart);
      this.compileExpr(stmt.test);
      this.emitOp("JMP_IF_TRUE");
      this.emitU16(bodyStart);
      const loopEnd = this.code.length;
      for (const p of ctx.breakPatches) this.patchJump(p, loopEnd);
      this.loops.pop();
      return;
    }

    if (t.isForStatement(stmt)) {
      if (stmt.init) {
        if (t.isVariableDeclaration(stmt.init)) {
          this.compileStmt(stmt.init);
        } else {
          this.compileExpr(stmt.init);
          this.emitOp("POP");
        }
      }
      const testStart = this.code.length;
      const ctx: LoopContext = { breakPatches: [], continuePatches: [] };
      this.loops.push(ctx);
      let exitPatch: number | null = null;
      if (stmt.test) {
        this.compileExpr(stmt.test);
        exitPatch = this.emitJumpPlaceholder("JMP_IF_FALSE");
      }
      this.compileStmt(stmt.body);
      const updateStart = this.code.length;
      for (const p of ctx.continuePatches) this.patchJump(p, updateStart);
      if (stmt.update) {
        this.compileExpr(stmt.update);
        this.emitOp("POP");
      }
      this.emitOp("JMP");
      this.emitU16(testStart);
      const loopEnd = this.code.length;
      if (exitPatch !== null) this.patchJump(exitPatch, loopEnd);
      for (const p of ctx.breakPatches) this.patchJump(p, loopEnd);
      this.loops.pop();
      return;
    }

    if (t.isBreakStatement(stmt)) {
      const loop = this.loops[this.loops.length - 1];
      if (!loop || stmt.label) {
        throw new VmUnsupportedError(`VM does not support labeled/orphan break in '${this.fnName}'`);
      }
      loop.breakPatches.push(this.emitJumpPlaceholder("JMP"));
      return;
    }

    if (t.isContinueStatement(stmt)) {
      const loop = this.loops[this.loops.length - 1];
      if (!loop || stmt.label) {
        throw new VmUnsupportedError(`VM does not support labeled/orphan continue in '${this.fnName}'`);
      }
      loop.continuePatches.push(this.emitJumpPlaceholder("JMP"));
      return;
    }

    if (t.isSwitchStatement(stmt)) {
      // Lower switch via hidden local discriminant
      const discSlot = this.allocLocal(`__sw_${this.code.length}`);
      this.compileExpr(stmt.discriminant);
      this.emitOp("STORE_LOCAL");
      this.emitU16(discSlot);
      this.emitOp("POP");

      const ctx: LoopContext = { breakPatches: [], continuePatches: [] };
      this.loops.push(ctx);

      const caseBodyPatches: Array<{ caseIdx: number; patch: number }> = [];
      let defaultPatch: number | null = null;

      stmt.cases.forEach((c, idx) => {
        if (c.test) {
          this.emitOp("LOAD_LOCAL");
          this.emitU16(discSlot);
          this.compileExpr(c.test);
          this.emitBinOpCode("===");
          caseBodyPatches.push({
            caseIdx: idx,
            patch: this.emitJumpPlaceholder("JMP_IF_TRUE"),
          });
        } else {
          defaultPatch = idx;
        }
      });

      const noMatchPatch = this.emitJumpPlaceholder("JMP");
      const caseStarts: number[] = [];

      stmt.cases.forEach((c, idx) => {
        caseStarts[idx] = this.code.length;
        for (const s of c.consequent) this.compileStmt(s);
      });

      const endPos = this.code.length;
      for (const item of caseBodyPatches) {
        this.patchJump(item.patch, caseStarts[item.caseIdx]);
      }
      this.patchJump(noMatchPatch, defaultPatch !== null ? caseStarts[defaultPatch] : endPos);
      for (const p of ctx.breakPatches) this.patchJump(p, endPos);
      this.loops.pop();
      return;
    }

    if (t.isTryStatement(stmt)) {
      if (stmt.finalizer || !stmt.handler) {
        throw new VmUnsupportedError(
          `VM only supports try/catch (without finally) in '${this.fnName}'`
        );
      }
      const tryPatch = this.emitJumpPlaceholder("PUSH_TRY");
      this.compileStmt(stmt.block);
      this.emitOp("POP_TRY");
      const afterCatchPatch = this.emitJumpPlaceholder("JMP");
      this.patchJump(tryPatch, this.code.length);
      if (stmt.handler.param && t.isIdentifier(stmt.handler.param)) {
        const slot = this.allocLocal(stmt.handler.param.name);
        this.emitOp("STORE_LOCAL");
        this.emitU16(slot);
        this.emitOp("POP");
      } else {
        this.emitOp("POP");
      }
      this.compileStmt(stmt.handler.body);
      this.patchJump(afterCatchPatch, this.code.length);
      return;
    }

    throw new VmUnsupportedError(
      `VM does not support statement '${stmt.type}' in '${this.fnName}'`
    );
  }

  private compileExpr(expr: t.Expression | t.PrivateName | t.SpreadElement): void {
    if (t.isNumericLiteral(expr)) {
      const idx = this.addConst(expr.value);
      this.emitOp("PUSH_CONST");
      this.emitU16(idx);
      return;
    }

    if (t.isStringLiteral(expr)) {
      const idx = this.addConst(expr.value);
      this.emitOp("PUSH_CONST");
      this.emitU16(idx);
      return;
    }

    if (t.isBooleanLiteral(expr)) {
      this.emitOp(expr.value ? "PUSH_TRUE" : "PUSH_FALSE");
      return;
    }

    if (t.isNullLiteral(expr)) {
      this.emitOp("PUSH_NULL");
      return;
    }

    if (t.isIdentifier(expr)) {
      if (expr.name === "undefined") {
        this.emitOp("PUSH_UNDEF");
        return;
      }
      const localSlot = this.locals.get(expr.name);
      if (localSlot !== undefined) {
        this.emitOp("LOAD_LOCAL");
        this.emitU16(localSlot);
      } else {
        const envSlot = this.getOrAddEnv(expr.name, false);
        this.emitOp("LOAD_ENV");
        this.emitU16(envSlot);
      }
      return;
    }

    if (t.isTemplateLiteral(expr)) {
      if (expr.quasis.length === 1 && expr.expressions.length === 0) {
        const idx = this.addConst(expr.quasis[0].value.cooked ?? expr.quasis[0].value.raw);
        this.emitOp("PUSH_CONST");
        this.emitU16(idx);
        return;
      }
      let started = false;
      for (let i = 0; i < expr.quasis.length; i++) {
        const qVal = expr.quasis[i].value.cooked ?? expr.quasis[i].value.raw;
        const idx = this.addConst(qVal);
        this.emitOp("PUSH_CONST");
        this.emitU16(idx);
        if (started) {
          this.emitBinOpCode("+");
        }
        started = true;
        if (i < expr.expressions.length) {
          const sub = expr.expressions[i];
          if (!t.isExpression(sub)) {
            throw new VmUnsupportedError(`VM does not support TS template expr in '${this.fnName}'`);
          }
          this.compileExpr(sub);
          this.emitBinOpCode("+");
        }
      }
      return;
    }

    if (t.isBinaryExpression(expr)) {
      if (!BIN_OPS.includes(expr.operator as BinOp)) {
        throw new VmUnsupportedError(
          `VM does not support binary operator '${expr.operator}' in '${this.fnName}'`
        );
      }
      this.compileExpr(expr.left);
      this.compileExpr(expr.right);
      this.emitBinOpCode(expr.operator as BinOp);
      return;
    }

    if (t.isUnaryExpression(expr)) {
      if (!UN_OPS.includes(expr.operator as UnOp)) {
        throw new VmUnsupportedError(
          `VM does not support unary operator '${expr.operator}' in '${this.fnName}'`
        );
      }
      this.compileExpr(expr.argument);
      this.emitUnOpCode(expr.operator as UnOp);
      return;
    }

    if (t.isLogicalExpression(expr)) {
      this.compileExpr(expr.left);
      this.emitOp("DUP");
      if (expr.operator === "&&") {
        const endPatch = this.emitJumpPlaceholder("JMP_IF_FALSE");
        this.emitOp("POP");
        this.compileExpr(expr.right);
        this.patchJump(endPatch, this.code.length);
      } else if (expr.operator === "||") {
        const endPatch = this.emitJumpPlaceholder("JMP_IF_TRUE");
        this.emitOp("POP");
        this.compileExpr(expr.right);
        this.patchJump(endPatch, this.code.length);
      } else if (expr.operator === "??") {
        const endPatch = this.emitJumpPlaceholder("JMP_IF_NOT_NULLISH");
        this.emitOp("POP");
        this.compileExpr(expr.right);
        this.patchJump(endPatch, this.code.length);
      }
      return;
    }

    if (t.isConditionalExpression(expr)) {
      this.compileExpr(expr.test);
      const altPatch = this.emitJumpPlaceholder("JMP_IF_FALSE");
      this.compileExpr(expr.consequent);
      const endPatch = this.emitJumpPlaceholder("JMP");
      this.patchJump(altPatch, this.code.length);
      this.compileExpr(expr.alternate);
      this.patchJump(endPatch, this.code.length);
      return;
    }

    if (t.isAssignmentExpression(expr)) {
      const compoundOp =
        expr.operator === "=" ? null : expr.operator.slice(0, -1);

      if (t.isIdentifier(expr.left)) {
        const name = expr.left.name;
        const localSlot = this.locals.get(name);
        if (compoundOp) {
          if (!BIN_OPS.includes(compoundOp as BinOp)) {
            throw new VmUnsupportedError(
              `VM does not support assignment operator '${expr.operator}' in '${this.fnName}'`
            );
          }
          if (localSlot !== undefined) {
            this.emitOp("LOAD_LOCAL");
            this.emitU16(localSlot);
          } else {
            const envSlot = this.getOrAddEnv(name, true);
            this.emitOp("LOAD_ENV");
            this.emitU16(envSlot);
          }
          this.compileExpr(expr.right);
          this.emitBinOpCode(compoundOp as BinOp);
        } else {
          this.compileExpr(expr.right);
        }

        if (localSlot !== undefined) {
          this.emitOp("STORE_LOCAL");
          this.emitU16(localSlot);
        } else {
          const envSlot = this.getOrAddEnv(name, true);
          this.emitOp("STORE_ENV");
          this.emitU16(envSlot);
        }
        return;
      }

      if (t.isMemberExpression(expr.left)) {
        this.compileExpr(expr.left.object);
        this.compileMemberKey(expr.left);
        if (compoundOp) {
          if (!BIN_OPS.includes(compoundOp as BinOp)) {
            throw new VmUnsupportedError(
              `VM does not support member assignment '${expr.operator}' in '${this.fnName}'`
            );
          }
          // Re-evaluate simple object/key for compound member op via temp locals
          const keyTmp = this.allocLocal(`__mk_${this.code.length}`);
          const objTmp = this.allocLocal(`__mo_${this.code.length}`);
          this.emitOp("STORE_LOCAL");
          this.emitU16(keyTmp);
          this.emitOp("POP");
          this.emitOp("STORE_LOCAL");
          this.emitU16(objTmp);
          this.emitOp("POP");

          this.emitOp("LOAD_LOCAL");
          this.emitU16(objTmp);
          this.emitOp("LOAD_LOCAL");
          this.emitU16(keyTmp);

          this.emitOp("LOAD_LOCAL");
          this.emitU16(objTmp);
          this.emitOp("LOAD_LOCAL");
          this.emitU16(keyTmp);
          this.emitOp("GET_PROP");
          this.compileExpr(expr.right);
          this.emitBinOpCode(compoundOp as BinOp);
        } else {
          this.compileExpr(expr.right);
        }
        this.emitOp("SET_PROP");
        return;
      }

      throw new VmUnsupportedError(
        `VM does not support assignment target '${expr.left.type}' in '${this.fnName}'`
      );
    }

    if (t.isUpdateExpression(expr)) {
      if (!t.isIdentifier(expr.argument)) {
        throw new VmUnsupportedError(
          `VM does not support non-identifier update in '${this.fnName}'`
        );
      }
      const name = expr.argument.name;
      const localSlot = this.locals.get(name);
      const binOp: BinOp = expr.operator === "++" ? "+" : "-";
      const oneIdx = this.addConst(1);

      const load = () => {
        if (localSlot !== undefined) {
          this.emitOp("LOAD_LOCAL");
          this.emitU16(localSlot);
        } else {
          this.emitOp("LOAD_ENV");
          this.emitU16(this.getOrAddEnv(name, true));
        }
      };
      const store = () => {
        if (localSlot !== undefined) {
          this.emitOp("STORE_LOCAL");
          this.emitU16(localSlot);
        } else {
          this.emitOp("STORE_ENV");
          this.emitU16(this.getOrAddEnv(name, true));
        }
      };

      if (expr.prefix) {
        load();
        this.emitOp("PUSH_CONST");
        this.emitU16(oneIdx);
        this.emitBinOpCode(binOp);
        store();
      } else {
        load();
        this.emitOp("DUP");
        this.emitOp("PUSH_CONST");
        this.emitU16(oneIdx);
        this.emitBinOpCode(binOp);
        store();
        this.emitOp("POP");
      }
      return;
    }

    if (t.isArrayExpression(expr)) {
      for (const el of expr.elements) {
        if (!el) {
          this.emitOp("PUSH_UNDEF");
        } else if (t.isSpreadElement(el)) {
          throw new VmUnsupportedError(`VM does not support spread in array in '${this.fnName}'`);
        } else {
          this.compileExpr(el);
        }
      }
      this.emitOp("NEW_ARRAY");
      this.emitU16(expr.elements.length);
      return;
    }

    if (t.isObjectExpression(expr)) {
      for (const prop of expr.properties) {
        if (!t.isObjectProperty(prop) || !t.isExpression(prop.value)) {
          throw new VmUnsupportedError(
            `VM does not support object property '${prop.type}' in '${this.fnName}'`
          );
        }
        if (prop.computed) {
          this.compileExpr(prop.key);
        } else if (t.isIdentifier(prop.key)) {
          const idx = this.addConst(prop.key.name);
          this.emitOp("PUSH_CONST");
          this.emitU16(idx);
        } else if (t.isStringLiteral(prop.key)) {
          const idx = this.addConst(prop.key.value);
          this.emitOp("PUSH_CONST");
          this.emitU16(idx);
        } else if (t.isNumericLiteral(prop.key)) {
          const idx = this.addConst(String(prop.key.value));
          this.emitOp("PUSH_CONST");
          this.emitU16(idx);
        } else {
          throw new VmUnsupportedError(`VM unsupported object key in '${this.fnName}'`);
        }
        this.compileExpr(prop.value);
      }
      this.emitOp("NEW_OBJ");
      this.emitU16(expr.properties.length);
      return;
    }

    if (t.isMemberExpression(expr)) {
      this.compileExpr(expr.object);
      this.compileMemberKey(expr);
      this.emitOp("GET_PROP");
      return;
    }

    if (t.isCallExpression(expr)) {
      if (t.isIdentifier(expr.callee) && expr.callee.name === "eval") {
        throw new VmUnsupportedError(`VM does not support eval() in '${this.fnName}'`);
      }
      for (const a of expr.arguments) {
        if (t.isSpreadElement(a) || !t.isExpression(a)) {
          throw new VmUnsupportedError(`VM does not support spread/non-expr arg in '${this.fnName}'`);
        }
      }

      if (t.isMemberExpression(expr.callee)) {
        this.compileExpr(expr.callee.object);
        this.compileMemberKey(expr.callee);
        for (const a of expr.arguments) this.compileExpr(a as t.Expression);
        this.emitOp("CALL_METHOD");
        this.emitU16(expr.arguments.length);
      } else if (t.isExpression(expr.callee)) {
        this.compileExpr(expr.callee);
        for (const a of expr.arguments) this.compileExpr(a as t.Expression);
        this.emitOp("CALL");
        this.emitU16(expr.arguments.length);
      } else {
        throw new VmUnsupportedError(`VM unsupported callee in '${this.fnName}'`);
      }
      return;
    }

    if (t.isNewExpression(expr)) {
      if (!t.isExpression(expr.callee)) {
        throw new VmUnsupportedError(`VM unsupported new callee in '${this.fnName}'`);
      }
      this.compileExpr(expr.callee);
      for (const a of expr.arguments) {
        if (t.isSpreadElement(a) || !t.isExpression(a)) {
          throw new VmUnsupportedError(`VM unsupported new argument in '${this.fnName}'`);
        }
        this.compileExpr(a);
      }
      this.emitOp("NEW_CALL");
      this.emitU16(expr.arguments.length);
      return;
    }

    if (t.isSequenceExpression(expr)) {
      expr.expressions.forEach((sub, idx) => {
        this.compileExpr(sub);
        if (idx < expr.expressions.length - 1) this.emitOp("POP");
      });
      return;
    }

    if (t.isTSAsExpression(expr) || t.isTSNonNullExpression(expr) || t.isParenthesizedExpression(expr)) {
      this.compileExpr(expr.expression);
      return;
    }

    throw new VmUnsupportedError(
      `VM does not support expression '${expr.type}' in '${this.fnName}'`
    );
  }

  private compileMemberKey(member: t.MemberExpression): void {
    if (member.computed) {
      this.compileExpr(member.property);
    } else if (t.isIdentifier(member.property)) {
      const idx = this.addConst(member.property.name);
      this.emitOp("PUSH_CONST");
      this.emitU16(idx);
    } else {
      throw new VmUnsupportedError(`VM unsupported member property in '${this.fnName}'`);
    }
  }
}

function encodeCharCodeExpr(str: string, mask: number): string {
  const args = Array.from(str, (ch) => `(${ch.charCodeAt(0) ^ mask} ^ ${mask})`).join(",");
  return `String.fromCharCode(${args})`;
}

const ARRAY_MUTATORS = new Set([
  "push",
  "pop",
  "splice",
  "sort",
  "reverse",
  "shift",
  "unshift",
  "fill",
  "copyWithin",
]);

function isPureLiteral(node: t.Node | null | undefined): boolean {
  if (!node) return false;
  if (
    t.isStringLiteral(node) ||
    t.isNumericLiteral(node) ||
    t.isBooleanLiteral(node) ||
    t.isNullLiteral(node)
  ) {
    return true;
  }
  if (t.isUnaryExpression(node) && (node.operator === "-" || node.operator === "+")) {
    return t.isNumericLiteral(node.argument);
  }
  return false;
}

function isPureConstInitializer(node: t.Node | null | undefined): boolean {
  if (isPureLiteral(node)) return true;
  if (t.isArrayExpression(node)) {
    return node.elements.every((el) => el !== null && isPureLiteral(el));
  }
  return false;
}

/**
 * Inlines non-exported module-level pure `const` literals and immutable literal arrays
 * referenced exclusively by `critical` functions into those functions before VM compilation,
 * ensuring secret strings and round tables live solely inside encrypted VM bytecode.
 */
function inlineCriticalModuleConstants(
  ast: t.File,
  candidateFnNodes: ReadonlySet<t.Node>
): void {
  const exportedNames = new Set<string>();
  traverse(ast, {
    ExportNamedDeclaration(path) {
      if (path.node.declaration && t.isVariableDeclaration(path.node.declaration)) {
        for (const d of path.node.declaration.declarations) {
          if (t.isIdentifier(d.id)) exportedNames.add(d.id.name);
        }
      }
      for (const spec of path.node.specifiers) {
        if (t.isExportSpecifier(spec)) exportedNames.add(spec.local.name);
      }
    },
    ExportDefaultDeclaration(path) {
      if (t.isIdentifier(path.node.declaration)) {
        exportedNames.add(path.node.declaration.name);
      }
    },
  });

  traverse(ast, {
    Program(programPath) {
      for (const [name, binding] of Object.entries(programPath.scope.bindings)) {
        if (exportedNames.has(name)) continue;
        if (binding.kind !== "const" || !binding.constant) continue;
        if (!binding.path.isVariableDeclarator()) continue;
        const init = binding.path.node.init;
        if (!init || !isPureConstInitializer(init)) continue;
        if (binding.referencePaths.length === 0) continue;

        const isArray = t.isArrayExpression(init);
        let allSafeInCritical = true;
        for (const refPath of binding.referencePaths) {
          let insideCritical = false;
          let cur: NodePath | null = refPath.parentPath;
          while (cur) {
            if (candidateFnNodes.has(cur.node)) {
              insideCritical = true;
              break;
            }
            cur = cur.parentPath;
          }
          if (!insideCritical) {
            allSafeInCritical = false;
            break;
          }
          if (isArray && refPath.parentPath?.isMemberExpression() && refPath.parentPath.node.object === refPath.node) {
            const mp = refPath.parentPath;
            if (
              mp.parentPath?.isAssignmentExpression() && mp.parentPath.node.left === mp.node ||
              mp.parentPath?.isUpdateExpression()
            ) {
              allSafeInCritical = false;
              break;
            }
            if (
              !mp.node.computed &&
              t.isIdentifier(mp.node.property) &&
              ARRAY_MUTATORS.has(mp.node.property.name)
            ) {
              allSafeInCritical = false;
              break;
            }
          }
        }

        if (!allSafeInCritical) continue;

        for (const refPath of binding.referencePaths) {
          refPath.replaceWith(t.cloneNode(init, true));
        }
        binding.path.remove();
      }
    },
  });
}

function serializeAndEncryptPayload(
  numLocals: number,
  consts: Array<number | string | boolean | null | undefined>,
  bytecode: Uint8Array,
  xorInit: number,
  stride: number,
  enc: VmEncodingConfig
): string {
  const chunks: number[] = [];
  const pushU16 = (v: number) => chunks.push((v >>> 8) & 0xff, v & 0xff);

  pushU16(numLocals);
  pushU16(consts.length);

  const f64Buf = new ArrayBuffer(8);
  const f64View = new DataView(f64Buf);

  for (const c of consts) {
    if (c === undefined) {
      chunks.push(0);
    } else if (c === null) {
      chunks.push(1);
    } else if (c === false) {
      chunks.push(2);
    } else if (c === true) {
      chunks.push(3);
    } else if (typeof c === "number") {
      chunks.push(4);
      f64View.setFloat64(0, c, false);
      for (let i = 0; i < 8; i++) chunks.push(f64View.getUint8(i));
    } else if (typeof c === "string") {
      const utf8 = Buffer.from(c, "utf8");
      chunks.push(5);
      pushU16(utf8.length);
      for (let i = 0; i < utf8.length; i++) chunks.push(utf8[i]);
    }
  }

  pushU16(bytecode.length);
  for (let i = 0; i < bytecode.length; i++) chunks.push(bytecode[i]);

  const body = new Uint8Array(chunks);
  const checksum = computeSeededHash(body, enc.hashInit, enc.hashPrime);

  const plain = new Uint8Array(4 + body.length);
  plain[0] = (checksum >>> 24) & 0xff;
  plain[1] = (checksum >>> 16) & 0xff;
  plain[2] = (checksum >>> 8) & 0xff;
  plain[3] = checksum & 0xff;
  plain.set(body, 4);

  // Pack masked (xorInit, stride) inside a 2-byte payload header + CBC-feedback ciphertext
  const encrypted = new Uint8Array(2 + plain.length);
  encrypted[0] = (xorInit ^ enc.hdrMask0) & 0xff;
  encrypted[1] = (stride ^ enc.hdrMask1) & 0xff;
  let state = xorInit & 0xff;
  for (let i = 0; i < plain.length; i++) {
    const pByte = plain[i];
    encrypted[2 + i] = pByte ^ state;
    state = (Math.imul(state ^ pByte, stride) + (i & 31) + 1) & 0xff;
  }

  return Buffer.from(encrypted).toString("base64");
}

function buildVmInterpreterAst(
  vmIdent: string,
  enc: VmEncodingConfig,
  prng: SeededPrng,
  outerProtectedIds: Set<string>
): t.Statement[] {
  // Randomize every interpreter-internal variable name so no static VM signature exists
  const pPayload = prng.ident("_0x");
  const pEnv = prng.ident("_0x");
  const pArgs = prng.ident("_0x");
  const vInit = prng.ident("_0x");
  const vStride = prng.ident("_0x");
  const vRaw = prng.ident("_0x");
  const vBin = prng.ident("_0x");
  const vBuf = prng.ident("_0x");
  const vKs = prng.ident("_0x");
  const vByte = prng.ident("_0x");
  const vExp = prng.ident("_0x");
  const vHash = prng.ident("_0x");
  const vPos = prng.ident("_0x");
  const vU16 = prng.ident("_0x");
  const vNl = prng.ident("_0x");
  const vCc = prng.ident("_0x");
  const vCs = prng.ident("_0x");
  const vDv = prng.ident("_0x");
  const vTd = prng.ident("_0x");
  const vTag = prng.ident("_0x");
  const vLen = prng.ident("_0x");
  const vSlice = prng.ident("_0x");
  const vCl = prng.ident("_0x");
  const vBc = prng.ident("_0x");
  const vLoc = prng.ident("_0x");
  const vSt = prng.ident("_0x");
  const vTs = prng.ident("_0x");
  const vPc = prng.ident("_0x");
  const vR16 = prng.ident("_0x");
  const vOp = prng.ident("_0x");
  const vErr = prng.ident("_0x");
  const vHnd = prng.ident("_0x");
  const vI = prng.ident("_0x");
  const vSub = prng.ident("_0x");
  const vA = prng.ident("_0x");
  const vB = prng.ident("_0x");
  const vRes = prng.ident("_0x");
  const vN = prng.ident("_0x");
  const vArr = prng.ident("_0x");
  const vObj = prng.ident("_0x");
  const vKey = prng.ident("_0x");
  const vVal = prng.ident("_0x");
  const vFn = prng.ident("_0x");
  const vTgt = prng.ident("_0x");

  const strB64 = encodeCharCodeExpr("base64", prng.int(17, 113));
  const strUtf8 = encodeCharCodeExpr("utf8", prng.int(17, 113));
  const strChk = encodeCharCodeExpr("E_CHK", prng.int(17, 113));
  const strOp = encodeCharCodeExpr("E_OP", prng.int(17, 113));

  const binCaseEntries: Array<{ code: number; expr: string }> = [
    { code: enc.binOpMap["+"], expr: `${vA}+${vB}` },
    { code: enc.binOpMap["-"], expr: `${vA}-${vB}` },
    { code: enc.binOpMap["*"], expr: `${vA}*${vB}` },
    { code: enc.binOpMap["/"], expr: `${vA}/${vB}` },
    { code: enc.binOpMap["%"], expr: `${vA}%${vB}` },
    { code: enc.binOpMap["**"], expr: `${vA}**${vB}` },
    { code: enc.binOpMap["|"], expr: `${vA}|${vB}` },
    { code: enc.binOpMap["&"], expr: `${vA}&${vB}` },
    { code: enc.binOpMap["^"], expr: `${vA}^${vB}` },
    { code: enc.binOpMap["<<"], expr: `${vA}<<${vB}` },
    { code: enc.binOpMap[">>"], expr: `${vA}>>${vB}` },
    { code: enc.binOpMap[">>>"], expr: `${vA}>>>${vB}` },
    { code: enc.binOpMap["=="], expr: `${vA}==${vB}` },
    { code: enc.binOpMap["!="], expr: `${vA}!=${vB}` },
    { code: enc.binOpMap["==="], expr: `${vA}===${vB}` },
    { code: enc.binOpMap["!=="], expr: `${vA}!==${vB}` },
    { code: enc.binOpMap["<"], expr: `${vA}<${vB}` },
    { code: enc.binOpMap["<="], expr: `${vA}<=${vB}` },
    { code: enc.binOpMap[">"], expr: `${vA}>${vB}` },
    { code: enc.binOpMap[">="], expr: `${vA}>=${vB}` },
    { code: enc.binOpMap["in"], expr: `${vA} in ${vB}` },
    { code: enc.binOpMap["instanceof"], expr: `${vA} instanceof ${vB}` },
  ];
  const shuffledBinCases = prng
    .shuffle(binCaseEntries)
    .map((c) => `case ${c.code}:${vRes}=${c.expr};break;`)
    .join("");

  const unCaseEntries: Array<{ code: number; expr: string }> = [
    { code: enc.unOpMap["!"], expr: `!${vA}` },
    { code: enc.unOpMap["-"], expr: `-${vA}` },
    { code: enc.unOpMap["+"], expr: `+${vA}` },
    { code: enc.unOpMap["~"], expr: `~${vA}` },
    { code: enc.unOpMap["typeof"], expr: `typeof ${vA}` },
    { code: enc.unOpMap["void"], expr: `void ${vA}` },
  ];
  const shuffledUnCases = prng
    .shuffle(unCaseEntries)
    .map((c) => `case ${c.code}:${vRes}=${c.expr};break;`)
    .join("");

  const { opMap } = enc;
  const cases: Array<{ op: number; body: string }> = [
    { op: opMap.PUSH_CONST, body: `${vSt}.push(${vCs}[${vR16}()]);break;` },
    { op: opMap.PUSH_UNDEF, body: `${vSt}.push(undefined);break;` },
    { op: opMap.PUSH_NULL, body: `${vSt}.push(null);break;` },
    { op: opMap.PUSH_TRUE, body: `${vSt}.push(true);break;` },
    { op: opMap.PUSH_FALSE, body: `${vSt}.push(false);break;` },
    { op: opMap.DUP, body: `${vSt}.push(${vSt}[${vSt}.length-1]);break;` },
    { op: opMap.POP, body: `${vSt}.pop();break;` },
    { op: opMap.LOAD_LOCAL, body: `${vSt}.push(${vLoc}[${vR16}()]);break;` },
    { op: opMap.STORE_LOCAL, body: `${vLoc}[${vR16}()]=${vSt}[${vSt}.length-1];break;` },
    { op: opMap.LOAD_ENV, body: `${vSt}.push(${pEnv}[${vR16}()][0]());break;` },
    { op: opMap.STORE_ENV, body: `${pEnv}[${vR16}()][1](${vSt}[${vSt}.length-1]);break;` },
    {
      op: opMap.NEW_ARRAY,
      body: `const ${vN}=${vR16}();const ${vArr}=new Array(${vN});for(let ${vI}=${vN}-1;${vI}>=0;${vI}--)${vArr}[${vI}]=${vSt}.pop();${vSt}.push(${vArr});break;`,
    },
    {
      op: opMap.NEW_OBJ,
      body: `const ${vN}=${vR16}();const ${vObj}={};const ${vArr}=new Array(${vN});for(let ${vI}=${vN}-1;${vI}>=0;${vI}--){const ${vVal}=${vSt}.pop();const ${vKey}=${vSt}.pop();${vArr}[${vI}]=[${vKey},${vVal}];}for(let ${vI}=0;${vI}<${vN};${vI}++)${vObj}[${vArr}[${vI}][0]]=${vArr}[${vI}][1];${vSt}.push(${vObj});break;`,
    },
    { op: opMap.GET_PROP, body: `const ${vKey}=${vSt}.pop();const ${vObj}=${vSt}.pop();${vSt}.push(${vObj}[${vKey}]);break;` },
    {
      op: opMap.SET_PROP,
      body: `const ${vVal}=${vSt}.pop();const ${vKey}=${vSt}.pop();const ${vObj}=${vSt}.pop();${vObj}[${vKey}]=${vVal};${vSt}.push(${vVal});break;`,
    },
    {
      op: opMap.CALL,
      body: `const ${vN}=${vR16}();const ${vArr}=new Array(${vN});for(let ${vI}=${vN}-1;${vI}>=0;${vI}--)${vArr}[${vI}]=${vSt}.pop();const ${vFn}=${vSt}.pop();${vSt}.push(${vFn}.apply(undefined,${vArr}));break;`,
    },
    {
      op: opMap.CALL_METHOD,
      body: `const ${vN}=${vR16}();const ${vArr}=new Array(${vN});for(let ${vI}=${vN}-1;${vI}>=0;${vI}--)${vArr}[${vI}]=${vSt}.pop();const ${vKey}=${vSt}.pop();const ${vObj}=${vSt}.pop();${vSt}.push(${vObj}[${vKey}].apply(${vObj},${vArr}));break;`,
    },
    {
      op: opMap.NEW_CALL,
      body: `const ${vN}=${vR16}();const ${vArr}=new Array(${vN});for(let ${vI}=${vN}-1;${vI}>=0;${vI}--)${vArr}[${vI}]=${vSt}.pop();const ${vFn}=${vSt}.pop();${vSt}.push(new ${vFn}(...${vArr}));break;`,
    },
    {
      op: opMap.BIN_OP,
      body: `const ${vSub}=${vBc}[${vPc}++];const ${vB}=${vSt}.pop();const ${vA}=${vSt}.pop();let ${vRes};switch(${vSub}){${shuffledBinCases}}${vSt}.push(${vRes});break;`,
    },
    {
      op: opMap.UN_OP,
      body: `const ${vSub}=${vBc}[${vPc}++];const ${vA}=${vSt}.pop();let ${vRes};switch(${vSub}){${shuffledUnCases}}${vSt}.push(${vRes});break;`,
    },
    { op: opMap.JMP, body: `${vPc}=${vR16}();break;` },
    { op: opMap.JMP_IF_FALSE, body: `const ${vTgt}=${vR16}();if(!${vSt}.pop())${vPc}=${vTgt};break;` },
    { op: opMap.JMP_IF_TRUE, body: `const ${vTgt}=${vR16}();if(${vSt}.pop())${vPc}=${vTgt};break;` },
    {
      op: opMap.JMP_IF_NOT_NULLISH,
      body: `const ${vTgt}=${vR16}();const ${vVal}=${vSt}.pop();if(${vVal}!==null&&${vVal}!==undefined)${vPc}=${vTgt};break;`,
    },
    { op: opMap.PUSH_TRY, body: `${vTs}.push([${vR16}(),${vSt}.length]);break;` },
    { op: opMap.POP_TRY, body: `${vTs}.pop();break;` },
    { op: opMap.THROW, body: `throw ${vSt}.pop();` },
    { op: opMap.RETURN, body: `return ${vSt}.pop();` },
  ];

  const shuffledCases = prng
    .shuffle(cases)
    .map((c) => `case ${c.op}:{${c.body}}`)
    .join("");

  // Mask Seeded Integrity Hash constants with a random build XOR mask
  const hMask = (prng.nextUint32() | 1) >>> 0;
  const hInitMasked = (enc.hashInit ^ hMask) >>> 0;
  const hPrimeMasked = (enc.hashPrime ^ hMask) >>> 0;

  const code = `
    function ${vmIdent}(${pPayload}, ${pEnv}, ${pArgs}) {
      let ${vRaw};
      if (typeof Buffer !== "undefined") {
        ${vRaw} = Buffer.from(${pPayload}, ${strB64});
      } else {
        const ${vBin} = atob(${pPayload});
        ${vRaw} = new Uint8Array(${vBin}.length);
        for (let ${vI} = 0; ${vI} < ${vBin}.length; ${vI}++) ${vRaw}[${vI}] = ${vBin}.charCodeAt(${vI});
      }
      const ${vInit} = (${vRaw}[0] ^ ${enc.hdrMask0}) & 255;
      const ${vStride} = (${vRaw}[1] ^ ${enc.hdrMask1}) & 255;
      const ${vBuf} = new Uint8Array(${vRaw}.length - 2);
      let ${vKs} = ${vInit} & 255;
      for (let ${vI} = 0; ${vI} < ${vBuf}.length; ${vI}++) {
        const ${vByte} = ${vRaw}[${vI} + 2] ^ ${vKs};
        ${vBuf}[${vI}] = ${vByte};
        ${vKs} = (Math.imul(${vKs} ^ ${vByte}, ${vStride}) + (${vI} & 31) + 1) & 255;
      }
      const ${vExp} = (((${vBuf}[0] << 24) | (${vBuf}[1] << 16) | (${vBuf}[2] << 8) | ${vBuf}[3]) >>> 0);
      let ${vHash} = (${hInitMasked} ^ ${hMask}) >>> 0;
      const ${vN} = (${hPrimeMasked} ^ ${hMask}) >>> 0;
      for (let ${vI} = 4; ${vI} < ${vBuf}.length; ${vI}++) {
        ${vHash} ^= ${vBuf}[${vI}];
        ${vHash} = Math.imul(${vHash}, ${vN});
      }
      if ((${vHash} >>> 0) !== ${vExp}) {
        throw new Error(${strChk});
      }
      let ${vPos} = 4;
      const ${vU16} = () => { const ${vVal} = (${vBuf}[${vPos}] << 8) | ${vBuf}[${vPos} + 1]; ${vPos} += 2; return ${vVal}; };
      const ${vNl} = ${vU16}();
      const ${vCc} = ${vU16}();
      const ${vCs} = new Array(${vCc});
      const ${vDv} = new DataView(${vBuf}.buffer, ${vBuf}.byteOffset, ${vBuf}.byteLength);
      const ${vTd} = typeof TextDecoder !== "undefined" ? new TextDecoder() : null;
      for (let ${vI} = 0; ${vI} < ${vCc}; ${vI}++) {
        const ${vTag} = ${vBuf}[${vPos}++];
        if (${vTag} === 0) ${vCs}[${vI}] = undefined;
        else if (${vTag} === 1) ${vCs}[${vI}] = null;
        else if (${vTag} === 2) ${vCs}[${vI}] = false;
        else if (${vTag} === 3) ${vCs}[${vI}] = true;
        else if (${vTag} === 4) { ${vCs}[${vI}] = ${vDv}.getFloat64(${vPos}, false); ${vPos} += 8; }
        else if (${vTag} === 5) {
          const ${vLen} = ${vU16}();
          const ${vSlice} = ${vBuf}.subarray(${vPos}, ${vPos} + ${vLen});
          ${vPos} += ${vLen};
          ${vCs}[${vI}] = ${vTd} ? ${vTd}.decode(${vSlice}) : Buffer.from(${vSlice}).toString(${strUtf8});
        }
      }
      const ${vCl} = ${vU16}();
      const ${vBc} = ${vBuf}.subarray(${vPos}, ${vPos} + ${vCl});
      const ${vLoc} = new Array(${vNl});
      for (let ${vI} = 0; ${vI} < ${pArgs}.length && ${vI} < ${vNl}; ${vI}++) ${vLoc}[${vI}] = ${pArgs}[${vI}];
      const ${vSt} = [];
      const ${vTs} = [];
      let ${vPc} = 0;
      const ${vR16} = () => { const ${vVal} = (${vBc}[${vPc}] << 8) | ${vBc}[${vPc} + 1]; ${vPc} += 2; return ${vVal}; };
      while (${vPc} < ${vBc}.length) {
        try {
          const ${vOp} = (${vBc}[${vPc}] ^ ((${enc.opMaskInit} + Math.imul(${vPc}, ${enc.opMaskStride})) & 255)) & 255;
          ${vPc}++;
          switch (${vOp}) {
            ${shuffledCases}
            default: throw new Error(${strOp});
          }
        } catch (${vErr}) {
          if (${vTs}.length > 0) {
            const ${vHnd} = ${vTs}.pop();
            ${vSt}.length = ${vHnd}[1];
            ${vSt}.push(${vErr});
            ${vPc} = ${vHnd}[0];
          } else {
            throw ${vErr};
          }
        }
      }
      return undefined;
    }
  `;

  // Self-obfuscate the VM interpreter itself with polymorphic MBA constants + opaque predicates
  const vmAst = parse(code, { sourceType: "module" });
  const vmTierMap: TierMap = { fileTier: "standard", nodeTiers: new WeakMap() };
  const vmProtected = new Set<string>();
  runMbaConstantsPass(vmAst, vmTierMap, prng, vmProtected, new Set(["standard"]));
  runOpaquePredicatesPass(vmAst, vmTierMap, prng, vmProtected, new Set(["standard"]));
  for (const id of vmProtected) {
    outerProtectedIds.add(id);
  }
  return vmAst.program.body;
}

export interface VmPassResult {
  virtualizedFunctions: number;
  fallbackNodes: WeakSet<t.Node>;
  symbols: SymbolEntry[];
  warnings: string[];
}

export function runVmBytecodePass(
  ast: t.File,
  filename: string,
  tierMap: TierMap,
  prng: SeededPrng,
  vmFallback: VmFallback,
  protectedIds: Set<string>,
  targetTiers: ReadonlySet<Tier>
): VmPassResult {
  if (targetTiers.size === 0) {
    return {
      virtualizedFunctions: 0,
      fallbackNodes: new WeakSet<t.Node>(),
      symbols: [],
      warnings: [],
    };
  }

  const opValues = prng.shuffle(
    Array.from({ length: LOGICAL_OPCODES.length }, (_, i) => i + 1)
  );
  const opMap = {} as Record<OpName, number>;
  LOGICAL_OPCODES.forEach((name, i) => {
    opMap[name] = opValues[i];
  });

  const binOpValues = prng.shuffle(
    Array.from({ length: BIN_OPS.length }, (_, i) => i + 11)
  );
  const binOpMap = {} as Record<BinOp, number>;
  BIN_OPS.forEach((op, i) => {
    binOpMap[op] = binOpValues[i];
  });

  const unOpValues = prng.shuffle(
    Array.from({ length: UN_OPS.length }, (_, i) => i + 5)
  );
  const unOpMap = {} as Record<UnOp, number>;
  UN_OPS.forEach((op, i) => {
    unOpMap[op] = unOpValues[i];
  });

  const enc: VmEncodingConfig = {
    opMap,
    binOpMap,
    unOpMap,
    opMaskInit: prng.int(17, 241),
    opMaskStride: prng.int(3, 61) | 1,
    hdrMask0: prng.int(17, 241),
    hdrMask1: prng.int(17, 241),
    hashInit: (prng.nextUint32() | 1) >>> 0,
    hashPrime: (prng.nextUint32() | 1) >>> 0,
  };

  const vmIdent = prng.ident("_$vm");
  const symbols: SymbolEntry[] = [];
  const warnings: string[] = [];
  const fallbackNodes = new WeakSet<t.Node>();
  let virtualizedFunctions = 0;

  const candidates: Array<{ path: NodePath<t.Function>; fnName: string }> = [];

  traverse(ast, {
    Function(path) {
      if (!targetTiers.has(getEffectiveTier(path, tierMap))) return;
      if (path.isFunctionDeclaration() && path.node.id && protectedIds.has(path.node.id.name)) {
        return;
      }
      const parentFn = path.getFunctionParent();
      if (parentFn && targetTiers.has(getEffectiveTier(parentFn, tierMap))) {
        return;
      }

      let fnName = "anonymous";
      if (path.isFunctionDeclaration() && path.node.id) {
        fnName = path.node.id.name;
      } else if (path.parentPath?.isVariableDeclarator() && t.isIdentifier(path.parentPath.node.id)) {
        fnName = path.parentPath.node.id.name;
      }
      candidates.push({ path, fnName });
    },
  });

  // Inline critical-only module constants into candidate functions BEFORE compiling to VM bytecode
  if (candidates.length > 0) {
    inlineCriticalModuleConstants(ast, new Set(candidates.map((c) => c.path.node)));
  }

  for (const { path, fnName } of candidates) {
    const compiler = new FunctionCompiler(enc, fnName);
    let compiled;
    try {
      compiled = compiler.compile(path);
    } catch (err) {
      if (err instanceof VmUnsupportedError && vmFallback === "ast") {
        warnings.push(`${filename}: ${err.message} — falling back to heavy AST passes`);
        fallbackNodes.add(path.node);
        continue;
      }
      throw err;
    }

    const xorInit = prng.int(17, 241);
    const stride = prng.int(3, 47) | 1;
    const payloadB64 = serializeAndEncryptPayload(
      compiled.numLocals,
      compiled.consts,
      compiled.bytecode,
      xorInit,
      stride,
      enc
    );

    const envArray = t.arrayExpression(
      compiled.envBindings.map((b) => {
        const getter = t.arrowFunctionExpression([], t.identifier(b.name));
        if (b.writable) {
          const valParam = t.identifier(prng.ident("_0x"));
          const setter = t.arrowFunctionExpression(
            [valParam],
            t.assignmentExpression("=", t.identifier(b.name), valParam)
          );
          return t.arrayExpression([getter, setter]);
        }
        return t.arrayExpression([getter]);
      })
    );

    const argIdents: t.Identifier[] = [];
    const newParams: t.Identifier[] = [];
    for (let i = 0; i < path.node.params.length; i++) {
      const pName = prng.ident("_0x");
      argIdents.push(t.identifier(pName));
      newParams.push(t.identifier(pName));
    }
    path.node.params = newParams;

    // Only 3 args: (payloadB64, envArray, argsArray) — xorInit and stride are packed in the encrypted header
    const callVm = t.callExpression(t.identifier(vmIdent), [
      t.stringLiteral(payloadB64),
      envArray,
      t.arrayExpression(argIdents),
    ]);

    path.node.body = t.blockStatement([t.returnStatement(callVm)]);
    virtualizedFunctions++;

    symbols.push({
      original: fnName,
      obfuscated: `${vmIdent}#${virtualizedFunctions}`,
      file: filename,
      kind: "vm_function",
      tier: "critical",
    });
  }

  if (virtualizedFunctions > 0) {
    protectedIds.add(vmIdent);
    const vmRuntime = buildVmInterpreterAst(vmIdent, enc, prng, protectedIds);
    insertRuntimeStatements(ast, vmRuntime, tierMap);
  }

  return { virtualizedFunctions, fallbackNodes, symbols, warnings };
}
