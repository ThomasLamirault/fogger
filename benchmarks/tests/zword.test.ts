import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  detectZwordToolchain,
  runZwordBenchmark,
  type ZwordGameReport,
} from "../src/run-zword-bench.js";
import type { ThreejsGameId } from "../src/run-threejs-bench.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_ROOT = path.resolve(__dirname, "../../data/games/threejs");
const GAMES: ThreejsGameId[] = ["orbital-dodge", "dead-district"];

describe("benchmarks Seam 5 (sai2fast/zword WASM resistance — both games)", () => {
  for (const game of GAMES) {
    it(`blocks static Zword discovery and resists Zword WASM decompilation on ${game}`, async () => {
      const toolchain = detectZwordToolchain();
      const report = await runZwordBenchmark({
        game,
        profile: "v1-default",
        writeCorpus: false,
      });

      // 1. Static discovery must be blocked (no plaintext \0asm / AGFzbQ; zword inspect returns "unknown")
      expect(report.static_wasm_magic_found).toBe(false);
      if (toolchain) {
        expect(report.static_zword_inspect_kind).toBe("unknown");
      }

      // 2. Dynamic worst-case dump must capture both obfuscated <4KB sync WASM modules
      expect(report.extracted_wasm_count).toBe(2);
      for (const mod of report.modules) {
        expect(mod.inspection.under_chromium_4kb_sync_limit).toBe(true);
        expect(mod.inspection.has_name_section).toBe(false);
        expect(mod.inspection.plaintext_string_leaks).toEqual([]);
        expect(mod.inspection.plaintext_float_leaks).toEqual([]);
        for (const exp of mod.inspection.export_names) {
          expect(exp).toMatch(/^[a-z]{2}$/);
        }
        if (toolchain) {
          expect(mod.zword_available).toBe(true);
          expect(mod.zword_inspect_kind).toBe("wasm");
          expect(mod.function_count).toBeGreaterThanOrEqual(2);

          // Full sweep assertions (runs outside strict macOS Seatbelt path-trust sandbox)
          if (mod.zword_sweep_executed) {
            expect(mod.complete_count).toBe(mod.function_count);
            expect(mod.failed_count).toBe(0);
            expect(mod.total_operators).toBeGreaterThan(0);
            expect(mod.leaked_markers_in_pseudocode).toEqual([]);
          }
        }
      }

      // 3. Committed Evaluation Corpus Zword metrics & pseudocode must exist with zero leaks
      const corpusDir = path.join(DATA_ROOT, game, "v1-default");
      const metricsPath = path.join(corpusDir, "zword-metrics.json");
      const reportPath = path.join(corpusDir, "zword-report.md");
      expect(fs.existsSync(metricsPath)).toBe(true);
      expect(fs.existsSync(reportPath)).toBe(true);

      const saved = JSON.parse(fs.readFileSync(metricsPath, "utf8")) as ZwordGameReport;
      expect(saved.game).toBe(game);
      expect(saved.static_zword_inspect_kind).toBe("unknown");
      expect(saved.extracted_wasm_count).toBe(2);
      expect(saved.total_leaked_markers).toBe(0);
      expect(saved.total_zword_wall_ms).toBeGreaterThan(0);
      for (const mod of saved.modules) {
        expect(mod.zword_sweep_executed).toBe(true);
        expect(mod.complete_count).toBe(mod.function_count);
        expect(mod.leaked_markers_in_pseudocode).toEqual([]);
        expect(fs.existsSync(path.join(corpusDir, "deobfuscated/zword", `${mod.wasm_file}.txt`))).toBe(true);
      }
    }, 60_000);
  }
});
