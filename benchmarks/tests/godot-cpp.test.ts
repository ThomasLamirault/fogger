import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  detectCppToolchain,
  runGodotCppBenchmark,
} from "../src/run-godot-bench.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "../..");
const DATA_DIR = path.join(REPO_ROOT, "data/games/godot/vault-breaker/v1-default");

describe("benchmarks Seam 6 (fogger-cpp LLVM 23 + Godot 4.8 GDExtension + Ghidra/Zword ARM64)", () => {
  it("runs fogger-cxx Rust wrapper end-to-end and guards against Apple Clang", () => {
    const tc = detectCppToolchain();
    if (!tc) return;

    const foggerCxx = path.join(REPO_ROOT, "target/debug/fogger-cxx");
    expect(fs.existsSync(foggerCxx)).toBe(true);

    // 1. Explicit Apple Clang guard on macOS
    if (process.platform === "darwin" && fs.existsSync("/usr/bin/clang++")) {
      expect(() =>
        execFileSync(foggerCxx, ["--version"], {
          env: { ...process.env, FOGGER_CXX: "/usr/bin/clang++" },
          stdio: "pipe",
        })
      ).toThrow(/Apple Clang/i);
    }

    // 2. Compile and run a small C++ program with critical annotations via fogger-cxx
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "fogger-cxx-test-"));
    try {
      fs.writeFileSync(
        path.join(tmp, "fogger.toml"),
        'language = "cpp"\ndefault_tier = "critical"\nseed = "00112233445566778899aabbccddeeff"\n[cpp]\nkeep_exports = ["main"]\n'
      );
      const srcPath = path.join(tmp, "sample.cpp");
      const binPath = path.join(tmp, "sample");
      fs.writeFileSync(
        srcPath,
        `#include "fogger.hpp"
#include <cstdio>
FOGGER_CRITICAL static double calc(double x) {
  const char *tag = "CXX_WRAPPER_SECRET";
  double v = x * 1.85 + 18.5;
  return tag[0] == 'C' ? v : -1.0;
}
int main() {
  std::printf("%.2f\\n", calc(10.0));
  return 0;
}
`
      );
      execFileSync(foggerCxx, ["-O2", srcPath, "-o", binPath], {
        cwd: tmp,
        stdio: "pipe",
        timeout: 30_000,
      });
      const out = execFileSync(binPath, [], { encoding: "utf8" }).trim();
      expect(out).toBe("37.00");

      const binStrings = execFileSync("strings", [binPath], { encoding: "utf8" });
      expect(binStrings).not.toContain("CXX_WRAPPER_SECRET");
      expect(fs.existsSync(path.join(tmp, ".fogger/execution-plan.json"))).toBe(true);
      expect(fs.existsSync(path.join(tmp, ".fogger/symbol-map.json"))).toBe(true);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  }, 60_000);

  it("verifies vault-breaker equivalence, 500-entity hot latency, Godot 4.8 headless load, and Ghidra/Zword ARM64 resistance", async () => {
    const tc = detectCppToolchain();
    if (!tc) return;

    const report = await runGodotCppBenchmark({ writeCorpus: false });

    // 1. Functional equivalence & 500-entity hot-tier latency budget
    expect(report.equivalence.functionalMatch).toBe(true);
    expect(report.equivalence.seal).toMatch(/^VB_VAULT_SEAL_V1-[A-Z0-9]{8}$/);
    expect(report.equivalence.obfuscatedTickUs).toBeLessThan(100); // < 0.1 ms per 500-entity tick

    // 2. Real Godot 4.8 headless GDExtension smoke test
    if (report.godot_smoke.executed) {
      expect(report.godot_smoke.ok).toBe(true);
      expect(report.godot_smoke.seal).toBe(report.equivalence.seal);
    }

    // 3. Raw Mach-O string & symbol hygiene: baseline leaks, obfuscated has 0 leaks
    expect(report.raw_binary_leaks.baseline_strings_leaks.length).toBeGreaterThanOrEqual(2);
    expect(report.raw_binary_leaks.obfuscated_strings_leaks).toEqual([]);
    expect(report.raw_binary_leaks.obfuscated_nm_internal_symbols).toEqual([]);

    // 4. Real NSA Ghidra 12.0 Headless ARM64 Mach-O decompilation comparison
    if (report.ghidra.available && report.ghidra.baseline && report.ghidra.obfuscated) {
      expect(report.ghidra.baseline.leaked_markers.length).toBeGreaterThanOrEqual(4);
      expect(report.ghidra.obfuscated.leaked_markers).toEqual([]);
      expect(report.ghidra.obfuscated.leaked_internal_symbols).toEqual([]);
      expect(report.ghidra.obfuscated.instruction_count).toBeGreaterThan(
        report.ghidra.baseline.instruction_count
      );
    }

    // 5. Real Zword v0.2.4 ARM64 Mach-O comparison + committed corpus check
    if (report.zword.available && report.zword.obfuscated?.sweep_executed) {
      expect(report.zword.obfuscated.vb_vault_string_hits).toBe(0);
      expect(report.zword.obfuscated.alphabet_string_hits).toBe(0);
      expect(report.zword.obfuscated.leaked_markers).toEqual([]);
      expect(report.zword.obfuscated.leaked_internal_symbols).toEqual([]);
    }

    // 6. Committed corpus text/JSON reports must exist with zero binary .dylib files in data/
    expect(fs.existsSync(path.join(DATA_DIR, "metrics.json"))).toBe(true);
    expect(fs.existsSync(path.join(DATA_DIR, "ghidra-report.md"))).toBe(true);
    expect(fs.existsSync(path.join(DATA_DIR, "zword-report.md"))).toBe(true);
    const allFiles = fs.readdirSync(DATA_DIR);
    expect(allFiles.some((f) => f.endsWith(".dylib") || f.endsWith(".so"))).toBe(false);
  }, 180_000);
});
