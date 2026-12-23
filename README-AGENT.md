# Fogger — Agent Onboarding Guide

Concise operational reference for agents working in this repo. Look up exact scripts in `package.json` / `Cargo.toml` rather than relying on copies here.

## Context Pointers

- **Domain vocabulary** — Read [GLOSSARY.md](./GLOSSARY.md) before naming types, options, CLI flags, or tests. Honor every `_Avoid_` list (e.g., use `Build Seed`, never `salt`/`key`; use `Language Plugin`, `Pass`, `Tier`, `Execution Plan`, `Directive`, `Symbol Map`).
- **Rust CLI vs external plugins** — Read [docs/adr/0001-hybrid-rust-cli-external-plugins.md](./docs/adr/0001-hybrid-rust-cli-external-plugins.md) before changing workspace boundaries, IPC, or adding a new Language Plugin (e.g., `fogger-cpp`).
- **Vite bundling & anti-tamper** — Read [docs/adr/0002-vite-module-transform-and-minifier-boundary.md](./docs/adr/0002-vite-module-transform-and-minifier-boundary.md) before modifying `vite-plugin-fogger`, minification settings, or anti-tamper checks.
- **C++/Godot LLVM pass plugin** — Read [docs/adr/0003-llvm-pass-plugin-and-gdextension-boundary.md](./docs/adr/0003-llvm-pass-plugin-and-gdextension-boundary.md) before modifying `plugins/fogger-cpp`, `fogger-cxx`, `Fogger.cmake`, or `examples/games/godot/vault-breaker`.
- **Resistance benchmarks** — Read [data/games/threejs/orbital-dodge/v1-default/challenges.md](./data/games/threejs/orbital-dodge/v1-default/challenges.md) when evaluating or hardening against `webcrack`, `synchrony`, or `morluto/rea`.

## Build Order & Environment Invariants

