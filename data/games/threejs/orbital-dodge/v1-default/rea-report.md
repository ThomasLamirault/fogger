# Assisted Reverse-Engineering Report — `morluto/rea` (`rea-agents@7.2.0`) & Clean-Room AI Evaluation

- **Game**: `orbital-dodge`
- **Profile**: `v1-default`
- **Build Seed**: `4f626974616c446f64676532303236ff`
- **Date**: 2026-12-20
- **Runtime**: `Node v26.15.1`, `rea-agents@7.2.0` (`morluto/rea`)

---

## 1. Live `morluto/rea` Static Analysis (`analyze-javascript-application`)

Executed live against both chunks (`baseline` vs `obfuscated` v2):

```bash
npx -y rea-agents@latest analyze-javascript-application data/games/threejs/orbital-dodge/v1-default/obfuscated --json
npx -y rea-agents@latest analyze-javascript-application data/games/threejs/orbital-dodge/v1-default/baseline --json --no-retain
```

| `morluto/rea` Metric | Baseline (`5 742 B`) | Fogger v2 (`59 622 B`) | Multiplier / Effect |
| :--- | ---: | ---: | :--- |
| `visited_ast_nodes` | `1 693` | `9 874` | **5.83x** |
| `semantic_unknowns` (total) | `999` | `4 199` | **4.20x** |
| `call-flow` unknowns | `69` | `268` | **3.88x** |
| `data-flow` unknowns | `770` | `2 896` | **3.76x** |
| `object-flow` unknowns | `159` | `1 034` | **6.50x** |
| `closure` retained relations | `84` | `702` | **8.36x** |
| Complete Evidence JSON size | `2.77 MB` (`~922k` tokens) | `14.90 MB` (`~4.97M` tokens) | **5.39x** *(454x over REA's 32 KB agent budget)* |
| Secret / symbol leaks in full 14.9 MB Evidence | — | **0** (`ORB_V1_SEAL`, alphabet, GLSL, symbol/property names) | Blocked |

*(Updated 2026-12-21 with IEEE-754 Float MBA: `obfuscated` = `61 792 B`, `semantic_unknowns` = **`4 355`** (`4.36x` vs baseline), complete Evidence = **`15.52 MB`** (`~5.17M` tokens, `474x` budget), and caller-side float guard `1.65` eliminated — `0 / 25` leaked markers.)*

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

## 3. Remaining Limitations & Future v3 Hardening Ideas

- **Target localization**: Even with internal `GameState` properties mangled (`scoreSignature`, `sessionToken`, `playerId`, `wave`, `shield`, `hits`, `ticks`, `hp`, `obstacles`, `speed`, `updateInstances`), the public HUD string, `window.__ORBITAL_BENCH__` test harness, and Three.js `uniforms` (`uTime`, `uDanger`) still let an analyst locate which `_0x...` function serves which role.
- **Scripted / dynamic RE threat (`morluto/rea` + Node / DevTools)**: Pure static analysis (`rea-agents@7.2.0` + blind AI reading) is blocked across all 4 challenges, but a scripted offline dumper or live debugger hooking the VM interpreter could still extract decrypted constant pools. Future v3 hardening: **non-linear MBA on VM constants, split/multi-stage VM dispatchers, runtime environment-bound keys, and WebAssembly (WASM) execution** for ultra-critical logic.
