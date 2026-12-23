# Fogger

> **Status: Alpha (`0.1.0-alpha`)** — The Rust CLI orchestrator, `fogger-js` (AST + bytecode VM), Vite/Three.js integration, and automated evaluation corpus are working end-to-end. The C/C++ LLVM plugin (`fogger-cpp` for Godot) is planned next. Config schema and bytecode format may change before `1.0`.

**Fogger** is a game-oriented multi-language obfuscator designed to make reverse-engineering hard **without destroying 60/120 FPS frame budgets**.

<p align="center">
  <img src="./docs/assets/fogger-pipeline-anim.svg" alt="Fogger functional pipeline animation: hot 60 FPS pass-through, standard AST fog, critical VM vault, and attackers bouncing off" width="100%" />
</p>

---

## Usage

### Prerequisites & Build

Requires Rust (`cargo`) and Node.js (`npm`).

```bash
cargo build --workspace
npm install --ignore-scripts   # avoids optional native isolated-vm build on Node 26+
npm run build:js
```

### 1. Configure Tiers (`fogger.toml`)

Assign protection **Tiers** (`skip`, `hot`, `standard`, `critical`) by path globs, and override per function in code with `/* @fogger:<tier> */` Directives:

```toml
language = "js"
default_tier = "standard"
# Omit `seed` to generate a fresh cryptographic Build Seed per build (logged & saved)
seed = "4f626974616c446f64676532303236ff"
exclude = ["node_modules/**", "dist/**"]

[js]
vm_fallback = "error" # fail loud if a critical function uses unsupported VM syntax ("ast" to opt into heavy CFF fallback)

[[tiers]]
pattern = "src/render/**"
tier = "hot"          # 0% runtime overhead (scope-safe mangling only)

[[tiers]]
pattern = "src/anticheat/**"
tier = "critical"     # strings + MBA + encrypted bytecode VM with checksum anti-tamper
```

```ts
/* @fogger:hot */
export function tickFrame(dt: number) {
  // untouched by CFF/MBA/VM — stays at full 60/120 FPS
}

/* @fogger:critical */
export function computeScoreSignature(score: number, ticks: number, hits: number): string {
  // compiled into Seed-permuted encrypted VM bytecode
}
```

### 2. Three.js + Vite Integration

```ts
// vite.config.ts
import { defineConfig } from "vite";
import { foggerVitePlugin } from "@fogger/vite-plugin";

export default defineConfig({
  plugins: [
    ...foggerVitePlugin({
      configPath: "fogger.toml",
    }),
  ],
});
```

`vite-plugin-fogger` isolates `three` into a `vendor-three` chunk, transforms only your game code, logs the active `Build Seed`, and writes `.fogger/build-report.json` + `.fogger/symbol-map.json` **outside `dist/`**.

### 3. Standalone CLI & Adversarial Pass Tuning

```bash
# Inspect the resolved Execution Plan
./target/debug/fogger plan --config examples/games/threejs/orbital-dodge/fogger.toml

# Obfuscate a directory via the persistent NDJSON Language Plugin worker
./target/debug/fogger build \
  --config fogger.toml \
  --input src \
  --output dist \
  --seed 00112233445566778899aabbccddeeff

# Auto-tune [tuning] knobs (Acoda-style evolutionary Pareto search under size & 60 FPS budgets)
npm run tune:threejs --workspace=benchmarks -- --generations 3 --max-bytes 110000 --with-rea --with-fps
```

Paste the winning `[tuning]` block into `fogger.toml` (`mba_nonlinear_pct`, `cff_decoy_states`, `opaque_density_pct`, `vm_padding_max`) to lock in the optimal resistance/FPS tradeoff.

---

## Architecture Highlights

