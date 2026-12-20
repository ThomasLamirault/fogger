import * as t from "@babel/types";
import { parse } from "@babel/parser";
import { traverse } from "../babel-compat.js";
import { insertRuntimeStatements } from "../ast-helpers.js";
import { getEffectiveTier, type TierMap } from "../directives.js";
import type { SeededPrng } from "../prng.js";
import type { Tier } from "../types.js";

/**
 * Injects algebraic opaque predicates backed by a runtime seed value:
 *   ((v * (v + 1)) % 2 === 0)  is ALWAYS true for every integer v.
 */
export function runOpaquePredicatesPass(
  ast: t.File,
  tierMap: TierMap,
  prng: SeededPrng,
  protectedIds: Set<string>,
  targetTiers: ReadonlySet<Tier> = new Set(["standard"])
): { injectedPredicates: number } {
  const seedVarIdent = prng.ident("_$p");
  let injected = 0;
  const visited = new WeakSet<t.Node>();

  const makeAlwaysTrueExpr = (): t.Expression => {
    // ((_$p * (_$p + 1)) & 1) === 0
    const v1 = t.identifier(seedVarIdent);
    const v2 = t.identifier(seedVarIdent);
    const prod = t.binaryExpression(
      "*",
      v1,
      t.binaryExpression("+", v2, t.numericLiteral(1))
    );
    return t.binaryExpression(
      "===",
      t.binaryExpression("&", prod, t.numericLiteral(1)),
      t.numericLiteral(0)
    );
  };

  traverse(ast, {
    IfStatement(path) {
      if (visited.has(path.node)) return;
      const tier = getEffectiveTier(path, tierMap);
      if (!targetTiers.has(tier)) return;
      // Avoid touching runtime helper functions
      const fnParent = path.getFunctionParent();
      if (
        fnParent?.isFunctionDeclaration() &&
        fnParent.node.id &&
        protectedIds.has(fnParent.node.id.name)
      ) {
        return;
      }

      visited.add(path.node);
      const wrappedTest = t.logicalExpression("&&", makeAlwaysTrueExpr(), path.node.test);
      path.node.test = wrappedTest;
      injected++;
    },
  });

  if (injected > 0) {
    protectedIds.add(seedVarIdent);
    const base = prng.int(17, 997);
    const initAst = parse(
      `const ${seedVarIdent} = (function(n){ return (n | 0) + (typeof globalThis === "object" ? 2 : 4); })(${base});`,
      { sourceType: "module" }
    );
    insertRuntimeStatements(ast, initAst.program.body, tierMap);
  }

  return { injectedPredicates: injected };
}
