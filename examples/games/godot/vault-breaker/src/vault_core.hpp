#pragma once

#include <cstddef>
#include <cstdint>

namespace vault {

struct DroneSwarm {
  static constexpr int kCount = 500;
  float x[kCount];
  float y[kCount];
  float vx[kCount];
  float vy[kCount];
  float hp[kCount];
};

// Tier: HOT (60/120 FPS swarm physics, 0% runtime overhead)
void init_swarm_hot(DroneSwarm &swarm, uint32_t seed);
float step_swarm_hot(DroneSwarm &swarm, float dt, float player_x, float player_y);

// Tier: STANDARD (wave scaling & shield absorption)
int32_t compute_wave_shield_std(int32_t wave, int32_t base_shield, int32_t damage);
int32_t compute_wave_bonus_std(int32_t wave, int32_t kills, int32_t combo);

// Tier: CRITICAL (anti-cheat damage formula, drop table, sealed leaderboard signature)
double compute_crit_damage_crit(double base_dmg, double distance, int32_t combo,
                                double shield);
int32_t roll_module_drop_crit(int32_t wave, int32_t kills, uint32_t entropy);
int32_t seal_leaderboard_entry_crit(int32_t score, int32_t wave, int32_t kills,
                                    char *out_buf, size_t out_cap);

} // namespace vault
