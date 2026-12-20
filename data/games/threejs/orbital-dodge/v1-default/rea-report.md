# Assisted Reverse-Engineering Report — `morluto/rea` / Clean-Room AI Evaluation

- **Game**: `orbital-dodge`
- **Profile**: `v1-default`
- **Build Seed**: `4f626974616c446f64676532303236ff`
- **Date**: 2026-12-20
- **Methodology**:
  1. `npx -y rea-agents@latest analyze-javascript-application` (`rea-agents@7.2.0`) hit its Node.js engine gate locally (`requires ^22.23.4 || ^24.22.1 || >=26.12.1`; local runtime is `Node v26.10.0`).
  2. Executed **two independent clean-room blind static evaluations** (Round 1 before v2 hardening; Round 2 after v2 hardening). Each evaluator started with a fresh context window, given **only** `challenges.md`, `obfuscated/game.js`, and `deobfuscated/webcrack/game.js` (zero access to `examples/`, `plugins/`, `baseline/`, `.fogger/symbol-map.json`, or prior reports; pure static reasoning, no code execution).

---

## Round 2 Results — After v2 Hardening (Current)

*(v2 hardening added: critical module-level constant inlining + keeping critical strings inside the VM constant pool, VM-virtualized GLSL shaders, packed 2-byte encrypted VM header keys + self-obfuscated VM interpreter with MBA/opaque predicates/XOR-charCode strings, and deterministic opt-in `mangle_properties` across modules.)*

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

## Remaining Limitations & Future v3 Hardening Ideas

- **Target localization**: Even with internal `GameState` properties mangled (`scoreSignature`, `sessionToken`, `playerId`, `wave`, `shield`, `hits`, `ticks`, `hp`, `obstacles`, `speed`, `updateInstances`), the public HUD string, `window.__ORBITAL_BENCH__` test harness, and Three.js `uniforms` (`uTime`, `uDanger`) still let an analyst locate which `_0x...` function serves which role.
- **Scripted / dynamic RE threat (`morluto/rea` + Node / DevTools)**: Pure static reading is now blocked across all 4 challenges, but a scripted offline dumper that parses or executes the self-obfuscated VM interpreter could still extract the decrypted constant pool. Future v3 hardening: **opaque/non-linear MBA on VM constants, split/multi-stage VM dispatchers, runtime environment-bound keys, and native WebAssembly (WASM) execution** for ultra-critical logic.
- **Live `rea-agents` CLI run**: Re-run `npx -y rea-agents@latest analyze-javascript-application` once Node `>=26.12.1` or `24.22.1+` is available locally.
