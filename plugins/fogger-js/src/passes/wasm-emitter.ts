import type { NodePath } from "@babel/traverse";
import * as t from "@babel/types";
import type { SeededPrng } from "../prng.js";

// WebAssembly binary format constants (WASM 1.0 + saturating trunc)
const WASM_MAGIC_VERSION = [0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00];

const SEC_TYPE = 1;
const SEC_FUNCTION = 3;
const SEC_MEMORY = 5;
const SEC_GLOBAL = 6;
const SEC_EXPORT = 7;
const SEC_CODE = 10;
const SEC_DATA = 11;

const VAL_I32 = 0x7f;
const VAL_I64 = 0x7e;
const VAL_F64 = 0x7c;
const BLOCK_VOID = 0x40;

const OP_UNREACHABLE = 0x00;
const OP_BLOCK = 0x02;
const OP_LOOP = 0x03;
const OP_IF = 0x04;
const OP_ELSE = 0x05;
const OP_END = 0x0b;
const OP_BR = 0x0c;
const OP_BR_IF = 0x0d;
const OP_RETURN = 0x0f;
const OP_DROP = 0x1a;

const OP_LOCAL_GET = 0x20;
const OP_LOCAL_SET = 0x21;
const OP_LOCAL_TEE = 0x22;
const OP_GLOBAL_GET = 0x23;
const OP_GLOBAL_SET = 0x24;

const OP_I32_LOAD8_U = 0x2d;
const OP_I32_STORE8 = 0x3a;

const OP_I32_CONST = 0x41;
const OP_I64_CONST = 0x42;

const OP_I32_EQZ = 0x45;
const OP_I32_NE = 0x47;
const OP_I32_GE_U = 0x4f;

const OP_F64_EQ = 0x61;
const OP_F64_NE = 0x62;
const OP_F64_LT = 0x63;
const OP_F64_GT = 0x64;
const OP_F64_LE = 0x65;
const OP_F64_GE = 0x66;

const OP_I32_ADD = 0x6a;
const OP_I32_MUL = 0x6c;
const OP_I32_AND = 0x71;
const OP_I32_OR = 0x72;
const OP_I32_XOR = 0x73;
const OP_I32_SHL = 0x74;
const OP_I32_SHR_S = 0x75;
const OP_I32_SHR_U = 0x76;

const OP_I64_MUL = 0x7e;
const OP_I64_XOR = 0x85;
const OP_I64_ROTL = 0x89;

const OP_F64_ABS = 0x99;
const OP_F64_NEG = 0x9a;
const OP_F64_CEIL = 0x9b;
const OP_F64_FLOOR = 0x9c;
const OP_F64_TRUNC = 0x9d;
const OP_F64_SQRT = 0x9f;
const OP_F64_ADD = 0xa0;
const OP_F64_SUB = 0xa1;
const OP_F64_MUL = 0xa2;
const OP_F64_DIV = 0xa3;
const OP_F64_MIN = 0xa4;
const OP_F64_MAX = 0xa5;

const OP_I32_WRAP_I64 = 0xa7;
const OP_I64_EXTEND_I32_U = 0xad;
const OP_F64_CONVERT_I32_S = 0xb7;
const OP_F64_CONVERT_I32_U = 0xb8;
const OP_F64_REINTERPRET_I64 = 0xbf;
const OP_TRUNC_SAT_PREFIX = 0xfc;
const OP_I64_TRUNC_SAT_F64_S = 0x06;

const MASK64 = 0xffffffffffffffffn;

function encodeU32(value: number): number[] {
  let v = value >>> 0;
  const out: number[] = [];
  do {
    let byte = v & 0x7f;
    v >>>= 7;
    if (v !== 0) byte |= 0x80;
    out.push(byte);
  } while (v !== 0);
  return out;
}

function encodeI32(value: number): number[] {
  let v = value | 0;
  const out: number[] = [];
  while (true) {
    const byte = v & 0x7f;
    v >>= 7;
    const done =
      (v === 0 && (byte & 0x40) === 0) || (v === -1 && (byte & 0x40) !== 0);
    if (done) {
      out.push(byte);
      break;
    }
    out.push(byte | 0x80);
  }
  return out;
}

function encodeI64(value: bigint): number[] {
  let v = BigInt.asIntN(64, value);
  const out: number[] = [];
  while (true) {
    const byte = Number(v & 0x7fn);
    v >>= 7n;
    const done =
      (v === 0n && (byte & 0x40) === 0) || (v === -1n && (byte & 0x40) !== 0);
    if (done) {
      out.push(byte);
      break;
    }
    out.push(byte | 0x80);
  }
  return out;
}

function encodeName(name: string): number[] {
  const bytes = Array.from(Buffer.from(name, "utf8"));
  return [...encodeU32(bytes.length), ...bytes];
}

function encodeVec(items: number[][]): number[] {
  const out = encodeU32(items.length);
  for (const item of items) {
    for (let i = 0; i < item.length; i++) out.push(item[i]);
  }
  return out;
}

