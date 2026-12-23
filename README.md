# Fogger

> **Status: Alpha (`0.1.0-alpha`)** — The Rust CLI orchestrator (`fogger` + `fogger-cxx`), `egg` E-Graph MBA synthesizer, **`fogger-js`** (Babel AST + WASM CFF + bytecode VM + Vite/Three.js), **`fogger-cpp`** (two-stage LLVM 23 New Pass Manager plugin + `Fogger.cmake` + Godot 4 GDExtension), and automated evaluation corpora (Three.js & Godot 4) are working end-to-end. Config schema and bytecode format may change before `1.0`.

**Fogger** is a game-oriented multi-language obfuscator designed to make reverse-engineering hard **without destroying 60/120 FPS frame budgets**.

<p align="center">
  <img src="./docs/assets/fogger-pipeline-anim.svg" alt="Fogger functional pipeline animation: hot 60 FPS pass-through, standard AST fog, critical VM vault, and attackers bouncing off" width="100%" />
</p>

---

## Usage

### Prerequisites & Build

Requires Rust (`cargo`) and Node.js (`npm`) for JS/Three.js, plus LLVM Clang + CMake (and optionally Godot 4) for C++/Godot:

```bash
cargo build --workspace
npm install --ignore-scripts   # avoids optional native isolated-vm build on Node 26+
npm run build:js

# Optional: build the C++/Godot LLVM New Pass Manager plugin (macOS: Homebrew LLVM, not Apple Clang)
cmake -S plugins/fogger-cpp -B plugins/fogger-cpp/build \
  -DCMAKE_C_COMPILER=/opt/homebrew/opt/llvm/bin/clang \
  -DCMAKE_CXX_COMPILER=/opt/homebrew/opt/llvm/bin/clang++
cmake --build plugins/fogger-cpp/build -j 4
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

### 3. Godot 4 + C++ GDExtension Integration (`fogger-cpp`)

Build the LLVM New Pass Manager plugin once (requires LLVM Clang + CMake; on macOS use Homebrew LLVM, not Apple Clang):

```bash
cmake -S plugins/fogger-cpp -B plugins/fogger-cpp/build \
  -DCMAKE_C_COMPILER=/opt/homebrew/opt/llvm/bin/clang \
  -DCMAKE_CXX_COMPILER=/opt/homebrew/opt/llvm/bin/clang++
