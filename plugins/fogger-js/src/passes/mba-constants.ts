import type { NodePath } from "@babel/traverse";
import * as t from "@babel/types";
import { parse } from "@babel/parser";
import { traverse } from "../babel-compat.js";
import { insertRuntimeStatements } from "../ast-helpers.js";
import { getEffectiveTier, type TierMap } from "../directives.js";
import type { SeededPrng } from "../prng.js";
import { DEFAULT_PASS_TUNING, type MbaExpr, type MbaTemplate, type PassTuning, type Tier } from "../types.js";

function rotl32(v: number, r: number): number {
  return ((v << r) | (v >>> (32 - r))) >>> 0;
}

function rotr32(v: number, r: number): number {
  return ((v >>> r) | (v << (32 - r))) >>> 0;
}

function compileMbaExprToBabel(
  expr: MbaExpr,
  makeX: () => t.Expression,
  makeY: () => t.Expression,
  track: <T extends t.Node>(node: T) => T,
  visitedBinary: WeakSet<t.Node>
): t.Expression {
  const build = (e: MbaExpr): t.Expression => {
    if (e.k === "var") {
      return e.n === "x" ? makeX() : makeY();
    }
    if (e.k === "num") {
      if (e.v < 0) {
        return track(t.unaryExpression("-", track(t.numericLiteral(-e.v))));
      }
      return track(t.numericLiteral(e.v));
    }
    if (e.k === "not") {
      return track(t.unaryExpression("~", build(e.a)));
    }
    const lv = build(e.l);
    const rv = build(e.r);
    if (e.op === "*") {
      // Math.imul gives exact Z / 2^32 Z modular multiplication in JS
      return track(
        t.callExpression(
          track(t.memberExpression(track(t.identifier("Math")), track(t.identifier("imul")))),
          [lv, rv]
        )
      );
    }
    if (e.op === "+" || e.op === "-") {
      const inner = track(t.binaryExpression(e.op, lv, rv));
      visitedBinary.add(inner);
      const wrapped = track(t.binaryExpression("|", inner, track(t.numericLiteral(0))));
      visitedBinary.add(wrapped);
      return wrapped;
    }
    const bin = track(t.binaryExpression(e.op, lv, rv));
    visitedBinary.add(bin);
    return bin;
  };
  return build(expr);
}

/**
 * Polymorphic Mixed Boolean-Arithmetic (MBA) constant encoding + bitwise identity rewriting
 * + Rust `egg` E-Graph non-linear MBA templates + IEEE-754 bit-exact Floating-Point MBA.
 * - When `mbaTemplates` from `fogger-mba` (`egg` equality saturation) are present in the
 *   Execution Plan, rewrites bitwise XOR and integer/uint32 constants using Build-Seed-unique
 *   degree-2 non-linear polynomial MBA (`Math.imul`) and multi-layer linear MBA identities.
 * - Finite non-integer IEEE-754 floats are split into (hi32, lo32) bit-words, rotated and XOR-masked
 *   against the runtime key array, and reconstructed bit-exactly via a lazy-cached DataView helper.
 */
