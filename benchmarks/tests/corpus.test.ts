import { describe, expect, it } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { runThreejsBenchmark } from "../src/run-threejs-bench.js";

describe("benchmarks Seam 5 (Evaluation Corpus runner)", () => {
  it("generates metrics.json, game-only chunks, webcrack/synchrony outputs, and rea templates with zero secret leaks", async () => {
    const tmpRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "fogger-bench-")));
    try {
      const metrics = await runThreejsBenchmark({
        profile: "v1-default",
        outputRoot: tmpRoot,
      });

      expect(metrics.game).toBe("orbital-dodge");
      expect(metrics.virtualized_functions).toBeGreaterThanOrEqual(3);
      expect(metrics.baseline_game_bytes).toBeGreaterThan(0);
      expect(metrics.obfuscated_game_bytes).toBeGreaterThan(0);

      const runDir = path.join(tmpRoot, "orbital-dodge", "v1-default");
      expect(fs.existsSync(path.join(runDir, "metrics.json"))).toBe(true);
      expect(fs.existsSync(path.join(runDir, "obfuscated/game.js"))).toBe(true);
      expect(fs.existsSync(path.join(runDir, "deobfuscated/webcrack/game.js"))).toBe(true);
      expect(fs.existsSync(path.join(runDir, "deobfuscated/synchrony/game.js"))).toBe(true);
      expect(fs.existsSync(path.join(runDir, "challenges.md"))).toBe(true);
      expect(fs.existsSync(path.join(runDir, "rea-report.md"))).toBe(true);

      // Must NEVER copy vendor-three into the Evaluation Corpus
      const obfFiles = fs.readdirSync(path.join(runDir, "obfuscated"));
      expect(obfFiles.some((f) => f.includes("vendor"))).toBe(false);

      // Verify zero plaintext secret leaks after webcrack and synchrony
      for (const check of metrics.deobfuscation_checks) {
        expect(check.leaked_markers, `leaks found in ${check.tool}`).toEqual([]);
      }
    } finally {
      fs.rmSync(tmpRoot, { recursive: true, force: true });
    }
  }, 30000);
});
