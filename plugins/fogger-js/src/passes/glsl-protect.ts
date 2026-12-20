import type { NodePath } from "@babel/traverse";
import * as t from "@babel/types";
import { traverse } from "../babel-compat.js";
import { getEffectiveTier, type TierMap } from "../directives.js";
import type { Tier } from "../types.js";

const GLSL_COMMENT_RE = /\bglsl\b/i;
const GLSL_PROP_NAMES = new Set(["vertexShader", "fragmentShader"]);

/**
 * Strips GLSL comments and redundant blank lines while strictly preserving
 * preprocessor directives (#include, #define, #version, #ifdef, etc.) on their own lines.
 */
export function compactGlsl(source: string): string {
  // Remove /* ... */ block comments first
  const noBlock = source.replace(/\/\*[\s\S]*?\*\//g, "");
  const outLines: string[] = [];
  for (const rawLine of noBlock.split(/\r?\n/)) {
    // Strip // comments
    const stripped = rawLine.replace(/\/\/.*$/, "").trim();
    if (stripped.length === 0) continue;
    if (stripped.startsWith("#")) {
      // Keep preprocessor lines untouched
      outLines.push(stripped);
    } else {
      outLines.push(stripped.replace(/\s+/g, " "));
    }
  }
  return outLines.join("\n");
}

function hasGlslComment(node: t.Node): boolean {
  return Boolean(
    node.leadingComments?.some((c) => GLSL_COMMENT_RE.test(c.value))
  );
}

function isGlslPropertyValue(path: NodePath): boolean {
  const parent = path.parentPath?.node;
  if (!parent || !t.isObjectProperty(parent) || parent.value !== path.node) {
    return false;
  }
  if (t.isIdentifier(parent.key) && !parent.computed) {
    return GLSL_PROP_NAMES.has(parent.key.name);
  }
  if (t.isStringLiteral(parent.key)) {
    return GLSL_PROP_NAMES.has(parent.key.value);
  }
  return false;
}

/**
 * Protects GLSL shaders by stripping comments/whitespace while preserving
 * `#include` and `uniform`/`attribute` names, converting eligible static GLSL
 * template literals into plain StringLiterals so `string-encrypt` encrypts them.
 */
export function runGlslProtectPass(
  ast: t.File,
  tierMap: TierMap,
  targetTiers: ReadonlySet<Tier>
): { protectedShaders: number } {
  let protectedShaders = 0;
  const processed = new WeakSet<t.Node>();

  traverse(ast, {
    TemplateLiteral(path) {
      if (processed.has(path.node)) return;
      if (path.node.expressions.length > 0) return;
      const tier = getEffectiveTier(path, tierMap);
      if (!targetTiers.has(tier)) return;

      const isTaggedGlsl =
        path.parentPath?.isTaggedTemplateExpression() &&
        t.isIdentifier(path.parentPath.node.tag) &&
        path.parentPath.node.tag.name.toLowerCase() === "glsl";

      const isMarked =
        hasGlslComment(path.node) ||
        isGlslPropertyValue(path) ||
        isTaggedGlsl ||
        (path.parentPath?.isVariableDeclarator() &&
          hasGlslComment(path.parentPath.node));

      if (!isMarked) return;

      const raw = path.node.quasis.map((q) => q.value.cooked ?? q.value.raw).join("");
      const compacted = compactGlsl(raw);
      const literal = t.stringLiteral(compacted);
      processed.add(literal);
      if (isTaggedGlsl && path.parentPath) {
        path.parentPath.replaceWith(literal);
      } else {
        path.replaceWith(literal);
      }
      protectedShaders++;
    },
    StringLiteral(path) {
      if (processed.has(path.node)) return;
      const tier = getEffectiveTier(path, tierMap);
      if (!targetTiers.has(tier)) return;
      if (!isGlslPropertyValue(path) && !hasGlslComment(path.node)) return;
      const compacted = compactGlsl(path.node.value);
      path.node.value = compacted;
      processed.add(path.node);
      protectedShaders++;
    },
  });

  return { protectedShaders };
}
