# Vite Module-Level Transform and Minifier Boundary

`vite-plugin-fogger` runs `fogger-js` at Rollup's per-module `transform` hook rather than post-bundling `renderChunk`, isolates `three` into a separate vendor chunk, disables syntactic constant-folding on obfuscated game code, and verifies VM bytecode integrity via a runtime checksum instead of `Function.prototype.toString()` checks. Running in `transform` preserves exact source file paths (for `fogger.toml` glob rules), inline Directives (`/* @fogger:<tier> */`), and Rollup tree-shaking, while preventing esbuild's downstream minifier from silently simplifying MBA/opaque predicates or breaking anti-tamper guards.

## Considered Options

- **Post-bundling `renderChunk`**: Avoids downstream minification interference, but loses file-level Tier globs and function-level Directives after Rollup merges and hoists modules.
- **`Function.prototype.toString()` anti-tamper**: Fragile against any bundler or whitespace normalization and prone to false-positive runtime failures in browser builds.
- **Module-level `transform` + minifier boundary + bytecode checksum (Selected)**: Preserves exact Tier/Directive semantics and tree-shaking while keeping MBA, opaque predicates, and VM anti-tamper intact through the Vite build.
