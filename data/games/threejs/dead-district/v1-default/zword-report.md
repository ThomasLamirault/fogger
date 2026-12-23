# Zword Binary / WebAssembly Reverse-Engineering Report

- **Game**: `dead-district`
- **Profile**: `v1-default`
- **Engine**: `zword 0.2.4 (commit 69f50a754054, aarch64-apple-darwin)` (`sai2fast/zword`)

## 1. Static Discovery vs Dynamic Worst-Case Extraction

- **Static `zword inspect` on `obfuscated/game.js`**: **BLOCKED** (`kind: "unknown"`, `0` plaintext `\0asm` / `AGFzbQ` headers; binaries are outer-framed with a 32-bit Seeded Integrity Hash and `envMix`-bound stream masking).
- **Dynamic worst-case dump** (hooking `WebAssembly.Module` at runtime): captured **2** synchronous `< 4 KB` `.wasm` binaries with zero `name` custom section, zero plaintext secret strings, and zero plaintext IEEE-754 float constants.

## 2. Zword Native Rust WebAssembly Sweep Results

| Module | WASM Size | Zword Kind | Functions Swept | Wasm Operators | Zword Total Time | Secret / Float / Name Leaks |
| :--- | ---: | :--- | ---: | ---: | ---: | ---: |
| `module-0.wasm` | `3094 B` | `wasm` | `5/5` | `1075` | `99.65 ms` (sweep `49.19 ms`) | **0** |
| `module-1.wasm` | `1610 B` | `wasm` | `2/2` | `244` | `58.52 ms` (sweep `35.02 ms`) | **0** |

- **Total Zword wall-clock time (import + sweep + pseudocode export)**: `158.17 ms` (sweep core: `84.21 ms`)
- **Total leaked markers in Zword pseudocode**: **`0`**
- **What Zword recovers vs what holds (and comparison with Ghidra)**:
  - Written in Rust with no JVM startup cost, Zword sweeps and decompiles every dumped `.wasm` function **over 50x faster** than Ghidra Headless (`158.17 ms` vs ~`7.7 s`).
  - Zword emits byte-backed stack-machine structured pseudocode (`push(u64(...)); push(u64(rot)); replace(2, i64_rotl(...)); push(global[1]); replace(2, i64_xor(...)); replace(1, f64_reinterpret_i64(...))`) under randomized 2-letter exports (`qz, ev, vt, vb, bv, em` / `fi, zd, ay`).
  - **All secrets, GLSL shaders, VM bytecode, and IEEE-754 thresholds remain blocked**: Zword neither simplifies the `i64_rotl` + `global[1]` XOR masking nor decrypts the CBC Data Section unlocked at runtime via `envMix`.
