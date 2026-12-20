# Fogger

Game-oriented multi-language obfuscation system (Rust CLI orchestrator + external Language Plugins) balancing reverse-engineering resistance against strict 60/120 FPS frame budgets.

See [GLOSSARY.md](./GLOSSARY.md) for domain terminology and [docs/adr/](./docs/adr/) for architecture decision records.

## Workspace Layout

- `crates/fogger-protocol` — Shared Execution Plan, Tier, Build Report, Symbol Map, and NDJSON worker protocol types.
- `crates/fogger-core` — `fogger.toml` parsing, Build Seed generation, Tier glob resolution, cascading plugin discovery, NDJSON worker runner, and `.fogger/` private artifact writer.
- `crates/fogger-cli` — `fogger` binary (`plan`, `build`, `record`).
- `plugins/fogger-js` — JavaScript/TypeScript Language Plugin (Babel AST passes + GLSL protection + Seed-permuted encrypted bytecode VM with checksum anti-tamper + NDJSON worker).
- `plugins/vite-plugin-fogger` — Vite/Rollup integration (single `fogger plan` call, `three` vendor chunk isolation, ADR 0002 minifier boundary).
- `examples/games/threejs/orbital-dodge` — Three.js arcade testbed (`InstancedMesh` `hot` loop, custom GLSL `ShaderMaterial`, 3 `critical` anti-cheat targets).
- `benchmarks/` & `data/games/threejs/orbital-dodge/` — Evaluation Corpus runner (`webcrack`, `synchrony`, Playwright WebGL/FPS harness, and `morluto/rea` Resistance Challenges).

## Quick Commands

```bash
# Build Rust CLI + JS plugins
cargo build --workspace
npm run build:js

# Typecheck & run all tests
npm run typecheck:js
cargo test --workspace
npm run test:js

# Build orbital-dodge with Fogger enabled
npm run build:fogger --workspace=examples/games/threejs/orbital-dodge

# Regenerate the Three.js Evaluation Corpus (metrics + webcrack + synchrony + rea templates)
npm run bench:threejs --workspace=benchmarks

# Optional: WebGL + FPS delta benchmark (requires Chromium: npx playwright install chromium)
npm run bench:fps --workspace=benchmarks
```
