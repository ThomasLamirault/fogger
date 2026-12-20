export * from "./types.js";
export { VmUnsupportedError } from "./passes/vm-bytecode.js";

import { parse } from "@babel/parser";
import * as t from "@babel/types";
import { generate } from "./babel-compat.js";
import { analyzeDirectives } from "./directives.js";
import { SeededPrng } from "./prng.js";
import { runGlslProtectPass } from "./passes/glsl-protect.js";
import { runStringEncryptPass } from "./passes/string-encrypt.js";
import { runMbaConstantsPass } from "./passes/mba-constants.js";
import { runOpaquePredicatesPass } from "./passes/opaque-predicates.js";
import { runCffPass } from "./passes/cff.js";
import { runVmBytecodePass } from "./passes/vm-bytecode.js";
import { runManglePass } from "./passes/mangle.js";
import type { ExecutionPlan, SymbolEntry, Tier, TransformResult } from "./types.js";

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
  let ranOpaque = false;
  let ranCff = false;

  for (const passName of passSequence) {
    const targetTiers = tiersWithPass(plan, passName);
    if (passName === "glsl-protect") {
      encryptedShaders += runGlslProtectPass(ast, tierMap, targetTiers).protectedShaders;
    } else if (passName === "string-encrypt") {
      encryptedStrings += runStringEncryptPass(ast, tierMap, prng, protectedIds, targetTiers).encryptedStrings;
    } else if (passName === "mba-constants") {
      runMbaConstantsPass(ast, tierMap, prng, protectedIds, targetTiers);
    } else if (passName === "vm-bytecode") {
      const vmRes = runVmBytecodePass(
        ast,
        filename,
        tierMap,
        prng,
        plan.vm_fallback,
        protectedIds,
        targetTiers
      );
      virtualizedFunctions += vmRes.virtualizedFunctions;
      vmFallbackNodes = vmRes.fallbackNodes;
      symbolMap.push(...vmRes.symbols);
      warnings.push(...vmRes.warnings);
    } else if (passName === "opaque-predicates") {
      runOpaquePredicatesPass(ast, tierMap, prng, protectedIds, targetTiers, vmFallbackNodes);
      ranOpaque = true;
    } else if (passName === "cff-light" || passName === "cff-heavy") {
      runCffPass(ast, tierMap, prng, protectedIds, targetTiers, vmFallbackNodes);
      ranCff = true;
    } else if (passName === "mangle") {
      // Ensure VM AST fallback functions receive heavy opaque + CFF even if `standard` had none
      if (warnings.length > 0) {
        if (!ranOpaque) {
          runOpaquePredicatesPass(ast, tierMap, prng, protectedIds, new Set(), vmFallbackNodes);
        }
        if (!ranCff) {
          runCffPass(ast, tierMap, prng, protectedIds, new Set(), vmFallbackNodes);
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