function encodeSection(id: number, content: number[]): number[] {
  return [id, ...encodeU32(content.length), ...content];
}

function rotr64(val: bigint, shift: number): bigint {
  const s = BigInt(shift & 63);
  if (s === 0n) return val & MASK64;
  return (((val & MASK64) >> s) | ((val & MASK64) << (64n - s))) & MASK64;
}

function f64ToBits64(v: number): bigint {
  const buf = new ArrayBuffer(8);
  const dv = new DataView(buf);
  dv.setFloat64(0, v, true);
  return dv.getBigUint64(0, true);
}

export interface WasmKernelConfig {
  encryptedContainer: Uint8Array;
  envMixValue: number;
  hdrMask0: number;
  hdrMask1: number;
  hashInit: number;
  hashPrime: number;
  opMaskInit: number;
  opMaskStride: number;
  keyMul64: bigint;
  keyXor64: bigint;
}

export interface CompiledWasmFunction {
  exportName: string;
  paramCount: number;
  extraF64Locals: number;
  bodyBytes: number[];
}

export function deriveWasmKey64(
  envMixValue: number,
  keyMul64: bigint,
  keyXor64: bigint
): bigint {
  return (((BigInt(envMixValue >>> 0) * keyMul64) & MASK64) ^ keyXor64) & MASK64;
}

/**
 * Attempts to compile a pure-numeric `critical` JS function directly into obfuscated
 * WebAssembly (`(param f64)* -> f64`) with XOR+rotl masked `i64 -> f64.reinterpret_i64`
 * constants and runtime unlock guards. Returns `null` if the function uses strings,
 * arrays, objects, closures, or non-Math calls (so it falls through to the WASM-backed VM).
 */