cmake --build plugins/fogger-cpp/build -j 4
```

Annotate C++ functions with `FOGGER_HOT` / `FOGGER_STANDARD` / `FOGGER_CRITICAL` / `FOGGER_KEEP_EXPORT` from `plugins/fogger-cpp/include/fogger.hpp`, configure `fogger.toml` (`language = "cpp"`, `[cpp].keep_exports = ["*_library_init"]`), and integrate via either:
- **CMake** (`Fogger.cmake`): `fogger_protect_target(my_gdextension CONFIG fogger.toml)`
- **SCons / Make / CLI** (`fogger-cxx` or `fogger cxx -- ...`, pure Rust — zero Node.js dependency): `CXX=./target/debug/fogger-cxx scons ...`

Try the playable Godot 4.8 example game with its obfuscated GDExtension:

```bash
npm run bench:godot --workspace=benchmarks
godot --path examples/games/godot/vault-breaker
```

### 4. Standalone CLI & Adversarial Pass Tuning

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

- **Hybrid Rust CLI + External Language Plugins** ([ADR 0001](./docs/adr/0001-hybrid-rust-cli-external-plugins.md), [ADR 0003](./docs/adr/0003-llvm-pass-plugin-and-gdextension-boundary.md)): `fogger` (Rust) is the single source of truth for config, `Build Seed`, `Tier` rules, `Execution Plan`, **`egg` E-Graph non-linear MBA template synthesis** (`crates/fogger-mba`, shared across JS and C++/Godot), and private `.fogger/` artifacts. Each Language Plugin uses its ecosystem's strongest compiler engine (`Babel` + WASM emitter for JS/TS, two-stage **LLVM 23 New Pass Manager plugin** for C++/Godot).
- **Tiered Pass Composition (`fogger-cpp` LLVM IR)** ([ADR 0003](./docs/adr/0003-llvm-pass-plugin-and-gdextension-boundary.md)):
  - **Stage 1 (`PipelineStart`)**: Early CBC-feedback string encryption on `standard`/`critical` functions before `-O2/-O3` can inline or fold secret literals into scalar immediates.
  - **Stage 2 (`OptimizerLast`)**: `hot` stays untouched at full `-O2/-O3` native speed; `standard` adds `egg` MBA + IEEE-754 Float MBA (`llvm.fshl` + volatile runtime `@__fogger_key64`) + number-theoretic opaque predicates + bogus CF; `critical` adds full `SwitchInst` CFF (affine+XOR bijection bound to volatile `@__fogger_state_mask`, XOR-delta + branchless `select` transitions, shuffled blocks + decoy states) + indirect-call table obfuscation + symbol mangling & post-link `strip -x` (keeping `*_library_init`).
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

Benchmarked on **three game testbeds** across **Three.js (JS + WASM)** and **Godot 4 (C++ ARM64 GDExtension)**:
1. [`examples/games/threejs/orbital-dodge`](./examples/games/threejs/orbital-dodge) — arcade space dodger (600-instance `InstancedMesh` hot loop, custom GLSL `ShaderMaterial`, 3 `critical` anti-cheat targets).
2. [`examples/games/threejs/dead-district`](./examples/games/threejs/dead-district) — 3D zombie city FPS (urban AABB skyline, 15s escalating waves, 5 droppable weapons with infinite-reserve magazine reloads, custom GLSL drop beacons, 4 `critical` WASM+VM anti-cheat targets).
3. [`examples/games/godot/vault-breaker`](./examples/games/godot/vault-breaker) — Godot 4.8 2D arcade game backed by a native C++ GDExtension (`VaultBreakerCore`, 500-entity `hot` physics, `standard` combat, `critical` float damage + LCG drops + sealed leaderboard).

Full corpus artifacts live in [`data/games/threejs/`](./data/games/threejs/) and [`data/games/godot/`](./data/games/godot/).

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

### Third Testbed — `vault-breaker` (Godot 4.8 C++ GDExtension, ARM64 Mach-O, Seed `5661756c74427265616b657232303236`)

Playable Godot 4.8 2D arcade game ([`examples/games/godot/vault-breaker`](./examples/games/godot/vault-breaker)) backed by a native C++ GDExtension (`VaultBreakerCore`) exercising all 3 Tiers (`hot` 500-entity physics, `standard` wave/shield, `critical` float damage + LCG drops + sealed leaderboard).

| Metric / Attack Class | Baseline (Unprotected) | Fogger (`fogger-cpp` LLVM 23) | Result |
| :--- | ---: | ---: | :--- |
| Native ARM64 `.dylib` size | `36 040 B` | `67 368 B` (`1.87x`) | Compact Mach-O with early String Encrypt + `egg` MBA + Float MBA + CFF + Indirect Calls + `strip -x` |
| `hot` 500-entity CPU tick latency (2 000 ticks) | `0.785 µs` | **`0.789 µs`** (`+0.004 µs`) | **0% 60 FPS overhead**, `functionalMatch: true` (`VB_VAULT_SEAL_V1-MR9QRZ82`) |
| Godot 4.8 `--headless` GDExtension load | — | **`ok: true`** | Real `VaultBreakerCore` registered & executed inside Godot 4.8 (`0` warnings) |
| Raw `strings` / `nm` audit | `2` secrets + `10` C++ names | **`0` secrets / `0` internal symbols** | Only `vault_breaker_library_init` & `vb_api_*` exported |
| [NSA Ghidra 12.0](https://github.com/NationalSecurityAgency/ghidra) (`AARCH64:LE:64:AppleSilicon`) | **`11` leaks** (`K9X2M7Q4R8T3W6Z5`, `18.5`, `1.85`, `0.37`, `0.024`, `0x5a3c9e17`, C++ names) | **`0` leaks / `0` internal symbols** (`2 042` instr +90%, `45.6 KB` C, `4.23 s`) | Secrets, floats & C++ names blocked ([`ghidra-report.md`](./data/games/godot/vault-breaker/v1-default/ghidra-report.md)) |
| [`sai2fast/zword`](https://github.com/sai2fast/zword) (`v0.2.4`, ARM64 Mach-O) | `2` string XREFs, `39` symbols, `6` leaks, full C++ formula | **`0` string hits**, `18` symbols, **`0` leaks**, halted at `__jump_indirect` CFF (`144 ms`) | CFG & secrets blocked ([`zword-report.md`](./data/games/godot/vault-breaker/v1-default/zword-report.md)) |

> **Alpha Caveat:** Passing `webcrack`, `synchrony`, static Ghidra, and static Zword confirms resistance against automated structural deobfuscators and static binary scanning, not against determined dynamic debugging or runtime memory/VM tracing (on JS/WASM, Ghidra and Zword recover the obfuscated CFF/stack skeleton after hooking `WebAssembly.Module` at runtime; on native ARM64 C++, both tools fail to recover the CFF jump table and find 0 secret/float/symbol leaks, though a live debugger like `lldb` can still step through execution). Re-run the Three.js corpora with `npm run bench:all --workspace=benchmarks`, Ghidra WASM with `bash benchmarks/scripts/setup-ghidra.sh && npm run bench:ghidra --workspace=benchmarks`, Zword WASM with `bash benchmarks/scripts/setup-zword.sh && npm run bench:zword --workspace=benchmarks`, the Godot 4 C++ ARM64 benchmark (equivalence + Godot headless + Ghidra + Zword) with `npm run bench:godot --workspace=benchmarks`, and the Playwright WebGL/FPS checks with `npm run bench:fps --workspace=benchmarks` / `npm run bench:fps:dead-district --workspace=benchmarks` (after `npx playwright install chromium`).

---

## Contributing & AI Agents

For AI coding agents onboarding to this repository (seams, protocol invariants, build order, and gotchas), see [README-AGENT.md](./README-AGENT.md).
