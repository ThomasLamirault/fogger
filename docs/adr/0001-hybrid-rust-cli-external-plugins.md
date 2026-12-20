# Hybrid Rust CLI with External Language Plugins

We chose a Rust core CLI (`fogger`) that orchestrates out-of-process Language Plugins over a JSON/NDJSON contract (`fogger-js` in TypeScript/Babel, and future `fogger-cpp` in C++/LLVM). This avoids compromising on AST/IR ergonomics (Babel for JS/TS, LLVM for C++) while keeping a single fast, language-agnostic native orchestrator for configuration, Build Seeds, Tiers, and reporting.

## Considered Options

- **Pure TypeScript + Babel**: Fastest initial velocity for JS, but couples the multi-language orchestrator to Node.js and treats future C++/LLVM builds as second-class.
- **Pure Rust + Oxc**: Single binary and maximal throughput, but implementing heavy JS obfuscation passes (CFF, scope-safe rewriting, bytecode VM) on Oxc's arena-allocated AST carries significantly higher complexity than Babel.
- **Hybrid Rust CLI + External Plugins (Selected)**: Each Language Plugin uses its ecosystem's strongest compiler/AST framework while sharing a single canonical Execution Plan from Rust.

## Consequences

- The monorepo maintains both a Cargo workspace (`crates/`) and an npm workspace (`plugins/`, `examples/`, `benchmarks/`).
- Build-tool hooks like Vite avoid per-module process spawn overhead by fetching the canonical Execution Plan from `fogger` once at build start and running `fogger-js` in-process.
