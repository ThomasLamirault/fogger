import * as t from "@babel/types";
import { traverse } from "../babel-compat.js";
import { getEffectiveTier, type TierMap } from "../directives.js";
import type { SeededPrng } from "../prng.js";
import type { SymbolEntry } from "../types.js";

/**
 * Scope-safe identifier mangling using Babel's scope analyzer.
 * Preserves all exported bindings, imported bindings, and runtime helper identifiers.
 */
export function runManglePass(
  ast: t.File,
  filename: string,
  tierMap: TierMap,
  prng: SeededPrng,
  protectedIds: Set<string>
): SymbolEntry[] {
  const symbols: SymbolEntry[] = [];
  const exportedNames = new Set<string>();
  const importedNames = new Set<string>();

  traverse(ast, {
    ImportSpecifier(path) {
      importedNames.add(path.node.local.name);
    },
    ImportDefaultSpecifier(path) {
      importedNames.add(path.node.local.name);
    },
    ImportNamespaceSpecifier(path) {
      importedNames.add(path.node.local.name);
    },
    ExportNamedDeclaration(path) {
      if (path.node.declaration) {
        if (t.isFunctionDeclaration(path.node.declaration) && path.node.declaration.id) {
          exportedNames.add(path.node.declaration.id.name);
        } else if (t.isClassDeclaration(path.node.declaration) && path.node.declaration.id) {
          exportedNames.add(path.node.declaration.id.name);
        } else if (t.isVariableDeclaration(path.node.declaration)) {
          for (const d of path.node.declaration.declarations) {
            if (t.isIdentifier(d.id)) exportedNames.add(d.id.name);
          }
        }
      }
      for (const spec of path.node.specifiers) {
        if (t.isExportSpecifier(spec)) {
          exportedNames.add(spec.local.name);
        }
      }
    },
    ExportDefaultDeclaration(path) {
      const decl = path.node.declaration;
      if (t.isIdentifier(decl)) exportedNames.add(decl.name);
      if ((t.isFunctionDeclaration(decl) || t.isClassDeclaration(decl)) && decl.id) {
        exportedNames.add(decl.id.name);
      }
    },
  });

  // Rename function-local bindings and parameters
  traverse(ast, {
    Function(path) {
      const tier = getEffectiveTier(path, tierMap);
      if (tier === "skip") return;
      if (path.isFunctionDeclaration() && path.node.id && protectedIds.has(path.node.id.name)) {
        return;
      }

      const bindingNames = Object.keys(path.scope.bindings);
      for (const name of bindingNames) {
        if (name.startsWith("_0x") || name.startsWith("_$")) continue;
        if (protectedIds.has(name)) continue;
        const binding = path.scope.bindings[name];
        if (!binding) continue;
        const newName = prng.ident("_0x");
        path.scope.rename(name, newName);
        symbols.push({
          original: name,
          obfuscated: newName,
          file: filename,
          kind: binding.kind === "hoisted" ? "function" : "identifier",
          tier,
        });
      }
    },
    Program: {
      exit(path) {
        if (tierMap.fileTier === "skip") return;
        const bindingNames = Object.keys(path.scope.bindings);
        for (const name of bindingNames) {
          if (
            exportedNames.has(name) ||
            importedNames.has(name) ||
            protectedIds.has(name) ||
            name.startsWith("_0x") ||
            name.startsWith("_$")
          ) {
            continue;
          }
          const binding = path.scope.bindings[name];
          if (!binding) continue;
          const bindingTier = getEffectiveTier(binding.path, tierMap);
          if (bindingTier === "skip") continue;
          const newName = prng.ident("_0x");
          path.scope.rename(name, newName);
          symbols.push({
            original: name,
            obfuscated: newName,
            file: filename,
            kind: binding.kind === "hoisted" ? "function" : "identifier",
            tier: bindingTier,
          });
        }
      },
    },
  });

  return symbols;
}
