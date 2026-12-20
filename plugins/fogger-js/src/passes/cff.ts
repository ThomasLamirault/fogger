import * as t from "@babel/types";
import { traverse } from "../babel-compat.js";
import { getEffectiveTier, type TierMap } from "../directives.js";
import type { SeededPrng } from "../prng.js";
import type { Tier } from "../types.js";

/**
 * Control Flow Flattening (CFF): rewrites top-level sequential statements of a function
 * into a randomized switch-dispatch state machine.
 */
export function runCffPass(
  ast: t.File,
  tierMap: TierMap,
  prng: SeededPrng,
  protectedIds: Set<string>,
  targetTiers: ReadonlySet<Tier> = new Set(["standard"])
): { flattenedFunctions: number } {
  let flattenedFunctions = 0;

  traverse(ast, {
    Function(path) {
      const tier = getEffectiveTier(path, tierMap);
      if (!targetTiers.has(tier)) return;
      if (path.isFunctionDeclaration() && path.node.id && protectedIds.has(path.node.id.name)) {
        return;
      }
      if (!t.isBlockStatement(path.node.body)) return;

      const stmts = path.node.body.body;
      if (stmts.length < 2) return;

      // Keep nested FunctionDeclarations hoisted; separate executable statements.
      // Skip if any top-level let/const declaration is referenced across subsequent statements
      // unless we hoist the declaration to `let name;` above the dispatcher loop.
      const hoistedDecls: t.Statement[] = [];
      const hoistedLetNames = new Set<string>();
      const execSteps: t.Statement[] = [];

      for (const stmt of stmts) {
        if (t.isFunctionDeclaration(stmt)) {
          hoistedDecls.push(stmt);
          continue;
        }
        if (t.isVariableDeclaration(stmt)) {
          // Only hoist simple identifier declarators; skip destructuring to stay 100% safe
          const allSimple = stmt.declarations.every((d) => t.isIdentifier(d.id));
          if (!allSimple) return;

          const assignExprs: t.Expression[] = [];
          for (const decl of stmt.declarations) {
            const id = decl.id as t.Identifier;
            if (!hoistedLetNames.has(id.name)) {
              hoistedLetNames.add(id.name);
              hoistedDecls.push(
                t.variableDeclaration("let", [t.variableDeclarator(t.identifier(id.name))])
              );
            }
            if (decl.init) {
              assignExprs.push(
                t.assignmentExpression("=", t.identifier(id.name), decl.init)
              );
            }
          }
          if (assignExprs.length === 1) {
            execSteps.push(t.expressionStatement(assignExprs[0]));
          } else if (assignExprs.length > 1) {
            execSteps.push(t.expressionStatement(t.sequenceExpression(assignExprs)));
          }
          continue;
        }
        execSteps.push(stmt);
      }

      if (execSteps.length < 2) return;

      // Assign unique random state IDs
      const stateIds: number[] = [];
      const usedStates = new Set<number>();
      for (let i = 0; i <= execSteps.length; i++) {
        let candidate = prng.int(0x100, 0xffff);
        while (usedStates.has(candidate)) {
          candidate = prng.int(0x100, 0xffff);
        }
        usedStates.add(candidate);
        stateIds.push(candidate);
      }

      const exitState = stateIds[execSteps.length];
      const stateVar = prng.ident("_$st");

      const cases: t.SwitchCase[] = execSteps.map((step, i) => {
        const nextState = stateIds[i + 1];
        const consequent: t.Statement[] = [step];
        if (!t.isReturnStatement(step) && !t.isThrowStatement(step)) {
          consequent.push(
            t.expressionStatement(
              t.assignmentExpression("=", t.identifier(stateVar), t.numericLiteral(nextState))
            )
          );
        }
        consequent.push(t.breakStatement());
        return t.switchCase(t.numericLiteral(stateIds[i]), consequent);
      });

      const shuffledCases = prng.shuffle(cases);
      const stateInit = t.variableDeclaration("let", [
        t.variableDeclarator(t.identifier(stateVar), t.numericLiteral(stateIds[0])),
      ]);
      const loop = t.whileStatement(
        t.binaryExpression("!==", t.identifier(stateVar), t.numericLiteral(exitState)),
        t.blockStatement([t.switchStatement(t.identifier(stateVar), shuffledCases)])
      );

      path.node.body.body = [...hoistedDecls, stateInit, loop];
      flattenedFunctions++;
    },
  });

  return { flattenedFunctions };
}