- **Hybrid Rust CLI + External Language Plugins** ([ADR 0001](./docs/adr/0001-hybrid-rust-cli-external-plugins.md)): `fogger` (Rust) is the single source of truth for config, `Build Seed`, `Tier` rules, `Execution Plan`, **`egg` E-Graph non-linear MBA template synthesis** (`crates/fogger-mba`, shared across JS and future C++/Godot), and private `.fogger/` artifacts. Each Language Plugin uses its ecosystem's strongest compiler/AST engine (`Babel` for JS/TS, planned `LLVM` pass plugin for C++/Godot).
- **Tiered Pass Composition** (`fogger-js`):
  - `hot` → deterministic opt-in property mangling + scope-safe identifier mangling (module + post-bundle chunk).
  - `standard` → GLSL comment stripping → opt-in property mangling → CBC-feedback string encryption (per-string IV) → **Rust `egg` E-Graph non-linear degree-2 polynomial MBA (`Math.imul`)** + uint32 XOR + **IEEE-754 bit-exact Float MBA** → 4-family number-theoretic opaque predicates → XOR-delta CFF with decoy states → mangling.
  - `critical` → GLSL comment stripping → opt-in property mangling → **obfuscated WebAssembly + unified VM backend** (`vm_backend = "wasm"` default, `"js"` fallback):
    - Pure-numeric `critical` functions (e.g. `calculateDamage`, `calculateBulletDamage`, `rollWeaponDrop`) compile directly into compact (`< 4 KB` sync) obfuscated `.wasm` binaries featuring **internal WebAssembly Control-Flow Flattening (WASM CFF)** (`br_table` state machine with `global 0`-keyed affine/XOR slot decoding, XOR-delta transitions, branchless `select` edges, shuffled basic blocks + decoy states), XOR+rotl masked `i64 → f64` constants, and runtime unlock guards.
    - Complex JS-interop `critical` functions (strings, objects, GLSL) merge into one unified encrypted VM container stored inside the `.wasm` **Data Section** — CBC decryption (itself CFF-flattened into 8 shuffled states), Seeded Integrity Hash verification, and `global 1`-bound dynamic per-PC opcode unmasking all execute inside WebAssembly, while the `.wasm` binary itself is XOR-masked against live built-ins (`envMix`) with zero plaintext `\0asm` (`AGFzbQ`) magic in JS.
    - Self-obfuscated 42-case VM dispatcher (5 super-opcodes + 9 polymorphic aliases + `egg` non-linear MBA + opaque predicates) → mangling.
- **Vite Module-Level Transform Boundary** ([ADR 0002](./docs/adr/0002-vite-module-transform-and-minifier-boundary.md)): Runs in `transform` (preserving per-file globs, inline Directives, and tree-shaking) while preventing esbuild constant-folding from simplifying MBA/opaque predicates.
- **Domain Glossary**: Canonical terminology lives in [GLOSSARY.md](./GLOSSARY.md).

---

## Resistance Report (Alpha Evaluation Data)

Benchmarked on **two Three.js testbeds**:
1. [`examples/games/threejs/orbital-dodge`](./examples/games/threejs/orbital-dodge) — arcade space dodger (600-instance `InstancedMesh` hot loop, custom GLSL `ShaderMaterial`, 3 `critical` anti-cheat targets).
2. [`examples/games/threejs/dead-district`](./examples/games/threejs/dead-district) — 3D zombie city FPS (urban AABB skyline, 15s escalating waves, 5 droppable weapons with infinite-reserve magazine reloads, custom GLSL drop beacons, 4 `critical` WASM+VM anti-cheat targets).

Full corpus artifacts live in [`data/games/threejs/`](./data/games/threejs/).

<p align="center">
  <img src="./docs/assets/chart-perf-vs-protection.svg" alt="60 FPS frame budget impact (+0.031 ms with sync WebAssembly) vs static secret leak reduction from Baseline to Fogger v5" width="100%" />
</p>

<p align="center">
  <img src="./docs/assets/chart-rea-explosion.svg" alt="morluto/rea static analysis complexity explosion: Baseline vs Fogger v5 (WASM + egg MBA)" width="100%" />
</p>

### Build & Protection Metrics (`v1-default`, Seed `4f626974616c446f64676532303236ff`)

