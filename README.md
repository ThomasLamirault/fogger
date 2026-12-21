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
  - `critical` → GLSL comment stripping → opt-in property mangling → **unified synchronous bytecode VM** (merges all critical functions per module into one lazy-cached encrypted container with a shared shuffled constant pool, random-padded bytecode, opaque numeric `fnToken` dispatch, environment-bound header mixing, 5 fused super-opcodes, 9 polymorphic duplicated alias handlers — 42 shuffled `case` handlers total — per-instruction global-PC opcode masking, CBC-feedback bytecode encryption, Seeded Integrity Hash, and a self-obfuscated VM interpreter with `egg` non-linear MBA + opaque predicates) → mangling.
- **Vite Module-Level Transform Boundary** ([ADR 0002](./docs/adr/0002-vite-module-transform-and-minifier-boundary.md)): Runs in `transform` (preserving per-file globs, inline Directives, and tree-shaking) while preventing esbuild constant-folding from simplifying MBA/opaque predicates.
- **Domain Glossary**: Canonical terminology lives in [GLOSSARY.md](./GLOSSARY.md).

---

## Resistance Report (Alpha Evaluation Data)

Benchmarked on our Three.js testbed [`examples/games/threejs/orbital-dodge`](./examples/games/threejs/orbital-dodge) (600-instance `InstancedMesh` hot loop, custom GLSL `ShaderMaterial`, 3 `critical` anti-cheat targets). Full artifacts live in [`data/games/threejs/orbital-dodge/v1-default/`](./data/games/threejs/orbital-dodge/v1-default/).

<p align="center">
  <img src="./docs/assets/chart-perf-vs-protection.svg" alt="60 FPS frame budget impact (~0 ms overhead) vs static secret leak reduction from Baseline to Fogger v4" width="100%" />
</p>

<p align="center">
  <img src="./docs/assets/chart-rea-explosion.svg" alt="morluto/rea static analysis complexity explosion: Baseline vs Fogger v4" width="100%" />
</p>

### Build & Protection Metrics (`v1-default`, Seed `4f626974616c446f64676532303236ff`)

| Metric | Baseline | Fogger (`alpha`) | Delta |
| :--- | ---: | ---: | :--- |
| Game chunk size (`vendor-three` excluded) | `5 742 B` | `81 889 B` | `14.26x` *(2 unified 42-case VMs + `egg` non-linear MBA + Float MBA)* |
| Vite production build time | `408 ms` | `939 ms` | `+531 ms` *(includes Rust `egg` e-graph saturation)* |
| WebGL avg frame time (120 frames, Playwright Chromium) | `0.070 ms` | `0.063 ms` | `~0 ms` (`-0.007 ms`, `functionalMatch: true`, `0` WebGL errors) |
| Virtualized `critical` functions | `0` | `5` | 3 anti-cheat targets + 2 GLSL shader functions merged into 2 unified containers |
| Encrypted strings / GLSL shaders | `0` / `0` | `13` / `2` | `#include <common>` & uniforms preserved; GLSL sealed inside unified VM constant pool |

### Deobfuscation & Reverse-Engineering Resistance

| Tool / Attack Class | Category | Output Size | Result | Status |
| :--- | :--- | ---: | :--- | :--- |
| Raw obfuscated chunk | — | `81 889 B` | **0 / 25** plaintext markers *(incl. `1.65`, `1.8` floats; `369` non-linear `Math.imul` MBA sites)* | Pass |
| [`webcrack`](https://github.com/j4k0xb/webcrack) | Deterministic Deobfuscation | `81 174 B` | **0 / 25** plaintext markers | Blocked |
| [`synchrony`](https://github.com/relative/synchrony) | Deterministic Deobfuscation | `96 017 B` | **0 / 25** plaintext markers (`shifted = 0 arrays = 0`) | Blocked |
| [`morluto/rea`](https://github.com/morluto/rea) (`rea-agents@7.2.0`) | Assisted Reverse-Engineering (static CLI) | `24.36 MB` evidence (`~8.51M` tokens) | **`8 062` semantic unknowns** (`8.07x` vs baseline `999`, **`780x`** agent budget), **0** leaks | Blocked ([`rea-report.md`](./data/games/threejs/orbital-dodge/v1-default/rea-report.md)) |
| Clean-Room AI Evaluator (Round 2) | Assisted Reverse-Engineering (blind static) | — | **0 secrets / 0 formulas / 0 GLSL lines recovered** across C1–C4 | Secrets Blocked ([`rea-report.md`](./data/games/threejs/orbital-dodge/v1-default/rea-report.md)) |
| **Adversarial Tuner Winner** (`--max-bytes 110000`) | Acoda-style Pareto optimization (`[tuning]`) | `94 351 B` chunk (`29.13 MB` REA) | **`9 650` REA unknowns** (`9.66x`, **`932x`** agent budget), **`+0.003 ms/frame`** WebGL delta, **0** leaks | Verified ([`tuning-report.json`](./data/games/threejs/orbital-dodge/v1-default/tuning-report.json)) |

> **Alpha Caveat:** Passing `webcrack` and `synchrony` confirms resistance against automated structural deobfuscators, not against determined dynamic/AI reverse-engineering (`morluto/rea`, runtime debugging, or VM tracing). Re-run the corpus with `npm run bench:threejs --workspace=benchmarks` and the Playwright WebGL/FPS check with `npm run bench:fps --workspace=benchmarks` (after `npx playwright install chromium`).

---

## Contributing & AI Agents

For AI coding agents onboarding to this repository (seams, protocol invariants, build order, and gotchas), see [README-AGENT.md](./README-AGENT.md).
