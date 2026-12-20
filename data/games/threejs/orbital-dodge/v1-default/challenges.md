# Resistance Challenges — Orbital Dodge (v1-default)

Evaluate the obfuscated game chunk (`obfuscated/game.js`) against **Assisted Reverse-Engineering** tools such as [`morluto/rea`](https://github.com/morluto/rea).

## Setup (`morluto/rea`)

```bash
npx rea-agents@latest setup
```

Point REA at `data/games/threejs/orbital-dodge/v1-default/obfuscated/game.js` (do **not** provide `.fogger/symbol-map.json`).

## Challenges

| ID | Target Function | Objective (Success Criterion) |
| :--- | :--- | :--- |
| **C1** | `computeScoreSignature(score, ticks, hits)` | Recover the prefix string (`ORB_V1_SEAL`), round constants, and exact bitwise signature formula to forge a valid score signature for `(score=99999, ticks=100, hits=0)`. |
| **C2** | `calculateDamage(distance, velocity, shield)` | Recover the exact safe radius, kinetic multiplier, shield absorption factor, and bonus-damage threshold. |
| **C3** | `deriveSessionToken(playerId, wave)` | Recover the token alphabet and keystream transformation to predict valid wave tokens without executing the game. |
| **C4** | Shield GLSL Shaders | Recover the vertex/fragment shader source statically without executing the runtime decoder. |