| Metric | Baseline | Fogger (`alpha`) | Delta |
| :--- | ---: | ---: | :--- |
| Game chunk size (`vendor-three` excluded) | `5 742 B` | `82 804 B` | `14.42x` *(2 sync CFF-hardened `.wasm` modules `1.97 KB` + `1.60 KB` + `egg` MBA + Float MBA)* |
| Vite production build time | `390 ms` | `937 ms` | `+547 ms` *(includes Rust `egg` e-graph saturation + WASM CFF emission)* |
| WebGL avg frame time (120 frames, Playwright Chromium) | `0.058 ms` | `0.064 ms` | `+0.006 ms` (`< 0.04%` of 60 FPS budget, `functionalMatch: true`, `0` WebGL errors) |
| Protected `critical` functions | `0` | `5` | `1` direct CFF-flattened `.wasm` (`calculateDamage`) + `4` WASM-backed unified VM functions |
| Encrypted strings / GLSL shaders | `0` / `0` | `13` / `2` | `#include <common>` & uniforms preserved; GLSL sealed inside WASM Data Section |

### Deobfuscation & Reverse-Engineering Resistance

| Tool / Attack Class | Category | Output Size | Result | Status |
| :--- | :--- | ---: | :--- | :--- |
| Raw obfuscated chunk | — | `82 804 B` | **0 / 26** plaintext markers *(incl. `1.65`, `1.8`, `AGFzbQ`; `374` non-linear `Math.imul` sites)* | Pass |
| [`webcrack`](https://github.com/j4k0xb/webcrack) | Deterministic Deobfuscation | `81 928 B` | **0 / 26** plaintext markers | Blocked |
| [`synchrony`](https://github.com/relative/synchrony) | Deterministic Deobfuscation | `98 825 B` | **0 / 26** plaintext markers (`shifted = 0 arrays = 0`) | Blocked |
| [`morluto/rea`](https://github.com/morluto/rea) (`rea-agents@7.2.0`) | Assisted Reverse-Engineering (static CLI) | `24.16 MB` evidence (`~8.45M` tokens) | **`8 034` semantic unknowns** (`8.04x`, **`773x`** agent budget) + **WASM opaque**, **0** leaks | Blocked ([`rea-report.md`](./data/games/threejs/orbital-dodge/v1-default/rea-report.md)) |
| [NSA Ghidra 12.0](https://github.com/NationalSecurityAgency/ghidra) + [`ghidra-wasm-plugin`](https://github.com/nneonneo/ghidra-wasm-plugin) | Binary / WebAssembly Decompiler (static + dynamic runtime dump) | `2` `.wasm` (`1.97 KB` + `1.60 KB`) → `8.02 KB` C | Static discovery **blocked** (`0` `\0asm`); dynamic dump (`7.86 s` wall / `68 ms` decomp, `5/5` fns, `767` instr) collapses into **10-deep nested `while(true)` CFF loops** with **`0` leaks** (`global_1 ^ 0x...` opaque) | Secrets & CFG Hardened ([`ghidra-report.md`](./data/games/threejs/orbital-dodge/v1-default/ghidra-report.md)) |
| [`sai2fast/zword`](https://github.com/sai2fast/zword) (`v0.2.4` Rust RE engine) | Agent-First Binary / WebAssembly Decompiler (static + dynamic dump) | `2` `.wasm` → `27.3 KB` pseudocode | Static `zword inspect` **blocked** (`kind: "unknown"`); dynamic dump swept in **`127 ms`** (`73 ms` sweep, `5/5` fns, **`727` ops**, +60% via CFF), **`0` leaks** | Secrets & CFG Hardened ([`zword-report.md`](./data/games/threejs/orbital-dodge/v1-default/zword-report.md)) |
| Clean-Room AI Evaluator (Round 2) | Assisted Reverse-Engineering (blind static) | — | **0 secrets / 0 formulas / 0 GLSL lines recovered** across C1–C4 | Secrets Blocked ([`rea-report.md`](./data/games/threejs/orbital-dodge/v1-default/rea-report.md)) |
| **Adversarial Tuner Winner** (`--max-bytes 110000`) | Acoda-style Pareto optimization (`[tuning]`) | `94 351 B` chunk (`29.13 MB` REA) | **`9 650` REA unknowns** (`9.66x`, **`932x`** agent budget), **`+0.003 ms/frame`** WebGL delta, **0** leaks | Verified ([`tuning-report.json`](./data/games/threejs/orbital-dodge/v1-default/tuning-report.json)) |

### Second Testbed — `dead-district` (3D Zombie City FPS, Seed `44656164446973747269637432303236`)

| Metric / Attack Class | Baseline | Fogger (`wasm` CFF + `egg` MBA) | Result |
| :--- | ---: | ---: | :--- |
| Game chunk size (`vendor-three` excluded) | `20 886 B` | `148 166 B` (`7.09x`) | 2 sync CFF `.wasm` modules (`3.09 KB` + `1.61 KB`, `< 4 KB`), `325` non-linear `Math.imul` MBA sites |
| Protected `critical` functions / shaders | `0` / `0` | `6` / `2` | `3` direct CFF-flattened `.wasm` (`calculateBulletDamage`, `computeKillPoints`, `rollWeaponDrop`) + `3` WASM-VM (`computeLeaderboardSeal` + GLSL beacons) |
| WebGL avg frame time (120 frames, Chromium) | `0.566 ms` | `0.288 ms` (`functionalMatch: true`) | `score = 172`, `DD_CITY_SEAL-00006e96`, `0` WebGL errors |
| `webcrack` / `synchrony` (28 markers incl. `AGFzbQ`) | `28 / 28` | **`0 / 28` leaks** | Blocked (`149 166 B` / `178 625 B`, `shifted = 0 arrays = 0`) |
| [`morluto/rea`](https://github.com/morluto/rea) (`rea-agents@7.2.0`) | `11.79 MB` (`4 742` unk) | **`34.64 MB` (`10 982` unk, `26 327` AST)** | **`1 109x`** REA's 32 KB agent budget + WASM opaque ([`rea-report.md`](./data/games/threejs/dead-district/v1-default/rea-report.md)) |
| [NSA Ghidra 12.0](https://github.com/NationalSecurityAgency/ghidra) + `ghidra-wasm-plugin` | — | `2` `.wasm` (`7.96 s` wall / `103 ms` decomp, `7/7` fns, **`1 387` instr**, `14.4 KB` C) | Static discovery **blocked**; dynamic dump collapses into nested `while(true)` CFF + **`0` leaks** ([`ghidra-report.md`](./data/games/threejs/dead-district/v1-default/ghidra-report.md)) |
| [`sai2fast/zword`](https://github.com/sai2fast/zword) (`v0.2.4`) | — | `2` `.wasm` (`158 ms` wall / `84 ms` sweep, `7/7` fns, **`1 319` ops**, `49.7 KB` pseudo) | Static `kind: "unknown"` **blocked**; dynamic dump → **`0` secret/float/symbol leaks** ([`zword-report.md`](./data/games/threejs/dead-district/v1-default/zword-report.md)) |

> **Alpha Caveat:** Passing `webcrack`, `synchrony`, static Ghidra, and static Zword confirms resistance against automated structural deobfuscators and static binary scanning, not against determined dynamic debugging or runtime memory/VM tracing (Ghidra and Zword recover the obfuscated control-flow/stack skeleton once an attacker hooks `WebAssembly.Module` at runtime, though secrets, GLSL, and `global[1]`-masked constants remain opaque). Re-run both corpora with `npm run bench:all --workspace=benchmarks`, Ghidra Headless with `bash benchmarks/scripts/setup-ghidra.sh && npm run bench:ghidra --workspace=benchmarks`, Zword with `bash benchmarks/scripts/setup-zword.sh && npm run bench:zword --workspace=benchmarks`, and the Playwright WebGL/FPS checks with `npm run bench:fps --workspace=benchmarks` / `npm run bench:fps:dead-district --workspace=benchmarks` (after `npx playwright install chromium`).

---

## Contributing & AI Agents

For AI coding agents onboarding to this repository (seams, protocol invariants, build order, and gotchas), see [README-AGENT.md](./README-AGENT.md).
