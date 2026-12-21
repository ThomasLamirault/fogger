import * as t from "@babel/types";
import { parse } from "@babel/parser";
import { traverse } from "../babel-compat.js";
import { insertRuntimeStatements } from "../ast-helpers.js";
import { getEffectiveTier, type TierMap } from "../directives.js";
import type { SeededPrng } from "../prng.js";
import { DEFAULT_PASS_TUNING, type PassTuning, type Tier } from "../types.js";

/**
 * Injects polymorphic number-theoretic always-true opaque predicates backed by a runtime integer:
 *   0: ((p * (p + 1)) & 1) === 0
 *   1: ((p * (p + 1) * (p + 2)) % 6) === 0
 *   2: ((7 * p * p - 1) % 7) !== 0
 *   3: (((p | 1) & 1) === 1)
 */
export function runOpaquePredicatesPass(
  ast: t.File,
  tierMap: TierMap,
  prng: SeededPrng,
  protectedIds: Set<string>,
  targetTiers: ReadonlySet<Tier>,
  extraTargetFunctions?: WeakSet<t.Node>,
  tuning: PassTuning = DEFAULT_PASS_TUNING
): { injectedPredicates: number } {
  const seedVarIdent = prng.ident("_$p");
  let injected = 0;
  const visited = new WeakSet<t.Node>();

  const makeAlwaysTrueExpr = (): t.Expression => {
    const variant = prng.int(0, 3);
    const ref = () => t.identifier(seedVarIdent);

    if (variant === 0) {
      const prod = t.binaryExpression("*", ref(), t.binaryExpression("+", ref(), t.numericLiteral(1)));
      return t.binaryExpression("===", t.binaryExpression("&", prod, t.numericLiteral(1)), t.numericLiteral(0));
    }
    if (variant === 1) {
      const p1 = t.binaryExpression("+", ref(), t.numericLiteral(1));
      const p2 = t.binaryExpression("+", ref(), t.numericLiteral(2));
      const prod = t.binaryExpression("*", t.binaryExpression("*", ref(), p1), p2);
      return t.binaryExpression("===", t.binaryExpression("%", prod, t.numericLiteral(6)), t.numericLiteral(0));
    }
    if (variant === 2) {
      const sq = t.binaryExpression("*", t.numericLiteral(7), t.binaryExpression("*", ref(), ref()));
      const minus = t.binaryExpression("-", sq, t.numericLiteral(1));
      return t.binaryExpression("!==", t.binaryExpression("%", minus, t.numericLiteral(7)), t.numericLiteral(0));
    }
    return t.binaryExpression(
      "===",
      t.binaryExpression("&", t.binaryExpression("|", ref(), t.numericLiteral(1)), t.numericLiteral(1)),
      t.numericLiteral(1)
    );
  };

  traverse(ast, {
    IfStatement(path) {
      if (visited.has(path.node)) return;
      const tier = getEffectiveTier(path, tierMap);
      const fnParent = path.getFunctionParent();
      const isFallbackFn = Boolean(fnParent && extraTargetFunctions?.has(fnParent.node));
      if (!targetTiers.has(tier) && !isFallbackFn) return;
      if (
        fnParent?.isFunctionDeclaration() &&
        fnParent.node.id &&
        protectedIds.has(fnParent.node.id.name)
      ) {
        return;
      }

      visited.add(path.node);
      if (!isFallbackFn && prng.int(0, 99) >= tuning.opaque_density_pct) {
        return;
      }
      path.node.test = t.logicalExpression("&&", makeAlwaysTrueExpr(), path.node.test);
      injected++;
    },
  });

  if (injected > 0) {
    protectedIds.add(seedVarIdent);
    const base = prng.int(17, 997);
    const argIdent = prng.ident("_0x");
    const initAst = parse(
      `const ${seedVarIdent} = (function(${argIdent}){ return (${argIdent} | 0) + (typeof globalThis === "object" ? 2 : 4); })(${base});`,
      { sourceType: "module" }
    );
    insertRuntimeStatements(ast, initAst.program.body, tierMap);
  }

  return { injectedPredicates: injected };
}
