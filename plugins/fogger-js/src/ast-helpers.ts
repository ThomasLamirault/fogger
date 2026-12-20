import * as t from "@babel/types";
import type { TierMap } from "./directives.js";

export function insertRuntimeStatements(
  ast: t.File,
  statements: t.Statement[],
  tierMap: TierMap
): void {
  for (const stmt of statements) {
    tierMap.nodeTiers.set(stmt, "skip");
  }
  const body = ast.program.body;
  let insertIdx = 0;
  while (
    insertIdx < body.length &&
    (t.isImportDeclaration(body[insertIdx]) ||
      (t.isExpressionStatement(body[insertIdx]) &&
        t.isStringLiteral((body[insertIdx] as t.ExpressionStatement).expression)))
  ) {
    insertIdx++;
  }
  body.splice(insertIdx, 0, ...statements);
}
