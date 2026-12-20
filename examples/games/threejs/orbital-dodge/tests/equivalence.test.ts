import { describe, expect, it } from "vitest";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { transformModule, type ExecutionPlan } from "@fogger/js";
import {
  calculateDamage,
  computeScoreSignature,
  deriveSessionToken,
} from "../src/anticheat/security.js";
import { createInitialState, stepSimulation } from "../src/gameplay/simulation.js";
import { getShieldShaderSpec } from "../src/shaders/shield.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const GAME_ROOT = path.resolve(__dirname, "..");
const REPO_ROOT = path.resolve(GAME_ROOT, "../../../..");
const FOGGER_BIN = path.resolve(REPO_ROOT, "target/debug/fogger");

async function loadObfuscatedModule<T>(code: string): Promise<T> {
  const b64 = Buffer.from(code, "utf8").toString("base64");
  return (await import(`data:text/javascript;base64,${b64}`)) as T;
}

function getGameExecutionPlan(): ExecutionPlan {
  const out = execFileSync(
    FOGGER_BIN,
    ["plan", "--config", path.join(GAME_ROOT, "fogger.toml")],
    { encoding: "utf8" }
  );
  return JSON.parse(out) as ExecutionPlan;
}

describe("orbital-dodge Seam 4 (functional equivalence baseline vs fogger)", () => {
  it("produces bit-identical results on all 3 critical targets after VM obfuscation and strips plaintext secrets", async () => {
    const plan = getGameExecutionPlan();
    const rawTs = fs.readFileSync(path.join(GAME_ROOT, "src/anticheat/security.ts"), "utf8");
    // Strip TypeScript parameter/return type annotations identically to Vite's TS transpile step
    const jsCode = rawTs
      .replace(/:\s*(number|string)\b/g, "");

    const res = transformModule(jsCode, "src/anticheat/security.js", plan, "critical");

    expect(res.metrics.virtualized_functions).toBe(3);
    expect(res.code).not.toContain("ORB_V1_SEAL");
    expect(res.code).not.toContain("ABCDEFGHJKLMNPQRSTUVWXYZ23456789");

    const obf = await loadObfuscatedModule<{
      computeScoreSignature: typeof computeScoreSignature;
      calculateDamage: typeof calculateDamage;
      deriveSessionToken: typeof deriveSessionToken;
    }>(res.code);

    for (const [score, ticks, hits] of [
      [0, 0, 0],
      [420, 120, 1],
      [1850, 960, 7],
      [99999, 14400, 23],
    ]) {
      expect(obf.computeScoreSignature(score, ticks, hits)).toBe(
        computeScoreSignature(score, ticks, hits)
      );
    }

    for (const [dist, vel, shield] of [
      [2.5, 10, 40],
      [1.65, 15, 10],
      [0.8, 14, 12],
      [0.2, 8, 40],
      [0.05, 16, 0],
    ]) {
      expect(obf.calculateDamage(dist, vel, shield)).toBe(
        calculateDamage(dist, vel, shield)
      );
    }

    for (const [player, wave] of [
      ["PILOT_042", 1],
      ["ACE_99", 5],
      ["SHADOW", 12],
    ] as const) {
      expect(obf.deriveSessionToken(player, wave)).toBe(deriveSessionToken(player, wave));
    }
  });

  it("keeps deterministic gameplay simulation consistent across 120 ticks", () => {
    const stateA = createInitialState("PILOT_042", 64);
    const stateB = createInitialState("PILOT_042", 64);
    for (let i = 0; i < 120; i++) {
      const ix = i % 30 < 15 ? 1 : -1;
      const iy = i % 20 < 10 ? 0.5 : -0.5;
      stepSimulation(stateA, 1 / 60, ix, iy);
      stepSimulation(stateB, 1 / 60, ix, iy);
    }
    expect(stateA.score).toBe(stateB.score);
    expect(stateA.hp).toBe(stateB.hp);
    expect(stateA.scoreSignature).toBe(stateB.scoreSignature);
    expect(stateA.sessionToken).toBe(stateB.sessionToken);
  });

  it("encrypts orbital-dodge GLSL shaders while preserving #include and uniforms at runtime", async () => {
    const plan = getGameExecutionPlan();
    const origSpec = getShieldShaderSpec();
    const raw = `
      export function getShieldShaderSpec() {
        return {
          vertexShader: /* glsl */ ${JSON.stringify(origSpec.vertexShader)},
          fragmentShader: /* glsl */ ${JSON.stringify(origSpec.fragmentShader)},
        };
      }
    `;
    const res = transformModule(raw, "src/shaders/shield.js", plan, "standard");
    expect(res.metrics.encrypted_shaders).toBe(2);
    expect(res.code).not.toContain("proprietary pulse geometry");
    expect(res.code).not.toContain("gl_FragColor");

    const obf = await loadObfuscatedModule<{ getShieldShaderSpec: typeof getShieldShaderSpec }>(
      res.code
    );
    const spec = obf.getShieldShaderSpec();
    expect(spec.vertexShader).toContain("#include <common>");
    expect(spec.vertexShader).toContain("uniform float uTime;");
    expect(spec.fragmentShader).toContain("uniform float uDanger;");
    expect(spec.vertexShader).not.toContain("proprietary pulse geometry");
  });
});
