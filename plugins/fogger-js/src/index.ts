export * from "./types.js";
export { VmUnsupportedError } from "./passes/vm-bytecode.js";

import { parse } from "@babel/parser";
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

export function transformModule(
  code: string,
  filename: string,
  plan: ExecutionPlan,
  fileTier: Tier = plan.default_tier
): TransformResult {
  const originalBytes = Buffer.byteLength(code, "utf8");
  const warnings: string[] = [];

  if (fileTier === "skip") {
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
      warnings,
    };
  }

  const isTs = /\.(ts|mts|cts|tsx)$/i.test(filename);
  const ast = parse(code, {
    sourceType: "module",
    plugins: isTs ? ["typescript"] : [],
  });

  const tierMap = analyzeDirectives(ast, fileTier);
  if (tierMap.fileTier === "skip") {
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
      warnings,
    };
  }

  const prng = new SeededPrng(plan.build_seed, filename);
  const protectedIds = new Set<string>();
  const symbolMap: SymbolEntry[] = [];

  // 1. GLSL shader protection (before string encryption so shaders get encrypted too)
  const glslRes = runGlslProtectPass(ast, tierMap);

  // 2. String encryption (standard + critical)
  const strRes = runStringEncryptPass(ast, tierMap, prng, protectedIds);

  // 3. MBA / numeric constant encoding (standard + critical)
  runMbaConstantsPass(ast, tierMap, prng, protectedIds);

  // 4. Mini-VM bytecode compilation (critical)
  const vmRes = runVmBytecodePass(
    ast,
    filename,
    tierMap,
    prng,
    plan.vm_fallback,
    protectedIds
  );
  symbolMap.push(...vmRes.symbols);
  warnings.push(...vmRes.warnings);

  // If any critical functions fell back to AST, re-classify them into `standard` for opaque+CFF
  const astHeavyTiers = new Set<Tier>(["standard"]);
  if (vmRes.warnings.length > 0) {
    astHeavyTiers.add("critical");
  }

  // 5. Opaque predicates (standard, plus critical AST fallbacks)
  runOpaquePredicatesPass(ast, tierMap, prng, protectedIds, astHeavyTiers);

  // 6. Control Flow Flattening (standard, plus critical AST fallbacks)
  runCffPass(ast, tierMap, prng, protectedIds, astHeavyTiers);

  // 7. Scope-safe identifier mangling (hot + standard + critical)
  const mangled = runManglePass(ast, filename, tierMap, prng, protectedIds);
  symbolMap.push(...mangled);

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
      virtualized_functions: vmRes.virtualizedFunctions,
      encrypted_strings: strRes.encryptedStrings,
      encrypted_shaders: glslRes.protectedShaders,
    },
    warnings,
  };
}
