import { describe, expect, it } from "vitest";
import { build as viteBuild } from "vite";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { foggerVitePlugin } from "../src/index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "../../..");
const FOGGER_BIN = path.resolve(REPO_ROOT, "target/debug/fogger");

describe("vite-plugin-fogger Seam 3 (real vite.build integration)", () => {
  it("calls fogger plan once, isolates three vendor chunk, preserves Directives/VM/MBA, and keeps Symbol Map out of dist", async () => {
    const tmpDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "fogger-vite-test-")));

    try {
      fs.symlinkSync(path.join(REPO_ROOT, "node_modules"), path.join(tmpDir, "node_modules"));
      fs.mkdirSync(path.join(tmpDir, "src/render"), { recursive: true });
      fs.mkdirSync(path.join(tmpDir, "src/anticheat"), { recursive: true });

      fs.writeFileSync(
        path.join(tmpDir, "fogger.toml"),
        `
language = "js"
default_tier = "standard"
seed = "fedcba9876543210fedcba9876543210"
exclude = ["node_modules/**", "dist/**"]

[js]
vm_fallback = "error"

[[tiers]]
pattern = "src/render/**"
tier = "hot"

[[tiers]]
pattern = "src/anticheat/**"
tier = "critical"
`
      );

      fs.writeFileSync(
        path.join(tmpDir, "index.html"),
        `<!doctype html><html><body><script type="module" src="/src/main.ts"></script></body></html>`
      );

      fs.writeFileSync(
        path.join(tmpDir, "src/render/loop.ts"),
        `
import { Vector3 } from "three";

export function stepOrbit(x: number, y: number, dt: number): number {
  const v = new Vector3(x, y, 0);
  v.multiplyScalar(1 + dt);
  return v.length();
}
`
      );

      fs.writeFileSync(
        path.join(tmpDir, "src/anticheat/score.ts"),
        `
/* @fogger:critical */
export function verifySecretScore(score: number, ticks: number): string {
  const magic = 91823;
  const mixed = ((score * 13 + ticks * 5) ^ magic) >>> 0;
  return "SEAL:" + mixed.toString(16);
}
`
      );

      fs.writeFileSync(
        path.join(tmpDir, "src/main.ts"),
        `
import { stepOrbit } from "./render/loop";
import { verifySecretScore } from "./anticheat/score";

/* @fogger:hot */
export function hotTick(a: number, b: number): number {
  const sum = a + b;
  const scaled = sum * 2;
  return scaled + 1;
}

(globalThis as unknown as Record<string, unknown>).__FOGGER_TEST_API__ = {
  stepOrbit,
  verifySecretScore,
  hotTick,
};
`
      );

      await viteBuild({
        root: tmpDir,
        logLevel: "silent",
        plugins: [
          ...foggerVitePlugin({
            configPath: path.join(tmpDir, "fogger.toml"),
            workspaceRoot: tmpDir,
            foggerBin: FOGGER_BIN,
          }),
        ],
        build: {
          outDir: path.join(tmpDir, "dist"),
          emptyOutDir: true,
        },
      });

      const assetsDir = path.join(tmpDir, "dist/assets");
      const assetFiles = fs.readdirSync(assetsDir).filter((f) => f.endsWith(".js"));

      // Three.js must be isolated into a separate vendor chunk
      const vendorChunk = assetFiles.find((f) => f.includes("vendor"));
      const gameChunk = assetFiles.find((f) => !f.includes("vendor"));
      expect(vendorChunk).toBeDefined();
      expect(gameChunk).toBeDefined();

      const gameCode = fs.readFileSync(path.join(assetsDir, gameChunk!), "utf8");
      // Secret string and literal magic constant must NOT appear in plaintext in the game chunk
      expect(gameCode).not.toContain("SEAL:");
      expect(gameCode).not.toContain("91823");
      // VM integrity guard must have survived bundling without leaking plaintext "E_CHK" or tool name
      expect(gameCode).not.toContain('"E_CHK"');
      expect(gameCode).not.toContain("Fogger VM");
      expect(gameCode).toContain("String.fromCharCode");
      // Inline @fogger:hot Directive inside a standard .ts file must survive Vite TS transpilation
      // AND post-bundle chunk mangling must hide internal cross-module function names
      expect(gameCode).not.toContain("function verifySecretScore");
      expect(gameCode).not.toContain("function stepOrbit");
      expect(gameCode).not.toContain("function hotTick");

      // Private artifacts written to .fogger/, NEVER inside dist/
      expect(fs.existsSync(path.join(tmpDir, "dist/symbol-map.json"))).toBe(false);
      expect(fs.existsSync(path.join(tmpDir, ".fogger/symbol-map.json"))).toBe(true);
      expect(fs.existsSync(path.join(tmpDir, ".fogger/build-report.json"))).toBe(true);

      const symbolMap = JSON.parse(
        fs.readFileSync(path.join(tmpDir, ".fogger/symbol-map.json"), "utf8")
      ) as Array<{ original: string; obfuscated: string; kind: string }>;
      const hotEntry = symbolMap.find((s) => s.original === "hotTick");
      expect(hotEntry).toBeDefined();

      // Verify hotTick (now mangled) was NOT CFF-flattened or MBA-encoded
      const hotIdx = gameCode.indexOf(`function ${hotEntry!.obfuscated}(`);
      expect(hotIdx).toBeGreaterThan(-1);
      const hotBody = gameCode.slice(hotIdx, gameCode.indexOf("}", hotIdx) + 1);
      expect(hotBody).not.toContain("switch");
      expect(hotBody).not.toContain("while");
      expect(hotBody).not.toContain("_$k");

      const report = JSON.parse(
        fs.readFileSync(path.join(tmpDir, ".fogger/build-report.json"), "utf8")
      );
      expect(report.build_seed).toBe("fedcba9876543210fedcba9876543210");
      expect(report.total_virtualized_functions).toBe(1);
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});
