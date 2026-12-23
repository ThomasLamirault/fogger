import { describe, expect, it } from "vitest";
import {
  detectGhidraToolchain,
  runGhidraBenchmark,
} from "../src/run-ghidra-bench.js";
import type { ThreejsGameId } from "../src/run-threejs-bench.js";

const GAMES: ThreejsGameId[] = ["orbital-dodge", "dead-district"];

describe("benchmarks Seam 5 (NSA Ghidra Headless WASM resistance — both games)", () => {
  for (const game of GAMES) {
    it(`blocks static WASM discovery and resists NSA Ghidra Headless decompilation on ${game}`, async () => {
      const toolchain = detectGhidraToolchain();
      const report = await runGhidraBenchmark({
        game,
        profile: "v1-default",
        writeCorpus: false,
      });

      // 1. Static discovery must be blocked (no plaintext \0asm / AGFzbQ in JS chunk)
      expect(report.static_wasm_magic_found).toBe(false);

      // 2. Dynamic worst-case dump must capture both obfuscated <4KB sync WASM modules
      expect(report.extracted_wasm_count).toBe(2);
      for (const mod of report.modules) {
        expect(mod.inspection.under_chromium_4kb_sync_limit).toBe(true);
        expect(mod.inspection.has_name_section).toBe(false);
        expect(mod.inspection.plaintext_string_leaks).toEqual([]);
        expect(mod.inspection.plaintext_float_leaks).toEqual([]);
        // Randomized 2-letter export identifiers only (no semantic names)
        for (const exp of mod.inspection.export_names) {
          expect(exp).toMatch(/^[a-z]{2}$/);
        }
      }

      // 3. When NSA Ghidra + ghidra-wasm-plugin are installed locally, verify real Headless decompilation
      if (toolchain && toolchain.wasmPluginInstalled) {
        expect(report.total_ghidra_wall_ms).toBeGreaterThan(0);
        expect(report.total_leaked_markers).toBe(0);
        for (const mod of report.modules) {
          expect(mod.ghidra_available).toBe(true);
          expect(mod.language_id).toBe("Wasm:LE:32:default");
          expect(mod.function_count).toBeGreaterThanOrEqual(2);
          expect(mod.decompiled_count).toBe(mod.function_count);
          expect(mod.failed_count).toBe(0);
          expect(mod.defined_strings).toEqual([]);
          expect(mod.leaked_markers_in_decompiled_c).toEqual([]);
          // WASM CFF (br_table + XOR-delta + decoy states) must inflate instruction count significantly
          expect(mod.instruction_count).toBeGreaterThanOrEqual(240);
        }
      }
    }, 180_000);
  }
});