export function tryCompileDirectWasmFunction(
  fnPath: NodePath<t.Function>,
  exportName: string,
  key64: bigint,
  prng: SeededPrng
): CompiledWasmFunction | null {
  const fn = fnPath.node;
  if (fn.async || fn.generator) return null;
  if (!t.isBlockStatement(fn.body)) return null;

  const locals = new Map<string, number>();
  for (const param of fn.params) {
    if (!t.isIdentifier(param)) return null;
    if (locals.has(param.name)) return null;
    locals.set(param.name, locals.size);
  }
  const paramCount = locals.size;

  // Pre-collect simple local variable declarations; bail on shadowing/destructuring/unsupported stmts
  let supported = true;
  const collectLocals = (node: t.Node | null | undefined): void => {
    if (!node || !supported) return;
    if (t.isVariableDeclaration(node)) {
      for (const decl of node.declarations) {
        if (!t.isIdentifier(decl.id)) {
          supported = false;
          return;
        }
        if (!locals.has(decl.id.name)) {
          locals.set(decl.id.name, locals.size);
        }
      }
      return;
    }
    if (t.isBlockStatement(node)) {
      node.body.forEach(collectLocals);
    } else if (t.isIfStatement(node)) {
      collectLocals(node.consequent);
      collectLocals(node.alternate);
    } else if (t.isWhileStatement(node)) {
      collectLocals(node.body);
    } else if (t.isForStatement(node)) {
      collectLocals(node.init);
      collectLocals(node.body);
    } else if (
      t.isReturnStatement(node) ||
      t.isExpressionStatement(node) ||
      t.isEmptyStatement(node)
    ) {
      return;
    } else {
      supported = false;
    }
  };
  collectLocals(fn.body);
  if (!supported) return null;

  // Reserve two scratch f64 locals for short-circuit logical ops, truthiness, and modulo (%)
  const tmpSlot = locals.size;
  const tmpSlot2 = locals.size + 1;
  const extraF64Locals = locals.size - paramCount + 2;

  const out: number[] = [];

  const emitObfF64 = (val: number): void => {
    const bits = f64ToBits64(val);
    const rot = prng.int(1, 63);
    const masked = rotr64(bits ^ key64, rot);
    out.push(
      OP_I64_CONST,
      ...encodeI64(masked),
      OP_I64_CONST,
      ...encodeI64(BigInt(rot)),
      OP_I64_ROTL,
      OP_GLOBAL_GET,
      ...encodeU32(1),
      OP_I64_XOR,
      OP_F64_REINTERPRET_I64
    );
  };

  // Entry lock guard: cannot invoke until WASM unlock() passes integrity verification
  out.push(
    OP_GLOBAL_GET,
    ...encodeU32(0),
    OP_I32_EQZ,
    OP_IF,
    BLOCK_VOID,
    OP_UNREACHABLE,
    OP_END
  );

  const emitToI32 = (): void => {
    // Exact JS ToInt32 semantics (mod 2^32) for all 53-bit safe integers via i64 -> wrap
    out.push(OP_TRUNC_SAT_PREFIX, OP_I64_TRUNC_SAT_F64_S, OP_I32_WRAP_I64);
  };

  const compileBool = (expr: t.Expression): boolean => {
    if (t.isParenthesizedExpression(expr) || t.isTSAsExpression(expr) || t.isTSNonNullExpression(expr)) {
      return compileBool(expr.expression);
    }
    if (t.isBooleanLiteral(expr)) {
      out.push(OP_I32_CONST, ...encodeI32(expr.value ? 1 : 0));
      return true;
    }
    if (t.isUnaryExpression(expr) && expr.operator === "!") {
      if (!compileBool(expr.argument)) return false;
      out.push(OP_I32_EQZ);
      return true;
    }
    if (t.isBinaryExpression(expr)) {
      const cmpOp =
        expr.operator === "<"
          ? OP_F64_LT
          : expr.operator === "<="
            ? OP_F64_LE
            : expr.operator === ">"
              ? OP_F64_GT
              : expr.operator === ">="
                ? OP_F64_GE
                : expr.operator === "===" || expr.operator === "=="
                  ? OP_F64_EQ
                  : expr.operator === "!==" || expr.operator === "!="
                    ? OP_F64_NE
                    : null;
      if (cmpOp !== null) {
        if (!t.isExpression(expr.left) || !t.isExpression(expr.right)) return false;
        if (!compileF64(expr.left) || !compileF64(expr.right)) return false;
        out.push(cmpOp);
        return true;
      }
    }
    if (t.isLogicalExpression(expr) && (expr.operator === "&&" || expr.operator === "||")) {
      if (!compileBool(expr.left)) return false;
      out.push(OP_IF, VAL_I32);
      if (expr.operator === "&&") {
        if (!compileBool(expr.right)) return false;
        out.push(OP_ELSE, OP_I32_CONST, ...encodeI32(0), OP_END);
      } else {
        out.push(OP_I32_CONST, ...encodeI32(1), OP_ELSE);
        if (!compileBool(expr.right)) return false;
        out.push(OP_END);
      }
      return true;
    }

    // General JS truthiness for f64: (v == v) & (v != 0.0)
    if (!compileF64(expr)) return false;
    out.push(
      OP_LOCAL_TEE,
      ...encodeU32(tmpSlot),
      OP_LOCAL_GET,
      ...encodeU32(tmpSlot),
      OP_F64_EQ,
      OP_LOCAL_GET,
      ...encodeU32(tmpSlot)
    );
    emitObfF64(0);
    out.push(OP_F64_NE, OP_I32_AND);
    return true;
  };

  const compileF64 = (expr: t.Expression): boolean => {
    if (t.isParenthesizedExpression(expr) || t.isTSAsExpression(expr) || t.isTSNonNullExpression(expr)) {
      return compileF64(expr.expression);
    }
    if (t.isNumericLiteral(expr)) {
      emitObfF64(expr.value);
      return true;
    }
    if (t.isBooleanLiteral(expr)) {
      emitObfF64(expr.value ? 1 : 0);
      return true;
    }
    if (t.isIdentifier(expr)) {
      const slot = locals.get(expr.name);
      if (slot === undefined) return false;
      out.push(OP_LOCAL_GET, ...encodeU32(slot));
      return true;
    }
    if (t.isUnaryExpression(expr)) {
      if (expr.operator === "-") {
        if (!compileF64(expr.argument)) return false;
        out.push(OP_F64_NEG);
        return true;
      }
      if (expr.operator === "+") {
        return compileF64(expr.argument);
      }
      if (expr.operator === "!") {
        if (!compileBool(expr.argument)) return false;
        out.push(OP_I32_EQZ, OP_F64_CONVERT_I32_S);
        return true;
      }
      if (expr.operator === "~") {
        if (!compileF64(expr.argument)) return false;
        emitToI32();
        out.push(OP_I32_CONST, ...encodeI32(-1), OP_I32_XOR, OP_F64_CONVERT_I32_S);
        return true;
      }
      return false;
    }
    if (t.isBinaryExpression(expr)) {
      if (!t.isExpression(expr.left) || !t.isExpression(expr.right)) return false;
      const f64Op =
        expr.operator === "+"
          ? OP_F64_ADD
          : expr.operator === "-"
            ? OP_F64_SUB
            : expr.operator === "*"
              ? OP_F64_MUL
              : expr.operator === "/"
                ? OP_F64_DIV
                : null;
      if (f64Op !== null) {
        if (!compileF64(expr.left) || !compileF64(expr.right)) return false;
        out.push(f64Op);
        return true;
      }
      if (expr.operator === "%") {
        // Exact JS IEEE-754 remainder: a - trunc(a / b) * b
        if (!compileF64(expr.left)) return false;
        out.push(OP_LOCAL_SET, ...encodeU32(tmpSlot));
        if (!compileF64(expr.right)) return false;
        out.push(
          OP_LOCAL_SET,
          ...encodeU32(tmpSlot2),
          OP_LOCAL_GET,
          ...encodeU32(tmpSlot),
          OP_LOCAL_GET,
          ...encodeU32(tmpSlot),
          OP_LOCAL_GET,
          ...encodeU32(tmpSlot2),
          OP_F64_DIV,
          OP_F64_TRUNC,
          OP_LOCAL_GET,
          ...encodeU32(tmpSlot2),
          OP_F64_MUL,
          OP_F64_SUB
        );
        return true;
      }
      const cmpOp =
        expr.operator === "<"
          ? OP_F64_LT
          : expr.operator === "<="
            ? OP_F64_LE
            : expr.operator === ">"
              ? OP_F64_GT
              : expr.operator === ">="
                ? OP_F64_GE
                : expr.operator === "===" || expr.operator === "=="
                  ? OP_F64_EQ
                  : expr.operator === "!==" || expr.operator === "!="
                    ? OP_F64_NE
                    : null;
      if (cmpOp !== null) {
        if (!compileF64(expr.left) || !compileF64(expr.right)) return false;
        out.push(cmpOp, OP_F64_CONVERT_I32_S);
        return true;
      }
      const bitOp =
        expr.operator === "|"
          ? OP_I32_OR
          : expr.operator === "&"
            ? OP_I32_AND
            : expr.operator === "^"
              ? OP_I32_XOR
              : expr.operator === "<<"
                ? OP_I32_SHL
                : expr.operator === ">>"
                  ? OP_I32_SHR_S
                  : expr.operator === ">>>"
                    ? OP_I32_SHR_U
                    : null;
      if (bitOp !== null) {
        if (!compileF64(expr.left)) return false;
        emitToI32();
        if (!compileF64(expr.right)) return false;
        emitToI32();
        out.push(bitOp, expr.operator === ">>>" ? OP_F64_CONVERT_I32_U : OP_F64_CONVERT_I32_S);
        return true;
      }
      return false;
    }
    if (t.isConditionalExpression(expr)) {
      if (!compileBool(expr.test)) return false;
      out.push(OP_IF, VAL_F64);
      if (!compileF64(expr.consequent)) return false;
      out.push(OP_ELSE);
      if (!compileF64(expr.alternate)) return false;
      out.push(OP_END);
      return true;
    }
    if (t.isLogicalExpression(expr) && (expr.operator === "&&" || expr.operator === "||")) {
      if (!compileF64(expr.left)) return false;
      out.push(
        OP_LOCAL_TEE,
        ...encodeU32(tmpSlot),
        OP_LOCAL_GET,
        ...encodeU32(tmpSlot),
        OP_F64_EQ,
        OP_LOCAL_GET,
        ...encodeU32(tmpSlot)
      );
      emitObfF64(0);
      out.push(OP_F64_NE, OP_I32_AND, OP_IF, VAL_F64);
      if (expr.operator === "&&") {
        if (!compileF64(expr.right)) return false;
        out.push(OP_ELSE, OP_LOCAL_GET, ...encodeU32(tmpSlot), OP_END);
      } else {
        out.push(OP_LOCAL_GET, ...encodeU32(tmpSlot), OP_ELSE);
        if (!compileF64(expr.right)) return false;
        out.push(OP_END);
      }
      return true;
    }
    if (t.isAssignmentExpression(expr) && t.isIdentifier(expr.left)) {
      const slot = locals.get(expr.left.name);
      if (slot === undefined) return false;
      if (expr.operator === "=") {
        if (!compileF64(expr.right)) return false;
      } else {
        const arith =
          expr.operator === "+="
            ? OP_F64_ADD
            : expr.operator === "-="
              ? OP_F64_SUB
              : expr.operator === "*="
                ? OP_F64_MUL
                : expr.operator === "/="
                  ? OP_F64_DIV
                  : null;
        if (arith === null) return false;
        out.push(OP_LOCAL_GET, ...encodeU32(slot));
        if (!compileF64(expr.right)) return false;
        out.push(arith);
      }
      out.push(OP_LOCAL_TEE, ...encodeU32(slot));
      return true;
    }
    if (t.isUpdateExpression(expr) && t.isIdentifier(expr.argument)) {
      const slot = locals.get(expr.argument.name);
      if (slot === undefined) return false;
      const op = expr.operator === "++" ? OP_F64_ADD : OP_F64_SUB;
      if (expr.prefix) {
        out.push(OP_LOCAL_GET, ...encodeU32(slot));
        emitObfF64(1);
        out.push(op, OP_LOCAL_TEE, ...encodeU32(slot));
      } else {
        out.push(OP_LOCAL_GET, ...encodeU32(slot), OP_LOCAL_TEE, ...encodeU32(tmpSlot));
        emitObfF64(1);
        out.push(op, OP_LOCAL_SET, ...encodeU32(slot), OP_LOCAL_GET, ...encodeU32(tmpSlot));
      }
      return true;
    }
    if (
      t.isCallExpression(expr) &&
      t.isMemberExpression(expr.callee) &&
      !expr.callee.computed &&
      t.isIdentifier(expr.callee.object, { name: "Math" }) &&
      t.isIdentifier(expr.callee.property)
    ) {
      const mName = expr.callee.property.name;
      const args = expr.arguments;
      if (args.length === 1 && t.isExpression(args[0])) {
        const unaryMath =
          mName === "floor"
            ? OP_F64_FLOOR
            : mName === "ceil"
              ? OP_F64_CEIL
              : mName === "trunc"
                ? OP_F64_TRUNC
                : mName === "abs"
                  ? OP_F64_ABS
                  : mName === "sqrt"
                    ? OP_F64_SQRT
                    : null;
        if (unaryMath !== null) {
          if (!compileF64(args[0])) return false;
          out.push(unaryMath);
          return true;
        }
      }
      if (args.length === 2 && t.isExpression(args[0]) && t.isExpression(args[1])) {
        if (mName === "min" || mName === "max") {
          if (!compileF64(args[0]) || !compileF64(args[1])) return false;
          out.push(mName === "min" ? OP_F64_MIN : OP_F64_MAX);
          return true;
        }
        if (mName === "imul") {
          if (!compileF64(args[0])) return false;
          emitToI32();
          if (!compileF64(args[1])) return false;
          emitToI32();
          out.push(OP_I32_MUL, OP_F64_CONVERT_I32_S);
          return true;
        }
      }
      return false;
    }
    return false;
  };

  const compileStmt = (stmt: t.Statement): boolean => {
    if (t.isEmptyStatement(stmt)) return true;
    if (t.isBlockStatement(stmt)) {
      for (const s of stmt.body) {
        if (!compileStmt(s)) return false;
      }
      return true;
    }
    if (t.isVariableDeclaration(stmt)) {
      for (const decl of stmt.declarations) {
        if (!t.isIdentifier(decl.id)) return false;
        const slot = locals.get(decl.id.name);
        if (slot === undefined) return false;
        if (decl.init) {
          if (!compileF64(decl.init)) return false;
        } else {
          emitObfF64(0);
        }
        out.push(OP_LOCAL_SET, ...encodeU32(slot));
      }
      return true;
    }
    if (t.isExpressionStatement(stmt)) {
      if (!compileF64(stmt.expression)) return false;
      out.push(OP_DROP);
      return true;
    }
    if (t.isReturnStatement(stmt)) {
      if (stmt.argument) {
        if (!compileF64(stmt.argument)) return false;
      } else {
        emitObfF64(0);
      }
      out.push(OP_RETURN);
      return true;
    }
    if (t.isIfStatement(stmt)) {
      if (!compileBool(stmt.test)) return false;
      // Combine with WASM opaque always-true check (global 0 === 1 after unlock)
      out.push(OP_GLOBAL_GET, ...encodeU32(0), OP_I32_AND, OP_IF, BLOCK_VOID);
      if (!compileStmt(stmt.consequent)) return false;
      if (stmt.alternate) {
        out.push(OP_ELSE);
        if (!compileStmt(stmt.alternate)) return false;
      }
      out.push(OP_END);
      return true;
    }
    if (t.isWhileStatement(stmt)) {
      out.push(OP_BLOCK, BLOCK_VOID, OP_LOOP, BLOCK_VOID);
      if (!compileBool(stmt.test)) return false;
      out.push(OP_I32_EQZ, OP_BR_IF, ...encodeU32(1));
      if (!compileStmt(stmt.body)) return false;
      out.push(OP_BR, ...encodeU32(0), OP_END, OP_END);
      return true;
    }
    if (t.isForStatement(stmt)) {
      if (stmt.init) {
        if (t.isVariableDeclaration(stmt.init)) {
          if (!compileStmt(stmt.init)) return false;
        } else {
          if (!compileF64(stmt.init)) return false;
          out.push(OP_DROP);
        }
      }
      out.push(OP_BLOCK, BLOCK_VOID, OP_LOOP, BLOCK_VOID);
      if (stmt.test) {
        if (!compileBool(stmt.test)) return false;
        out.push(OP_I32_EQZ, OP_BR_IF, ...encodeU32(1));
      }
      if (!compileStmt(stmt.body)) return false;
      if (stmt.update) {
        if (!compileF64(stmt.update)) return false;
        out.push(OP_DROP);
      }
      out.push(OP_BR, ...encodeU32(0), OP_END, OP_END);
      return true;
    }
    return false;
  };

  for (const s of fn.body.body) {
    if (!compileStmt(s)) return null;
  }

  // Fallback return 0.0 so WASM function end type checks cleanly
  emitObfF64(0);
  out.push(OP_END);

  return {
    exportName,
    paramCount,
    extraF64Locals,
    bodyBytes: out,
  };
}

