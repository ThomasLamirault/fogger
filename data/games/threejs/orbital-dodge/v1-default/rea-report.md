# Assisted Reverse-Engineering Report — `morluto/rea` (`rea-agents@7.2.0`) & Clean-Room AI Evaluation

- **Game**: `orbital-dodge`
- **Profile**: `v1-default`
- **Build Seed**: `4f626974616c446f64676532303236ff`
- **Date**: 2026-12-21
- **Runtime**: `Node v26.15.1`, `rea-agents@7.2.0` (`morluto/rea`)

---

## 1. Live `morluto/rea` Static Analysis (`analyze-javascript-application`)

Executed live against `baseline` vs `obfuscated` across hardening iterations (v2 Float MBA → v3 Merged 42-case VM → **v4 Rust `egg` Non-Linear E-Graph MBA**):

```bash
npx -y rea-agents@latest analyze-javascript-application data/games/threejs/orbital-dodge/v1-default/obfuscated --json --no-retain
npx -y rea-agents@latest analyze-javascript-application data/games/threejs/orbital-dodge/v1-default/baseline --json --no-retain
```

| `morluto/rea` Metric | Baseline (`5 742 B`) | v2 Float MBA (`61 792 B`) | v3 Merged VM (`72 222 B`) | **v4 `egg` E-Graph MBA (`81 889 B`)** | Multiplier vs Baseline |
| :--- | ---: | ---: | ---: | ---: | :--- |
| `visited_ast_nodes` | `1 693` | `10 248` (`6.05x`) | `12 161` (`7.18x`) | **`16 219`** | **9.58x** |
| `semantic_unknowns` (total) | `999` | `4 355` (`4.36x`) | `5 277` (`5.28x`) | **`8 062`** | **8.07x** |
| `call-flow` unknowns | `69` | `286` (`4.14x`) | `372` (`5.39x`) | **`727`** | **10.54x** |
| `data-flow` unknowns | `770` | `2 996` (`3.89x`) | `3 556` (`4.62x`) | **`5 761`** | **7.48x** |
| `object-flow` unknowns | `159` | `1 072` (`6.74x`) | `1 348` (`8.48x`) | **`1 573`** | **9.89x** |
| `closure` retained relations | `84` | `729` (`8.68x`) | `849` (`10.11x`) | **`729`** | **8.68x** |
| Complete Evidence JSON size | `2.77 MB` (`~922k` tok) | `15.52 MB` (`~5.17M` tok) | `17.62 MB` (`~6.16M` tok) | **`24.36 MB` (`~8.51M` tok)** | **8.79x** *(780x over REA's 32 KB agent budget)* |
| Secret / float / symbol leaks (`0 / 25` markers) | — | **0** | **0** | **0** (`369` non-linear `Math.imul` MBA sites) | Blocked |

*(Evidence SHA-256: `obfuscated` v4 = `9760664a27ccc5d6b2193184758cd23f3afdf284170b2120f3dfeab553fe1c4a`, `baseline` = `971bd2b8b20676546785078a05c2b869ffa9cbd5647d639f3d584799e4692df9`.)*

---

## 2. Clean-Room Blind AI Evaluation (Challenges C1–C4)

Executed **two independent clean-room blind static evaluations** (Round 1 before v2 hardening; Round 2 after v2 hardening). Each evaluator started with a fresh context window, given **only** `challenges.md`, `obfuscated/game.js`, and `deobfuscated/webcrack/game.js` (zero access to `examples/`, `plugins/`, `baseline/`, `.fogger/symbol-map.json`, or prior reports; pure static reasoning, no code execution).

### Round 2 Results — After v2 Hardening (Current)

| Challenge | Secret / Formula Recovery | Target Localized? | What Was Recovered Statically | What Held / Blocked |
| :--- | :--- | :--- | :--- | :--- |
| **C1** (`computeScoreSignature`) | **`blocked`** (`0` secrets/constants) | Yes (`_0xe999cf`, via HUD + `__ORBITAL_BENCH__`) | Wrapper arity only (`[]` upvalues); **none** of prefix, round table, or formula | Inlined constants + CBC-encrypted VM #1 bytecode + position-masked opcodes |
| **C2** (`calculateDamage`) | **`blocked`** (`0` internal constants) | Yes (`_0xf58eb0`, via caller `distance < 1.65` + `Math` upvalue) | Caller-side `1.65` float guard only; **0 / 4** internal parameters or formula | Encrypted VM #1 bytecode + MBA-hardened VM interpreter |
| **C3** (`deriveSessionToken`) | **`blocked`** (`0` alphabet/prefix/keystream) | Yes (`_0xfc82ea`, via HUD + `__ORBITAL_BENCH__`) | Wrapper arity only (`[]` upvalues); **none** of Base32 alphabet, `"OD-"`, or keystream | Inlined alphabet + CBC-encrypted VM #1 constant pool & bytecode |
| **C4** (Shield GLSL Shaders) | **`blocked`** (`0` GLSL lines) | Yes (`_0xbf73f` / `_0x98a389`, via `uTime`/`uDanger` uniforms) | Uniform names `uTime`/`uDanger` only; **0 lines** of GLSL recovered | Both shader functions compiled into VM #2's encrypted constant pool |

### Before vs After (Round 1 → Round 2)

| Challenge | Round 1 (v1.1) | Round 2 (v2 Hardened) |
| :--- | :--- | :--- |
| **C1** (`computeScoreSignature`) | Leaked `"ORB_V1_SEAL"`, `[19, 43, 71, 107]`, `"-"`, `"0"` | **0 secrets / 0 constants / 0 formula** |
| **C2** (`calculateDamage`) | 0 internal constants/formula | **0 internal constants / 0 formula** |
| **C3** (`deriveSessionToken`) | Leaked `"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"` & `"OD-"` | **0 alphabet / 0 prefix / 0 keystream** |
| **C4** (Shield GLSL Shaders) | Leaked CBC cipher + `"#include <..."` headers | **0 GLSL lines recovered** |

---

## 3. Remaining Limitations & Future Hardening Ideas

- **Target localization**: Even with internal `GameState` properties mangled (`scoreSignature`, `sessionToken`, `playerId`, `wave`, `shield`, `hits`, `ticks`, `hp`, `obstacles`, `speed`, `updateInstances`), the public HUD string, `window.__ORBITAL_BENCH__` test harness, and Three.js `uniforms` (`uTime`, `uDanger`) still let an analyst locate which `_0x...` function serves which role.
- **v3 VM hardening landed**: Merged per-module encrypted VM containers (shared shuffled constant pool, padded shuffled bytecode stream, opaque numeric `fnToken` dispatch, lazy decode cache), 5 fused super-opcodes (anti-`VMSpec`), 9 polymorphic duplicated opcode handlers (42 shuffled `case` handlers per VM), and environment-bound header key mixing (anti-`CASCADE`).
- **v4 Rust `egg` E-Graph MBA landed**: Added `crates/fogger-mba` (`egg v0.11.0`) synthesizing Build-Seed-unique, verified degree-2 non-linear polynomial MBA templates (`disjoint-bilinear`, `bit-idempotent`, `ring-sqdiff`, compiled to exact 32-bit `Math.imul` in JS and reusable by future `fogger-cpp`), pushing `morluto/rea` to `16 219` visited AST nodes (`9.58x`), `8 062` semantic unknowns (`8.07x`), and `24.36 MB` (`~8.51M` tokens = `780x` agent budget) with `0` FPS regression (`0.063 ms` vs `0.070 ms`).
- **v5 Adversarial Pass Tuning landed (`tuning-report.json`)**: Added `[tuning]` knobs (`mba_nonlinear_pct`, `cff_decoy_states`, `opaque_density_pct`, `vm_padding_max`) in `ExecutionPlan` + Acoda-style evolutionary Pareto optimizer (`benchmarks/src/tune-adversarial.ts`). Under a `110 KB` chunk budget and `< 0.20 ms` FPS budget, the tuner discovered a 10-point Pareto frontier (`77.1 KB` → `94.4 KB`) whose winner (`100 / 8 / 100 / 64`, `94 351 B`) reached **`19 226` visited AST nodes (`11.36x`)**, **`9 650` semantic unknowns (`9.66x`)**, and **`29.13 MB` (`~10.18M` tokens = `932x` agent budget)** with **`+0.003 ms/frame`** WebGL delta (`functionalMatch: true`, `0` console errors).
- **v6 Obfuscated WebAssembly (`vm_backend = "wasm"`) landed**: Added zero-dependency binary WASM emitter + direct numeric compiler (`plugins/fogger-js/src/passes/wasm-emitter.ts`). In `orbital-dodge`, `calculateDamage` compiles directly to native obfuscated WASM (with XOR+rotl masked `i64 -> f64` constants and runtime lock guard), while the unified VM containers (`security.ts`: `1 486 B` `.wasm`, `shield.ts`: `1 392 B` `.wasm`, both safely under Chromium's 4 KB sync limit) embed their CBC-encrypted bytecode inside the WASM Data Section and execute CBC decryption, Seeded Integrity Hash checks, and per-PC opcode unmasking inside WASM (`0 / 26` leaks incl. `AGFzbQ`, `16 098` REA AST nodes, `8 034` REA unknowns, `747` call-flow unknowns = `10.83x`, `24.16 MB` / `773x` agent budget, `+0.031 ms/frame` WebGL delta, `functionalMatch: true`).
- **Next frontier**: Godot C/C++ LLVM pass plugin (`fogger-cpp`) sharing `crates/fogger-mba` (`egg` non-linear MBA) and `ExecutionPlan`.
