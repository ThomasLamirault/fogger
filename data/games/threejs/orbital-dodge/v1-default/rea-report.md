# Assisted Reverse-Engineering Report — `morluto/rea` / Clean-Room AI Evaluation

- **Game**: `orbital-dodge`
- **Profile**: `v1-default`
- **Build Seed**: `4f626974616c446f64676532303236ff`
- **Date**: 2026-12-20
- **Methodology**:
  1. Attempted `npx -y rea-agents@latest analyze-javascript-application` (`rea-agents@7.2.0`): blocked locally by `rea-agents`'s Node.js engine gate (`requires ^22.23.4 || ^24.22.1 || >=26.12.1`; local runtime is `Node v26.10.0`).
  2. Executed a **clean-room blind Assisted Reverse-Engineering attack** using an isolated AI agent given **only** `challenges.md`, `obfuscated/game.js`, and `deobfuscated/webcrack/game.js` (zero access to `examples/`, `plugins/`, `baseline/`, or `.fogger/symbol-map.json`; static reasoning only, no code execution).

## Results

| Challenge | Outcome | Target Localized? | What Was Recovered Statically | What Held / Blocked |
| :--- | :--- | :--- | :--- | :--- |
| **C1** (`computeScoreSignature`) | **`partial`** | Yes (`_0xfc82ea`, via `scoreSignature` property & HUD) | Prefix `"ORB_V1_SEAL"`, round array `[19, 43, 71, 107]`, separators `"-"` / `"0"` (decoded by hand from module-level MBA array & CBC string table outside VM) | Exact bitwise signature formula (~708 B encrypted VM bytecode) |
| **C2** (`calculateDamage`) | **`blocked`** | Yes (`_0x634452`, via collision loop & `Math.sqrt`) | Caller's outer collision guard (`distance < 1.65`) only; **0 / 4** internal damage constants or formula recovered | All damage constants and branching lived inside the ~444 B encrypted VM bytecode |
| **C3** (`deriveSessionToken`) | **`partial`** | Yes (`_0xd6307a`, via `sessionToken`, `playerId`, `wave` properties) | Exact Base32 alphabet `"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"` and prefix `"OD-"` (leaked via module-level string table outside VM) | Exact keystream / wave mixing algorithm (~822 B encrypted VM bytecode) |
| **C4** (Shield GLSL Shaders) | **`partial`** | Yes (`_0x3358a8` / `_0xb1828f`, via `ShaderMaterial`, `vertexShader`, `fragmentShader`, `uTime`, `uDanger`) | Exact CBC-XOR decoder formula + verified GLSL headers (`"#include <..."`); full 718 B trivial to dump with a 15-line offline script | Not VM-protected (pure static CBC string table) |

## Key Findings & Actionable Hardening Roadmap (v2)

1. **Do NOT hoist strings/constants out of `critical` functions before VM compilation**:
   Running `string-encrypt` before `vm-bytecode` actually *weakened* C1 and C3 by moving `"-"`, `"0"`, and `"OD-"` out of the encrypted VM constant pool into a standalone module-level string table. Similarly, module-level secret constants (`SIG_ROUNDS`, `SIG_PEPPER`, `TOKEN_ALPHABET`) stayed outside the VM. **Fix**: skip `string-encrypt` inside `critical` functions (keep strings inside the VM's encrypted constant pool!) and inline or virtualize `critical`-only module constants.
2. **Obfuscate the VM interpreter itself**:
   Because `insertRuntimeStatements` tagged the VM interpreter as `skip`, its decode loop and opcode `switch` were plaintext — allowing a scripted offline disassembler (~70 lines of Node/REA) to lift all three VM functions once the literal `(payload, xorInit, stride)` call arguments are read. **Fix**: apply MBA + XOR-delta CFF + opaque predicates to the VM interpreter itself, and pack/derive `(xorInit, stride)` dynamically rather than passing literal call arguments.
3. **Internal game property mangling (`GameState` fields)**:
   Unmangled internal object property names (`scoreSignature`, `sessionToken`, `playerId`, `wave`, `shield`, `hp`, `obstacles`) immediately revealed the semantic role of every obfuscated `_0x...` function at its call sites. **Fix**: opt-in property mangling for game-private data structures (preserving Three.js / DOM / WebGL API properties via an allowlist).
4. **Re-run with `rea-agents` CLI once Node `>=26.12.1` or `24.22.1+` is installed**:
   Re-verify scripted/agentic disassembly with live `morluto/rea` MCP tooling after implementing items 1–3.