function buildUnlockFuncBody(cfg: WasmKernelConfig): number[] {
  const plainLen = cfg.encryptedContainer.length - 2;
  const body: number[] = [];

  // 1. If already unlocked (global 0 !== 0), return 1
  body.push(
    OP_GLOBAL_GET,
    ...encodeU32(0),
    OP_IF,
    BLOCK_VOID,
    OP_I32_CONST,
    ...encodeI32(1),
    OP_RETURN,
    OP_END
  );

  // 2. Opaque predicate: ((envMix * (envMix + 1)) & 1) !== 0 -> return 0 (never triggers)
  body.push(
    OP_LOCAL_GET,
    ...encodeU32(0),
    OP_LOCAL_GET,
    ...encodeU32(0),
    OP_I32_CONST,
    ...encodeI32(1),
    OP_I32_ADD,
    OP_I32_MUL,
    OP_I32_CONST,
    ...encodeI32(1),
    OP_I32_AND,
    OP_IF,
    BLOCK_VOID,
    OP_I32_CONST,
    ...encodeI32(0),
    OP_RETURN,
    OP_END
  );

  // 3. Unmask (xorInit -> local 2, stride -> local 3) from mem[0..1]
  body.push(
    OP_I32_CONST,
    ...encodeI32(0),
    OP_I32_LOAD8_U,
    0x00,
    0x00,
    OP_I32_CONST,
    ...encodeI32(cfg.hdrMask0),
    OP_I32_XOR,
    OP_LOCAL_GET,
    ...encodeU32(0),
    OP_I32_XOR,
    OP_I32_CONST,
    ...encodeI32(255),
    OP_I32_AND,
    OP_LOCAL_SET,
    ...encodeU32(2)
  );

  body.push(
    OP_I32_CONST,
    ...encodeI32(1),
    OP_I32_LOAD8_U,
    0x00,
    0x00,
    OP_I32_CONST,
    ...encodeI32(cfg.hdrMask1),
    OP_I32_XOR,
    OP_LOCAL_GET,
    ...encodeU32(0),
    OP_I32_CONST,
    ...encodeI32(1),
    OP_I32_SHR_U,
    OP_I32_CONST,
    ...encodeI32(255),
    OP_I32_AND,
    OP_I32_XOR,
    OP_I32_CONST,
    ...encodeI32(255),
    OP_I32_AND,
    OP_LOCAL_SET,
    ...encodeU32(3)
  );

  // 4. CBC decrypt loop in-place: mem[i] = mem[i + 2] ^ state for i in 0..plainLen-1
  body.push(
    OP_I32_CONST,
    ...encodeI32(0),
    OP_LOCAL_SET,
    ...encodeU32(1),
    OP_BLOCK,
    BLOCK_VOID,
    OP_LOOP,
    BLOCK_VOID,
    OP_LOCAL_GET,
    ...encodeU32(1),
    OP_I32_CONST,
    ...encodeI32(plainLen),
    OP_I32_GE_U,
    OP_BR_IF,
    ...encodeU32(1),
    // mem[i] = (mem[i + 2] ^ state), saving pByte into local 4
    OP_LOCAL_GET,
    ...encodeU32(1),
    OP_LOCAL_GET,
    ...encodeU32(1),
    OP_I32_CONST,
    ...encodeI32(2),
    OP_I32_ADD,
    OP_I32_LOAD8_U,
    0x00,
    0x00,
    OP_LOCAL_GET,
    ...encodeU32(2),
    OP_I32_XOR,
    OP_LOCAL_TEE,
    ...encodeU32(4),
    OP_I32_STORE8,
    0x00,
    0x00,
    // state = ((((state ^ pByte) * stride) + (i & 31) + 1) & 255)
    OP_LOCAL_GET,
    ...encodeU32(2),
    OP_LOCAL_GET,
    ...encodeU32(4),
    OP_I32_XOR,
    OP_LOCAL_GET,
    ...encodeU32(3),
    OP_I32_MUL,
    OP_LOCAL_GET,
    ...encodeU32(1),
    OP_I32_CONST,
    ...encodeI32(31),
    OP_I32_AND,
    OP_I32_ADD,
    OP_I32_CONST,
    ...encodeI32(1),
    OP_I32_ADD,
    OP_I32_CONST,
    ...encodeI32(255),
    OP_I32_AND,
    OP_LOCAL_SET,
    ...encodeU32(2),
    // i++
    OP_LOCAL_GET,
    ...encodeU32(1),
    OP_I32_CONST,
    ...encodeI32(1),
    OP_I32_ADD,
    OP_LOCAL_SET,
    ...encodeU32(1),
    OP_BR,
    ...encodeU32(0),
    OP_END,
    OP_END
  );

  // 5. Read big-endian expected 32-bit checksum from mem[0..3] into local 5
  body.push(
    OP_I32_CONST,
    ...encodeI32(0),
    OP_I32_LOAD8_U,
    0x00,
    0x00,
    OP_I32_CONST,
    ...encodeI32(24),
    OP_I32_SHL,
    OP_I32_CONST,
    ...encodeI32(1),
    OP_I32_LOAD8_U,
    0x00,
    0x00,
    OP_I32_CONST,
    ...encodeI32(16),
    OP_I32_SHL,
    OP_I32_OR,
    OP_I32_CONST,
    ...encodeI32(2),
    OP_I32_LOAD8_U,
    0x00,
    0x00,
    OP_I32_CONST,
    ...encodeI32(8),
    OP_I32_SHL,
    OP_I32_OR,
    OP_I32_CONST,
    ...encodeI32(3),
    OP_I32_LOAD8_U,
    0x00,
    0x00,
    OP_I32_OR,
    OP_LOCAL_SET,
    ...encodeU32(5)
  );

  // 6. Compute Seeded Integrity Hash over mem[4..plainLen-1] into local 4
  body.push(
    OP_I32_CONST,
    ...encodeI32(cfg.hashInit | 0),
    OP_LOCAL_SET,
    ...encodeU32(4),
    OP_I32_CONST,
    ...encodeI32(4),
    OP_LOCAL_SET,
    ...encodeU32(1),
    OP_BLOCK,
    BLOCK_VOID,
    OP_LOOP,
    BLOCK_VOID,
    OP_LOCAL_GET,
    ...encodeU32(1),
    OP_I32_CONST,
    ...encodeI32(plainLen),
    OP_I32_GE_U,
    OP_BR_IF,
    ...encodeU32(1),
    OP_LOCAL_GET,
    ...encodeU32(4),
    OP_LOCAL_GET,
    ...encodeU32(1),
    OP_I32_LOAD8_U,
    0x00,
    0x00,
    OP_I32_XOR,
    OP_I32_CONST,
    ...encodeI32(cfg.hashPrime | 0),
    OP_I32_MUL,
    OP_LOCAL_SET,
    ...encodeU32(4),
    OP_LOCAL_GET,
    ...encodeU32(1),
    OP_I32_CONST,
    ...encodeI32(1),
    OP_I32_ADD,
    OP_LOCAL_SET,
    ...encodeU32(1),
    OP_BR,
    ...encodeU32(0),
    OP_END,
    OP_END
  );

  // 7. Check hash === expected; if mismatch return 0 (locked)
  body.push(
    OP_LOCAL_GET,
    ...encodeU32(4),
    OP_LOCAL_GET,
    ...encodeU32(5),
    OP_I32_NE,
    OP_IF,
    BLOCK_VOID,
    OP_I32_CONST,
    ...encodeI32(0),
    OP_RETURN,
    OP_END
  );

  // 8. Derive 64-bit runtime key global 1 & unlock global 0
  body.push(
    OP_LOCAL_GET,
    ...encodeU32(0),
    OP_I64_EXTEND_I32_U,
    OP_I64_CONST,
    ...encodeI64(cfg.keyMul64),
    OP_I64_MUL,
    OP_I64_CONST,
    ...encodeI64(cfg.keyXor64),
    OP_I64_XOR,
    OP_GLOBAL_SET,
    ...encodeU32(1),
    OP_I32_CONST,
    ...encodeI32(1),
    OP_GLOBAL_SET,
    ...encodeU32(0),
    OP_I32_CONST,
    ...encodeI32(1),
    OP_END
  );

  return body;
}

