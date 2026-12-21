import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { transformModule, type ExecutionPlan } from "@fogger/js";
import {
  calculateBulletDamage,
  computeKillPoints,
  computeLeaderboardSeal,
  rollWeaponDrop,
} from "../src/anticheat/scoring";
import {
  createInitialGameState,
  getTargetZombieCap,
  stepGameSimulation,
  WAVE_INTERVAL_SEC,
  type PlayerInput,
} from "../src/gameplay/simulation";
import { WEAPONS } from "../src/gameplay/weapons";
import { getDropBeaconShaderSpec } from "../src/shaders/beacon";

const GAME_ROOT = path.resolve(import.meta.dirname, "..");
const REPO_ROOT = path.resolve(GAME_ROOT, "../../../..");
const FOGGER_BIN = path.join(REPO_ROOT, "target/debug/fogger");

async function evalJsModule<T>(code: string): Promise<T> {
  const url = `data:text/javascript;base64,${Buffer.from(code, "utf8").toString("base64")}`;
  return (await import(url)) as T;
}

function getPlan(): ExecutionPlan {
  const raw = execFileSync(
    FOGGER_BIN,
    ["plan", "--config", path.join(GAME_ROOT, "fogger.toml")],
    { encoding: "utf8" }
  );
  return JSON.parse(raw) as ExecutionPlan;
}

