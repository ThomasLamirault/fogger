import type { NodePath } from "@babel/traverse";
import * as t from "@babel/types";
import { traverse } from "./babel-compat.js";
import type { Tier } from "./types.js";

const DIRECTIVE_RE = /@fogger:(skip|hot|standard|critical)\b/i;

export interface TierMap {
  fileTier: Tier;
  nodeTiers: WeakMap<t.Node, Tier>;
}

function extractTierFromComments(
  comments: readonly t.Comment[] | null | undefined
): Tier | null {
  if (!comments || comments.length === 0) return null;
  let found: Tier | null = null;
  for (const c of comments) {
    const m = DIRECTIVE_RE.exec(c.value);
    if (m) {
      found = m[1].toLowerCase() as Tier;
    }
  }
  return found;
}

export function analyzeDirectives(ast: t.File, defaultFileTier: Tier): TierMap {
  let fileTier: Tier = defaultFileTier;
  const nodeTiers = new WeakMap<t.Node, Tier>();

  // If the very first comment in the file is an @fogger:<tier> directive NOT attached directly
  // to a function/export declaration (e.g. before imports or with a blank line at file top),
  // treat it as a file-level Tier override.
  const firstStmt = ast.program.body[0];
  if (firstStmt && t.isImportDeclaration(firstStmt)) {
    const topTier = extractTierFromComments(firstStmt.leadingComments);
    if (topTier) fileTier = topTier;
  }

  traverse(ast, {
    ExportNamedDeclaration(path) {
      const tier = extractTierFromComments(path.node.leadingComments);
      if (!tier) return;
      nodeTiers.set(path.node, tier);
      if (path.node.declaration) {
        nodeTiers.set(path.node.declaration, tier);
        if (t.isVariableDeclaration(path.node.declaration)) {
          for (const decl of path.node.declaration.declarations) {
            if (decl.init) nodeTiers.set(decl.init, tier);
          }
        }
      }
    },
    ExportDefaultDeclaration(path) {
      const tier = extractTierFromComments(path.node.leadingComments);
      if (!tier) return;
      nodeTiers.set(path.node, tier);
      nodeTiers.set(path.node.declaration, tier);
    },
    Function(path) {
      const tier = extractTierFromComments(path.node.leadingComments);
      if (tier) {
        nodeTiers.set(path.node, tier);
      }
    },
    VariableDeclaration(path) {
      const tier = extractTierFromComments(path.node.leadingComments);
      if (!tier) return;
      nodeTiers.set(path.node, tier);
      for (const decl of path.node.declarations) {
        if (decl.init) nodeTiers.set(decl.init, tier);
      }
    },
  });

  return { fileTier, nodeTiers };
}

export function getEffectiveTier(path: NodePath, tierMap: TierMap): Tier {
  let cur: NodePath | null = path;
  while (cur) {
    const explicit = tierMap.nodeTiers.get(cur.node);
    if (explicit) return explicit;
    cur = cur.parentPath;
  }
  return tierMap.fileTier;
}
