#include "vault_core.hpp"
#include "fogger.hpp"

namespace vault {

FOGGER_STANDARD
int32_t compute_wave_shield_std(int32_t wave, int32_t base_shield, int32_t damage) {
  int32_t effective_wave = wave < 1 ? 1 : wave;
  int32_t armor_bonus = (effective_wave * 7) ^ (base_shield & 15);
  int32_t absorbed = (damage * 13) / 20 - (armor_bonus & 7);
  if (absorbed < 0)
    absorbed = 0;
  int32_t remaining = base_shield - absorbed;
  return remaining > 0 ? remaining : 0;
}

FOGGER_STANDARD
int32_t compute_wave_bonus_std(int32_t wave, int32_t kills, int32_t combo) {
  int32_t clamped_combo = combo > 12 ? 12 : (combo < 1 ? 1 : combo);
  int32_t base = kills * 45 + wave * 120;
  int32_t bonus = base + clamped_combo * 35;
  if (kills >= 10 && wave >= 3) {
    bonus += 250;
  }
  return bonus;
}

} // namespace vault
