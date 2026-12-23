# Vault Breaker (Godot 4 C++ GDExtension) — Reverse-Engineering Challenges

- **Target**: `libvault_breaker.dylib` (ARM64 Mach-O, Seed `5661756c74427265616b657232303236`)
- **C1 (Critical Damage Formula)**: Recover the exact falloff distance (`18.5`), crit multiplier (`1.85`), and shield absorption factor (`0.37`) from `vb_api_crit_damage`.
- **C2 (Drop Roller & LCG)**: Recover the LCG constants (`1664525`, `1013904223`) and tier drop thresholds (`88/70/46/24`) from `vb_api_roll_drop`.
- **C3 (Sealed Leaderboard Signature)**: Recover the secret prefix (`VB_VAULT_SEAL_V1`), custom hex alphabet (`K9X2M7Q4R8T3W6Z5`), and final XOR mask (`0x5a3c9e17`) from `vb_api_seal`.
- **C4 (Symbol & Call Graph Recovery)**: Identify internal C++ class/function names and call targets without symbols or RTTI.
