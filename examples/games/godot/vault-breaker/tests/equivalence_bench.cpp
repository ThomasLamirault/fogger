#include <chrono>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <dlfcn.h>
#include <iostream>
#include <string>

struct VbApi {
  void *handle = nullptr;
  float (*step_swarm)(uint32_t, int, float) = nullptr;
  int32_t (*wave_shield)(int32_t, int32_t, int32_t) = nullptr;
  int32_t (*wave_bonus)(int32_t, int32_t, int32_t) = nullptr;
  double (*crit_damage)(double, double, int32_t, double) = nullptr;
  int32_t (*roll_drop)(int32_t, int32_t, uint32_t) = nullptr;
  int32_t (*seal)(int32_t, int32_t, int32_t, char *, size_t) = nullptr;
};

static bool load_api(const char *path, VbApi &api) {
  api.handle = dlopen(path, RTLD_NOW | RTLD_LOCAL);
  if (!api.handle) {
    std::cerr << "dlopen failed for " << path << ": " << dlerror() << "\n";
    return false;
  }
  api.step_swarm = reinterpret_cast<decltype(api.step_swarm)>(
      dlsym(api.handle, "vb_api_step_swarm"));
  api.wave_shield = reinterpret_cast<decltype(api.wave_shield)>(
      dlsym(api.handle, "vb_api_wave_shield"));
  api.wave_bonus = reinterpret_cast<decltype(api.wave_bonus)>(
      dlsym(api.handle, "vb_api_wave_bonus"));
  api.crit_damage = reinterpret_cast<decltype(api.crit_damage)>(
      dlsym(api.handle, "vb_api_crit_damage"));
  api.roll_drop = reinterpret_cast<decltype(api.roll_drop)>(
      dlsym(api.handle, "vb_api_roll_drop"));
  api.seal =
      reinterpret_cast<decltype(api.seal)>(dlsym(api.handle, "vb_api_seal"));
  return api.step_swarm && api.wave_shield && api.wave_bonus &&
         api.crit_damage && api.roll_drop && api.seal;
}

int main(int argc, char **argv) {
  if (argc < 3) {
    std::cerr << "Usage: equivalence_bench <baseline.dylib> <obfuscated.dylib>\n";
    return 2;
  }

  VbApi base, obf;
  if (!load_api(argv[1], base) || !load_api(argv[2], obf)) {
    return 2;
  }

  // 1. Hot-tier 500-entity physics equivalence + CPU latency benchmark (2000 ticks)
  constexpr int kBenchTicks = 2000;
  auto t0 = std::chrono::steady_clock::now();
  float base_swarm = base.step_swarm(0x2026cafeu, kBenchTicks, 1.0f / 60.0f);
  auto t1 = std::chrono::steady_clock::now();
  float obf_swarm = obf.step_swarm(0x2026cafeu, kBenchTicks, 1.0f / 60.0f);
  auto t2 = std::chrono::steady_clock::now();

  double base_tick_us =
      std::chrono::duration<double, std::micro>(t1 - t0).count() / kBenchTicks;
  double obf_tick_us =
      std::chrono::duration<double, std::micro>(t2 - t1).count() / kBenchTicks;

  bool match = true;
  if (std::fabs(base_swarm - obf_swarm) > 1e-4f) {
    std::cerr << "HOT swarm mismatch: " << base_swarm << " vs " << obf_swarm
              << "\n";
    match = false;
  }

  // 2. Standard-tier equivalence
  for (int w = 1; w <= 8; ++w) {
    int32_t s1 = base.wave_shield(w, 100, w * 19);
    int32_t s2 = obf.wave_shield(w, 100, w * 19);
    int32_t b1 = base.wave_bonus(w, w * 4, w * 2);
    int32_t b2 = obf.wave_bonus(w, w * 4, w * 2);
    if (s1 != s2 || b1 != b2) {
      std::cerr << "STANDARD mismatch on wave " << w << "\n";
      match = false;
    }
  }

  // 3. Critical-tier equivalence (crit damage floats, drop rolls, sealed leaderboard)
  const double dmg_cases[][4] = {
      {42.0, 10.0, 2, 15.0},   {42.0, 25.0, 7, 30.0},
      {120.0, 48.0, 12, 80.0}, {15.0, 5.0, 0, 100.0},
      {85.0, 18.5, 5, 0.0},
  };
  for (const auto &c : dmg_cases) {
    double d1 = base.crit_damage(c[0], c[1], static_cast<int32_t>(c[2]), c[3]);
    double d2 = obf.crit_damage(c[0], c[1], static_cast<int32_t>(c[2]), c[3]);
    if (d1 != d2) {
      std::cerr << "CRITICAL crit_damage mismatch: " << d1 << " vs " << d2
                << "\n";
      match = false;
    }
  }

  for (int w = 1; w <= 10; ++w) {
    int32_t r1 = base.roll_drop(w, w * 7, 0x99887766u + static_cast<uint32_t>(w));
    int32_t r2 = obf.roll_drop(w, w * 7, 0x99887766u + static_cast<uint32_t>(w));
    if (r1 != r2) {
      std::cerr << "CRITICAL roll_drop mismatch on wave " << w << ": " << r1
                << " vs " << r2 << "\n";
      match = false;
    }
  }

  char seal1[64] = {0};
  char seal2[64] = {0};
  int32_t l1 = base.seal(4820, 6, 37, seal1, sizeof(seal1));
  int32_t l2 = obf.seal(4820, 6, 37, seal2, sizeof(seal2));
  if (l1 != l2 || std::strcmp(seal1, seal2) != 0 ||
      std::strncmp(seal2, "VB_VAULT_SEAL_V1-", 17) != 0) {
    std::cerr << "CRITICAL seal mismatch: '" << seal1 << "' vs '" << seal2
              << "'\n";
    match = false;
  }

  std::printf(
      "{\"functionalMatch\":%s,\"hotSwarmChecksum\":%.4f,\"baselineTickUs\":%.3f,"
      "\"obfuscatedTickUs\":%.3f,\"deltaTickUs\":%.3f,\"seal\":\"%s\"}\n",
      match ? "true" : "false", obf_swarm, base_tick_us, obf_tick_us,
      obf_tick_us - base_tick_us, seal2);

  dlclose(base.handle);
  dlclose(obf.handle);
  return match ? 0 : 1;
}
