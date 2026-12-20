import * as t from "@babel/types";
import { parse } from "@babel/parser";
import { traverse } from "../babel-compat.js";
import { insertRuntimeStatements } from "../ast-helpers.js";
import { getEffectiveTier, type TierMap } from "../directives.js";
import type { SeededPrng } from "../prng.js";
import type { Tier } from "../types.js";

/**
 * Polymorphic Mixed Boolean-Arithmetic (MBA) constant encoding + bitwise identity rewriting.
 * - Small/medium integers (|n| <= 1_000_000) rotate across 4 algebraically distinct MBA identities
 *   backed by a runtime-initialized module key array.
 * - Large 32-bit unsigned integers (1_000_000 < n <= 0xffffffff) use 32-bit runtime XOR masks
 *   so LCG/hash magic constants never appear in plaintext.
 */
export function runMbaConstantsPass(
  ast: t.File,
  tierMap: TierMap,
  prng: SeededPrng,
  protectedIds: Set<string>,
  targetTiers: ReadonlySet<Tier>
): { encodedConstants: number } {
  const keyArrIdent = prng.ident("_$k");
  // Slots 0..2: small positive keys for MBA arithmetic identities
  // Slots 3..4: full 31-bit keys for large uint32 XOR constant encoding
  const keys = [
    prng.int(1024, 32767),
    prng.int(1024, 32767),
    prng.int(1024, 32767),
    (prng.nextUint32() & 0x7fffffff) | 0x10000000,
    (prng.nextUint32() & 0x7fffffff) | 0x10000000,
  ];

  let encodedConstants = 0;
  let usedKeyArray = false;

  // Rewrite pure bitwise XOR expressions into equivalent signed-32-bit safe MBA:
  // a ^ b  ===  (a | b) & ~(a & b)
  const visitedBinary = new WeakSet<t.Node>();

  traverse(ast, {
    BinaryExpression(path) {
      if (visitedBinary.has(path.node)) return;
      const tier = getEffectiveTier(path, tierMap);
      if (!targetTiers.has(tier)) return;
      if (path.node.operator !== "^") return;
      if (
        t.isIdentifier(path.node.left) &&
        protectedIds.has(path.node.left.name)
      ) {
        return;
      }

      const left = path.node.left;
      const right = path.node.right;
      const isPure = (n: t.Node): n is t.Identifier | t.NumericLiteral =>
        t.isIdentifier(n) || t.isNumericLiteral(n);
      if (!isPure(left) || !isPure(right)) return;

      const orExpr = t.binaryExpression("|", t.cloneNode(left), t.cloneNode(right));
      const andExpr = t.binaryExpression("&", t.cloneNode(left), t.cloneNode(right));
      const notAnd = t.unaryExpression("~", andExpr);
      const mba = t.binaryExpression("&", orExpr, notAnd);
      visitedBinary.add(mba);
      visitedBinary.add(orExpr);
      visitedBinary.add(andExpr);
      path.replaceWith(mba);
      encodedConstants++;
    },
  });

  const createdNodes = new WeakSet<t.Node>();
  const track = <T extends t.Node>(node: T): T => {
    createdNodes.add(node);
    return node;
  };

  const makeKeyRef = (slot: number): t.MemberExpression =>
    t.memberExpression(t.identifier(keyArrIdent), track(t.numericLiteral(slot)), true);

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
      if (!Number.isInteger(n) || Math.abs(n) < 2) {
        return;
      }

      // Large uint32 constants (e.g. LCG multipliers, hash seeds)
      if (n > 1_000_000 && n <= 0xffffffff) {
        const slot = prng.int(3, 4);
        const mask = (n ^ keys[slot]) >>> 0;
        const expr = t.binaryExpression(
          ">>>",
          t.binaryExpression("^", makeKeyRef(slot), track(t.numericLiteral(mask))),
          track(t.numericLiteral(0))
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
      const variant = prng.int(0, 3);

      let baseExpr: t.Expression;
      let baseVal: number;

      if (variant === 0) {
        // (k ^ x) + 2 * (k & x) === k + x
        baseVal = k + x;
        baseExpr = t.binaryExpression(
          "+",
          t.binaryExpression("^", makeKeyRef(slot), track(t.numericLiteral(x))),
          t.binaryExpression(
            "*",
            track(t.numericLiteral(2)),
            t.binaryExpression("&", makeKeyRef(slot), track(t.numericLiteral(x)))
          )
        );
      } else if (variant === 1) {
        // (k | x) + (k & x) === k + x
        baseVal = k + x;
        baseExpr = t.binaryExpression(
          "+",
          t.binaryExpression("|", makeKeyRef(slot), track(t.numericLiteral(x))),
          t.binaryExpression("&", makeKeyRef(slot), track(t.numericLiteral(x)))
        );
      } else if (variant === 2) {
        // 2 * (k | x) - (k ^ x) === k + x
        baseVal = k + x;
        baseExpr = t.binaryExpression(
          "-",
          t.binaryExpression(
            "*",
            track(t.numericLiteral(2)),
            t.binaryExpression("|", makeKeyRef(slot), track(t.numericLiteral(x)))
          ),
          t.binaryExpression("^", makeKeyRef(slot), track(t.numericLiteral(x)))
        );
      } else {
        // (k ^ x) - 2 * (~k & x) === k - x
        baseVal = k - x;
        baseExpr = t.binaryExpression(
          "-",
          t.binaryExpression("^", makeKeyRef(slot), track(t.numericLiteral(x))),
          t.binaryExpression(
            "*",
            track(t.numericLiteral(2)),
            t.binaryExpression(
              "&",
              t.unaryExpression("~", makeKeyRef(slot)),
              track(t.numericLiteral(x))
            )
          )
        );
      }

      const delta = baseVal - n;
      const expr =
        delta === 0
          ? baseExpr
          : delta > 0
            ? t.binaryExpression("-", baseExpr, track(t.numericLiteral(delta)))
            : t.binaryExpression("+", baseExpr, track(t.numericLiteral(-delta)));

      path.replaceWith(expr);
      usedKeyArray = true;
      encodedConstants++;
    },
  });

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

  return { encodedConstants };
}
