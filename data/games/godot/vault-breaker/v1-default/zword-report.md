# `sai2fast/zword` ARM64 Mach-O Report — `vault-breaker` (Godot 4 GDExtension)

- **Game**: `vault-breaker` (Godot 4.8 C++ GDExtension, `v1-default`)
- **Engine**: `zword 0.2.4 (commit 69f50a754054, aarch64-apple-darwin)`

## Baseline vs Fogger LLVM 23 (`libfogger-llvm.dylib`)

| Check | Baseline (Unprotected) | Fogger (`fogger-cpp` LLVM 23) | Status |
| :--- | :--- | :--- | :--- |
| `zword inspect` | `macho / aarch64` | `macho / aarch64` | Native ARM64 |
| `zword symbols` count | `39` | `18` | Internal C++ stripped |
| `zword find-string "VB_VAULT"` | **1 hit** (with XREF) | **0 hits** | **Blocked** (Early String Encrypt) |
| `zword find-string "K9X2M"` | **1 hit** (with XREF) | **0 hits** | **Blocked** (Early String Encrypt) |
| `zword find-function "crit"` | `5` (`(anonymous namespace)::bind_crit_damage, vault::roll_module_drop_crit, vault::compute_crit_damage_crit, vault::seal_leaderboard_entry_crit, _vb_api_crit_damage`) | `1` (`_vb_api_crit_damage`) | **Internal C++ names erased** |
| `zword decompile _vb_api_crit_damage` | Clean tail call → full C++ formula | Halts at opaque `__jump_indirect((g_c0b0 ^ ...) * ...)` CFF jump table | **CFG Collapsed** |
| Total Zword analysis time | `253.08 ms` | `144.11 ms` | — |
| Leaked secret/float/name markers | **6** | **0** | **0 leaks** |
