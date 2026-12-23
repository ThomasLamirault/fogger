#include "vault_core.hpp"
#include "fogger.hpp"
#include <cmath>
#include <cstring>

namespace vault {
namespace {

// Internal helper called from critical functions (exercising indirect-call obfuscation)
FOGGER_CRITICAL
uint32_t vault_fnv_mix(uint32_t acc, uint32_t word) {
  uint32_t h = acc ^ (word & 0xffu);
  h *= 16777619u;
  h ^= (word >> 8) & 0xffu;
  h *= 16777619u;
  h ^= (word >> 16) & 0xffu;
  h *= 16777619u;
  h ^= (word >> 24) & 0xffu;
  h *= 16777619u;
  return h;
}

} // namespace

FOGGER_CRITICAL
double compute_crit_damage_crit(double base_dmg, double distance, int32_t combo,
                                double shield) {
  // Secret combat tuning constants (must NEVER leak as plaintext IEEE-754 floats)
  const double falloff_start = 18.5;
  const double crit_mult = 1.85;
  const double shield_factor = 0.37;

  double range_scale = 1.0;
  if (distance > falloff_start) {
    double penalty = (distance - falloff_start) * 0.024;
    range_scale = penalty >= 0.65 ? 0.35 : (1.0 - penalty);
  }

  int32_t c = combo < 0 ? 0 : (combo > 15 ? 15 : combo);
  double combo_boost = 1.0 + static_cast<double>(c) * 0.125;
  double raw = base_dmg * range_scale * combo_boost;
  if (c >= 5) {
    raw *= crit_mult;
  }

  double mitigated = raw - std::floor(shield * shield_factor);
  double floored = std::floor(mitigated);
  return floored > 1.0 ? floored : 1.0;
}

FOGGER_CRITICAL
int32_t roll_module_drop_crit(int32_t wave, int32_t kills, uint32_t entropy) {
  // Secret LCG + tier drop thresholds
  uint32_t state = static_cast<uint32_t>(wave * 7919 + kills * 104729) ^ entropy;
  state = state * 1664525u + 1013904223u;
  state = vault_fnv_mix(state, static_cast<uint32_t>(wave ^ (kills << 3)));
  uint32_t roll = (state >> 16) % 100u;

  if (wave >= 4 && roll >= 88u)
    return 4; // Railgun core
  if (roll >= 70u)
    return 3; // Plasma burst
  if (roll >= 46u)
    return 2; // Scatter pulse
  if (roll >= 24u)
    return 1; // Overclock shield
  return 0;   // No drop
}

FOGGER_CRITICAL
int32_t seal_leaderboard_entry_crit(int32_t score, int32_t wave, int32_t kills,
                                    char *out_buf, size_t out_cap) {
  // Secret strings that MUST be encrypted out of .rodata / __cstring
  const char *prefix = "VB_VAULT_SEAL_V1";
  const char *alphabet = "K9X2M7Q4R8T3W6Z5";

  uint32_t hash = 2166136261u;
  for (const char *p = prefix; *p != '\0'; ++p) {
    hash ^= static_cast<uint8_t>(*p);
    hash *= 16777619u;
  }
  hash = vault_fnv_mix(hash, static_cast<uint32_t>(score));
  hash = vault_fnv_mix(hash, static_cast<uint32_t>(wave * 31337 + kills * 7331));
  hash ^= 0x5a3c9e17u;

  size_t pref_len = std::strlen(prefix);
  size_t total_len = pref_len + 1 + 8;
  if (!out_buf || out_cap <= total_len) {
    return -1;
  }

  for (size_t i = 0; i < pref_len; ++i) {
    out_buf[i] = prefix[i];
  }
  out_buf[pref_len] = '-';
  for (int i = 0; i < 8; ++i) {
    uint32_t nibble = (hash >> ((7 - i) * 4)) & 0xfu;
    out_buf[pref_len + 1 + static_cast<size_t>(i)] = alphabet[nibble];
  }
  out_buf[total_len] = '\0';
  return static_cast<int32_t>(total_len);
}

} // namespace vault