export function runMbaConstantsPass(
  ast: t.File,
  tierMap: TierMap,
  prng: SeededPrng,
  protectedIds: Set<string>,
  targetTiers: ReadonlySet<Tier>,
  mbaTemplates: readonly MbaTemplate[] = [],
  tuning: PassTuning = DEFAULT_PASS_TUNING
): { encodedConstants: number; encodedFloats: number } {
  const keyArrIdent = prng.ident("_$k");
  // Slots 0..2: small positive keys for MBA arithmetic identities
  // Slots 3..4: full 31-bit keys for large uint32 & IEEE-754 float hi/lo XOR encoding
  const keys = [
    prng.int(1024, 32767),
    prng.int(1024, 32767),
    prng.int(1024, 32767),
    (prng.nextUint32() & 0x7fffffff) | 0x10000000,
    (prng.nextUint32() & 0x7fffffff) | 0x10000000,
  ];

  let encodedConstants = 0;
  let encodedFloats = 0;
  let usedKeyArray = false;

  const xorTemplates = mbaTemplates.filter((tpl) => tpl.op === "xor");
  const xorNonlinear = xorTemplates.filter((tpl) => tpl.nonlinear);
  const constTemplates = mbaTemplates.filter(
    (tpl) => tpl.op === "add" || tpl.op === "sub" || tpl.op === "xor"
  );
  const constNonlinear = constTemplates.filter((tpl) => tpl.nonlinear);
  const constLinear = constTemplates.filter((tpl) => !tpl.nonlinear);

  const visitedBinary = new WeakSet<t.Node>();
  const createdNodes = new WeakSet<t.Node>();
  const track = <T extends t.Node>(node: T): T => {
    createdNodes.add(node);
    return node;
  };

  // Rewrite pure bitwise XOR expressions into equivalent signed-32-bit safe MBA
  // (using Rust `egg` non-linear e-graph templates when available)
  traverse(ast, {
    BinaryExpression(path) {
      if (visitedBinary.has(path.node)) return;
      const tier = getEffectiveTier(path, tierMap);
      if (!targetTiers.has(tier)) return;
      if (path.node.operator !== "^") return;
      if (t.isIdentifier(path.node.left) && protectedIds.has(path.node.left.name)) {
        return;
      }

      const left = path.node.left;
      const right = path.node.right;
      const isPure = (n: t.Node): n is t.Identifier | t.NumericLiteral =>
        t.isIdentifier(n) || t.isNumericLiteral(n);
      if (!isPure(left) || !isPure(right)) return;

      if (xorTemplates.length > 0) {
        const useNl = xorNonlinear.length > 0 && prng.int(0, 99) < tuning.mba_nonlinear_pct;
        const pool = useNl ? xorNonlinear : xorTemplates;
        const tpl = pool[prng.int(0, pool.length - 1)];
        const makeOperand = (n: t.Identifier | t.NumericLiteral) => (): t.Expression => {
          const cloned = track(t.cloneNode(n));
          if (t.isIdentifier(cloned)) {
            const coerced = track(t.binaryExpression("|", cloned, track(t.numericLiteral(0))));
            visitedBinary.add(coerced);
            return coerced;
          }
          return cloned;
        };
        const mba = compileMbaExprToBabel(
          tpl.expr,
          makeOperand(left),
          makeOperand(right),
          track,
          visitedBinary
        );
        path.replaceWith(mba);
        encodedConstants++;
        return;
      }

      const orExpr = track(t.binaryExpression("|", track(t.cloneNode(left)), track(t.cloneNode(right))));
      const andExpr = track(t.binaryExpression("&", track(t.cloneNode(left)), track(t.cloneNode(right))));
      const notAnd = track(t.unaryExpression("~", andExpr));
      const mba = track(t.binaryExpression("&", orExpr, notAnd));
      visitedBinary.add(mba);
      visitedBinary.add(orExpr);
      visitedBinary.add(andExpr);
      path.replaceWith(mba);
      encodedConstants++;
    },
  });

  const makeKeyRef = (slot: number): t.MemberExpression =>
    track(t.memberExpression(track(t.identifier(keyArrIdent)), track(t.numericLiteral(slot)), true));

  const floatTargets: Array<{ path: NodePath<t.NumericLiteral>; value: number }> = [];

  traverse(ast, {
    NumericLiteral(path) {
      if (createdNodes.has(path.node)) return;
      const tier = getEffectiveTier(path, tierMap);
      if (!targetTiers.has(tier)) return;

      const parent = path.parentPath;
      if (!parent) return;
      if (parent.isObjectProperty() && parent.node.key === path.node && !parent.node.computed) {
        return;
      }
      if (parent.isSwitchCase()) return;
      if (
        parent.isCallExpression() &&
        t.isIdentifier(parent.node.callee) &&
        protectedIds.has(parent.node.callee.name)
      ) {
        return;
      }

      const n = path.node.value;

      // Finite non-integer IEEE-754 floats -> collect for bit-exact Float MBA table
      if (Number.isFinite(n) && !Number.isInteger(n)) {
        floatTargets.push({ path, value: n });
        return;
      }

      if (!Number.isInteger(n) || Math.abs(n) < 2) {
        return;
      }

      // Large uint32 constants (e.g. LCG multipliers, hash seeds)
      if (n > 1_000_000 && n <= 0xffffffff) {
        const slot = prng.int(3, 4);
        const signedMask = (n ^ keys[slot]) | 0;
        if (xorTemplates.length > 0) {
          const pool = xorNonlinear.length > 0 ? xorNonlinear : xorTemplates;
          const tpl = pool[prng.int(0, pool.length - 1)];
          const makeMask = (): t.Expression =>
            signedMask < 0
              ? track(t.unaryExpression("-", track(t.numericLiteral(-signedMask))))
              : track(t.numericLiteral(signedMask));
          const inner = compileMbaExprToBabel(
            tpl.expr,
            () => makeKeyRef(slot),
            makeMask,
            track,
            visitedBinary
          );
          const expr = track(t.binaryExpression(">>>", inner, track(t.numericLiteral(0))));
          visitedBinary.add(expr);
          path.replaceWith(expr);
          usedKeyArray = true;
          encodedConstants++;
          return;
        }
        const mask = (n ^ keys[slot]) >>> 0;
        const expr = track(
          t.binaryExpression(
            ">>>",
            track(t.binaryExpression("^", makeKeyRef(slot), track(t.numericLiteral(mask)))),
            track(t.numericLiteral(0))
          )
        );
        path.replaceWith(expr);
        usedKeyArray = true;
        encodedConstants++;
        return;
      }

      if (Math.abs(n) > 1_000_000) {
        return;
      }

      const slot = prng.int(0, 2);
      const k = keys[slot];
      const x = prng.int(512, 16383);

      // Prefer Rust `egg` E-Graph synthesized MBA templates (mix of non-linear + multi-layer linear)
      if (constTemplates.length > 0) {
        const useNonlinear =
          constNonlinear.length > 0 &&
          (constLinear.length === 0 || prng.int(0, 99) < tuning.mba_nonlinear_pct);
        const pool = useNonlinear ? constNonlinear : constLinear;
        const tpl = pool[prng.int(0, pool.length - 1)];

        const baseVal =
          tpl.op === "add"
            ? (k + x) | 0
            : tpl.op === "sub"
              ? (k - x) | 0
              : (k ^ x) | 0;

        const baseExpr = compileMbaExprToBabel(
          tpl.expr,
          () => makeKeyRef(slot),
          () => track(t.numericLiteral(x)),
          track,
          visitedBinary
        );

        const delta = (n - baseVal) | 0;
        const expr =
          delta === 0
            ? baseExpr
            : delta > 0
              ? track(
                  t.binaryExpression(
                    "|",
                    track(t.binaryExpression("+", baseExpr, track(t.numericLiteral(delta)))),
                    track(t.numericLiteral(0))
                  )
                )
              : track(
                  t.binaryExpression(
                    "|",
                    track(t.binaryExpression("-", baseExpr, track(t.numericLiteral(-delta)))),
                    track(t.numericLiteral(0))
                  )
                );

        path.replaceWith(expr);
        usedKeyArray = true;
        encodedConstants++;
        return;
      }

      const variant = prng.int(0, 3);
      let baseExpr: t.Expression;
      let baseVal: number;

      if (variant === 0) {
        // (k ^ x) + 2 * (k & x) === k + x
        baseVal = k + x;
        baseExpr = track(
          t.binaryExpression(
            "+",
            track(t.binaryExpression("^", makeKeyRef(slot), track(t.numericLiteral(x)))),
            track(
              t.binaryExpression(
                "*",
                track(t.numericLiteral(2)),
                track(t.binaryExpression("&", makeKeyRef(slot), track(t.numericLiteral(x))))
              )
            )
          )
        );
      } else if (variant === 1) {
        // (k | x) + (k & x) === k + x
        baseVal = k + x;
        baseExpr = track(
          t.binaryExpression(
            "+",
            track(t.binaryExpression("|", makeKeyRef(slot), track(t.numericLiteral(x)))),
            track(t.binaryExpression("&", makeKeyRef(slot), track(t.numericLiteral(x))))
          )
        );
      } else if (variant === 2) {
        // 2 * (k | x) - (k ^ x) === k + x
        baseVal = k + x;
        baseExpr = track(
          t.binaryExpression(
            "-",
            track(
              t.binaryExpression(
                "*",
                track(t.numericLiteral(2)),
                track(t.binaryExpression("|", makeKeyRef(slot), track(t.numericLiteral(x))))
              )
            ),
            track(t.binaryExpression("^", makeKeyRef(slot), track(t.numericLiteral(x))))
          )
        );
      } else {
        // (k ^ x) - 2 * (~k & x) === k - x
        baseVal = k - x;
        baseExpr = track(
          t.binaryExpression(
            "-",
            track(t.binaryExpression("^", makeKeyRef(slot), track(t.numericLiteral(x)))),
            track(
              t.binaryExpression(
                "*",
                track(t.numericLiteral(2)),
                track(
                  t.binaryExpression(
                    "&",
                    track(t.unaryExpression("~", makeKeyRef(slot))),
                    track(t.numericLiteral(x))
                  )
                )
              )
            )
          )
        );
      }

      const delta = baseVal - n;
      const expr =
        delta === 0
          ? baseExpr
          : delta > 0
            ? track(t.binaryExpression("-", baseExpr, track(t.numericLiteral(delta))))
            : track(t.binaryExpression("+", baseExpr, track(t.numericLiteral(-delta))));

      path.replaceWith(expr);
      usedKeyArray = true;
      encodedConstants++;
    },
  });

  // Emit IEEE-754 bit-exact Float MBA table + lazy-cached reconstructor
  if (floatTargets.length > 0) {
    const uniqueFloats = Array.from(new Set(floatTargets.map((item) => item.value)));
    const shuffledFloats = prng.shuffle(uniqueFloats);
    const slotByFloat = new Map<number, number>();
    shuffledFloats.forEach((v, i) => slotByFloat.set(v, i));

    const fBuf = new ArrayBuffer(8);
    const fDv = new DataView(fBuf);
    const rotBase = prng.int(3, 25);
    const fStride = (prng.nextUint32() | 1) >>> 0;
    const fIdxBias = prng.int(100, 999);

    const interleavedWords: number[] = [];
    for (let idx = 0; idx < shuffledFloats.length; idx++) {
      fDv.setFloat64(0, shuffledFloats[idx], false);
      const hi = fDv.getUint32(0, false);
      const lo = fDv.getUint32(4, false);
      const r = ((rotBase + idx * 5) % 29) + 1;
      const s = Math.imul(idx + 1, fStride) >>> 0;
      const hiEnc = (rotl32(hi, r) ^ keys[3] ^ s) >>> 0;
      const loEnc = (rotr32(lo, r) ^ keys[4] ^ (Math.imul(s, 3) >>> 0)) >>> 0;
      interleavedWords.push(hiEnc, loEnc);
    }

    const fTableIdent = prng.ident("_$ft");
    const fCacheIdent = prng.ident("_$fc");
    const fFlagIdent = prng.ident("_$ff");
    const fViewIdent = prng.ident("_$fv");
    const fDecodeIdent = prng.ident("_$f");
    for (const id of [fTableIdent, fCacheIdent, fFlagIdent, fViewIdent, fDecodeIdent]) {
      protectedIds.add(id);
    }

    const pArg = prng.ident("_0x");
    const vIdx = prng.ident("_0x");
    const vRot = prng.ident("_0x");
    const vMix = prng.ident("_0x");
    const vX = prng.ident("_0x");
    const vY = prng.ident("_0x");
    const vHi = prng.ident("_0x");
    const vLo = prng.ident("_0x");
    const vOut = prng.ident("_0x");

    const floatRuntimeSource = `
      const ${fTableIdent} = ${JSON.stringify(interleavedWords)};
      const ${fCacheIdent} = new Float64Array(${shuffledFloats.length});
      const ${fFlagIdent} = new Uint8Array(${shuffledFloats.length});
      const ${fViewIdent} = new DataView(new ArrayBuffer(8));
      function ${fDecodeIdent}(${pArg}) {
        const ${vIdx} = ${pArg} - ${fIdxBias};
        if (${fFlagIdent}[${vIdx}]) return ${fCacheIdent}[${vIdx}];
        const ${vRot} = ((${rotBase} + ${vIdx} * 5) % 29) + 1;
        const ${vMix} = Math.imul(${vIdx} + 1, ${fStride}) >>> 0;
        const ${vX} = (${fTableIdent}[${vIdx} * 2] ^ ${keyArrIdent}[3] ^ ${vMix}) >>> 0;
        const ${vY} = (${fTableIdent}[${vIdx} * 2 + 1] ^ ${keyArrIdent}[4] ^ (Math.imul(${vMix}, 3) >>> 0)) >>> 0;
        const ${vHi} = ((${vX} >>> ${vRot}) | (${vX} << (32 - ${vRot}))) >>> 0;
        const ${vLo} = ((${vY} << ${vRot}) | (${vY} >>> (32 - ${vRot}))) >>> 0;
        ${fViewIdent}.setUint32(0, ${vHi}, false);
        ${fViewIdent}.setUint32(4, ${vLo}, false);
        const ${vOut} = ${fViewIdent}.getFloat64(0, false);
        ${fCacheIdent}[${vIdx}] = ${vOut};
        ${fFlagIdent}[${vIdx}] = 1;
        return ${vOut};
      }
    `;

    for (const target of floatTargets) {
      const slot = slotByFloat.get(target.value)!;
      target.path.replaceWith(
        t.callExpression(t.identifier(fDecodeIdent), [
          track(t.numericLiteral(slot + fIdxBias)),
        ])
      );
      encodedFloats++;
      encodedConstants++;
    }

    const floatRuntimeAst = parse(floatRuntimeSource, { sourceType: "module" });
    insertRuntimeStatements(ast, floatRuntimeAst.program.body, tierMap);
    usedKeyArray = true;
  }

  if (usedKeyArray) {
    protectedIds.add(keyArrIdent);
    const mask = (prng.nextUint32() & 0x7fffffff) | 0x105;
    const masked = keys.map((v) => (v ^ mask) >>> 0);
    const pArr = prng.ident("_0x");
    const pMask = prng.ident("_0x");
    const pOut = prng.ident("_0x");
    const pIdx = prng.ident("_0x");
    const initAst = parse(
      `const ${keyArrIdent} = (function(${pArr}, ${pMask}){ const ${pOut} = []; for (let ${pIdx} = 0; ${pIdx} < ${pArr}.length; ${pIdx}++) ${pOut}.push((${pArr}[${pIdx}] ^ ${pMask}) >>> 0); return ${pOut}; })(${JSON.stringify(masked)}, ${mask});`,
      { sourceType: "module" }
    );
    insertRuntimeStatements(ast, initAst.program.body, tierMap);
  }

  return { encodedConstants, encodedFloats };
}