1. **Dependencies on Node 26+**: Install JS packages with `npm install --ignore-scripts`. `webcrack` depends on `isolated-vm`, whose native C++ addon fails to compile on Node 26 V8 headers; `benchmarks` supplies a `node:vm` sandbox callback to `webcrack` instead.
2. **Cross-language build order**: Always build the Rust binary and `fogger-js` before running downstream integration tests or benchmarks:
   - `cargo build -p fogger-cli` → produces `target/debug/fogger` (required by `vite-plugin-fogger`, `orbital-dodge` tests, and `benchmarks`).
   - `npm run build:js` → produces `plugins/fogger-js/dist/worker.js` and `plugins/vite-plugin-fogger/dist/` (required by `fogger-cli`'s E2E test and Vite builds).
3. **Protocol parity**: `crates/fogger-protocol/src/lib.rs` and `plugins/fogger-js/src/types.ts` define the same JSON/NDJSON contract (`ExecutionPlan`, `MbaTemplate`, `MbaExpr`, `PassTuning`, `WorkerRequest`, `WorkerResponse`, `SymbolEntry`, `FileMetrics`). Update both in the same change.
4. **Execution Plan authority**: `crates/fogger-core/src/plan.rs` (`default_passes_for_language`) is the single authority for `passes_by_tier` and pass order (`glsl-protect` precedes `string-encrypt` so compacted GLSL enters string encryption). `plugins/fogger-js/src/index.ts` executes passes strictly in that order.

## Language Plugin Invariants (`fogger-js` & `vite-plugin-fogger`)

- **Runtime helper isolation**: Inject every runtime AST statement (string decoder, MBA key array, opaque predicate seed, VM interpreter) via `insertRuntimeStatements(ast, stmts, tierMap)` in `plugins/fogger-js/src/ast-helpers.ts`. It tags injected statements as `skip` so later passes (especially `vm-bytecode` and `cff`) never double-obfuscate or virtualize Fogger's own helpers.
- **Babel ESM interop**: Import `traverse` and `generate` exclusively from `plugins/fogger-js/src/babel-compat.ts` so both Vitest and compiled `NodeNext` ESM work identically.
- **Directive survival through Vite**: `vite-plugin-fogger` returns `[prePreserveDirectives, mainPlugin]`. The `enforce: "pre"` plugin promotes `/* @fogger:<tier> */`, `// @fogger:<tier>`, and `/* glsl */` into `/*! ... */` legal comments (paired with `esbuild.legalComments = "inline"`) so Vite's TypeScript transpiler preserves them into the main `transform` hook.
- **MBA precision & `egg` E-Graph synthesis**: `crates/fogger-mba` runs `egg` equality saturation once during `fogger plan` to synthesize verified, Build-Seed-unique degree-2 non-linear + multi-layer linear MBA templates (`ExecutionPlan.mba_templates`) over $\mathbb{Z}/2^{32}\mathbb{Z}$ (using acyclic operand-split identities so linear solvers like SiMBA/gMBA fail). `fogger-js` compiles `*` to `Math.imul` and `+`/`-` to `(... | 0)` for bit-exact 32-bit modular semantics across bitwise XOR, bounded integers, and large uint32 constants, plus bit-exact IEEE-754 `(hi32, lo32)` rotation+XOR reconstruction (with a lazy `Float64Array` cache) for finite non-integer floats in `standard` tier; never touch floats in `hot` tier.
- **VM strictness, WebAssembly CFF backend & stealth**: `Tier::Critical` omits `string-encrypt` and `mba-constants` so strings and inlined critical-only module `const` literals/arrays stay sealed. Under default `vm_backend = "wasm"` (`plugins/fogger-js/src/passes/wasm-emitter.ts`), pure-numeric `critical` functions compile directly into compact (`<= 3 800 B` to stay under Chromium's 4 KB sync main-thread `WebAssembly.Module` limit) obfuscated `.wasm` binaries with **internal WebAssembly Control-Flow Flattening (WASM CFF)** (`br_table` dispatcher keyed on mutable `global 0` via invertible 32-bit affine+XOR slot codec, XOR-delta transitions, branchless `select` edges, shuffled basic blocks + decoy states), XOR+rotl masked `i64 -> f64.reinterpret_i64` constants, and runtime unlock guards; remaining `critical` functions merge into one unified encrypted VM container embedded inside the `.wasm` Data Section, where WASM executes CFF-flattened 8-state CBC decryption + Seeded Integrity Hash verification and `global 1`-bound per-PC opcode unmasking (with an outer `envMix`-masked framing so `AGFzbQ` never appears in JS). Setting `vm_backend = "js"` (or exceeding `3 800 B`) transparently uses the pure-JS unified 42-case VM. Unsupported constructs throw `VmUnsupportedError` by default (`vm_fallback = "error"`); `vm_fallback = "ast"` falls back per-function via `vmRes.fallbackNodes`. The VM/WASM JS wrapper AST is self-obfuscated with `egg` MBA + opaque predicates + XOR-charCode strings before `insertRuntimeStatements` (using `var _$wc`/`var _$vc` + hoisted functions to avoid TDZ).
- **Property & identifier mangling**: `mangle-properties` runs before `vm-bytecode` using deterministic `(build_seed, "prop:" + name)` hashing so separate Vite modules and VM bytecode agree on identical obfuscated property names for `ExecutionPlan.mangle_properties`. `plugins/fogger-js/src/passes/mangle.ts` renames bindings across `Function`, `BlockStatement`, `ForStatement`, `CatchClause`, and `Program` scopes; after bundling, `vite-plugin-fogger`'s `renderChunk` calls `mangleChunk` on non-vendor chunks to normalize merged cross-module functions and helper prefixes (`_$vm`, `_$d`, `_$k`) into `_0x...`.
- **macOS Vite tests**: Resolve temp directories via `fs.realpathSync(fs.mkdtempSync(...))` because `/var` → `/private/var` symlinks break Rollup's HTML asset path validation.

## Testing Seams & Verification Gate

Test behavior through these 5 public seams rather than internal helpers:

1. **Seam 1 (`crates/fogger-core`, `crates/fogger-cli`)**: `fogger plan`, `fogger build`, `fogger record`, config/Seed/Tier resolution, plugin cascade, NDJSON worker, `.fogger/` artifact persistence.
2. **Seam 2 (`plugins/fogger-js`)**: `transformModule(code, filename, plan, tier)` (semantic equivalence via native ESM `data:` import across all 4 Tiers, GLSL `#include`/uniform retention, VM bytecode + checksum tamper failure, strict vs `ast` fallback) and `worker.ts` NDJSON stdio protocol.
3. **Seam 3 (`plugins/vite-plugin-fogger`)**: Real `vite.build()` verifying single `fogger plan`, `vendor-three` isolation, `@fogger:hot` Directive survival in `.ts`, MBA/VM survival, and `.fogger/symbol-map.json` kept out of `dist/`.
4. **Seam 4 (`examples/games/threejs/orbital-dodge` & `examples/games/threejs/dead-district`)**: Deterministic functional equivalence on `critical` WASM/VM targets + gameplay simulation + GLSL shaders (`vitest`), plus headless WebGL/FPS delta (`benchmarks/src/bench-fps.ts --game <orbital-dodge|dead-district>`).
5. **Seam 5 (`benchmarks`)**: `runThreejsBenchmark` verifying corpus layout for both `orbital-dodge` and `dead-district`, absence of `vendor-three` in `data/`, and zero plaintext secret/WASM-magic leaks after `webcrack` and `synchrony`; `runGhidraBenchmark` (`benchmarks/tests/ghidra.test.ts`, with `benchmarks/ghidra/ExportDecompiledC.java` and `.tools/ghidra` installed via `benchmarks/scripts/setup-ghidra.sh`) verifying static `.wasm` blocking, dynamic `WebAssembly.Module` dump inspection, and real NSA Ghidra 12.0 Headless (`Wasm:LE:32:default`) decompilation with zero secret/float/symbol leaks on both games; `runZwordBenchmark` (`benchmarks/tests/zword.test.ts`, with `.tools/zword` installed via `benchmarks/scripts/setup-zword.sh`) verifying static `zword inspect` blocking (`kind: "unknown"`) and native Rust `sai2fast/zword` WebAssembly sweep decompilation with zero leaks on both games; plus `runAdversarialTuner` (`benchmarks/src/tune-adversarial.ts`) verifying Acoda-style evolutionary `[tuning]` optimization via `FOGGER_TUNING_JSON` → `fogger plan --tuning-json` and `analyzeChunkComplexity`.
6. **Seam 6 (`plugins/fogger-cpp`, `crates/fogger-cli` `fogger-cxx`, `examples/games/godot/vault-breaker`, `benchmarks/tests/godot-cpp.test.ts`)**: Builds `libfogger-llvm.dylib` (two-stage LLVM 23 New Pass Manager plugin: `PipelineStart` early string encryption + `OptimizerLast` `egg` MBA / Float MBA / Opaque Predicates / Full `SwitchInst` CFF / Indirect Calls / Symbol Mangling), tests `fogger-cxx` Rust wrapper + Apple Clang guard, verifies bit-exact `vault-breaker` equivalence & 500-entity `hot` latency (`< 1 µs/tick`), loads the obfuscated GDExtension in real Godot 4.8 `--headless`, and verifies zero leaks against NSA Ghidra 12.0 + `sai2fast/zword` v0.2.4 on ARM64 Mach-O (committing only text/JSON reports under `data/games/godot/vault-breaker/v1-default/`, never `.dylib` binaries).

A change is complete when every command below exits 0:

```bash
cargo clippy --workspace --all-targets
cargo test --workspace
npm run build:js
npm run typecheck:js
npm run test:js
```

## Evaluation Corpus Rules (`data/games/threejs/`)

- Commit only non-vendor game chunks (`baseline/game.js`, `obfuscated/game.js`, `deobfuscated/*/game.js`, `deobfuscated/ghidra/*.c`, `deobfuscated/zword/*.txt`), `metrics.json`, `ghidra-metrics.json`, `zword-metrics.json`, `challenges.md`, `rea-report.md`, `ghidra-report.md`, and `zword-report.md`.
- Keep `.fogger/` (`symbol-map.json`, `build-report.json`) untracked and out of `dist/`.
- Re-running `npm run bench:threejs --workspace=benchmarks` refreshes metrics and deterministic deobfuscator outputs while preserving an existing `rea-report.md`.
- When running `synchrony` (`deobfuscator`) against ESM chunks, strip leading vendor `import` lines first (handled in `benchmarks/src/run-threejs-bench.ts`) because `synchrony`'s internal `eslint-scope` runs in script mode.