function buildUnmaskOpFuncBody(cfg: WasmKernelConfig): number[] {
  const body: number[] = [];

  // Lock guard
  body.push(
    OP_GLOBAL_GET,
    ...encodeU32(0),
    OP_I32_EQZ,
    OP_IF,
    BLOCK_VOID,
    OP_UNREACHABLE,
    OP_END
  );

  // Opaque predicate: ((pc * (pc + 1)) & 1) !== 0 -> return 0
  body.push(
    OP_LOCAL_GET,
    ...encodeU32(1),
    OP_LOCAL_GET,
    ...encodeU32(1),
    OP_I32_CONST,
    ...encodeI32(1),
    OP_I32_ADD,
    OP_I32_MUL,
    OP_I32_CONST,
    ...encodeI32(1),
    OP_I32_AND,
    OP_IF,
    BLOCK_VOID,
    OP_I32_CONST,
    ...encodeI32(0),
    OP_RETURN,
    OP_END
  );

  // (opByte ^ ((opMaskInit + pc * opMaskStride) & 255)) & 255
  body.push(
    OP_LOCAL_GET,
    ...encodeU32(0),
    OP_I32_CONST,
    ...encodeI32(cfg.opMaskInit),
    OP_LOCAL_GET,
    ...encodeU32(1),
    OP_I32_CONST,
    ...encodeI32(cfg.opMaskStride),
    OP_I32_MUL,
    OP_I32_ADD,
    OP_I32_CONST,
    ...encodeI32(255),
    OP_I32_AND,
    OP_I32_XOR,
    OP_I32_CONST,
    ...encodeI32(255),
    OP_I32_AND,
    OP_END
  );

  return body;
}

