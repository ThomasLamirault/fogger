import * as t from "@babel/types";
import { parse } from "@babel/parser";
import { traverse } from "../babel-compat.js";
import { insertRuntimeStatements } from "../ast-helpers.js";
import { getEffectiveTier, type TierMap } from "../directives.js";
import type { SeededPrng } from "../prng.js";
import type { Tier } from "../types.js";

/**
 * Mixed Boolean-Arithmetic (MBA) constant encoding + bitwise identity rewriting.
 * Uses a runtime-initialized module key array so static constant folders (esbuild, webcrack)
 * cannot trivially collapse numeric thresholds.
 */
export function runMbaConstantsPass(
  ast: t.File,
  tierMap: TierMap,
  prng: SeededPrng,
  protectedIds: Set<string>,
  targetTiers: ReadonlySet<Tier>
): { encodedConstants: number } {
  const keyArrIdent = prng.ident("_$k");
  const k0 = prng.int(1024, 32767);
  const k1 = prng.int(1024, 32767);
  const k2 = prng.int(1024, 32767);
  const keys = [k0, k1, k2];

  let encodedConstants = 0;
  let usedKeyArray = false;

  // First rewrite bitwise XOR expressions into equivalent signed-32-bit safe MBA:
  // a ^ b  ===  (a | b) & ~(a & b)
  const visitedBinary = new WeakSet<t.Node>();

  traverse(ast, {
    BinaryExpression(path) {
      if (visitedBinary.has(path.node)) return;
      const tier = getEffectiveTier(path, tierMap);
      if (!targetTiers.has(tier)) return;
      if (path.node.operator !== "^") return;
      // Avoid rewriting inside our own runtime helpers
      if (
        t.isIdentifier(path.node.left) &&
        protectedIds.has(path.node.left.name)
      ) {
        return;
      }

      const left = path.node.left;
      const right = path.node.right;
      // Only rewrite when both sides are pure (identifiers or numeric literals) to prevent double evaluation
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

  // Encode non-trivial integer literals using MBA identities tied to the runtime key array:
  // For k = keys[slot] > 0 and x > 0:
  //   (k ^ x) + 2 * (k & x) === k + x
  //   => n === ((k ^ x) + 2 * (k & x)) - (k + x - n)
  const createdNodes = new WeakSet<t.Node>();

  traverse(ast, {
    NumericLiteral(path) {
      if (createdNodes.has(path.node)) return;
      const tier = getEffectiveTier(path, tierMap);
      if (!targetTiers.has(tier)) return;

      const parent = path.parentPath;
      if (!parent) return;
      // Skip object keys, array indices of our own key array, switch cases, or calls to our string decoder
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
      if (!Number.isInteger(n) || Math.abs(n) < 2 || Math.abs(n) > 1_000_000) {
        return;
      }

      const slot = prng.int(0, keys.length - 1);
      const k = keys[slot];
      const x = prng.int(512, 16383);
      const delta = k + x - n;

      const kRef1 = t.memberExpression(t.identifier(keyArrIdent), t.numericLiteral(slot), true);
      const kRef2 = t.memberExpression(t.identifier(keyArrIdent), t.numericLiteral(slot), true);
      const xLit1 = t.numericLiteral(x);
      const xLit2 = t.numericLiteral(x);
      const twoLit = t.numericLiteral(2);
      const deltaLit = t.numericLiteral(Math.abs(delta));

      const xorPart = t.binaryExpression("^", kRef1, xLit1);
      const andPart = t.binaryExpression("&", kRef2, xLit2);
      const mulPart = t.binaryExpression("*", twoLit, andPart);
      const sumPart = t.binaryExpression("+", xorPart, mulPart);
      const expr =
        delta >= 0
          ? t.binaryExpression("-", sumPart, deltaLit)
          : t.binaryExpression("+", sumPart, deltaLit);

      for (const nd of [kRef1.property, kRef2.property, xLit1, xLit2, twoLit, deltaLit]) {
        createdNodes.add(nd);
      }

      path.replaceWith(expr);
      usedKeyArray = true;
      encodedConstants++;
    },
  });

  if (usedKeyArray) {
    protectedIds.add(keyArrIdent);
    // Initialize key array via a tiny non-constant IIFE so esbuild/webcrack cannot fold it statically
    const mask = prng.int(257, 4093);
    const masked = keys.map((v) => v ^ mask);
    const initAst = parse(
      `const ${keyArrIdent} = (function(a, m){ const r = []; for (let i = 0; i < a.length; i++) r.push(a[i] ^ m); return r; })(${JSON.stringify(masked)}, ${mask});`,
      { sourceType: "module" }
    );
    insertRuntimeStatements(ast, initAst.program.body, tierMap);
  }

  return { encodedConstants };
}