describe("dead-district (3D Zombie City FPS — baseline vs fogger WASM+VM equivalence)", () => {
  it("produces bit-identical results on all 4 critical targets via obfuscated WASM + VM and hides secrets", async () => {
    const plan = getPlan();
    expect(plan.vm_backend).toBe("wasm");

    const tsSrc = fs.readFileSync(path.join(GAME_ROOT, "src/anticheat/scoring.ts"), "utf8");
    const jsSrc = tsSrc.replace(/:\s*(?:number|string|boolean)/g, "");

    const transformed = transformModule(jsSrc, "src/anticheat/scoring.js", plan, "critical");

    expect(transformed.metrics.virtualized_functions).toBe(4);
    expect(
      transformed.symbol_map.filter((s) => s.kind === "wasm_function").length
    ).toBe(3);
    expect(
      transformed.symbol_map.filter((s) => s.kind === "vm_function").length
    ).toBe(1);

    // Zero plaintext secrets, floats, or raw WASM magic leaked
    expect(transformed.code).toContain("WebAssembly.Module");
    expect(transformed.code).not.toContain("AGFzbQ");
    expect(transformed.code).not.toContain("DD_CITY_SEAL");
    expect(transformed.code).not.toContain("14.5");
    expect(transformed.code).not.toContain("1.65");

    const obf = await evalJsModule<{
      calculateBulletDamage: typeof calculateBulletDamage;
      computeKillPoints: typeof computeKillPoints;
      rollWeaponDrop: typeof rollWeaponDrop;
      computeLeaderboardSeal: typeof computeLeaderboardSeal;
    }>(transformed.code);

    for (const [dmg, dist, hs, wave] of [
      [34, 6, 0, 1],
      [34, 6, 1, 1],
      [66, 28, 1, 4],
      [24, 55, 0, 8],
    ]) {
      expect(obf.calculateBulletDamage(dmg, dist, hs, wave)).toBe(
        calculateBulletDamage(dmg, dist, hs, wave)
      );
    }

    for (const [kind, combo, hs, wave] of [
      [0, 1, 0, 1],
      [1, 4, 1, 2],
      [2, 15, 1, 5],
    ]) {
      expect(obf.computeKillPoints(kind, combo, hs, wave)).toBe(
        computeKillPoints(kind, combo, hs, wave)
      );
    }

    for (let k = 1; k <= 20; k++) {
      expect(obf.rollWeaponDrop(k, 1 + (k % 4), k % 5)).toBe(
        rollWeaponDrop(k, 1 + (k % 4), k % 5)
      );
    }

    for (const [score, kills, wave, hs] of [
      [0, 0, 1, 0],
      [1450, 11, 2, 4],
      [28900, 142, 7, 63],
    ]) {
      expect(obf.computeLeaderboardSeal(score, kills, wave, hs)).toBe(
        computeLeaderboardSeal(score, kills, wave, hs)
      );
    }
  });

  it("escalates zombie waves every 15s, drops & equips weapons, scores kills, and reloads empty magazines infinitely", () => {
    const state = createInitialGameState();
    const idle: PlayerInput = {
      forward: 0,
      strafe: 0,
      jump: false,
      fire: false,
      reload: false,
      selectWeapon: -1,
    };

    // 1. Magazine emptying triggers automatic reload with infinite reserve (no reserve pool)
    const startMag = WEAPONS[0].magSize;
    expect(state.magAmmo).toBe(startMag);
    for (let i = 0; i < startMag; i++) {
      state.fireCooldown = 0;
      const ev = stepGameSimulation(state, 1 / 60, { ...idle, fire: true });
      expect(ev.shotFired).toBe(true);
    }
    expect(state.magAmmo).toBe(0);
    expect(state.reloadTimer).toBeGreaterThan(0);

    // Advance past reloadSec -> magazine refills completely to magSize
    const reloadTicks = Math.ceil(WEAPONS[0].reloadSec * 60) + 2;
    for (let i = 0; i < reloadTicks; i++) {
      stepGameSimulation(state, 1 / 60, idle);
    }
    expect(state.reloadTimer).toBe(0);
    expect(state.magAmmo).toBe(startMag);

    // 2. Kill a zombie directly in front of player -> score increases & seal updates
    state.zombies = [
      {
        id: 999,
        kind: 0,
        x: state.playerX,
        z: state.playerZ - 5,
        yaw: 0,
        hp: 20,
        maxHp: 95,
        speed: 3.0,
        radius: 0.48,
        height: 1.85,
        attackCooldown: 0,
        hitFlash: 0,
        stridePhase: 0,
      },
    ];
    state.yaw = 0; // looking along -Z
    state.pitch = 0;
    state.fireCooldown = 0;
    const killEv = stepGameSimulation(state, 1 / 60, { ...idle, fire: true });
    expect(killEv.killedThisTick).toBe(1);
    expect(state.kills).toBe(1);
    expect(state.score).toBeGreaterThan(0);
    expect(state.leaderboardSeal).toMatch(/^DD_CITY_SEAL-[0-9a-f]{8}$/);

    // 3. Weapon drop pickup unlocks & equips the dropped weapon with a full magazine
    state.drops.push({
      id: 1001,
      weaponIndex: 2, // M870 Shotgun
      x: state.playerX + 0.5,
      z: state.playerZ,
      ttl: 15,
    });
    const pickEv = stepGameSimulation(state, 1 / 60, idle);
    expect(pickEv.pickedWeapon).toBe(2);
    expect(state.weaponIndex).toBe(2);
    expect(state.unlockedWeapons[2]).toBe(true);
    expect(state.magAmmo).toBe(WEAPONS[2].magSize);

    // 4. Every 15 seconds wave advances and zombie cap grows
    const capWave1 = getTargetZombieCap(1);
    let sawWaveAdvance = false;
    const ticksFor16s = Math.ceil((WAVE_INTERVAL_SEC + 1) * 60);
    for (let i = 0; i < ticksFor16s; i++) {
      // Keep player alive during wave escalation test
      state.hp = 100;
      const ev = stepGameSimulation(state, 1 / 60, idle);
      if (ev.waveAdvanced) sawWaveAdvance = true;
    }
    expect(sawWaveAdvance).toBe(true);
    expect(state.wave).toBeGreaterThanOrEqual(2);
    expect(getTargetZombieCap(state.wave)).toBeGreaterThan(capWave1);
  });

  it("seals custom GLSL drop beacon shader inside WASM while preserving #include and uniforms at runtime", async () => {
    const plan = getPlan();
    const tsSrc = fs.readFileSync(path.join(GAME_ROOT, "src/shaders/beacon.ts"), "utf8");
    const pureSpecSrc = tsSrc
      .replace(/import \* as THREE from "three";\s*/, "")
      .replace(/export interface DropBeaconShaderSpec[\s\S]*?\}\s*/, "")
      .replace(/export function createDropBeaconMaterial[\s\S]*$/, "")
      .replace(/:\s*DropBeaconShaderSpec/, "");

    const transformed = transformModule(pureSpecSrc, "src/shaders/beacon.js", plan, "critical");

    expect(transformed.metrics.encrypted_shaders).toBe(2);
    expect(transformed.code).not.toContain("proprietary weapon drop");
    expect(transformed.code).not.toContain("gl_FragColor");
    expect(transformed.code).not.toContain("AGFzbQ");

    const obf = await evalJsModule<{ getDropBeaconShaderSpec: typeof getDropBeaconShaderSpec }>(
      transformed.code
    );
    const orig = getDropBeaconShaderSpec();
    const runtimeSpec = obf.getDropBeaconShaderSpec();

    expect(runtimeSpec.vertexShader).toContain("#include <common>");
    expect(runtimeSpec.vertexShader).toContain("uniform float uTime;");
    expect(runtimeSpec.fragmentShader).toContain("uniform vec3 uColor;");
    expect(runtimeSpec.fragmentShader).toContain("gl_FragColor");
    expect(runtimeSpec.vertexShader).not.toContain("proprietary weapon drop");
    expect(orig.fragmentShader).toContain("gl_FragColor");
  });
});
