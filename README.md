# Fogger

> **Status: Alpha (`0.1.0-alpha`)** — The Rust CLI orchestrator, `fogger-js` (AST + bytecode VM), Vite/Three.js integration, and automated evaluation corpus are working end-to-end. The C/C++ LLVM plugin (`fogger-cpp` for Godot) is planned next. Config schema and bytecode format may change before `1.0`.

**Fogger** is a game-oriented multi-language obfuscator designed to make reverse-engineering hard **without destroying 60/120 FPS frame budgets**.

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

### 3. Standalone CLI

```bash
# Inspect the resolved Execution Plan
./target/debug/fogger plan --config examples/games/threejs/orbital-dodge/fogger.toml

# Obfuscate a directory via the persistent NDJSON Language Plugin worker
./target/debug/fogger build \
  --config fogger.toml \
  --input src \
  --output dist \
  --seed 00112233445566778899aabbccddeeff
```

---

## Architecture Highlights

- **Hybrid Rust CLI + External Language Plugins** ([ADR 0001](./docs/adr/0001-hybrid-rust-cli-external-plugins.md)): `fogger` (Rust) is the single source of truth for config, `Build Seed`, `Tier` rules, `Execution Plan`, and private `.fogger/` artifacts. Each Language Plugin uses its ecosystem's strongest compiler/AST engine (`Babel` for JS/TS, planned `LLVM` pass plugin for C++/Godot).
- **Tiered Pass Composition** (`fogger-js`):
  - `hot` → scope-safe mangling only (module + post-bundle chunk top-level mangling).
  - `standard` → GLSL comment stripping/encryption → CBC-feedback string encryption (per-string IV) → 4-identity polymorphic MBA + uint32 XOR constants → 4-family number-theoretic opaque predicates → XOR-delta CFF with decoy states → mangling.
  - `critical` → GLSL/string encryption → MBA constants → **synchronous bytecode VM** (Seed-permuted main/binary/unary opcodes, per-instruction opcode masking, CBC-feedback bytecode encryption, Seeded Integrity Hash `E_CHK`, randomized interpreter locals) → mangling.
- **Vite Module-Level Transform Boundary** ([ADR 0002](./docs/adr/0002-vite-module-transform-and-minifier-boundary.md)): Runs in `transform` (preserving per-file globs, inline Directives, and tree-shaking) while preventing esbuild constant-folding from simplifying MBA/opaque predicates.
- **Domain Glossary**: Canonical terminology lives in [GLOSSARY.md](./GLOSSARY.md).

---

## Resistance Report (Alpha Evaluation Data)

Benchmarked on our Three.js testbed [`examples/games/threejs/orbital-dodge`](./examples/games/threejs/orbital-dodge) (600-instance `InstancedMesh` hot loop, custom GLSL `ShaderMaterial`, 3 `critical` anti-cheat targets). Full artifacts live in [`data/games/threejs/orbital-dodge/v1-default/`](./data/games/threejs/orbital-dodge/v1-default/).

### Build & Protection Metrics (`v1-default`, Seed `4f626974616c446f64676532303236ff`)

| Metric | Baseline | Fogger (`alpha`) | Delta |
| :--- | ---: | ---: | :--- |
| Game chunk size (`vendor-three` excluded) | `5 742 B` | `38 083 B` | `6.63x` *(includes hardened VM + CBC decoder)* |
| Vite production build time | `430 ms` | `524 ms` | `+94 ms` |
| WebGL avg frame time (120 frames, Playwright Chromium) | `0.048 ms` | `0.059 ms` | `+0.011 ms` (`functionalMatch: true`, `0` WebGL errors) |
| Virtualized `critical` functions | `0` | `3` | All internal symbol names mangled post-bundle |
| Encrypted strings / GLSL shaders | `0` / `0` | `20` / `2` | `#include <common>` & uniforms preserved |

### Deobfuscation & Reverse-Engineering Resistance

| Tool / Attack Class | Category | Output Size | Plaintext Secret / Fingerprint Leaks (out of 17 markers) | Status |
| :--- | :--- | ---: | ---: | :--- |
| Raw obfuscated chunk | — | `38 083 B` | **0 / 17** | Pass |
| [`webcrack`](https://github.com/j4k0xb/webcrack) | Deterministic Deobfuscation | `40 047 B` | **0 / 17** | Blocked |
| [`synchrony`](https://github.com/relative/synchrony) | Deterministic Deobfuscation | `45 334 B` | **0 / 17** (`shifted = 0 arrays = 0`) | Blocked |
| [`morluto/rea`](https://github.com/morluto/rea) / Clean-Room AI | Assisted Reverse-Engineering (static) | — | **C2 blocked; C1/C3/C4 partial** *(VM formulas held; module-level tables leaked)* | See [`challenges.md`](./data/games/threejs/orbital-dodge/v1-default/challenges.md) & [`rea-report.md`](./data/games/threejs/orbital-dodge/v1-default/rea-report.md) |

> **Alpha Caveat:** Passing `webcrack` and `synchrony` confirms resistance against automated structural deobfuscators, not against determined dynamic/AI reverse-engineering (`morluto/rea`, runtime debugging, or VM tracing). Re-run the corpus with `npm run bench:threejs --workspace=benchmarks` and the Playwright WebGL/FPS check with `npm run bench:fps --workspace=benchmarks` (after `npx playwright install chromium`).

---

## Contributing & AI Agents

For AI coding agents onboarding to this repository (seams, protocol invariants, build order, and gotchas), see [README-AGENT.md](./README-AGENT.md).
