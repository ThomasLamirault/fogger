# Two-Stage LLVM New Pass Manager Plugin and GDExtension Export Boundary

We implemented `fogger-cpp` as an out-of-tree **LLVM New Pass Manager plugin** (`libfogger-llvm.dylib` / `libfogger-llvm.so`) paired with a pure-Rust compiler wrapper (`fogger cxx` / `fogger-cxx`) and a CMake helper (`Fogger.cmake`). It consumes the exact same `ExecutionPlan` JSON produced by `fogger plan` (including `crates/fogger-mba` `egg` E-Graph templates and `[tuning]` knobs) and integrates with Godot 4 GDExtensions without recompiling the Godot engine.

## Context

- Game studios using Godot 4 isolate anti-cheat, scoring, economy, and procedural-generation logic inside C++ **GDExtension** shared libraries (`.dylib` / `.so` / `.dll`), while keeping 60/120 FPS physics/simulation loops zero-overhead.
- Running obfuscation passes naively in a single LLVM hook creates two opposite failure modes:
  1. Running *before* `-O2/-O3` allows `InstCombine`, `SCCP`, `GVN`, and `SimplifyCFG` to collapse MBA identities, opaque predicates, and CFF switch dispatchers.
  2. Running *after* `-O2/-O3` allows LLVM's `LoopIdiomRecognize` and `MemCpyOpt` to inline short secret string literals (e.g. 16-byte prefixes) into scalar `i128` store immediates and constant-fold hashes before string encryption sees them.
- On macOS, `/usr/bin/clang++` is Apple Clang, which rejects open-source LLVM `-fpass-plugin`.

## Decision

1. **Two-Stage LLVM Pass Registration**:
   - **Stage 1 (`registerPipelineStartEPCallback`)**: `FoggerEarlyStringPass` encrypts string globals used by `standard`/`critical` functions into CBC-feedback encrypted writable globals decrypted lazily via `@__fogger_sdec` *before* `-O2/-O3` can fold or inline plaintext literals.
   - **Stage 2 (`registerOptimizerLastEPCallback`)**: `FoggerModulePass` runs *after* `-O2/-O3` (so `hot` functions enjoy full optimization with 0% runtime overhead) and applies `egg` non-linear/linear MBA, IEEE-754 Float MBA (`llvm.fshl` + volatile runtime `@__fogger_key64`), number-theoretic opaque predicates, full `SwitchInst` CFF (affine+XOR state codec bound to volatile `@__fogger_state_mask`, XOR-delta + branchless `select` transitions, shuffled blocks + decoy states), indirect call obfuscation, symbol mangling, and `@llvm.global.annotations` stripping.
2. **GDExtension Export Boundary**:
   - Compile with `-fvisibility=hidden -fno-rtti`.
   - Keep only symbols explicitly matched by `[cpp].keep_exports` (default `["*_library_init"]`) or marked `FOGGER_KEEP_EXPORT`.
   - Rename TU-local functions and internal helpers to `_0x<hex>` in LLVM IR, and run `strip -x` (macOS Mach-O) / `strip --strip-unneeded` (Linux ELF) post-link to strip every hidden C++ symbol from the final shared library.
3. **Pure-Rust `fogger-cxx` Wrapper**:
   - Auto-resolves Homebrew/system LLVM Clang (`FOGGER_CXX` → `/opt/homebrew/opt/llvm/bin/clang++` → `/usr/local/opt/llvm/bin/clang++` → `PATH`) and fails loudly if Apple Clang is detected.
   - Works uniformly across CMake (`Fogger.cmake`), SCons (`CXX=fogger-cxx`), and direct CLI invocations without requiring Node.js.

## Consequences

- `hot` functions run at full native `-O2/-O3` speed (measured `< 0.004 ms/tick` for 500 entities on Apple Silicon ARM64).
- `standard` and `critical` C++ functions emit zero plaintext secret strings, zero plaintext IEEE-754 float constants, zero internal C++ names/RTTI, and collapse ARM64 decompilation in both NSA Ghidra 12.0 and `sai2fast/zword` v0.2.4.
- Contributors building `fogger-cpp` on macOS must have Homebrew LLVM (`brew install llvm`) and CMake installed.
