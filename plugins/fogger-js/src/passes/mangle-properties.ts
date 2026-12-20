import * as t from "@babel/types";
import { traverse } from "../babel-compat.js";
import { getEffectiveTier, type TierMap } from "../directives.js";
import { SeededPrng } from "../prng.js";
import type { SymbolEntry, Tier } from "../types.js";

/**
 * Deterministically maps each opted-in property name to a Build-Seed-derived identifier.
 * Independent of file path or visit order so separate modules compiled in Vite
 * agree on identical obfuscated property names with 0% runtime overhead.
 */
export function computePropertyRenameMap(
  buildSeed: string,
  propertyNames: readonly string[]
): Map<string, string> {
  const map = new Map<string, string>();
  const used = new Set<string>();
  for (const prop of propertyNames) {
    if (!prop || map.has(prop)) continue;
    const prng = new SeededPrng(buildSeed, `prop:${prop}`);
    let candidate = prng.ident("_0x");
    while (used.has(candidate)) {
      candidate = prng.ident("_0x");
    }
    used.add(candidate);
    map.set(prop, candidate);
  }
  return map;
}

export function runManglePropertiesPass(
  ast: t.File,
  filename: string,
  tierMap: TierMap,
  buildSeed: string,
  propertyNames: readonly string[],
  targetTiers: ReadonlySet<Tier>
): SymbolEntry[] {
  if (propertyNames.length === 0 || targetTiers.size === 0) {
    return [];
  }

  const renameMap = computePropertyRenameMap(buildSeed, propertyNames);
  const recorded = new Set<string>();
  const symbols: SymbolEntry[] = [];

  const record = (original: string, obfuscated: string, tier: Tier) => {
    if (recorded.has(original)) return;
    recorded.add(original);
    symbols.push({
      original,
      obfuscated,
      file: filename,
      kind: "property",
      tier,
    });
  };

  traverse(ast, {
    MemberExpression(path) {
      const tier = getEffectiveTier(path, tierMap);
      if (!targetTiers.has(tier)) return;
      if (!path.node.computed && t.isIdentifier(path.node.property)) {
        const mapped = renameMap.get(path.node.property.name);
        if (mapped) {
          record(path.node.property.name, mapped, tier);
          path.node.property.name = mapped;
        }
      } else if (path.node.computed && t.isStringLiteral(path.node.property)) {
        const mapped = renameMap.get(path.node.property.value);
        if (mapped) {
          record(path.node.property.value, mapped, tier);
          path.node.property.value = mapped;
        }
      }
    },
    ObjectProperty(path) {
      const tier = getEffectiveTier(path, tierMap);
      if (!targetTiers.has(tier)) return;
      if (path.node.computed) return;
      if (t.isIdentifier(path.node.key)) {
        const mapped = renameMap.get(path.node.key.name);
        if (mapped) {
          record(path.node.key.name, mapped, tier);
          path.node.key.name = mapped;
          path.node.shorthand = false;
        }
      } else if (t.isStringLiteral(path.node.key)) {
        const mapped = renameMap.get(path.node.key.value);
        if (mapped) {
          record(path.node.key.value, mapped, tier);
          path.node.key.value = mapped;
        }
      }
    },
    ObjectMethod(path) {
      const tier = getEffectiveTier(path, tierMap);
      if (!targetTiers.has(tier)) return;
      if (!path.node.computed && t.isIdentifier(path.node.key)) {
        const mapped = renameMap.get(path.node.key.name);
        if (mapped) {
          record(path.node.key.name, mapped, tier);
          path.node.key.name = mapped;
        }
      }
    },
    ClassProperty(path) {
      const tier = getEffectiveTier(path, tierMap);
      if (!targetTiers.has(tier)) return;
      if (!path.node.computed && t.isIdentifier(path.node.key)) {
        const mapped = renameMap.get(path.node.key.name);
        if (mapped) {
          record(path.node.key.name, mapped, tier);
          path.node.key.name = mapped;
        }
      }
    },
    ClassMethod(path) {
      const tier = getEffectiveTier(path, tierMap);
      if (!targetTiers.has(tier)) return;
      if (!path.node.computed && t.isIdentifier(path.node.key)) {
        const mapped = renameMap.get(path.node.key.name);
        if (mapped) {
          record(path.node.key.name, mapped, tier);
          path.node.key.name = mapped;
        }
      }
    },
  });

  return symbols;
}
