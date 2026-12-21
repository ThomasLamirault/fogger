import * as t from "@babel/types";
import { traverse } from "../babel-compat.js";
import { getEffectiveTier, type TierMap } from "../directives.js";
import type { SeededPrng } from "../prng.js";
import { DEFAULT_PASS_TUNING, type PassTuning, type Tier } from "../types.js";

/**
 * Hardened Control Flow Flattening (CFF):
 * Rewrites top-level sequential statements into a shuffled switch-dispatch state machine
 * with XOR-delta state transitions (`state ^= cur ^ next`) and tunable decoy states.
 */
export function runCffPass(
  ast: t.File,
  tierMap: TierMap,
  prng: SeededPrng,
  protectedIds: Set<string>,
  targetTiers: ReadonlySet<Tier>,
  extraHeavyFunctions?: WeakSet<t.Node>,
  tuning: PassTuning = DEFAULT_PASS_TUNING
): { flattenedFunctions: number } {
  let flattenedFunctions = 0;

  traverse(ast, {
    Function(path) {
      const tier = getEffectiveTier(path, tierMap);
      const isHeavy = Boolean(extraHeavyFunctions?.has(path.node));
      if (!targetTiers.has(tier) && !isHeavy) return;
      if (path.isFunctionDeclaration() && path.node.id && protectedIds.has(path.node.id.name)) {
        return;
      }
      if (!t.isBlockStatement(path.node.body)) return;

      const stmts = path.node.body.body;
      if (stmts.length < (isHeavy ? 1 : 2)) return;

      const hoistedDecls: t.Statement[] = [];
      const hoistedLetNames = new Set<string>();
      const execSteps: t.Statement[] = [];

      for (const stmt of stmts) {
        if (t.isFunctionDeclaration(stmt)) {
          hoistedDecls.push(stmt);
          continue;
        }
        if (t.isVariableDeclaration(stmt)) {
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

      if (execSteps.length < (isHeavy ? 1 : 2)) return;

      const stateIds: number[] = [];
      const usedStates = new Set<number>();
      const allocState = () => {
        let candidate = prng.int(0x100, 0xffff);
        while (usedStates.has(candidate)) {
          candidate = prng.int(0x100, 0xffff);
        }
        usedStates.add(candidate);
        return candidate;
      };
      for (let i = 0; i <= execSteps.length; i++) {
        stateIds.push(allocState());
      }

      const exitState = stateIds[execSteps.length];
      const stateVar = prng.ident("_$st");

      const cases: t.SwitchCase[] = execSteps.map((step, i) => {
        const curState = stateIds[i];
        const nextState = stateIds[i + 1];
        const consequent: t.Statement[] = [step];
        if (!t.isReturnStatement(step) && !t.isThrowStatement(step)) {
          // Relative XOR transition: hides nextState literal in the dispatcher
          consequent.push(
            t.expressionStatement(
              t.assignmentExpression(
                "^=",
                t.identifier(stateVar),
                t.numericLiteral(curState ^ nextState)
              )
            )
          );
        }
        consequent.push(t.breakStatement());
        return t.switchCase(t.numericLiteral(curState), consequent);
      });

      const baseDecoys = Math.max(0, Math.min(8, Math.floor(tuning.cff_decoy_states)));
      const decoyCount = isHeavy ? Math.max(3, baseDecoys) : baseDecoys;
      for (let d = 0; d < decoyCount; d++) {
        const decoyId = allocState();
        const target = stateIds[prng.int(0, stateIds.length - 1)];
        cases.push(
          t.switchCase(t.numericLiteral(decoyId), [
            t.expressionStatement(
              t.assignmentExpression(
                "^=",
                t.identifier(stateVar),
                t.numericLiteral(decoyId ^ target)
              )
            ),
            t.breakStatement(),
          ])
        );
      }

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
