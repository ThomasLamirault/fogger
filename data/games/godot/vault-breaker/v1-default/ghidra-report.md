# NSA Ghidra 12.0 Headless ARM64 Mach-O Report — `vault-breaker` (Godot 4 GDExtension)

- **Game**: `vault-breaker` (Godot 4.8 C++ GDExtension, `v1-default`)
- **Build Seed**: `5661756c74427265616b657232303236`
- **Ghidra Architecture**: `AARCH64:LE:64:AppleSilicon`

## Baseline vs Fogger LLVM 23 (`libfogger-llvm.dylib`)

| Metric | Baseline (Unprotected) | Fogger (`fogger-cpp` LLVM 23) | Delta / Result |
| :--- | ---: | ---: | :--- |
| Mach-O `.dylib` size | `36040 B` | `67368 B` | `1.87x` |
| `hot` 500-entity tick latency | `0.785 µs` | `0.789 µs` | `0.004 µs` (`functionalMatch: true`) |
| Godot 4.8 `--headless` GDExtension load | — | `ok: true` | Seal `VB_VAULT_SEAL_V1-MR9QRZ82` |
| Ghidra analysis wall time | `5941 ms` (decomp `80 ms`) | `4231 ms` (decomp `132 ms`) | — |
| ARM64 instructions analyzed | `1075` | `2042` | CFF + `egg` MBA + Float MBA + Indirect Calls |
| Ghidra decompiled C size | `29576 B` | `45625 B` | — |
| Leaked secret/float/name markers | **11** (`K9X2M7Q4R8T3W6Z5, compute_crit_damage_crit, roll_module_drop_crit, seal_leaderboard_entry_crit, compute_wave_shield_std, compute_wave_bonus_std, 18.5, 1.85, 0.37, 0.024, 0x5a3c9e17`) | **0** | **100% Blocked** |
| Leaked internal C++ symbols | **10** | **0** | Hidden + `strip -x` |
