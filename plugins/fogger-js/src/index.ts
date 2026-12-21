export * from "./types.js";
export { VmUnsupportedError } from "./passes/vm-bytecode.js";

import { parse } from "@babel/parser";
import * as t from "@babel/types";
import { generate, traverse } from "./babel-compat.js";
import { analyzeDirectives } from "./directives.js";
import { SeededPrng } from "./prng.js";
import { runGlslProtectPass } from "./passes/glsl-protect.js";
import { runStringEncryptPass } from "./passes/string-encrypt.js";
import { runMbaConstantsPass } from "./passes/mba-constants.js";
import { runOpaquePredicatesPass } from "./passes/opaque-predicates.js";
import { runCffPass } from "./passes/cff.js";
import { runVmBytecodePass } from "./passes/vm-bytecode.js";
import { runManglePropertiesPass } from "./passes/mangle-properties.js";
import { runManglePass } from "./passes/mangle.js";
import {
  DEFAULT_PASS_TUNING,
  type ExecutionPlan,
  type SymbolEntry,
  type Tier,
  type TransformResult,
} from "./types.js";

const ALL_TIERS: Tier[] = ["skip", "hot", "standard", "critical"];

function makeSkipResult(code: string, filename: string, originalBytes: number): TransformResult {
  return {
    code,
    symbol_map: [],
    metrics: {
      file: filename,
      tier: "skip",
      original_bytes: originalBytes,
      obfuscated_bytes: originalBytes,
      virtualized_functions: 0,
      encrypted_strings: 0,
      encrypted_shaders: 0,
    },
    warnings: [],
  };
}

function tiersWithPass(plan: ExecutionPlan, passName: string): Set<Tier> {
  const tiers = new Set<Tier>();
  for (const tier of ALL_TIERS) {
    const passes = plan.passes_by_tier[tier] ?? [];
    if (passes.includes(passName)) {
      tiers.add(tier);
    }
  }
  return tiers;
}

/**
 * Computes canonical pass execution order directly from `ExecutionPlan.passes_by_tier`.
 */
function orderedPassNames(plan: ExecutionPlan): string[] {
  const ordered: string[] = [];
  const seen = new Set<string>();
  for (const tier of ["critical", "standard", "hot"] as Tier[]) {
    for (const passName of plan.passes_by_tier[tier] ?? []) {
      if (!seen.has(passName)) {
        seen.add(passName);
        ordered.push(passName);
      }
    }
  }
  // Ensure `mangle` always runs last if present across tiers
  const mangleIdx = ordered.indexOf("mangle");
  if (mangleIdx !== -1 && mangleIdx !== ordered.length - 1) {
    ordered.splice(mangleIdx, 1);
    ordered.push("mangle");
  }
  return ordered;
}

export function transformModule(
  code: string,
  filename: string,
  plan: ExecutionPlan,
  fileTier: Tier = plan.default_tier
): TransformResult {
  const originalBytes = Buffer.byteLength(code, "utf8");
  if (fileTier === "skip") {
    return makeSkipResult(code, filename, originalBytes);
  }

  const isTs = /\.(ts|mts|cts|tsx)$/i.test(filename);
  const ast = parse(code, {
    sourceType: "module",
    plugins: isTs ? ["typescript"] : [],
  });

  const tierMap = analyzeDirectives(ast, fileTier);
  if (tierMap.fileTier === "skip") {
    return makeSkipResult(code, filename, originalBytes);
  }

  const prng = new SeededPrng(plan.build_seed, filename);
  const protectedIds = new Set<string>();
  const symbolMap: SymbolEntry[] = [];
  const warnings: string[] = [];

  let encryptedShaders = 0;
  let encryptedStrings = 0;
  let virtualizedFunctions = 0;
  let vmFallbackNodes = new WeakSet<t.Node>();

  const passSequence = orderedPassNames(plan);
  const tuning = plan.tuning ?? DEFAULT_PASS_TUNING;
  let ranOpaque = false;
  let ranCff = false;

  for (const passName of passSequence) {
    const targetTiers = tiersWithPass(plan, passName);
    if (passName === "glsl-protect") {
      encryptedShaders += runGlslProtectPass(ast, tierMap, targetTiers).protectedShaders;
    } else if (passName === "mangle-properties") {
      symbolMap.push(
        ...runManglePropertiesPass(
          ast,
          filename,
          tierMap,
          plan.build_seed,
          plan.mangle_properties ?? [],
          targetTiers
        )
      );
    } else if (passName === "string-encrypt") {
      encryptedStrings += runStringEncryptPass(ast, tierMap, prng, protectedIds, targetTiers).encryptedStrings;
    } else if (passName === "mba-constants") {
      runMbaConstantsPass(
        ast,
        tierMap,
        prng,
        protectedIds,
        targetTiers,
        plan.mba_templates ?? [],
        tuning
      );
    } else if (passName === "vm-bytecode") {
      const vmRes = runVmBytecodePass(
        ast,
        filename,
        tierMap,
        prng,
        plan.vm_fallback,
        protectedIds,
        targetTiers,
        plan.mba_templates ?? [],
        tuning,
        plan.vm_backend ?? "wasm"
      );
      virtualizedFunctions += vmRes.virtualizedFunctions;
      vmFallbackNodes = vmRes.fallbackNodes;
      symbolMap.push(...vmRes.symbols);
      warnings.push(...vmRes.warnings);
    } else if (passName === "opaque-predicates") {
      runOpaquePredicatesPass(ast, tierMap, prng, protectedIds, targetTiers, vmFallbackNodes, tuning);
      ranOpaque = true;
    } else if (passName === "cff-light" || passName === "cff-heavy") {
      runCffPass(ast, tierMap, prng, protectedIds, targetTiers, vmFallbackNodes, tuning);
      ranCff = true;
    } else if (passName === "mangle") {
      // Ensure VM AST fallback functions receive heavy opaque + CFF even if `standard` had none
      if (warnings.length > 0) {
        if (!ranOpaque) {
          runOpaquePredicatesPass(ast, tierMap, prng, protectedIds, new Set(), vmFallbackNodes, tuning);
        }
        if (!ranCff) {
          runCffPass(ast, tierMap, prng, protectedIds, new Set(), vmFallbackNodes, tuning);
        }
      }
      symbolMap.push(...runManglePass(ast, filename, tierMap, prng, protectedIds, targetTiers));
    }
  }

  const output = generate(ast, {
    compact: true,
    comments: false,
  }).code;

  return {
    code: output,
    symbol_map: symbolMap,
    metrics: {
      file: filename,
      tier: tierMap.fileTier,
      original_bytes: originalBytes,
      obfuscated_bytes: Buffer.byteLength(output, "utf8"),
      virtualized_functions: virtualizedFunctions,
      encrypted_strings: encryptedStrings,
      encrypted_shaders: encryptedShaders,
    },
    warnings,
  };
}

