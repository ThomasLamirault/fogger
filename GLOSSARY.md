# Fogger

Game-oriented multi-language obfuscation system that balances reverse-engineering resistance against strict runtime frame budgets.

## Language

**Language Plugin**:
A language-specific unit responsible for analyzing and transforming code in one target language and integrating with that language's build toolchain.
_Avoid_: Backend, adapter, module

**Pass**:
A single, composable obfuscation transformation supplied by a Language Plugin.
_Avoid_: Transform, filter, stage

**Tier**:
A performance-and-protection classification (`skip`, `hot`, `standard`, `critical`) assigned to a code region to govern which Passes apply.
_Avoid_: Level, profile, priority

**Build Seed**:
A deterministic value bound to a build that governs all randomized obfuscation decisions for reproducibility.
_Avoid_: Salt, nonce, key

**Deterministic Deobfuscation**:
Automated structural reversal of obfuscated code by rule-based tools without human or AI semantic reasoning.
_Avoid_: Decompilation (for JavaScript)

**Assisted Reverse-Engineering**:
Goal-driven semantic analysis of obfuscated code using human or AI-assisted investigation to recover hidden logic or secrets.
_Avoid_: Deobfuscation, decompilation

**Execution Plan**:
The canonical resolved configuration—combining Build Seed, Tier assignments, and Pass order—produced by the core orchestrator before any Language Plugin executes.
_Avoid_: Job, manifest, task config

**Directive**:
An inline source comment that overrides the default Tier for a specific file or function.
_Avoid_: Pragma, annotation, tag

**Evaluation Corpus**:
The versioned collection of baseline builds, obfuscated game artifacts, deobfuscation outputs, and reverse-engineering reports used to measure protection effectiveness.
_Avoid_: Dataset, test dump

**Resistance Challenge**:
A concrete reverse-engineering objective—such as recovering a hidden formula or secret—used to score obfuscation strength against automated or assisted attacks.
_Avoid_: CTF, flag, test case

**Symbol Map**:
A private build artifact mapping obfuscated identifiers and virtualized function entries back to their original source names and locations for crash diagnostics.
_Avoid_: Source map, debug table
