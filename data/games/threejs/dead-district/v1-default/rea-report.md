# Assisted Reverse-Engineering Report — `morluto/rea` (`rea-agents@7.2.0`)

- **Game**: `dead-district` (3D Zombie City FPS — Three.js)
- **Profile**: `v1-default`
- **Build Seed**: `44656164446973747269637432303236`
- **Date**: 2026-12-21
- **Runtime**: `Node v26.15.1`, `rea-agents@7.2.0` (`morluto/rea`), Playwright Chromium WebGL

---

## 1. Live `morluto/rea` Static Analysis (`analyze-javascript-application`)

Executed live against both chunks (`baseline` vs `obfuscated` with WASM backend + Rust `egg` non-linear MBA + Float MBA + property mangling):

```bash
npx -y rea-agents@latest analyze-javascript-application data/games/threejs/dead-district/v1-default/baseline --json --no-retain
npx -y rea-agents@latest analyze-javascript-application data/games/threejs/dead-district/v1-default/obfuscated --json --no-retain
```

| `morluto/rea` Metric | Baseline (`20 886 B`) | Fogger WASM + `egg` MBA (`145 876 B`, `6.98x`) | Multiplier / Effect |
| :--- | ---: | ---: | :--- |
| `visited_ast_nodes` | `7 582` | **`26 327`** | **3.47x** |
| `semantic_unknowns` (total) | `4 742` | **`10 982`** | **2.32x** |
| `call-flow` unknowns | `321` | **`971`** | **3.02x** |
| `data-flow` unknowns | `3 602` | **`7 696`** | **2.14x** |
| `object-flow` unknowns | `818` | **`2 315`** | **2.83x** |
| `closure` retained relations | `377` | **`1 260`** | **3.34x** |
| Complete Evidence JSON size | `11.79 MB` (`~4.12M` tok) | **`34.64 MB` (`~12.11M` tok)** | **2.94x** *(**1 109x** over REA's 32 KB agent budget)* |
| Secret / float / WASM-magic leaks (`0 / 28` markers) | — | **0** (`325` non-linear `Math.imul` MBA sites) | Blocked |

*(Evidence SHA-256: `obfuscated` = `1c2066239f38f632df9e41ba28a6cb2d408dc16c64722d447ab5763324e1ad12`, `baseline` = `51c002025affa1446a4d904e48f76e266d9f7a5d6d30c9bfa713ee76906dbd66`.)*

---

## 2. WebAssembly & 60 FPS Runtime Verification (Challenges D1–D5)

- **Synchronous WebAssembly Modules (`< 4 KB` Chromium main-thread limit)**:
  - `src/anticheat/scoring.ts` → **`2 121 B`** `.wasm` binary containing **3 directly compiled obfuscated WASM functions** (`D1` `calculateBulletDamage`, `D2` `computeKillPoints`, `D3` `rollWeaponDrop` with XOR+rotl masked `i64 -> f64` constants and runtime lock guard) + `D4` `computeLeaderboardSeal` sealed in the WASM Data Section's CBC-encrypted VM container.
  - `src/shaders/beacon.ts` → **`1 404 B`** `.wasm` binary sealing `D5` (weapon drop holographic GLSL shaders) inside the WASM Data Section.
  - Zero `\0asm` (`AGFzbQ`) magic in JS; both binaries are outer-framed with a 32-bit Seeded Integrity Hash and `envMix`-bound masking.
- **Deterministic Deobfuscators**: `webcrack` (`147 052 B`) and `synchrony` (`174 817 B`, `shifted = 0 arrays = 0`) recovered **0 / 28** markers.
- **Playwright Chromium WebGL (120 frames)**:
  - Baseline: `0.566 ms/frame` (`score = 172`, `kills = 1`, `wave = 1`, `seal = DD_CITY_SEAL-00006e96`, `0` errors)
  - Obfuscated: **`0.548 ms/frame`** (`deltaFrameMs = -0.018 ms`, `functionalMatch: true`, `0` WebGL/console errors)
