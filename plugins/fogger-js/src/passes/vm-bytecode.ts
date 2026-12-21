import type { NodePath } from "@babel/traverse";
import * as t from "@babel/types";
import { parse } from "@babel/parser";
import { traverse } from "../babel-compat.js";
import { insertRuntimeStatements } from "../ast-helpers.js";
import { getEffectiveTier, type TierMap } from "../directives.js";
import { type SeededPrng } from "../prng.js";
import { runMbaConstantsPass } from "./mba-constants.js";
import { runOpaquePredicatesPass } from "./opaque-predicates.js";
import {
  buildObfuscatedWasmModule,
  deriveWasmKey64,
  tryCompileDirectWasmFunction,
  type CompiledWasmFunction,
} from "./wasm-emitter.js";
import {
  DEFAULT_PASS_TUNING,
  type MbaTemplate,
  type PassTuning,
  type SymbolEntry,
  type Tier,
  type VmBackend,
  type VmFallback,
} from "../types.js";

export class VmUnsupportedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "VmUnsupportedError";
  }
}

const BASE_OPCODES = [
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

/**
 * Fused composite super-opcodes (anti-VMSpec instruction fusion) collapsing
 * frequent stack sequences into single dispatch cycles.
 */
const SUPER_OPCODES = [
  "LOAD_LOCAL_BIN_CONST",
  "LOAD_LOCAL_BIN_LOCAL",
  "INC_LOCAL",
  "STORE_LOCAL_POP",
  "LOAD_LOCAL_JMP_FALSE",
] as const;

const LOGICAL_OPCODES = [...BASE_OPCODES, ...SUPER_OPCODES] as const;

type OpName = (typeof LOGICAL_OPCODES)[number];

/**
 * High-frequency opcodes allocated two distinct opcode bytes backed by
 * structurally distinct handler bodies (many-to-one polymorphic dispatch).
 */
const ALIASED_OPCODES = [
  "PUSH_CONST",
  "LOAD_LOCAL",
  "STORE_LOCAL",
  "BIN_OP",
  "JMP",
  "JMP_IF_FALSE",
  "GET_PROP",
  "CALL",
  "CALL_METHOD",
] as const;

const ALIASED_OPCODE_SET = new Set<OpName>(ALIASED_OPCODES);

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
type ConstValue = number | string | boolean | null | undefined;

interface VmEncodingConfig {
  opMap: Record<OpName, number[]>;
  binOpMap: Record<BinOp, number>;
  unOpMap: Record<UnOp, number>;
  opMaskInit: number;
  opMaskStride: number;
  hdrMask0: number;
  hdrMask1: number;
  envMixA: number;
  envMixB: number;
  envMixC: number;
  envMixD: number;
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

/**
 * Deterministic environment-bound runtime byte derived from live JS built-ins
 * (anti-CASCADE isolated prelude extraction). Identical across Node and browsers.
 */
function computeEnvMix(enc: VmEncodingConfig): number {
  return (
    ((typeof Object.freeze === "function" ? enc.envMixA : 0) ^
      (Math.imul(enc.envMixB, enc.envMixC) & 255) ^
      (Array.prototype.push.length << 4) ^
      (typeof Uint8Array === "function" ? enc.envMixD : 0)) &
    255
  );
}

interface LoopContext {
  breakPatches: number[];
  continuePatches: number[];
}

interface CompiledFunction {
  numLocals: number;
  rawCode: number[];
  opOffsets: number[];
  jumpPatchOffsets: number[];
  constPatchOffsets: Array<{ offset: number; value: ConstValue }>;
  envBindings: Array<{ name: string; writable: boolean }>;
}

class FunctionCompiler {
  private readonly code: number[] = [];
  private readonly opOffsets: number[] = [];
  private readonly jumpPatchOffsets: number[] = [];
  private readonly constPatchOffsets: Array<{ offset: number; value: ConstValue }> = [];
  private readonly locals = new Map<string, number>();
  private readonly envNames: string[] = [];
  private readonly envIndex = new Map<string, number>();
  private readonly envWritable = new Set<string>();
  private readonly loops: LoopContext[] = [];

  constructor(
    private readonly enc: VmEncodingConfig,
    private readonly prng: SeededPrng,
    private readonly fnName: string
  ) {}

  compile(fnPath: NodePath<t.Function>): CompiledFunction {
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
        this.emitStoreLocalPop(slot);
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
      rawCode: this.code,
      opOffsets: this.opOffsets,
      jumpPatchOffsets: this.jumpPatchOffsets,
      constPatchOffsets: this.constPatchOffsets,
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

  private getLocalSlot(node: t.Node): number | undefined {
    if (t.isIdentifier(node) && node.name !== "undefined") {
      return this.locals.get(node.name);
    }
    return undefined;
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

  private emitOp(op: OpName): void {
    const choices = this.enc.opMap[op];
    const opByte =
      choices.length === 1 ? choices[0] : choices[this.prng.int(0, choices.length - 1)];
    this.opOffsets.push(this.code.length);
    this.code.push(opByte);
  }

  private emitConstRef(val: ConstValue): void {
    this.constPatchOffsets.push({ offset: this.code.length, value: val });
    this.code.push(0, 0);
  }

  private emitPushConst(val: ConstValue): void {
    this.emitOp("PUSH_CONST");
    this.emitConstRef(val);
  }

  private emitStoreLocalPop(slot: number): void {
    this.emitOp("STORE_LOCAL_POP");
    this.emitU16(slot);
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

  private emitJumpPlaceholder(
    op: "JMP" | "JMP_IF_FALSE" | "JMP_IF_TRUE" | "JMP_IF_NOT_NULLISH" | "PUSH_TRY"
  ): number {
    this.emitOp(op);
    const pos = this.code.length;
    this.jumpPatchOffsets.push(pos);
    this.code.push(0, 0);
    return pos;
  }

  private emitLocalJumpFalsePlaceholder(localSlot: number): number {
    this.emitOp("LOAD_LOCAL_JMP_FALSE");
    this.emitU16(localSlot);
    const pos = this.code.length;
    this.jumpPatchOffsets.push(pos);
    this.code.push(0, 0);
    return pos;
  }

  private emitJumpTo(op: "JMP" | "JMP_IF_TRUE" | "JMP_IF_FALSE", target: number): void {
    this.emitOp(op);
    const pos = this.code.length;
    this.jumpPatchOffsets.push(pos);
    this.emitU16(target);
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

  /**
   * Compiles an expression whose result is discarded (ExpressionStatement, for-loop update/init),
   * emitting fused INC_LOCAL and STORE_LOCAL_POP super-opcodes when applicable.
   */
  private compileVoidExpr(expr: t.Expression): void {
    if (t.isUpdateExpression(expr) && t.isIdentifier(expr.argument)) {
      const localSlot = this.getLocalSlot(expr.argument);
      if (localSlot !== undefined) {
        this.emitOp("INC_LOCAL");
        this.emitU16(localSlot);
        this.emitU8(expr.operator === "++" ? 1 : 0);
        return;
      }
    }

    if (t.isAssignmentExpression(expr) && t.isIdentifier(expr.left)) {
      const localSlot = this.getLocalSlot(expr.left);
      if (localSlot !== undefined) {
        const compoundOp = expr.operator === "=" ? null : expr.operator.slice(0, -1);
        if (compoundOp) {
          if (!BIN_OPS.includes(compoundOp as BinOp)) {
            throw new VmUnsupportedError(
              `VM does not support assignment operator '${expr.operator}' in '${this.fnName}'`
            );
          }
          const binOp = compoundOp as BinOp;
          if (t.isNumericLiteral(expr.right) || t.isStringLiteral(expr.right)) {
            this.emitOp("LOAD_LOCAL_BIN_CONST");
            this.emitU16(localSlot);
            this.emitU8(this.enc.binOpMap[binOp]);
            this.emitConstRef(expr.right.value);
          } else {
            const rightSlot = this.getLocalSlot(expr.right);
            if (rightSlot !== undefined) {
              this.emitOp("LOAD_LOCAL_BIN_LOCAL");
              this.emitU16(localSlot);
              this.emitU8(this.enc.binOpMap[binOp]);
              this.emitU16(rightSlot);
            } else {
              this.emitOp("LOAD_LOCAL");
              this.emitU16(localSlot);
              this.compileExpr(expr.right);
              this.emitBinOpCode(binOp);
            }
          }
        } else {
          this.compileExpr(expr.right);
        }
        this.emitStoreLocalPop(localSlot);
        return;
      }
    }

    this.compileExpr(expr);
    this.emitOp("POP");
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
        this.emitStoreLocalPop(slot);
      }
      return;
    }

    if (t.isExpressionStatement(stmt)) {
      this.compileVoidExpr(stmt.expression);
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
      const testLocal = this.getLocalSlot(stmt.test);
      let elsePatch: number;
      if (testLocal !== undefined) {
        elsePatch = this.emitLocalJumpFalsePlaceholder(testLocal);
      } else {
        this.compileExpr(stmt.test);
        elsePatch = this.emitJumpPlaceholder("JMP_IF_FALSE");
      }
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
      const testLocal = this.getLocalSlot(stmt.test);
      let exitPatch: number;
      if (testLocal !== undefined) {
        exitPatch = this.emitLocalJumpFalsePlaceholder(testLocal);
      } else {
        this.compileExpr(stmt.test);
        exitPatch = this.emitJumpPlaceholder("JMP_IF_FALSE");
      }
      this.compileStmt(stmt.body);
      for (const p of ctx.continuePatches) this.patchJump(p, loopStart);
      this.emitJumpTo("JMP", loopStart);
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
      this.emitJumpTo("JMP_IF_TRUE", bodyStart);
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
          this.compileVoidExpr(stmt.init);
        }
      }
      const testStart = this.code.length;
      const ctx: LoopContext = { breakPatches: [], continuePatches: [] };
      this.loops.push(ctx);
      let exitPatch: number | null = null;
      if (stmt.test) {
        const testLocal = this.getLocalSlot(stmt.test);
        if (testLocal !== undefined) {
          exitPatch = this.emitLocalJumpFalsePlaceholder(testLocal);
        } else {
          this.compileExpr(stmt.test);
          exitPatch = this.emitJumpPlaceholder("JMP_IF_FALSE");
        }
      }
      this.compileStmt(stmt.body);
      const updateStart = this.code.length;
      for (const p of ctx.continuePatches) this.patchJump(p, updateStart);
      if (stmt.update) {
        this.compileVoidExpr(stmt.update);
      }
      this.emitJumpTo("JMP", testStart);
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
      const discSlot = this.allocLocal(`__sw_${this.code.length}`);
      this.compileExpr(stmt.discriminant);
      this.emitStoreLocalPop(discSlot);

      const ctx: LoopContext = { breakPatches: [], continuePatches: [] };
      this.loops.push(ctx);

      const caseBodyPatches: Array<{ caseIdx: number; patch: number }> = [];
      let defaultPatch: number | null = null;

      stmt.cases.forEach((c, idx) => {
        if (c.test) {
          if (t.isNumericLiteral(c.test) || t.isStringLiteral(c.test)) {
            this.emitOp("LOAD_LOCAL_BIN_CONST");
            this.emitU16(discSlot);
            this.emitU8(this.enc.binOpMap["==="]);
            this.emitConstRef(c.test.value);
          } else {
            this.emitOp("LOAD_LOCAL");
            this.emitU16(discSlot);
            this.compileExpr(c.test);
            this.emitBinOpCode("===");
          }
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
        this.emitStoreLocalPop(slot);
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
      this.emitPushConst(expr.value);
      return;
    }

    if (t.isStringLiteral(expr)) {
      this.emitPushConst(expr.value);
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
        this.emitPushConst(expr.quasis[0].value.cooked ?? expr.quasis[0].value.raw);
        return;
      }
      let started = false;
      for (let i = 0; i < expr.quasis.length; i++) {
        const qVal = expr.quasis[i].value.cooked ?? expr.quasis[i].value.raw;
        this.emitPushConst(qVal);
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
      const binOp = expr.operator as BinOp;
      const leftSlot = this.getLocalSlot(expr.left);
      if (leftSlot !== undefined) {
        if (t.isNumericLiteral(expr.right) || t.isStringLiteral(expr.right)) {
          this.emitOp("LOAD_LOCAL_BIN_CONST");
          this.emitU16(leftSlot);
          this.emitU8(this.enc.binOpMap[binOp]);
          this.emitConstRef(expr.right.value);
          return;
        }
        const rightSlot = this.getLocalSlot(expr.right);
        if (rightSlot !== undefined) {
          this.emitOp("LOAD_LOCAL_BIN_LOCAL");
          this.emitU16(leftSlot);
          this.emitU8(this.enc.binOpMap[binOp]);
          this.emitU16(rightSlot);
          return;
        }
      }
      this.compileExpr(expr.left);
      this.compileExpr(expr.right);
      this.emitBinOpCode(binOp);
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
      const testLocal = this.getLocalSlot(expr.test);
      let altPatch: number;
      if (testLocal !== undefined) {
        altPatch = this.emitLocalJumpFalsePlaceholder(testLocal);
      } else {
        this.compileExpr(expr.test);
        altPatch = this.emitJumpPlaceholder("JMP_IF_FALSE");
      }
      this.compileExpr(expr.consequent);
      const endPatch = this.emitJumpPlaceholder("JMP");
      this.patchJump(altPatch, this.code.length);
      this.compileExpr(expr.alternate);
      this.patchJump(endPatch, this.code.length);
      return;
    }

    if (t.isAssignmentExpression(expr)) {
      const compoundOp = expr.operator === "=" ? null : expr.operator.slice(0, -1);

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
          const keyTmp = this.allocLocal(`__mk_${this.code.length}`);
          const objTmp = this.allocLocal(`__mo_${this.code.length}`);
          this.emitStoreLocalPop(keyTmp);
          this.emitStoreLocalPop(objTmp);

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
        if (localSlot !== undefined) {
          this.emitOp("LOAD_LOCAL_BIN_CONST");
          this.emitU16(localSlot);
          this.emitU8(this.enc.binOpMap[binOp]);
          this.emitConstRef(1);
          this.emitOp("STORE_LOCAL");
          this.emitU16(localSlot);
        } else {
          load();
          this.emitPushConst(1);
          this.emitBinOpCode(binOp);
          store();
        }
      } else {
        load();
        this.emitOp("DUP");
        this.emitPushConst(1);
        this.emitBinOpCode(binOp);
        if (localSlot !== undefined) {
          this.emitStoreLocalPop(localSlot);
        } else {
          store();
          this.emitOp("POP");
        }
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
          this.emitPushConst(prop.key.name);
        } else if (t.isStringLiteral(prop.key)) {
          this.emitPushConst(prop.key.value);
        } else if (t.isNumericLiteral(prop.key)) {
          this.emitPushConst(String(prop.key.value));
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
        if (idx < expr.expressions.length - 1) {
          this.compileVoidExpr(sub);
        } else {
          this.compileExpr(sub);
        }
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
      this.emitPushConst(member.property.name);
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
          if (
            isArray &&
            refPath.parentPath?.isMemberExpression() &&
            refPath.parentPath.node.object === refPath.node
          ) {
            const mp = refPath.parentPath;
            if (
              (mp.parentPath?.isAssignmentExpression() && mp.parentPath.node.left === mp.node) ||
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

interface MergedFnEntry {
  fnToken: number;
  entryPc: number;
  numLocals: number;
}

/**
 * Merges all compiled critical functions in a module into ONE unified encrypted container:
 * - Shared, Build-Seed-shuffled constant pool
 * - Shuffled function bytecode blocks separated by random padding bytes
 * - Global-PC-dependent dynamic opcode masking
 * - Randomized function dispatch table (fnToken -> entryPc, numLocals)
 * - 32-bit Seeded Integrity Hash + CBC-feedback stream cipher + environment-bound 2-byte header
 */
function buildAndEncryptUnifiedContainerBytes(
  items: Array<{ fnToken: number; compiled: CompiledFunction }>,
  xorInit: number,
  stride: number,
  enc: VmEncodingConfig,
  prng: SeededPrng,
  vmPaddingMax: number
): Uint8Array {
  // 1. Deduplicate and shuffle the shared constant pool across all merged functions
  const uniqueConsts: ConstValue[] = [];
  for (const { compiled } of items) {
    for (const ref of compiled.constPatchOffsets) {
      if (!uniqueConsts.some((c) => Object.is(c, ref.value))) {
        uniqueConsts.push(ref.value);
      }
    }
  }
  const sharedConsts = prng.shuffle(uniqueConsts);
  const findConstIdx = (val: ConstValue): number => {
    const idx = sharedConsts.findIndex((c) => Object.is(c, val));
    if (idx === -1) {
      throw new Error("VM constant pool relocation invariant violated");
    }
    return idx;
  };

  // 2. Concatenate functions in shuffled order with random padding, relocating jumps & masking opcodes at global PC
  const placementOrder = prng.shuffle(items);
  const mergedCode: number[] = [];
  const padMax = Math.max(4, Math.min(64, Math.floor(vmPaddingMax)));
  const pushPad = () => {
    const padLen = prng.int(4, padMax);
    for (let i = 0; i < padLen; i++) mergedCode.push(prng.int(0, 255));
  };

  pushPad();
  const fnEntries: MergedFnEntry[] = [];

  for (const { fnToken, compiled } of placementOrder) {
    const entryPc = mergedCode.length;
    const relocated = compiled.rawCode.slice();

    for (const { offset, value } of compiled.constPatchOffsets) {
      const idx = findConstIdx(value);
      relocated[offset] = (idx >>> 8) & 0xff;
      relocated[offset + 1] = idx & 0xff;
    }

    for (const jOff of compiled.jumpPatchOffsets) {
      const localTarget = (relocated[jOff] << 8) | relocated[jOff + 1];
      const globalTarget = entryPc + localTarget;
      relocated[jOff] = (globalTarget >>> 8) & 0xff;
      relocated[jOff + 1] = globalTarget & 0xff;
    }

    for (const oOff of compiled.opOffsets) {
      const globalPc = entryPc + oOff;
      const mask = (enc.opMaskInit + Math.imul(globalPc, enc.opMaskStride)) & 0xff;
      relocated[oOff] = (relocated[oOff] ^ mask) & 0xff;
    }

    for (let i = 0; i < relocated.length; i++) mergedCode.push(relocated[i]);
    fnEntries.push({ fnToken, entryPc, numLocals: compiled.numLocals });
    pushPad();
  }

  if (mergedCode.length > 0xffff) {
    throw new VmUnsupportedError(
      `Unified VM bytecode length (${mergedCode.length}) exceeds 16-bit addressable range`
    );
  }

  const shuffledEntries = prng.shuffle(fnEntries);

  // 3. Serialize container body
  const chunks: number[] = [];
  const pushU16 = (v: number) => chunks.push((v >>> 8) & 0xff, v & 0xff);

  pushU16(shuffledEntries.length);
  for (const entry of shuffledEntries) {
    pushU16(entry.fnToken);
    pushU16(entry.entryPc);
    pushU16(entry.numLocals);
  }

  pushU16(sharedConsts.length);
  const f64Buf = new ArrayBuffer(8);
  const f64View = new DataView(f64Buf);

  for (const c of sharedConsts) {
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

  pushU16(mergedCode.length);
  for (let i = 0; i < mergedCode.length; i++) chunks.push(mergedCode[i]);

  const body = new Uint8Array(chunks);
  const checksum = computeSeededHash(body, enc.hashInit, enc.hashPrime);

  const plain = new Uint8Array(4 + body.length);
  plain[0] = (checksum >>> 24) & 0xff;
  plain[1] = (checksum >>> 16) & 0xff;
  plain[2] = (checksum >>> 8) & 0xff;
  plain[3] = checksum & 0xff;
  plain.set(body, 4);

  // 4. Environment-bound masked 2-byte header + CBC-feedback stream cipher
  const envMix = computeEnvMix(enc);
  const encrypted = new Uint8Array(2 + plain.length);
  encrypted[0] = (xorInit ^ enc.hdrMask0 ^ envMix) & 0xff;
  encrypted[1] = (stride ^ enc.hdrMask1 ^ ((envMix >>> 1) & 0xff)) & 0xff;

  let state = xorInit & 0xff;
  for (let i = 0; i < plain.length; i++) {
    const pByte = plain[i];
    encrypted[2 + i] = pByte ^ state;
    state = (Math.imul(state ^ pByte, stride) + (i & 31) + 1) & 0xff;
  }

  return encrypted;
}

interface WasmRuntimeOptions {
  wasmInitIdent: string;
  wasmCacheIdent: string;
  maskedWasmB64: string;
  outerMaskInit: number;
  outerMaskStride: number;
  outerHashInit: number;
  outerHashPrime: number;
  memExport: string;
  unlockExport: string;
  unmaskExport: string;
  plainLen: number;
  hasVmFunctions: boolean;
}

function buildVmInterpreterAst(
  vmIdent: string,
  vmCacheIdent: string,
  unifiedPayloadB64: string,
  enc: VmEncodingConfig,
  prng: SeededPrng,
  outerProtectedIds: Set<string>,
  mbaTemplates: readonly MbaTemplate[],
  tuning: PassTuning,
  wasmOpts: WasmRuntimeOptions | null
): t.Statement[] {
  // Randomize every interpreter-internal variable name so no static VM signature exists
  const pTok = prng.ident("_0x");
  const pEnv = prng.ident("_0x");
  const pArgs = prng.ident("_0x");
  const vPl = prng.ident("_0x");
  const vRaw = prng.ident("_0x");
  const vBin = prng.ident("_0x");
  const vEnvMix = prng.ident("_0x");
  const vInit = prng.ident("_0x");
  const vStride = prng.ident("_0x");
  const vBuf = prng.ident("_0x");
  const vKs = prng.ident("_0x");
  const vByte = prng.ident("_0x");
  const vExp = prng.ident("_0x");
  const vHash = prng.ident("_0x");
  const vPos = prng.ident("_0x");
  const vU16 = prng.ident("_0x");
  const vFc = prng.ident("_0x");
  const vTbl = prng.ident("_0x");
  const vFt = prng.ident("_0x");
  const vEp = prng.ident("_0x");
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
  const vMeta = prng.ident("_0x");
  const vLoc = prng.ident("_0x");
  const vSt = prng.ident("_0x");
  const vTs = prng.ident("_0x");
  const vPc = prng.ident("_0x");
  const vR16 = prng.ident("_0x");
  const vEvalBin = prng.ident("_0x");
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
  const vSlot = prng.ident("_0x");
  const vSlot2 = prng.ident("_0x");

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
    // Primary base opcode handlers
    { op: opMap.PUSH_CONST[0], body: `${vSt}.push(${vCs}[${vR16}()]);break;` },
    { op: opMap.PUSH_UNDEF[0], body: `${vSt}.push(undefined);break;` },
    { op: opMap.PUSH_NULL[0], body: `${vSt}.push(null);break;` },
    { op: opMap.PUSH_TRUE[0], body: `${vSt}.push(true);break;` },
    { op: opMap.PUSH_FALSE[0], body: `${vSt}.push(false);break;` },
    { op: opMap.DUP[0], body: `${vSt}.push(${vSt}[${vSt}.length-1]);break;` },
    { op: opMap.POP[0], body: `${vSt}.pop();break;` },
    { op: opMap.LOAD_LOCAL[0], body: `${vSt}.push(${vLoc}[${vR16}()]);break;` },
    { op: opMap.STORE_LOCAL[0], body: `${vLoc}[${vR16}()]=${vSt}[${vSt}.length-1];break;` },
    { op: opMap.LOAD_ENV[0], body: `${vSt}.push(${pEnv}[${vR16}()][0]());break;` },
    { op: opMap.STORE_ENV[0], body: `${pEnv}[${vR16}()][1](${vSt}[${vSt}.length-1]);break;` },
    {
      op: opMap.NEW_ARRAY[0],
      body: `const ${vN}=${vR16}();const ${vArr}=new Array(${vN});for(let ${vI}=${vN}-1;${vI}>=0;${vI}--)${vArr}[${vI}]=${vSt}.pop();${vSt}.push(${vArr});break;`,
    },
    {
      op: opMap.NEW_OBJ[0],
      body: `const ${vN}=${vR16}();const ${vObj}={};const ${vArr}=new Array(${vN});for(let ${vI}=${vN}-1;${vI}>=0;${vI}--){const ${vVal}=${vSt}.pop();const ${vKey}=${vSt}.pop();${vArr}[${vI}]=[${vKey},${vVal}];}for(let ${vI}=0;${vI}<${vN};${vI}++)${vObj}[${vArr}[${vI}][0]]=${vArr}[${vI}][1];${vSt}.push(${vObj});break;`,
    },
    {
      op: opMap.GET_PROP[0],
      body: `const ${vKey}=${vSt}.pop();const ${vObj}=${vSt}.pop();${vSt}.push(${vObj}[${vKey}]);break;`,
    },
    {
      op: opMap.SET_PROP[0],
      body: `const ${vVal}=${vSt}.pop();const ${vKey}=${vSt}.pop();const ${vObj}=${vSt}.pop();${vObj}[${vKey}]=${vVal};${vSt}.push(${vVal});break;`,
    },
    {
      op: opMap.CALL[0],
      body: `const ${vN}=${vR16}();const ${vArr}=new Array(${vN});for(let ${vI}=${vN}-1;${vI}>=0;${vI}--)${vArr}[${vI}]=${vSt}.pop();const ${vFn}=${vSt}.pop();${vSt}.push(${vFn}.apply(undefined,${vArr}));break;`,
    },
    {
      op: opMap.CALL_METHOD[0],
      body: `const ${vN}=${vR16}();const ${vArr}=new Array(${vN});for(let ${vI}=${vN}-1;${vI}>=0;${vI}--)${vArr}[${vI}]=${vSt}.pop();const ${vKey}=${vSt}.pop();const ${vObj}=${vSt}.pop();${vSt}.push(${vObj}[${vKey}].apply(${vObj},${vArr}));break;`,
    },
    {
      op: opMap.NEW_CALL[0],
      body: `const ${vN}=${vR16}();const ${vArr}=new Array(${vN});for(let ${vI}=${vN}-1;${vI}>=0;${vI}--)${vArr}[${vI}]=${vSt}.pop();const ${vFn}=${vSt}.pop();${vSt}.push(new ${vFn}(...${vArr}));break;`,
    },
    {
      op: opMap.BIN_OP[0],
      body: `const ${vSub}=${vBc}[${vPc}++];const ${vB}=${vSt}.pop();const ${vA}=${vSt}.pop();${vSt}.push(${vEvalBin}(${vSub},${vA},${vB}));break;`,
    },
    {
      op: opMap.UN_OP[0],
      body: `const ${vSub}=${vBc}[${vPc}++];const ${vA}=${vSt}.pop();let ${vRes};switch(${vSub}){${shuffledUnCases}}${vSt}.push(${vRes});break;`,
    },
    { op: opMap.JMP[0], body: `${vPc}=${vR16}();break;` },
    { op: opMap.JMP_IF_FALSE[0], body: `const ${vTgt}=${vR16}();if(!${vSt}.pop())${vPc}=${vTgt};break;` },
    { op: opMap.JMP_IF_TRUE[0], body: `const ${vTgt}=${vR16}();if(${vSt}.pop())${vPc}=${vTgt};break;` },
    {
      op: opMap.JMP_IF_NOT_NULLISH[0],
      body: `const ${vTgt}=${vR16}();const ${vVal}=${vSt}.pop();if(${vVal}!==null&&${vVal}!==undefined)${vPc}=${vTgt};break;`,
    },
    { op: opMap.PUSH_TRY[0], body: `${vTs}.push([${vR16}(),${vSt}.length]);break;` },
    { op: opMap.POP_TRY[0], body: `${vTs}.pop();break;` },
    { op: opMap.THROW[0], body: `throw ${vSt}.pop();` },
    { op: opMap.RETURN[0], body: `return ${vSt}.pop();` },

    // Fused composite super-opcode handlers (anti-VMSpec)
    {
      op: opMap.LOAD_LOCAL_BIN_CONST[0],
      body: `const ${vSlot}=${vR16}();const ${vSub}=${vBc}[${vPc}++];const ${vSlot2}=${vR16}();${vSt}[${vSt}.length]=${vEvalBin}(${vSub},${vLoc}[${vSlot}],${vCs}[${vSlot2}]);break;`,
    },
    {
      op: opMap.LOAD_LOCAL_BIN_LOCAL[0],
      body: `const ${vSlot}=${vR16}();const ${vSub}=${vBc}[${vPc}++];const ${vSlot2}=${vR16}();${vSt}.push(${vEvalBin}(${vSub},${vLoc}[${vSlot}],${vLoc}[${vSlot2}]));break;`,
    },
    {
      op: opMap.INC_LOCAL[0],
      body: `const ${vSlot}=${vR16}();const ${vSub}=${vBc}[${vPc}++];${vLoc}[${vSlot}]=${vSub}===1?${vLoc}[${vSlot}]+1:${vLoc}[${vSlot}]-1;break;`,
    },
    {
      op: opMap.STORE_LOCAL_POP[0],
      body: `${vLoc}[${vR16}()]=${vSt}.pop();break;`,
    },
    {
      op: opMap.LOAD_LOCAL_JMP_FALSE[0],
      body: `const ${vSlot}=${vR16}();const ${vTgt}=${vR16}();if(!${vLoc}[${vSlot}])${vPc}=${vTgt};break;`,
    },

    // Polymorphic duplicated alias handlers (structurally distinct AST bodies)
    {
      op: opMap.PUSH_CONST[1],
      body: `const ${vSlot}=${vR16}();${vSt}[${vSt}.length]=${vCs}[${vSlot}];break;`,
    },
    {
      op: opMap.LOAD_LOCAL[1],
      body: `const ${vSlot}=${vR16}();${vSt}[${vSt}.length]=${vLoc}[${vSlot}];break;`,
    },
    {
      op: opMap.STORE_LOCAL[1],
      body: `const ${vSlot}=${vR16}();const ${vVal}=${vSt}.pop();${vSt}.push(${vVal});${vLoc}[${vSlot}]=${vVal};break;`,
    },
    {
      op: opMap.BIN_OP[1],
      body: `const ${vB}=${vSt}.pop();const ${vSub}=${vBc}[${vPc}++];const ${vA}=${vSt}.pop();${vSt}[${vSt}.length]=${vEvalBin}(${vSub},${vA},${vB});break;`,
    },
    {
      op: opMap.JMP[1],
      body: `const ${vTgt}=${vR16}();${vPc}=${vTgt}|0;break;`,
    },
    {
      op: opMap.JMP_IF_FALSE[1],
      body: `const ${vTgt}=${vR16}();const ${vVal}=${vSt}.pop();${vPc}=${vVal}?${vPc}:${vTgt};break;`,
    },
    {
      op: opMap.GET_PROP[1],
      body: `const ${vKey}=${vSt}.pop();const ${vObj}=${vSt}.pop();${vSt}[${vSt}.length]=${vObj}[${vKey}];break;`,
    },
    {
      op: opMap.CALL[1],
      body: `const ${vN}=${vR16}();const ${vArr}=${vSt}.splice(${vSt}.length-${vN},${vN});const ${vFn}=${vSt}.pop();${vSt}.push(${vFn}.apply(void 0,${vArr}));break;`,
    },
    {
      op: opMap.CALL_METHOD[1],
      body: `const ${vN}=${vR16}();const ${vArr}=${vSt}.splice(${vSt}.length-${vN},${vN});const ${vKey}=${vSt}.pop();const ${vObj}=${vSt}.pop();${vSt}[${vSt}.length]=${vObj}[${vKey}].apply(${vObj},${vArr});break;`,
    },
  ];

  const shuffledCases = prng
    .shuffle(cases)
    .map((c) => `case ${c.op}:{${c.body}}`)
    .join("");

  // Mask Seeded Integrity Hash constants with a random build XOR mask
  const hMask = (prng.nextUint32() | 1) >>> 0;
  const hInitMasked = (enc.hashInit ^ hMask) >>> 0;
  const hPrimeMasked = (enc.hashPrime ^ hMask) >>> 0;

  let code: string;

  if (wasmOpts) {
    const vWBuf = prng.ident("_0x");
    const vInst = prng.ident("_0x");
    const vUnmask = prng.ident("_0x");
    const outerHMask = (prng.nextUint32() | 1) >>> 0;
    const outerHInitMasked = (wasmOpts.outerHashInit ^ outerHMask) >>> 0;
    const outerHPrimeMasked = (wasmOpts.outerHashPrime ^ outerHMask) >>> 0;

    const wasmBootstrap = `
      var ${wasmOpts.wasmCacheIdent};
      function ${wasmOpts.wasmInitIdent}() {
        if (${wasmOpts.wasmCacheIdent}) return ${wasmOpts.wasmCacheIdent};
        const ${vPl} = ${JSON.stringify(wasmOpts.maskedWasmB64)};
        let ${vRaw};
        if (typeof Buffer !== "undefined") {
          ${vRaw} = Buffer.from(${vPl}, ${strB64});
        } else {
          const ${vBin} = atob(${vPl});
          ${vRaw} = new Uint8Array(${vBin}.length);
          for (let ${vI} = 0; ${vI} < ${vBin}.length; ${vI}++) ${vRaw}[${vI}] = ${vBin}.charCodeAt(${vI});
        }
        const ${vEnvMix} = (((typeof Object.freeze === "function" ? ${enc.envMixA} : 0) ^ (Math.imul(${enc.envMixB}, ${enc.envMixC}) & 255) ^ (Array.prototype.push.length << 4) ^ (typeof Uint8Array === "function" ? ${enc.envMixD} : 0)) & 255);
        const ${vExp} = (((${vRaw}[0] << 24) | (${vRaw}[1] << 16) | (${vRaw}[2] << 8) | ${vRaw}[3]) >>> 0);
        const ${vWBuf} = new Uint8Array(${vRaw}.length - 4);
        for (let ${vI} = 0; ${vI} < ${vWBuf}.length; ${vI}++) {
          ${vWBuf}[${vI}] = (${vRaw}[${vI} + 4] ^ ((${wasmOpts.outerMaskInit} + Math.imul(${vI}, ${wasmOpts.outerMaskStride})) ^ ${vEnvMix})) & 255;
        }
        let ${vHash} = (${outerHInitMasked} ^ ${outerHMask}) >>> 0;
        const ${vN} = (${outerHPrimeMasked} ^ ${outerHMask}) >>> 0;
        for (let ${vI} = 0; ${vI} < ${vWBuf}.length; ${vI}++) {
          ${vHash} ^= ${vWBuf}[${vI}];
          ${vHash} = Math.imul(${vHash}, ${vN});
        }
        if ((${vHash} >>> 0) !== ${vExp}) {
          throw new Error(${strChk});
        }
        const ${vInst} = new WebAssembly.Instance(new WebAssembly.Module(${vWBuf})).exports;
        if (!${vInst}.${wasmOpts.unlockExport}(${vEnvMix})) {
          throw new Error(${strChk});
        }
        ${wasmOpts.wasmCacheIdent} = ${vInst};
        return ${vInst};
      }
    `;

    const vmDispatch = wasmOpts.hasVmFunctions
      ? `
      var ${vmCacheIdent};
      function ${vmIdent}(${pTok}, ${pEnv}, ${pArgs}) {
        if (!${vmCacheIdent}) {
          const ${vInst} = ${wasmOpts.wasmInitIdent}();
          const ${vBuf} = new Uint8Array(${vInst}.${wasmOpts.memExport}.buffer, 0, ${wasmOpts.plainLen});
          let ${vPos} = 4;
          const ${vU16} = () => { const ${vVal} = (${vBuf}[${vPos}] << 8) | ${vBuf}[${vPos} + 1]; ${vPos} += 2; return ${vVal}; };
          const ${vFc} = ${vU16}();
          const ${vTbl} = Object.create(null);
          for (let ${vI} = 0; ${vI} < ${vFc}; ${vI}++) {
            const ${vFt} = ${vU16}();
            const ${vEp} = ${vU16}();
            const ${vNl} = ${vU16}();
            ${vTbl}[${vFt}] = [${vEp}, ${vNl}];
          }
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
          ${vmCacheIdent} = [${vTbl}, ${vCs}, ${vBc}, ${vInst}.${wasmOpts.unmaskExport}];
        }
        const ${vMeta} = ${vmCacheIdent}[0][${pTok}];
        if (!${vMeta}) {
          throw new Error(${strOp});
        }
        const ${vCs} = ${vmCacheIdent}[1];
        const ${vBc} = ${vmCacheIdent}[2];
        const ${vUnmask} = ${vmCacheIdent}[3];
        const ${vNl} = ${vMeta}[1];
        const ${vLoc} = new Array(${vNl});
        for (let ${vI} = 0; ${vI} < ${pArgs}.length && ${vI} < ${vNl}; ${vI}++) ${vLoc}[${vI}] = ${pArgs}[${vI}];
        const ${vSt} = [];
        const ${vTs} = [];
        let ${vPc} = ${vMeta}[0];
        const ${vR16} = () => { const ${vVal} = (${vBc}[${vPc}] << 8) | ${vBc}[${vPc} + 1]; ${vPc} += 2; return ${vVal}; };
        const ${vEvalBin} = (${vSub}, ${vA}, ${vB}) => { let ${vRes}; switch (${vSub}) { ${shuffledBinCases} } return ${vRes}; };
        while (${vPc} < ${vBc}.length) {
          try {
            const ${vOp} = ${vUnmask}(${vBc}[${vPc}], ${vPc});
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
      `
      : "";

    code = wasmBootstrap + vmDispatch;
  } else {
    code = `
    var ${vmCacheIdent};
    function ${vmIdent}(${pTok}, ${pEnv}, ${pArgs}) {
      if (!${vmCacheIdent}) {
        const ${vPl} = ${JSON.stringify(unifiedPayloadB64)};
        let ${vRaw};
        if (typeof Buffer !== "undefined") {
          ${vRaw} = Buffer.from(${vPl}, ${strB64});
        } else {
          const ${vBin} = atob(${vPl});
          ${vRaw} = new Uint8Array(${vBin}.length);
          for (let ${vI} = 0; ${vI} < ${vBin}.length; ${vI}++) ${vRaw}[${vI}] = ${vBin}.charCodeAt(${vI});
        }
        const ${vEnvMix} = (((typeof Object.freeze === "function" ? ${enc.envMixA} : 0) ^ (Math.imul(${enc.envMixB}, ${enc.envMixC}) & 255) ^ (Array.prototype.push.length << 4) ^ (typeof Uint8Array === "function" ? ${enc.envMixD} : 0)) & 255);
        const ${vInit} = (${vRaw}[0] ^ ${enc.hdrMask0} ^ ${vEnvMix}) & 255;
        const ${vStride} = (${vRaw}[1] ^ ${enc.hdrMask1} ^ ((${vEnvMix} >>> 1) & 255)) & 255;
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
        const ${vFc} = ${vU16}();
        const ${vTbl} = Object.create(null);
        for (let ${vI} = 0; ${vI} < ${vFc}; ${vI}++) {
          const ${vFt} = ${vU16}();
          const ${vEp} = ${vU16}();
          const ${vNl} = ${vU16}();
          ${vTbl}[${vFt}] = [${vEp}, ${vNl}];
        }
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
        ${vmCacheIdent} = [${vTbl}, ${vCs}, ${vBc}];
      }
      const ${vMeta} = ${vmCacheIdent}[0][${pTok}];
      if (!${vMeta}) {
        throw new Error(${strOp});
      }
      const ${vCs} = ${vmCacheIdent}[1];
      const ${vBc} = ${vmCacheIdent}[2];
      const ${vNl} = ${vMeta}[1];
      const ${vLoc} = new Array(${vNl});
      for (let ${vI} = 0; ${vI} < ${pArgs}.length && ${vI} < ${vNl}; ${vI}++) ${vLoc}[${vI}] = ${pArgs}[${vI}];
      const ${vSt} = [];
      const ${vTs} = [];
      let ${vPc} = ${vMeta}[0];
      const ${vR16} = () => { const ${vVal} = (${vBc}[${vPc}] << 8) | ${vBc}[${vPc} + 1]; ${vPc} += 2; return ${vVal}; };
      const ${vEvalBin} = (${vSub}, ${vA}, ${vB}) => { let ${vRes}; switch (${vSub}) { ${shuffledBinCases} } return ${vRes}; };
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
  }

  // Self-obfuscate the VM interpreter itself with polymorphic MBA constants + opaque predicates
  const vmAst = parse(code, { sourceType: "module" });
  const vmTierMap: TierMap = { fileTier: "standard", nodeTiers: new WeakMap() };
  const vmProtected = new Set<string>();
  runMbaConstantsPass(vmAst, vmTierMap, prng, vmProtected, new Set(["standard"]), mbaTemplates, tuning);
  runOpaquePredicatesPass(vmAst, vmTierMap, prng, vmProtected, new Set(["standard"]), undefined, tuning);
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
  targetTiers: ReadonlySet<Tier>,
  mbaTemplates: readonly MbaTemplate[] = [],
  tuning: PassTuning = DEFAULT_PASS_TUNING,
  vmBackend: VmBackend = "wasm"
): VmPassResult {
  if (targetTiers.size === 0) {
    return {
      virtualizedFunctions: 0,
      fallbackNodes: new WeakSet<t.Node>(),
      symbols: [],
      warnings: [],
    };
  }

  // Allocate unique opcode bytes across 1..254 for base + super-opcodes + duplicated aliases
  const bytePool = prng.shuffle(Array.from({ length: 254 }, (_, i) => i + 1));
  let poolCursor = 0;
  const opMap = {} as Record<OpName, number[]>;
  for (const name of LOGICAL_OPCODES) {
    if (ALIASED_OPCODE_SET.has(name)) {
      opMap[name] = [bytePool[poolCursor++], bytePool[poolCursor++]];
    } else {
      opMap[name] = [bytePool[poolCursor++]];
    }
  }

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
    envMixA: prng.int(19, 121),
    envMixB: prng.int(3, 13),
    envMixC: prng.int(5, 19),
    envMixD: prng.int(17, 113),
    hashInit: (prng.nextUint32() | 1) >>> 0,
    hashPrime: (prng.nextUint32() | 1) >>> 0,
  };

  const vmIdent = prng.ident("_$vm");
  const vmCacheIdent = prng.ident("_$vc");
  const symbols: SymbolEntry[] = [];
  const warnings: string[] = [];
  const fallbackNodes = new WeakSet<t.Node>();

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

  const envMixValue = computeEnvMix(enc);
  const keyMul64 =
    ((BigInt(prng.nextUint32()) << 32n) | BigInt(prng.nextUint32())) | 1n;
  const keyXor64 =
    (BigInt(prng.nextUint32()) << 32n) | BigInt(prng.nextUint32());
  const wasmKey64 = deriveWasmKey64(envMixValue, keyMul64, keyXor64);

  const directWasmItems: Array<{
    path: NodePath<t.Function>;
    fnName: string;
    compiledWasm: CompiledWasmFunction;
  }> = [];
  const usedWasmExports = new Set<string>();
  const allocWasmExport = (): string => {
    const alpha = "abcdefghijklmnopqrstuvwxyz";
    while (true) {
      const name =
        alpha[prng.int(0, alpha.length - 1)] +
        alpha[prng.int(0, alpha.length - 1)];
      if (!usedWasmExports.has(name)) {
        usedWasmExports.add(name);
        return name;
      }
    }
  };

  const compiledItems: Array<{
    path: NodePath<t.Function>;
    fnName: string;
    fnToken: number;
    compiled: CompiledFunction;
  }> = [];
  const usedTokens = new Set<number>();

  for (const { path, fnName } of candidates) {
    // When vm_backend === "wasm", try direct compilation to obfuscated WebAssembly first
    // for pure-numeric critical functions (zero JS VM overhead + masked i64->f64 constants).
    if (vmBackend === "wasm") {
      const expName = allocWasmExport();
      const direct = tryCompileDirectWasmFunction(path, expName, wasmKey64, prng);
      if (direct) {
        directWasmItems.push({ path, fnName, compiledWasm: direct });
        continue;
      }
    }

    const compiler = new FunctionCompiler(enc, prng, fnName);
    let compiled: CompiledFunction;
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

    let fnToken = prng.int(0x1000, 0xfeff);
    while (usedTokens.has(fnToken)) {
      fnToken = prng.int(0x1000, 0xfeff);
    }
    usedTokens.add(fnToken);

    compiledItems.push({ path, fnName, fnToken, compiled });
  }

  let totalProtected = 0;

  if (compiledItems.length > 0 || directWasmItems.length > 0) {
    const xorInit = prng.int(17, 241);
    const stride = prng.int(3, 47) | 1;
    const encryptedContainerBytes = buildAndEncryptUnifiedContainerBytes(
      compiledItems.map(({ fnToken, compiled }) => ({ fnToken, compiled })),
      xorInit,
      stride,
      enc,
      prng,
      tuning.vm_padding_max
    );

    let useWasm = false;
    let wasmOpts: WasmRuntimeOptions | null = null;
    const wasmInitIdent = prng.ident("_$wi");
    const wasmCacheIdent = prng.ident("_$wc");

    if (vmBackend === "wasm") {
      const builtWasm = buildObfuscatedWasmModule(
        {
          encryptedContainer: encryptedContainerBytes,
          envMixValue,
          hdrMask0: enc.hdrMask0,
          hdrMask1: enc.hdrMask1,
          hashInit: enc.hashInit,
          hashPrime: enc.hashPrime,
          opMaskInit: enc.opMaskInit,
          opMaskStride: enc.opMaskStride,
          keyMul64,
          keyXor64,
        },
        directWasmItems.map((d) => d.compiledWasm),
        prng
      );

      // Stay strictly below Chromium's 4096-byte synchronous main-thread WebAssembly.Module limit
      if (builtWasm.wasmBytes.length <= 3800) {
        const outerMaskInit = prng.int(17, 241);
        const outerMaskStride = prng.int(3, 61) | 1;
        const outerHashInit = (prng.nextUint32() | 1) >>> 0;
        const outerHashPrime = (prng.nextUint32() | 1) >>> 0;
        const outerHash = computeSeededHash(builtWasm.wasmBytes, outerHashInit, outerHashPrime);

        const framed = new Uint8Array(4 + builtWasm.wasmBytes.length);
        framed[0] = (outerHash >>> 24) & 0xff;
        framed[1] = (outerHash >>> 16) & 0xff;
        framed[2] = (outerHash >>> 8) & 0xff;
        framed[3] = outerHash & 0xff;
        for (let i = 0; i < builtWasm.wasmBytes.length; i++) {
          framed[4 + i] =
            (builtWasm.wasmBytes[i] ^
              ((outerMaskInit + Math.imul(i, outerMaskStride)) ^ envMixValue)) &
            0xff;
        }

        useWasm = true;
        wasmOpts = {
          wasmInitIdent,
          wasmCacheIdent,
          maskedWasmB64: Buffer.from(framed).toString("base64"),
          outerMaskInit,
          outerMaskStride,
          outerHashInit,
          outerHashPrime,
          memExport: builtWasm.memExport,
          unlockExport: builtWasm.unlockExport,
          unmaskExport: builtWasm.unmaskExport,
          plainLen: encryptedContainerBytes.length - 2,
          hasVmFunctions: compiledItems.length > 0,
        };
      } else {
        // Oversized WASM module (> 3.8 KB): transparently recompile direct items into pure-JS VM
        for (const item of directWasmItems) {
          const compiler = new FunctionCompiler(enc, prng, item.fnName);
          const compiled = compiler.compile(item.path);
          let fnToken = prng.int(0x1000, 0xfeff);
          while (usedTokens.has(fnToken)) {
            fnToken = prng.int(0x1000, 0xfeff);
          }
          usedTokens.add(fnToken);
          compiledItems.push({ path: item.path, fnName: item.fnName, fnToken, compiled });
        }
        directWasmItems.length = 0;
      }
    }

    // Rewrite direct-compiled WASM functions: return _$wi().<exportName>(p0, p1, ...)
    if (useWasm && directWasmItems.length > 0) {
      for (const { path, fnName, compiledWasm } of directWasmItems) {
        const argIdents: t.Identifier[] = [];
        const newParams: t.Identifier[] = [];
        for (let i = 0; i < path.node.params.length; i++) {
          const pName = prng.ident("_0x");
          argIdents.push(t.identifier(pName));
          newParams.push(t.identifier(pName));
        }
        path.node.params = newParams;

        const callWasm = t.callExpression(
          t.memberExpression(
            t.callExpression(t.identifier(wasmInitIdent), []),
            t.identifier(compiledWasm.exportName)
          ),
          argIdents
        );
        path.node.body = t.blockStatement([t.returnStatement(callWasm)]);

        symbols.push({
          original: fnName,
          obfuscated: `${wasmInitIdent}.${compiledWasm.exportName}`,
          file: filename,
          kind: "wasm_function",
          tier: "critical",
        });
        totalProtected++;
      }
    }

    // Rewrite unified VM functions: return _$vm(fnToken, envArray, argIdents)
    for (const { path, fnName, fnToken, compiled } of compiledItems) {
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

      const callVm = t.callExpression(t.identifier(vmIdent), [
        t.numericLiteral(fnToken),
        envArray,
        t.arrayExpression(argIdents),
      ]);

      path.node.body = t.blockStatement([t.returnStatement(callVm)]);

      symbols.push({
        original: fnName,
        obfuscated: `${vmIdent}#${fnToken.toString(16)}`,
        file: filename,
        kind: "vm_function",
        tier: "critical",
      });
      totalProtected++;
    }

    const fallbackPayloadB64 = useWasm
      ? ""
      : Buffer.from(
          buildAndEncryptUnifiedContainerBytes(
            compiledItems.map(({ fnToken, compiled }) => ({ fnToken, compiled })),
            xorInit,
            stride,
            enc,
            prng,
            tuning.vm_padding_max
          )
        ).toString("base64");

    protectedIds.add(vmIdent);
    protectedIds.add(vmCacheIdent);
    if (useWasm) {
      protectedIds.add(wasmInitIdent);
      protectedIds.add(wasmCacheIdent);
    }

    const vmRuntime = buildVmInterpreterAst(
      vmIdent,
      vmCacheIdent,
      fallbackPayloadB64,
      enc,
      prng,
      protectedIds,
      mbaTemplates,
      tuning,
      wasmOpts
    );
    insertRuntimeStatements(ast, vmRuntime, tierMap);
  }

  return {
    virtualizedFunctions: totalProtected,
    fallbackNodes,
    symbols,
    warnings,
  };
}
