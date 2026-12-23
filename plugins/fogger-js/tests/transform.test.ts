import { execFileSync } from "node:child_process";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { transformModule, type ExecutionPlan } from "../src/index.js";

function makePlan(overrides: Partial<ExecutionPlan> = {}): ExecutionPlan {
  return {
    version: 1,
    language: "js",
    build_seed: "0123456789abcdef0123456789abcdef",
    default_tier: "standard",
    tier_rules: [],
    exclude: ["node_modules/**"],
    vm_fallback: "error",
    passes_by_tier: {
      skip: [],
      hot: ["mangle-properties", "mangle"],
      standard: [
        "glsl-protect",
        "string-encrypt",
        "mba-constants",
        "opaque-predicates",
        "cff-light",
        "mangle-properties",
        "mangle",
      ],
      critical: [
        "glsl-protect",
        "vm-bytecode",
        "mangle-properties",
        "mangle",
      ],
    },
    symbol_map_path: ".fogger/symbol-map.json",
    ...overrides,
  };
}

async function evalExports<T extends Record<string, unknown>>(esmCode: string): Promise<T> {
  const b64 = Buffer.from(esmCode, "utf8").toString("base64");
  return (await import(`data:text/javascript;base64,${b64}`)) as T;
}

describe("fogger-js transformModule seam", () => {
  it("preserves exact behavior across skip, hot, and standard tiers while obfuscating strings and identifiers", async () => {
    const source = `
      /* @fogger:hot */
      export function updatePosition(pos, vel, dt) {
        const nextX = pos.x + vel.x * dt;
        const nextY = pos.y + vel.y * dt;
        return { x: nextX, y: nextY };
      }

      /* @fogger:standard */
      export function formatStatus(score) {
        const prefix = "ORBITAL_SECRET_TAG";
        let bonus = 0;
        if (score > 100) {
          bonus = (score ^ 37) + 12;
        } else {
          bonus = score + 5;
        }
        return prefix + ":" + bonus;
      }
    `;

    const plan = makePlan();
    const res1 = transformModule(source, "src/game.js", plan, "standard");
    const res2 = transformModule(source, "src/game.js", plan, "standard");

    // Reproducibility for identical Build Seed
    expect(res1.code).toBe(res2.code);
    // Secret string must not appear in plaintext
    expect(res1.code).not.toContain("ORBITAL_SECRET_TAG");
    // Symbol Map records renamed local identifiers
    expect(res1.symbol_map.length).toBeGreaterThan(0);
    expect(res1.metrics.encrypted_strings).toBeGreaterThan(0);

    // Runtime semantic equivalence
    const mod = await evalExports<{
      updatePosition: (p: { x: number; y: number }, v: { x: number; y: number }, dt: number) => { x: number; y: number };
      formatStatus: (score: number) => string;
    }>(res1.code);

    expect(mod.updatePosition({ x: 1, y: 2 }, { x: 10, y: -4 }, 0.5)).toEqual({
      x: 6,
      y: 0,
    });
    expect(mod.formatStatus(150)).toBe(`ORBITAL_SECRET_TAG:${(150 ^ 37) + 12}`);
    expect(mod.formatStatus(40)).toBe("ORBITAL_SECRET_TAG:45");
  });

  it("protects GLSL shaders by stripping comments and encrypting text while preserving #include and uniforms", async () => {
    const source = `
      export const materialConfig = {
        vertexShader: /* glsl */ \`
          // Secret orbital vertex shader comment
          #include <common>
          uniform float uTime;
          attribute vec3 aOffset;
          void main() {
            /* block comment */
            gl_Position = vec4(position + aOffset * sin(uTime), 1.0);
          }
        \`,
      };
    `;

    const res = transformModule(source, "src/shaders.js", makePlan(), "standard");
    expect(res.metrics.encrypted_shaders).toBe(1);
    expect(res.code).not.toContain("Secret orbital");
    expect(res.code).not.toContain("gl_Position");

    const mod = await evalExports<{ materialConfig: { vertexShader: string } }>(res.code);
    const glsl = mod.materialConfig.vertexShader;
    expect(glsl).not.toContain("Secret orbital");
    expect(glsl).not.toContain("block comment");
    expect(glsl).toContain("#include <common>\n");
    expect(glsl).toContain("uniform float uTime;");
    expect(glsl).toContain("attribute vec3 aOffset;");
  });

  it("compiles critical functions into Seed-permuted encrypted VM bytecode with integrity anti-tamper", async () => {
    const source = `
      const SALT_TABLE = [13, 31, 57, 91];

      /* @fogger:critical */
      export function computeScoreSignature(score, ticks, hits) {
        let acc = (score * 7 + ticks * 3) ^ 0x5a3c;
        for (let i = 0; i < SALT_TABLE.length; i++) {
          const factor = SALT_TABLE[i];
          if ((hits & 1) === 0) {
            acc = ((acc + factor * (i + 1)) ^ (hits * 19)) | 0;
          } else {
            acc = ((acc - factor) ^ (ticks + i)) | 0;
          }
        }
        const tag = acc < 0 ? "NEG" : "POS";
        return tag + ":" + Math.abs(acc).toString(16);
      }
    `;

    const planA = makePlan({ build_seed: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" });
    const planB = makePlan({ build_seed: "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb" });
    const resA = transformModule(source, "src/anticheat.js", planA, "standard");
    const resB = transformModule(source, "src/anticheat.js", planB, "standard");

    expect(resA.metrics.virtualized_functions).toBe(1);
    expect(resA.symbol_map.some((s) => s.kind === "vm_function" && s.original === "computeScoreSignature")).toBe(true);
    expect(resA.code).not.toBe(resB.code);
    expect(resA.code).not.toContain("NEG");
    expect(resA.code).not.toContain("POS");

    // Independent oracle computed directly from original source
    const origMod = await evalExports<{
      computeScoreSignature: (s: number, t: number, h: number) => string;
    }>(source);
    const obfMod = await evalExports<{
      computeScoreSignature: (s: number, t: number, h: number) => string;
    }>(resA.code);

    for (const [s, t, h] of [
      [1250, 480, 2],
      [9999, 1200, 3],
      [0, 1, 0],
      [4242, 777, 11],
    ]) {
      expect(obfMod.computeScoreSignature(s, t, h)).toBe(origMod.computeScoreSignature(s, t, h));
    }

    // Anti-tamper checksum check: mutating the embedded bytecode payload must fail at runtime
    const b64Matches = [...resA.code.matchAll(/"([A-Za-z0-9+/]{24,}={0,2})"/g)];
    expect(b64Matches.length).toBeGreaterThan(0);
    // Pick the longest base64 literal (the VM bytecode payload)
    const longest = b64Matches.sort((a, b) => b[1].length - a[1].length)[0][1];
    const buf = Buffer.from(longest, "base64");
    buf[Math.floor(buf.length / 2)] ^= 0xff;
    const tampered = resA.code.replace(longest, buf.toString("base64"));

    const tamperedMod = await evalExports<{
      computeScoreSignature: (s: number, t: number, h: number) => string;
    }>(tampered);
    expect(() => tamperedMod.computeScoreSignature(1250, 480, 2)).toThrow();
  });

  it("fails strictly on unsupported critical async functions by default and falls back to AST when opted in", async () => {
    const source = `
      /* @fogger:critical */
      export async function fetchSecret(x) {
        return await Promise.resolve(x * 3 + 7);
      }
    `;

    expect(() =>
      transformModule(source, "src/async.js", makePlan({ vm_fallback: "error" }), "standard")
    ).toThrow(/VM/i);

    const fallbackRes = transformModule(
      source,
      "src/async.js",
      makePlan({ vm_fallback: "ast" }),
      "standard"
    );
    expect(fallbackRes.metrics.virtualized_functions).toBe(0);
    expect(fallbackRes.warnings.length).toBeGreaterThan(0);

    const mod = await evalExports<{ fetchSecret: (x: number) => Promise<number> }>(
      fallbackRes.code
    );
    await expect(mod.fetchSecret(10)).resolves.toBe(37);
  });

  it("encodes large 32-bit constants with polymorphic MBA identities and hides CFF state transitions with XOR deltas", async () => {
    const source = `
      /* @fogger:standard */
      export function mixLcg(seed, steps) {
        let state = (seed ^ 0x13579bdf) >>> 0;
        let acc = 0;
        for (let i = 0; i < steps; i++) {
          state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
          if ((state & 7) === 3) {
            acc = (acc + 77) | 0;
          } else {
            acc = (acc - 19) | 0;
          }
        }
        return (state ^ acc) >>> 0;
      }
    `;

    const res = transformModule(source, "src/lcg.js", makePlan(), "standard");

    // Large 32-bit magic constants must NOT remain in plaintext
    expect(res.code).not.toContain("324508639");
    expect(res.code).not.toContain("1664525");
    expect(res.code).not.toContain("1013904223");
    // CFF state machine must use XOR-delta transitions instead of plain assignments
    expect(res.code).toContain("^=");

    const orig = await evalExports<{ mixLcg: (s: number, n: number) => number }>(source);
    const obf = await evalExports<{ mixLcg: (s: number, n: number) => number }>(res.code);
    for (const [s, n] of [
      [0, 10],
      [42, 25],
      [0xdeadbeef, 50],
    ]) {
      expect(obf.mixLcg(s, n)).toBe(orig.mixLcg(s, n));
    }
  });

  it("hardens VM interpreter and string decoder against static fingerprinting (no fixed FNV-1a or recognizable VM locals)", async () => {
    const source = `
      /* @fogger:critical */
      export function secretCalc(a, b) {
        const tag = "HARDENED_TAG";
        const x = ((a * 17) ^ (b + 93)) + (a > b ? 11 : -5);
        return tag + ":" + x;
      }
    `;

    const resA = transformModule(
      source,
      "src/hard.js",
      makePlan({ build_seed: "11111111111111111111111111111111" }),
      "critical"
    );
    const resB = transformModule(
      source,
      "src/hard.js",
      makePlan({ build_seed: "22222222222222222222222222222222" }),
      "critical"
    );

    // No fixed FNV-1a magic constants in plaintext
    expect(resA.code).not.toContain("2166136261");
    expect(resA.code).not.toContain("16777619");
    expect(resA.code).not.toContain("0x811c9dc5");
    expect(resA.code).not.toContain("0x01000193");
    // No recognizable VM/decoder local variable names
    expect(resA.code).not.toMatch(/\b(pc|r16|u16|b64|xorKey|seedKey)\b/);
    // Different Build Seeds must permute operator tables & interpreter symbols differently
    expect(resA.code).not.toBe(resB.code);

    const orig = await evalExports<{ secretCalc: (a: number, b: number) => string }>(source);
    const obfA = await evalExports<{ secretCalc: (a: number, b: number) => string }>(resA.code);
    const obfB = await evalExports<{ secretCalc: (a: number, b: number) => string }>(resB.code);
    for (const [a, b] of [
      [10, 4],
      [3, 99],
      [-5, 12],
    ]) {
      expect(obfA.secretCalc(a, b)).toBe(orig.secretCalc(a, b));
      expect(obfB.secretCalc(a, b)).toBe(orig.secretCalc(a, b));
    }
  });

  it("inlines critical module constants into the encrypted VM pool, hides VM header keys, and obfuscates the VM interpreter itself", async () => {
    const source = `
      const ROUNDS = [19, 43, 71, 1079];
      const PEPPER = "ORB_V1_SEAL";

      /* @fogger:critical */
      export function sealedHash(score, hits) {
        let acc = (score * 37) ^ 0x4b7f;
        for (let i = 0; i < ROUNDS.length; i++) {
          acc = ((acc + ROUNDS[i] * (hits + 3)) ^ (score + i)) | 0;
        }
        return PEPPER + "-" + (acc >>> 0).toString(16);
      }
    `;

    const res = transformModule(source, "src/sealed.js", makePlan(), "critical");

    expect(res.metrics.virtualized_functions).toBe(1);
    // No module-level string table or hoisted secret constants outside the VM
    expect(res.metrics.encrypted_strings).toBe(0);
    expect(res.code).not.toContain("ORB_V1_SEAL");
    expect(res.code).not.toMatch(/\b1079\b/);
    expect(res.code).not.toContain("_$s");
    // Merged VM dispatcher: single unified payload constant + numeric fnToken call site (no per-fn payload/key literals)
    expect(res.code).toMatch(/return _\$vm[a-f0-9]+\(\d+,\[\],\[[^\]]*\]\)/);
    // VM interpreter itself must be obfuscated (MBA key array + opaque predicate, no plaintext "E_CHK" or "base64")
    expect(res.code).not.toContain('"E_CHK"');
    expect(res.code).not.toContain('"base64"');
    expect(res.code).toContain("_$k");
    expect(res.code).toContain("_$p");

    const orig = await evalExports<{ sealedHash: (s: number, h: number) => string }>(source);
    const obf = await evalExports<{ sealedHash: (s: number, h: number) => string }>(res.code);
    for (const [s, h] of [
      [0, 0],
      [730, 2],
      [99999, 11],
    ]) {
      expect(obf.sealedHash(s, h)).toBe(orig.sealedHash(s, h));
    }
  });

  it("deterministically mangles opted-in internal game properties across separate modules without breaking external keys", async () => {
    const plan = makePlan({
      mangle_properties: ["scoreSignature", "sessionToken", "shield"],
    });

    const modASrc = `
      export function createState(val) {
        return {
          scoreSignature: "SIG-" + val,
          sessionToken: "TOK-" + val,
          shield: val * 2,
          publicTag: "KEEP_ME",
        };
      }
    `;
    const modBSrc = `
      /* @fogger:hot */
      export function readState(st) {
        return st.scoreSignature + "|" + st.sessionToken + "|" + st.shield + "|" + st.publicTag;
      }
    `;

    const resA = transformModule(modASrc, "src/a.js", plan, "standard");
    const resB = transformModule(modBSrc, "src/b.js", plan, "hot");

    for (const prop of ["scoreSignature", "sessionToken", "shield"]) {
      expect(resA.code).not.toContain(prop);
      expect(resB.code).not.toContain(prop);
    }
    expect(resA.code).toContain("publicTag");
    expect(resB.code).toContain("publicTag");
    expect(resA.symbol_map.some((s) => s.kind === "property" && s.original === "scoreSignature")).toBe(true);

    const modA = await evalExports<{ createState: (v: number) => Record<string, unknown> }>(resA.code);
    const modB = await evalExports<{ readState: (s: Record<string, unknown>) => string }>(resB.code);

    const state = modA.createState(21);
    expect(modB.readState(state)).toBe("SIG-21|TOK-21|42|KEEP_ME");
  });

  it("obfuscates IEEE-754 floating-point literals with bit-exact reconstruction while leaving hot-tier floats untouched", async () => {
    const source = `
      /* @fogger:hot */
      export function hotScale(v) {
        return v * 0.75;
      }

      /* @fogger:standard */
      export function physicsCheck(dist, vel, shield) {
        if (dist >= 1.65) return 0;
        const factor = (1.65 - dist) * 1.8;
        const absorb = shield * 0.42;
        const fine = vel * 3.141592653589793 - 0.000125;
        return factor + fine - absorb;
      }
    `;

    const res = transformModule(source, "src/physics.js", makePlan(), "standard");

    // Standard-tier float literals must NOT appear in plaintext
    expect(res.code).not.toContain("1.65");
    expect(res.code).not.toContain("1.8");
    expect(res.code).not.toContain("0.42");
    expect(res.code).not.toContain("3.141592653589793");
    expect(res.code).not.toContain("0.000125");
    // Hot-tier float stays fast and un-obfuscated
    expect(res.code).toContain("0.75");

    const orig = await evalExports<{
      hotScale: (v: number) => number;
      physicsCheck: (d: number, v: number, s: number) => number;
    }>(source);
    const obf = await evalExports<{
      hotScale: (v: number) => number;
      physicsCheck: (d: number, v: number, s: number) => number;
    }>(res.code);

    expect(obf.hotScale(4)).toBe(orig.hotScale(4));
    for (const [d, v, s] of [
      [2.0, 10, 40],
      [1.65, 10, 40],
      [0.85, 14.5, 22],
      [0.01, 0.25, 0],
    ]) {
      expect(Object.is(obf.physicsCheck(d, v, s), orig.physicsCheck(d, v, s))).toBe(true);
    }
  });

  it("merges multiple critical functions into one unified encrypted VM container with super-opcodes and duplicated handlers", async () => {
    const source = `
      const TABLE = [5, 11, 23];

      /* @fogger:critical */
      export function fnA(x, y) {
        let sum = x + 17;
        for (let i = 0; i < TABLE.length; i++) {
          sum = (sum + TABLE[i] + y) | 0;
        }
        return "ALPHA:" + sum;
      }

      /* @fogger:critical */
      export function fnB(a, b) {
        const diff = a - b;
        if (!diff) return "ZERO";
        return "BETA:" + ((diff * 3) ^ 42);
      }

      /* @fogger:critical */
      export function fnC(n) {
        let acc = 1;
        for (let i = 1; i <= n; i++) {
          acc = (acc * i) | 0;
        }
        return "GAMMA:" + acc;
      }
    `;

    const res = transformModule(source, "src/merged.js", makePlan(), "critical");

    expect(res.metrics.virtualized_functions).toBe(3);
    // All 3 critical functions must be merged into ONE single Base64 VM container
    const b64Matches = [...res.code.matchAll(/"([A-Za-z0-9+/]{32,}={0,2})"/g)];
    expect(b64Matches.length).toBe(1);

    // VM interpreter must contain > 35 switch cases (base + super-opcodes + duplicated alias handlers)
    const caseMatches = [...res.code.matchAll(/\bcase \d+:/g)];
    expect(caseMatches.length).toBeGreaterThan(35);

    // Zero secrets leaked
    expect(res.code).not.toContain("ALPHA:");
    expect(res.code).not.toContain("BETA:");
    expect(res.code).not.toContain("GAMMA:");

    const orig = await evalExports<{
      fnA: (x: number, y: number) => string;
      fnB: (a: number, b: number) => string;
      fnC: (n: number) => string;
    }>(source);
    const obf = await evalExports<{
      fnA: (x: number, y: number) => string;
      fnB: (a: number, b: number) => string;
      fnC: (n: number) => string;
    }>(res.code);

    expect(obf.fnA(10, 4)).toBe(orig.fnA(10, 4));
    expect(obf.fnB(15, 7)).toBe(orig.fnB(15, 7));
    expect(obf.fnB(9, 9)).toBe(orig.fnB(9, 9));
    expect(obf.fnC(6)).toBe(orig.fnC(6));

    // Tampering 1 byte in the unified container must break integrity check across all merged functions
    const payload = b64Matches[0][1];
    const buf = Buffer.from(payload, "base64");
    buf[Math.floor(buf.length / 2)] ^= 0xff;
    const tamperedCode = res.code.replace(payload, buf.toString("base64"));
    const tampered = await evalExports<{ fnB: (a: number, b: number) => string }>(tamperedCode);
    expect(() => tampered.fnB(15, 7)).toThrow();
  });

  it("compiles Rust egg non-linear e-graph MBA templates from fogger plan with bit-exact 32-bit semantics", async () => {
    const repoRoot = path.resolve(import.meta.dirname, "../../..");
    const foggerBin = path.join(repoRoot, "target/debug/fogger");
    const cfgPath = path.join(repoRoot, "examples/games/threejs/orbital-dodge/fogger.toml");
    const planJson = execFileSync(foggerBin, ["plan", "--config", cfgPath], {
      encoding: "utf8",
    });
    const plan = JSON.parse(planJson) as ExecutionPlan;

    expect(plan.mba_templates).toBeDefined();
    expect(plan.mba_templates!.length).toBeGreaterThanOrEqual(14);
    expect(plan.mba_templates!.some((t) => t.nonlinear)).toBe(true);

    const source = `
      export function hashMix(a, b) {
        const s1 = (a ^ b) + 4242;
        const s2 = ((s1 ^ 0xdeadbeef) >>> 0);
        const s3 = (Math.imul(s2, 2654435761) ^ 1013904223) >>> 0;
        return (s3 - 9182) | 0;
      }
    `;

    const res = transformModule(source, "src/mba-egg.js", plan, "standard");

    // Non-linear egg templates must compile into Math.imul polynomial MBA and hide all constants
    expect(res.code).toContain("Math.imul(");
    expect(res.code).not.toContain("4242");
    expect(res.code).not.toContain("2654435761");
    expect(res.code).not.toContain("3735928559");
    expect(res.code).not.toContain("1013904223");
    expect(res.code).not.toContain("9182");

    const orig = await evalExports<{ hashMix: (a: number, b: number) => number }>(source);
    const obf = await evalExports<{ hashMix: (a: number, b: number) => number }>(res.code);

    for (const [a, b] of [
      [0, 0],
      [1, -1],
      [-2147483648, 2147483647],
      [0x55555555, 0xaaaaaaaa],
      [3.7, 2.7], // fractional JS inputs coerced via ToInt32 on bitwise ^
      [999999, 123456],
    ]) {
      expect(obf.hashMix(a, b)).toBe(orig.hashMix(a, b));
    }
  });

  it("compiles pure-numeric critical functions directly to obfuscated WebAssembly and hosts unified VM crypto/unmask inside WASM", async () => {
    const source = `
      const PREFIX = "WASM_SEAL";

      /* @fogger:critical */
      export function calculateDamage(distance, velocity, shield) {
        const safeRadius = 1.65;
        if (distance >= safeRadius) return 0;
        const proximity = (safeRadius - distance) / safeRadius;
        const rawKinetic = Math.floor(proximity * (velocity * 18 + 24));
        const shieldAbsorb = Math.floor(shield * 0.42);
        let net = rawKinetic - shieldAbsorb;
        if (velocity > 12 && shield < 20) {
          net = net + 17;
        }
        return net > 0 ? net : 1;
      }

      /* @fogger:critical */
      export function signScore(score, hits) {
        let acc = (score * 37) ^ (hits * 19);
        return PREFIX + "-" + (acc >>> 0).toString(16);
      }
    `;

    const wasmRes = transformModule(
      source,
      "src/wasm-crit.js",
      makePlan({ vm_backend: "wasm" }),
      "critical"
    );

    expect(wasmRes.metrics.virtualized_functions).toBe(2);
    expect(wasmRes.symbol_map.some((s) => s.original === "calculateDamage" && s.kind === "wasm_function")).toBe(true);
    expect(wasmRes.symbol_map.some((s) => s.original === "signScore" && s.kind === "vm_function")).toBe(true);

    // Must instantiate WebAssembly synchronously and hide the \0asm (AGFzbQ) magic + all secrets/floats
    expect(wasmRes.code).toContain("WebAssembly.Module");
    expect(wasmRes.code).not.toContain("AGFzbQ");
    expect(wasmRes.code).not.toContain("WASM_SEAL");
    expect(wasmRes.code).not.toContain("1.65");
    expect(wasmRes.code).not.toContain("0.42");

    // Both direct WASM function AND unified VM Data Section live inside ONE single Base64 payload
    const b64Matches = [...wasmRes.code.matchAll(/"([A-Za-z0-9+/]{32,}={0,2})"/g)];
    expect(b64Matches.length).toBe(1);

    const orig = await evalExports<{
      calculateDamage: (d: number, v: number, s: number) => number;
      signScore: (s: number, h: number) => string;
    }>(source);
    const obf = await evalExports<{
      calculateDamage: (d: number, v: number, s: number) => number;
      signScore: (s: number, h: number) => string;
    }>(wasmRes.code);

    for (const [d, v, s] of [
      [2.0, 10, 40],
      [1.65, 10, 40],
      [0.4, 15, 10],
      [0.9, 8, 50],
      [0.1, 25, 0],
    ]) {
      expect(obf.calculateDamage(d, v, s)).toBe(orig.calculateDamage(d, v, s));
    }
    expect(obf.signScore(730, 2)).toBe(orig.signScore(730, 2));
    expect(obf.signScore(0, 0)).toBe(orig.signScore(0, 0));

    // Tampering 1 byte in the masked WASM payload breaks BOTH direct WASM and VM functions
    const payload = b64Matches[0][1];
    const buf = Buffer.from(payload, "base64");
    buf[Math.floor(buf.length / 2)] ^= 0xff;
    const tampered = await evalExports<{
      calculateDamage: (d: number, v: number, s: number) => number;
      signScore: (s: number, h: number) => string;
    }>(wasmRes.code.replace(payload, buf.toString("base64")));
    expect(() => tampered.calculateDamage(0.4, 15, 10)).toThrow();
    expect(() => tampered.signScore(730, 2)).toThrow();

    // Explicit vm_backend: "js" stays pure JS with zero WebAssembly usage
    const jsRes = transformModule(
      source,
      "src/wasm-crit.js",
      makePlan({ vm_backend: "js" }),
      "critical"
    );
    expect(jsRes.code).not.toContain("WebAssembly");
    const obfJs = await evalExports<{
      calculateDamage: (d: number, v: number, s: number) => number;
      signScore: (s: number, h: number) => string;
    }>(jsRes.code);
    expect(obfJs.calculateDamage(0.4, 15, 10)).toBe(orig.calculateDamage(0.4, 15, 10));
    expect(obfJs.signScore(730, 2)).toBe(orig.signScore(730, 2));
  });

  it("flattens direct WASM control flow (if/else/for/while) via br_table + select CFF with bit-exact semantics", async () => {
    const source = `
      /* @fogger:critical */
      export function computeWaveScore(waves, hits, bonus) {
        let total = 0;
        let i = 0;
        while (i < waves) {
          if (i % 2 === 0) {
            total += (i + 1) * 15.5;
          } else {
            total += (i + 1) * 9.25;
          }
          i++;
        }
        for (let h = 0; h < hits; h++) {
          total = Math.floor(total + bonus * 1.35);
        }
        return total > 500 ? 500 : total;
      }
    `;

    const res = transformModule(
      source,
      "src/wasm-cff.js",
      makePlan({ vm_backend: "wasm" }),
      "critical"
    );
    expect(res.symbol_map.some((s) => s.original === "computeWaveScore" && s.kind === "wasm_function")).toBe(true);

    const orig = await evalExports<{
      computeWaveScore: (w: number, h: number, b: number) => number;
    }>(source);
    const obf = await evalExports<{
      computeWaveScore: (w: number, h: number, b: number) => number;
    }>(res.code);

    for (const [w, h, b] of [
      [0, 0, 10],
      [1, 3, 7],
      [5, 4, 12],
      [12, 8, 25],
      [25, 10, 40],
    ]) {
      expect(obf.computeWaveScore(w, h, b)).toBe(orig.computeWaveScore(w, h, b));
    }
  });
});
