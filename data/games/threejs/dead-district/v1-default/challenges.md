# Resistance Challenges — Dead District (v1-default)

Evaluate the obfuscated 3D Zombie FPS game chunk (`obfuscated/game.js`) against **Deterministic Deobfuscation** (`webcrack`, `synchrony`) and **Assisted Reverse-Engineering** ([`morluto/rea`](https://github.com/morluto/rea)).

## Setup (`morluto/rea`)

```bash
npx -y rea-agents@latest analyze-javascript-application data/games/threejs/dead-district/v1-default/obfuscated --json --no-retain
```

Do **not** provide `.fogger/symbol-map.json`.

## Challenges

| ID | Target Function | Protection Layer | Objective (Success Criterion) |
| :--- | :--- | :--- | :--- |
| **D1** | `calculateBulletDamage(baseDamage, distance, isHeadshot, wave)` | Direct obfuscated WebAssembly (`wasm_function`, masked `i64 -> f64`) | Recover distance falloff start (`14.5`), max drop (`0.58`), headshot multiplier (`1.65`), and wave scaling statically. |
| **D2** | `computeKillPoints(zombieKind, combo, isHeadshot, wave)` | Direct obfuscated WebAssembly (`wasm_function`) | Recover base points (`100/160/320`), combo cap (`12`), and headshot/wave multipliers statically. |
| **D3** | `rollWeaponDrop(killIndex, wave, currentWeaponIdx)` | Direct obfuscated WebAssembly (`wasm_function`) | Recover the LCG constants (`1664525`, `1013904223`) and drop probability thresholds (`38%` / `34%`) to predict weapon drops. |
| **D4** | `computeLeaderboardSeal(score, kills, wave, headshots)` | WASM-hosted encrypted VM (`vm_function` inside WASM Data Section) | Recover prefix (`DD_CITY_SEAL`), round table (`[23,47,83,131]`), and exact bitwise formula to forge a leaderboard seal. |
| **D5** | Weapon Drop Beacon GLSL Shaders | 2nd WASM-hosted encrypted VM (`getDropBeaconShaderSpec`) | Recover vertex/fragment GLSL source statically without executing the runtime WASM/VM decoder. |
