import type { NodePath } from "@babel/traverse";
import * as t from "@babel/types";
import { parse } from "@babel/parser";
import { traverse } from "../babel-compat.js";
import { insertRuntimeStatements } from "../ast-helpers.js";
import { getEffectiveTier, type TierMap } from "../directives.js";
import { fnv1a32, type SeededPrng } from "../prng.js";
import type { SymbolEntry, VmFallback } from "../types.js";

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
    private readonly opMap: Record<OpName, number>,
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
        this.emitOp("BIN_OP");
        this.emitU8(BIN_OPS.indexOf("==="));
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
    this.code.push(this.opMap[op]);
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
          this.emitOp("BIN_OP");
          this.emitU8(BIN_OPS.indexOf("==="));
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
          this.emitOp("BIN_OP");
          this.emitU8(BIN_OPS.indexOf("+"));
        }
        started = true;
        if (i < expr.expressions.length) {
          const sub = expr.expressions[i];
          if (!t.isExpression(sub)) {
            throw new VmUnsupportedError(`VM does not support TS template expr in '${this.fnName}'`);
          }
          this.compileExpr(sub);
          this.emitOp("BIN_OP");
          this.emitU8(BIN_OPS.indexOf("+"));
        }
      }
      return;
    }

    if (t.isBinaryExpression(expr)) {
      const opIdx = BIN_OPS.indexOf(expr.operator as (typeof BIN_OPS)[number]);
      if (opIdx === -1) {
        throw new VmUnsupportedError(
          `VM does not support binary operator '${expr.operator}' in '${this.fnName}'`
        );
      }
      this.compileExpr(expr.left);
      this.compileExpr(expr.right);
      this.emitOp("BIN_OP");
      this.emitU8(opIdx);
      return;
    }

    if (t.isUnaryExpression(expr)) {
      const opIdx = UN_OPS.indexOf(expr.operator as (typeof UN_OPS)[number]);
      if (opIdx === -1) {
        throw new VmUnsupportedError(
          `VM does not support unary operator '${expr.operator}' in '${this.fnName}'`
        );
      }
      this.compileExpr(expr.argument);
      this.emitOp("UN_OP");
      this.emitU8(opIdx);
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
          const opIdx = BIN_OPS.indexOf(compoundOp as (typeof BIN_OPS)[number]);
          if (opIdx === -1) {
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
          this.emitOp("BIN_OP");
          this.emitU8(opIdx);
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
          const opIdx = BIN_OPS.indexOf(compoundOp as (typeof BIN_OPS)[number]);
          if (opIdx === -1) {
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
          this.emitOp("BIN_OP");
          this.emitU8(opIdx);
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
      const binIdx = BIN_OPS.indexOf(expr.operator === "++" ? "+" : "-");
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
        this.emitOp("BIN_OP");
        this.emitU8(binIdx);
        store();
      } else {
        load();
        this.emitOp("DUP");
        this.emitOp("PUSH_CONST");
        this.emitU16(oneIdx);
        this.emitOp("BIN_OP");
        this.emitU8(binIdx);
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

function serializeAndEncryptPayload(
  numLocals: number,
  consts: Array<number | string | boolean | null | undefined>,
  bytecode: Uint8Array,
  seedKey: number,
  stride: number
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
  const checksum = fnv1a32(body);

  const plain = new Uint8Array(4 + body.length);
  plain[0] = (checksum >>> 24) & 0xff;
  plain[1] = (checksum >>> 16) & 0xff;
  plain[2] = (checksum >>> 8) & 0xff;
  plain[3] = checksum & 0xff;
  plain.set(body, 4);

  // Rolling XOR encryption
  const encrypted = new Uint8Array(plain.length);
  let state = seedKey & 0xff;
  for (let i = 0; i < plain.length; i++) {
    encrypted[i] = plain[i] ^ state;
    state = (state + stride + (i & 0x1f)) & 0xff;
  }

  return Buffer.from(encrypted).toString("base64");
}

function buildVmInterpreterAst(
  vmIdent: string,
  opMap: Record<OpName, number>,
  prng: SeededPrng
): t.Statement[] {
  const cases: Array<{ op: number; body: string }> = [
    { op: opMap.PUSH_CONST, body: "st.push(cs[r16()]);break;" },
    { op: opMap.PUSH_UNDEF, body: "st.push(undefined);break;" },
    { op: opMap.PUSH_NULL, body: "st.push(null);break;" },
    { op: opMap.PUSH_TRUE, body: "st.push(true);break;" },
    { op: opMap.PUSH_FALSE, body: "st.push(false);break;" },
    { op: opMap.DUP, body: "st.push(st[st.length-1]);break;" },
    { op: opMap.POP, body: "st.pop();break;" },
    { op: opMap.LOAD_LOCAL, body: "st.push(loc[r16()]);break;" },
    { op: opMap.STORE_LOCAL, body: "loc[r16()]=st[st.length-1];break;" },
    { op: opMap.LOAD_ENV, body: "st.push(env[r16()][0]());break;" },
    { op: opMap.STORE_ENV, body: "env[r16()][1](st[st.length-1]);break;" },
    {
      op: opMap.NEW_ARRAY,
      body: "const n=r16();const a=new Array(n);for(let i=n-1;i>=0;i--)a[i]=st.pop();st.push(a);break;",
    },
    {
      op: opMap.NEW_OBJ,
      body: "const n=r16();const o={};const pairs=new Array(n);for(let i=n-1;i>=0;i--){const v=st.pop();const k=st.pop();pairs[i]=[k,v];}for(let i=0;i<n;i++)o[pairs[i][0]]=pairs[i][1];st.push(o);break;",
    },
    { op: opMap.GET_PROP, body: "const k=st.pop();const o=st.pop();st.push(o[k]);break;" },
    {
      op: opMap.SET_PROP,
      body: "const v=st.pop();const k=st.pop();const o=st.pop();o[k]=v;st.push(v);break;",
    },
    {
      op: opMap.CALL,
      body: "const n=r16();const ag=new Array(n);for(let i=n-1;i>=0;i--)ag[i]=st.pop();const fn=st.pop();st.push(fn.apply(undefined,ag));break;",
    },
    {
      op: opMap.CALL_METHOD,
      body: "const n=r16();const ag=new Array(n);for(let i=n-1;i>=0;i--)ag[i]=st.pop();const k=st.pop();const o=st.pop();st.push(o[k].apply(o,ag));break;",
    },
    {
      op: opMap.NEW_CALL,
      body: "const n=r16();const ag=new Array(n);for(let i=n-1;i>=0;i--)ag[i]=st.pop();const C=st.pop();st.push(new C(...ag));break;",
    },
    {
      op: opMap.BIN_OP,
      body: `const op=bc[pc++];const b=st.pop();const a=st.pop();
        let r;
        switch(op){
          case 0:r=a+b;break;case 1:r=a-b;break;case 2:r=a*b;break;case 3:r=a/b;break;
          case 4:r=a%b;break;case 5:r=a**b;break;case 6:r=a|b;break;case 7:r=a&b;break;
          case 8:r=a^b;break;case 9:r=a<<b;break;case 10:r=a>>b;break;case 11:r=a>>>b;break;
          case 12:r=a==b;break;case 13:r=a!=b;break;case 14:r=a===b;break;case 15:r=a!==b;break;
          case 16:r=a<b;break;case 17:r=a<=b;break;case 18:r=a>b;break;case 19:r=a>=b;break;
          case 20:r=a in b;break;case 21:r=a instanceof b;break;
        }
        st.push(r);break;`,
    },
    {
      op: opMap.UN_OP,
      body: `const op=bc[pc++];const a=st.pop();
        let r;
        switch(op){
          case 0:r=!a;break;case 1:r=-a;break;case 2:r=+a;break;
          case 3:r=~a;break;case 4:r=typeof a;break;case 5:r=void a;break;
        }
        st.push(r);break;`,
    },
    { op: opMap.JMP, body: "pc=r16();break;" },
    { op: opMap.JMP_IF_FALSE, body: "const t=r16();if(!st.pop())pc=t;break;" },
    { op: opMap.JMP_IF_TRUE, body: "const t=r16();if(st.pop())pc=t;break;" },
    {
      op: opMap.JMP_IF_NOT_NULLISH,
      body: "const t=r16();const v=st.pop();if(v!==null&&v!==undefined)pc=t;break;",
    },
    { op: opMap.PUSH_TRY, body: "ts.push([r16(),st.length]);break;" },
    { op: opMap.POP_TRY, body: "ts.pop();break;" },
    { op: opMap.THROW, body: "throw st.pop();" },
    { op: opMap.RETURN, body: "return st.pop();" },
  ];

  const shuffledCases = prng
    .shuffle(cases)
    .map((c) => `case ${c.op}:{${c.body}}`)
    .join("");

  const code = `
    function ${vmIdent}(payload, seedKey, stride, env, args) {
      let raw;
      if (typeof Buffer !== "undefined") {
        raw = Buffer.from(payload, "base64");
      } else {
        const bin = atob(payload);
        raw = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) raw[i] = bin.charCodeAt(i);
      }
      const buf = new Uint8Array(raw.length);
      let ks = seedKey & 255;
      for (let i = 0; i < raw.length; i++) {
        buf[i] = raw[i] ^ ks;
        ks = (ks + stride + (i & 31)) & 255;
      }
      const expected = (((buf[0] << 24) | (buf[1] << 16) | (buf[2] << 8) | buf[3]) >>> 0);
      let h = 0x811c9dc5;
      for (let i = 4; i < buf.length; i++) {
        h ^= buf[i];
        h = Math.imul(h, 0x01000193);
      }
      if ((h >>> 0) !== expected) {
        throw new Error("Fogger VM integrity check failed");
      }
      let p = 4;
      const u16 = () => { const v = (buf[p] << 8) | buf[p + 1]; p += 2; return v; };
      const numLocals = u16();
      const constCount = u16();
      const cs = new Array(constCount);
      const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
      const td = typeof TextDecoder !== "undefined" ? new TextDecoder() : null;
      for (let i = 0; i < constCount; i++) {
        const tag = buf[p++];
        if (tag === 0) cs[i] = undefined;
        else if (tag === 1) cs[i] = null;
        else if (tag === 2) cs[i] = false;
        else if (tag === 3) cs[i] = true;
        else if (tag === 4) { cs[i] = dv.getFloat64(p, false); p += 8; }
        else if (tag === 5) {
          const len = u16();
          const slice = buf.subarray(p, p + len);
          p += len;
          cs[i] = td ? td.decode(slice) : Buffer.from(slice).toString("utf8");
        }
      }
      const codeLen = u16();
      const bc = buf.subarray(p, p + codeLen);
      const loc = new Array(numLocals);
      for (let i = 0; i < args.length && i < numLocals; i++) loc[i] = args[i];
      const st = [];
      const ts = [];
      let pc = 0;
      const r16 = () => { const v = (bc[pc] << 8) | bc[pc + 1]; pc += 2; return v; };
      while (pc < bc.length) {
        try {
          const op = bc[pc++];
          switch (op) {
            ${shuffledCases}
            default: throw new Error("Fogger VM invalid opcode");
          }
        } catch (err) {
          if (ts.length > 0) {
            const hnd = ts.pop();
            st.length = hnd[1];
            st.push(err);
            pc = hnd[0];
          } else {
            throw err;
          }
        }
      }
      return undefined;
    }
  `;

  return parse(code, { sourceType: "module" }).program.body;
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
  protectedIds: Set<string>
): VmPassResult {
  const opValues = prng.shuffle(
    Array.from({ length: LOGICAL_OPCODES.length }, (_, i) => i + 1)
  );
  const opMap = {} as Record<OpName, number>;
  LOGICAL_OPCODES.forEach((name, i) => {
    opMap[name] = opValues[i];
  });

  const vmIdent = prng.ident("_$vm");
  const symbols: SymbolEntry[] = [];
  const warnings: string[] = [];
  const fallbackNodes = new WeakSet<t.Node>();
  let virtualizedFunctions = 0;

  const candidates: Array<{ path: NodePath<t.Function>; fnName: string }> = [];

  traverse(ast, {
    Function(path) {
      if (getEffectiveTier(path, tierMap) !== "critical") return;
      if (path.isFunctionDeclaration() && path.node.id && protectedIds.has(path.node.id.name)) {
        return;
      }
      // Only virtualize outermost critical functions (avoid double-virtualizing nested callbacks)
      const parentFn = path.getFunctionParent();
      if (parentFn && getEffectiveTier(parentFn, tierMap) === "critical") {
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

  for (const { path, fnName } of candidates) {
    const compiler = new FunctionCompiler(opMap, fnName);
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

    const seedKey = prng.int(17, 241);
    const stride = prng.int(3, 47) | 1;
    const payloadB64 = serializeAndEncryptPayload(
      compiled.numLocals,
      compiled.consts,
      compiled.bytecode,
      seedKey,
      stride
    );

    const envArray = t.arrayExpression(
      compiled.envBindings.map((b) => {
        const getter = t.arrowFunctionExpression([], t.identifier(b.name));
        if (b.writable) {
          const valParam = t.identifier("_v");
          const setter = t.arrowFunctionExpression(
            [valParam],
            t.assignmentExpression("=", t.identifier(b.name), valParam)
          );
          return t.arrayExpression([getter, setter]);
        }
        return t.arrayExpression([getter]);
      })
    );

    // Replace params with clean positional identifiers so the outer wrapper signature stays intact
    const argIdents: t.Identifier[] = [];
    const newParams: t.Identifier[] = [];
    for (let i = 0; i < path.node.params.length; i++) {
      const pName = prng.ident("_0x");
      argIdents.push(t.identifier(pName));
      newParams.push(t.identifier(pName));
    }
    path.node.params = newParams;

    const callVm = t.callExpression(t.identifier(vmIdent), [
      t.stringLiteral(payloadB64),
      t.numericLiteral(seedKey),
      t.numericLiteral(stride),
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
    const vmRuntime = buildVmInterpreterAst(vmIdent, opMap, prng);
    insertRuntimeStatements(ast, vmRuntime, tierMap);
  }

  return { virtualizedFunctions, fallbackNodes, symbols, warnings };
}
