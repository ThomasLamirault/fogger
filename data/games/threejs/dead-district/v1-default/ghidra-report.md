# Ghidra Headless Binary / WebAssembly Decompilation Report

- **Game**: `dead-district`
- **Profile**: `v1-default`
- **Ghidra Headless**: `ghidra_12.0_PUBLIC`
- **WebAssembly Plugin (`ghidra-wasm-plugin`)**: Installed

## 1. Static Discovery vs Dynamic Worst-Case Extraction

- **Static `.wasm` discovery on `obfuscated/game.js`**: **BLOCKED** (`0` plaintext `\0asm` / `AGFzbQ` headers; binaries are outer-framed with a 32-bit Seeded Integrity Hash and `envMix`-bound stream masking).
- **Dynamic worst-case dump** (hooking `WebAssembly.Module` at runtime): captured **2** synchronous `< 4 KB` `.wasm` binaries with zero `name` custom section, zero plaintext secret strings, and zero plaintext IEEE-754 float constants (`f64` constants are XOR+rotl masked `i64` values reconstructed via runtime `global 1`).

## 2. NSA Ghidra Headless Decompilation Results

| Module | WASM Size | Ghidra Language | Functions Decompiled | Instructions | Ghidra Analysis Time | Secret / Float / Name Leaks |
| :--- | ---: | :--- | ---: | ---: | ---: | ---: |
| `module-0.wasm` | `2121 B` | `Wasm:LE:32:default` | `5/5` | `691` | `3969 ms` (decomp `49 ms`) | **0** |
| `module-1.wasm` | `1404 B` | `Wasm:LE:32:default` | `2/2` | `167` | `3868 ms` (decomp `38 ms`) | **0** |

- **Total Ghidra Headless wall-clock time**: `7837 ms`
- **Total leaked markers in Ghidra pseudo-C & defined strings**: **`0`**
- **What Ghidra sees vs what holds**:
  - Ghidra recovers the decompiled C skeleton of the WASM functions under randomized 2-letter export names (`kv, ea, tu, vb, ux, ek` / `fi, zd, ay`).
  - **All secrets, GLSL shaders, VM bytecode, and IEEE-754 thresholds remain blocked**: the Data Section stays CBC-encrypted until runtime `envMix` unlocking, and every numeric constant inside direct WASM functions appears only as an opaque rotated `i64` XORed with runtime `global 1`.
