#include "vault_core.hpp"
#include "fogger.hpp"
#include <cmath>

namespace vault {

FOGGER_HOT
void init_swarm_hot(DroneSwarm &swarm, uint32_t seed) {
  uint32_t s = seed ^ 0x9e3779b9u;
  for (int i = 0; i < DroneSwarm::kCount; ++i) {
    s = s * 1664525u + 1013904223u;
    float fx = static_cast<float>(s & 0xffffu) / 65535.0f;
    s = s * 1664525u + 1013904223u;
    float fy = static_cast<float>(s & 0xffffu) / 65535.0f;
    swarm.x[i] = (fx - 0.5f) * 900.0f;
    swarm.y[i] = (fy - 0.5f) * 560.0f;
    swarm.vx[i] = (fx - 0.5f) * 120.0f;
    swarm.vy[i] = (fy - 0.5f) * 120.0f;
    swarm.hp[i] = 100.0f;
  }
}

FOGGER_HOT
float step_swarm_hot(DroneSwarm &swarm, float dt, float player_x, float player_y) {
  float checksum = 0.0f;
  for (int i = 0; i < DroneSwarm::kCount; ++i) {
    float dx = player_x - swarm.x[i];
    float dy = player_y - swarm.y[i];
    float dist_sq = dx * dx + dy * dy + 1.0f;
    float inv_dist = 1.0f / std::sqrt(dist_sq);
    swarm.vx[i] = swarm.vx[i] * 0.985f + dx * inv_dist * 42.0f * dt;
    swarm.vy[i] = swarm.vy[i] * 0.985f + dy * inv_dist * 42.0f * dt;
    swarm.x[i] += swarm.vx[i] * dt;
    swarm.y[i] += swarm.vy[i] * dt;
    if (swarm.x[i] > 500.0f) {
      swarm.x[i] = 500.0f;
      swarm.vx[i] = -swarm.vx[i];
    } else if (swarm.x[i] < -500.0f) {
      swarm.x[i] = -500.0f;
      swarm.vx[i] = -swarm.vx[i];
    }
    if (swarm.y[i] > 320.0f) {
      swarm.y[i] = 320.0f;
      swarm.vy[i] = -swarm.vy[i];
    } else if (swarm.y[i] < -320.0f) {
      swarm.y[i] = -320.0f;
      swarm.vy[i] = -swarm.vy[i];
    }
    checksum += swarm.x[i] * 0.01f + swarm.y[i] * 0.01f;
  }
  return checksum;
}

} // namespace vault