export interface ChunkMangleResult {
  code: string;
  symbol_map: SymbolEntry[];
}

/**
 * Post-bundle chunk-level top-level mangler: renames non-exported, non-imported
 * top-level bindings (merged cross-module functions and runtime helper prefixes)
 * into uniform seeded identifiers while preserving chunk imports/exports and 0% hot-path overhead.
 */
export function mangleChunk(
  code: string,
  chunkName: string,
  plan: ExecutionPlan
): ChunkMangleResult {
  const ast = parse(code, { sourceType: "module" });
  const prng = new SeededPrng(plan.build_seed, `chunk:${chunkName}`);
  const exportedNames = new Set<string>();
  const importedNames = new Set<string>();
  const symbolMap: SymbolEntry[] = [];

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
    Program: {
      exit(path) {
        const bindingNames = Object.keys(path.scope.bindings);
        for (const name of bindingNames) {
          if (exportedNames.has(name) || importedNames.has(name)) continue;
          if (name.startsWith("_0x")) continue;
          const binding = path.scope.bindings[name];
          if (!binding) continue;
          const newName = prng.ident("_0x");
          path.scope.rename(name, newName);
          symbolMap.push({
            original: name,
            obfuscated: newName,
            file: chunkName,
            kind: binding.kind === "hoisted" ? "function" : "identifier",
            tier: "standard",
          });
        }
      },
    },
  });

  const output = generate(ast, { compact: true, comments: false }).code;
  return { code: output, symbol_map: symbolMap };
}

export interface ChunkComplexityMetrics {
  bytes: number;
  ast_nodes: number;
  branch_edges: number;
  bitwise_arithmetic_ops: number;
  nonlinear_imul_calls: number;
  switch_cases: number;
  static_resistance_score: number;
}

const BIT_ARITH_OPS = new Set(["^", "&", "|", "+", "-", "*", "<<", ">>", ">>>"]);

/**
 * Computes deterministic static AST complexity metrics on an obfuscated JS chunk.
 * Acts as a fast, zero-network surrogate aligned with `morluto/rea`'s static graph explosion
 * for adversarial multi-objective pass tuning (Acoda-style).
 */
export function analyzeChunkComplexity(code: string): ChunkComplexityMetrics {
  const ast = parse(code, { sourceType: "module" });
  let astNodes = 0;
  let branchEdges = 0;
  let bitwiseArithOps = 0;
  let nonlinearImulCalls = 0;
  let switchCases = 0;

  traverse(ast, {
    enter(path) {
      astNodes++;
      const node = path.node;
      if (t.isSwitchCase(node)) {
        switchCases++;
        branchEdges++;
      } else if (
        t.isIfStatement(node) ||
        t.isConditionalExpression(node) ||
        t.isLogicalExpression(node) ||
        t.isWhileStatement(node) ||
        t.isForStatement(node)
      ) {
        branchEdges++;
      } else if (t.isBinaryExpression(node) && BIT_ARITH_OPS.has(node.operator)) {
        bitwiseArithOps++;
      } else if (t.isUnaryExpression(node) && node.operator === "~") {
        bitwiseArithOps++;
      } else if (
        t.isCallExpression(node) &&
        t.isMemberExpression(node.callee) &&
        t.isIdentifier(node.callee.object, { name: "Math" }) &&
        t.isIdentifier(node.callee.property, { name: "imul" })
      ) {
        nonlinearImulCalls++;
      }
    },
  });

  // Composite static resistance score weighting AST graph size, CFG branch fan-out,
  // non-linear degree-2 MBA density, and bitwise/arithmetic operator density.
  const score =
    astNodes * 0.004 +
    branchEdges * 0.08 +
    nonlinearImulCalls * 0.14 +
    bitwiseArithOps * 0.006;

  return {
    bytes: Buffer.byteLength(code, "utf8"),
    ast_nodes: astNodes,
    branch_edges: branchEdges,
    bitwise_arithmetic_ops: bitwiseArithOps,
    nonlinear_imul_calls: nonlinearImulCalls,
    switch_cases: switchCases,
    static_resistance_score: Number(score.toFixed(2)),
  };
}