export interface BuiltWasmBundle {
  wasmBytes: Uint8Array;
  memExport: string;
  unlockExport: string;
  unmaskExport: string;
}

/**
 * Assembles ONE compact, obfuscated WebAssembly 1.0 binary containing:
 * - Linear memory (1 page = 64 KB) pre-populated via Data Section with the encrypted VM container
 * - Mutable internal globals (unlock flag + runtime-derived 64-bit constant-unmasking key)
 * - Obfuscated WASM decryptor + Seeded Integrity Hash verifier (`unlock`)
 * - Obfuscated WASM per-PC opcode unmasker (`unmaskOp`)
 * - Direct-compiled pure-numeric `critical` functions with masked `i64 -> f64` constants
 */
export function buildObfuscatedWasmModule(
  cfg: WasmKernelConfig,
  directFunctions: CompiledWasmFunction[],
  prng: SeededPrng
): BuiltWasmBundle {
  // Short randomized export identifiers (1-2 chars to minimize WASM byte size)
  const usedExports = new Set<string>(directFunctions.map((f) => f.exportName));
  const pickShortName = (): string => {
    const alphabet = "abcdefghijklmnopqrstuvwxyz";
    while (true) {
      const name =
        alphabet[prng.int(0, alphabet.length - 1)] +
        alphabet[prng.int(0, alphabet.length - 1)];
      if (!usedExports.has(name)) {
        usedExports.add(name);
        return name;
      }
    }
  };

  const memExport = pickShortName();
  const unlockExport = pickShortName();
  const unmaskExport = pickShortName();

  // Type section:
  // type 0: (i32) -> (i32)          [unlock]
  // type 1: (i32, i32) -> (i32)     [unmaskOp]
  // type 2+: (f64 * k) -> (f64)     [direct compiled functions]
  const types: number[][] = [
    [0x60, 0x01, VAL_I32, 0x01, VAL_I32],
    [0x60, 0x02, VAL_I32, VAL_I32, 0x01, VAL_I32],
  ];
  const directTypeIdxByArity = new Map<number, number>();
  const funcTypeIndices: number[] = [0, 1];

  for (const fn of directFunctions) {
    let tidx = directTypeIdxByArity.get(fn.paramCount);
    if (tidx === undefined) {
      tidx = types.length;
      const params = Array<number>(fn.paramCount).fill(VAL_F64);
      types.push([0x60, ...encodeU32(fn.paramCount), ...params, 0x01, VAL_F64]);
      directTypeIdxByArity.set(fn.paramCount, tidx);
    }
    funcTypeIndices.push(tidx);
  }

  const typeSection = encodeSection(SEC_TYPE, encodeVec(types));
  const funcSection = encodeSection(
    SEC_FUNCTION,
    encodeVec(funcTypeIndices.map((idx) => encodeU32(idx)))
  );

  // Memory section: 1 page (64 KB) min, no max
  const memorySection = encodeSection(SEC_MEMORY, encodeVec([[0x00, ...encodeU32(1)]]));

  // Global section:
  // global 0: (mut i32) = 0
  // global 1: (mut i64) = 0
  const globalSection = encodeSection(
    SEC_GLOBAL,
    encodeVec([
      [VAL_I32, 0x01, OP_I32_CONST, ...encodeI32(0), OP_END],
      [VAL_I64, 0x01, OP_I64_CONST, ...encodeI64(0n), OP_END],
    ])
  );

  // Export section
  const exports: number[][] = [
    [...encodeName(memExport), 0x02, ...encodeU32(0)], // memory 0
    [...encodeName(unlockExport), 0x00, ...encodeU32(0)], // func 0
    [...encodeName(unmaskExport), 0x00, ...encodeU32(1)], // func 1
  ];
  directFunctions.forEach((fn, idx) => {
    exports.push([...encodeName(fn.exportName), 0x00, ...encodeU32(2 + idx)]);
  });
  const exportSection = encodeSection(SEC_EXPORT, encodeVec(exports));

  // Code section
  const encodeCodeBody = (localDecls: number[][], exprBytes: number[]): number[] => {
    const localsVec = encodeVec(localDecls);
    const full = [...localsVec, ...exprBytes];
    return [...encodeU32(full.length), ...full];
  };

  const unlockBody = encodeCodeBody([[...encodeU32(5), VAL_I32]], buildUnlockFuncBody(cfg));
  const unmaskBody = encodeCodeBody([], buildUnmaskOpFuncBody(cfg));
  const directBodies = directFunctions.map((fn) =>
    encodeCodeBody(
      fn.extraF64Locals > 0 ? [[...encodeU32(fn.extraF64Locals), VAL_F64]] : [],
      fn.bodyBytes
    )
  );
  const codeSection = encodeSection(
    SEC_CODE,
    encodeVec([unlockBody, unmaskBody, ...directBodies])
  );

  // Data section: active segment at memory 0, offset 0 containing the encrypted VM container
  const dataBytes = Array.from(cfg.encryptedContainer);
  const dataSegment = [
    0x00, // active segment for memory 0
    OP_I32_CONST,
    ...encodeI32(0),
    OP_END,
    ...encodeU32(dataBytes.length),
    ...dataBytes,
  ];
  const dataSection = encodeSection(SEC_DATA, encodeVec([dataSegment]));

  const wasmBytes = new Uint8Array([
    ...WASM_MAGIC_VERSION,
    ...typeSection,
    ...funcSection,
    ...memorySection,
    ...globalSection,
    ...exportSection,
    ...codeSection,
    ...dataSection,
  ]);

  return {
    wasmBytes,
    memExport,
    unlockExport,
    unmaskExport,
  };
}
