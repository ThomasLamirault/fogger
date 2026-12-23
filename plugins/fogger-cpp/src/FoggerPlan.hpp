#pragma once

#include "llvm/Support/JSON.h"
#include "llvm/Support/MemoryBuffer.h"
#include "llvm/Support/raw_ostream.h"
#include <algorithm>
#include <cstdint>
#include <memory>
#include <set>
#include <string>
#include <unordered_map>
#include <vector>

namespace fogger {

enum class Tier { Skip = 0, Hot = 1, Standard = 2, Critical = 3 };

inline const char *tierName(Tier t) {
  switch (t) {
  case Tier::Skip:
    return "skip";
  case Tier::Hot:
    return "hot";
  case Tier::Standard:
    return "standard";
  case Tier::Critical:
    return "critical";
  }
  return "standard";
}

inline Tier parseTier(llvm::StringRef s, Tier fallback = Tier::Standard) {
  if (s == "skip")
    return Tier::Skip;
  if (s == "hot")
    return Tier::Hot;
  if (s == "standard")
    return Tier::Standard;
  if (s == "critical")
    return Tier::Critical;
  return fallback;
}

struct MbaExpr {
  enum class Kind { Var, Num, Not, Bin };
  Kind kind = Kind::Num;
  std::string varName;
  int32_t numVal = 0;
  std::string binOp;
  std::unique_ptr<MbaExpr> left;
  std::unique_ptr<MbaExpr> right;
};

struct MbaTemplate {
  std::string op; // "add", "sub", "xor", "and", "or"
  bool nonlinear = false;
  std::unique_ptr<MbaExpr> expr;
};

struct PassTuning {
  uint8_t mbaNonlinearPct = 35;
  uint8_t cffDecoyStates = 1;
  uint8_t opaqueDensityPct = 100;
  uint8_t vmPaddingMax = 16;
};

struct CppOptions {
  std::vector<std::string> keepExports = {"*_library_init"};
  bool mangleInternalNames = true;
  bool stripSymbols = true;
};

struct TierRule {
  std::string pattern;
  Tier tier = Tier::Standard;
};

struct ExecutionPlan {
  std::string language = "cpp";
  std::string buildSeed = "0123456789abcdef0123456789abcdef";
  Tier defaultTier = Tier::Standard;
  std::vector<TierRule> tierRules;
  std::vector<std::string> exclude;
  std::vector<MbaTemplate> mbaTemplates;
  PassTuning tuning;
  CppOptions cpp;
  std::unordered_map<int, std::set<std::string>> passesByTier;
};

/// Deterministic 64-bit SplitMix64 PRNG seeded from the hex Build Seed.
class SeededPrng {
public:
  explicit SeededPrng(llvm::StringRef hexSeed, llvm::StringRef domain = "") {
    uint64_t h = 0x9e3779b97f4a7c15ULL;
    for (unsigned char c : hexSeed) {
      h ^= static_cast<uint64_t>(c);
      h *= 0xbf58476d1ce4e5b9ULL;
      h ^= (h >> 27);
    }
    for (unsigned char c : domain) {
      h ^= static_cast<uint64_t>(c) + 0x9e3779b97f4a7c15ULL;
      h *= 0x94d049bb133111ebULL;
      h ^= (h >> 31);
    }
    state_ = h == 0 ? 0x517cc1b727220a95ULL : h;
  }

  uint64_t nextU64() {
    uint64_t z = (state_ += 0x9e3779b97f4a7c15ULL);
    z = (z ^ (z >> 30)) * 0xbf58476d1ce4e5b9ULL;
    z = (z ^ (z >> 27)) * 0x94d049bb133111ebULL;
    return z ^ (z >> 31);
  }

  uint32_t nextU32() { return static_cast<uint32_t>(nextU64() & 0xffffffffULL); }

  uint32_t rangeU32(uint32_t lo, uint32_t hi) {
    if (hi <= lo)
      return lo;
    return lo + (nextU32() % (hi - lo + 1));
  }

  template <typename T> void shuffle(std::vector<T> &vec) {
    if (vec.size() <= 1)
      return;
    for (size_t i = vec.size() - 1; i > 0; --i) {
      size_t j = static_cast<size_t>(nextU64() % (i + 1));
      std::swap(vec[i], vec[j]);
    }
  }

private:
  uint64_t state_;
};

/// Simple glob matcher supporting `*`, `**`, and `?`.
inline bool globMatch(llvm::StringRef pattern, llvm::StringRef text) {
  size_t p = 0, t = 0;
  size_t starP = llvm::StringRef::npos, starT = 0;
  while (t < text.size()) {
    if (p < pattern.size() && (pattern[p] == '?' || pattern[p] == text[t])) {
      ++p;
      ++t;
    } else if (p < pattern.size() && pattern[p] == '*') {
      while (p < pattern.size() && pattern[p] == '*')
        ++p;
      starP = p;
      starT = t;
    } else if (starP != llvm::StringRef::npos) {
      p = starP;
      t = ++starT;
    } else {
      return false;
    }
  }
  while (p < pattern.size() && pattern[p] == '*')
    ++p;
  return p == pattern.size();
}

inline std::unique_ptr<MbaExpr> parseMbaExprJson(const llvm::json::Object &obj) {
  auto e = std::make_unique<MbaExpr>();
  auto k = obj.getString("k").value_or("");
  if (k == "var") {
    e->kind = MbaExpr::Kind::Var;
    e->varName = obj.getString("n").value_or("x").str();
  } else if (k == "num") {
    e->kind = MbaExpr::Kind::Num;
    e->numVal = static_cast<int32_t>(obj.getInteger("v").value_or(0));
  } else if (k == "not") {
    e->kind = MbaExpr::Kind::Not;
    if (const auto *a = obj.getObject("a"))
      e->left = parseMbaExprJson(*a);
  } else if (k == "bin") {
    e->kind = MbaExpr::Kind::Bin;
    e->binOp = obj.getString("op").value_or("+").str();
    if (const auto *l = obj.getObject("l"))
      e->left = parseMbaExprJson(*l);
    if (const auto *r = obj.getObject("r"))
      e->right = parseMbaExprJson(*r);
  }
  return e;
}

inline bool loadExecutionPlan(llvm::StringRef path, ExecutionPlan &outPlan) {
  auto bufOrErr = llvm::MemoryBuffer::getFile(path);
  if (!bufOrErr)
    return false;
  auto valOrErr = llvm::json::parse((*bufOrErr)->getBuffer());
  if (!valOrErr) {
    llvm::consumeError(valOrErr.takeError());
    return false;
  }
  const auto *root = valOrErr->getAsObject();
  if (!root)
    return false;

  if (auto lang = root->getString("language"))
    outPlan.language = lang->str();
  if (auto seed = root->getString("build_seed"))
    outPlan.buildSeed = seed->str();
  if (auto dt = root->getString("default_tier"))
    outPlan.defaultTier = parseTier(*dt, Tier::Standard);

  if (const auto *rules = root->getArray("tier_rules")) {
    outPlan.tierRules.clear();
    for (const auto &v : *rules) {
      if (const auto *o = v.getAsObject()) {
        TierRule r;
        r.pattern = o->getString("pattern").value_or("").str();
        r.tier = parseTier(o->getString("tier").value_or("standard"));
        if (!r.pattern.empty())
          outPlan.tierRules.push_back(std::move(r));
      }
    }
  }

  if (const auto *ex = root->getArray("exclude")) {
    outPlan.exclude.clear();
    for (const auto &v : *ex) {
      if (auto s = v.getAsString())
        outPlan.exclude.push_back(s->str());
    }
  }

  if (const auto *mba = root->getArray("mba_templates")) {
    outPlan.mbaTemplates.clear();
    for (const auto &v : *mba) {
      if (const auto *o = v.getAsObject()) {
        MbaTemplate tpl;
        tpl.op = o->getString("op").value_or("").str();
        tpl.nonlinear = o->getBoolean("nonlinear").value_or(false);
        if (const auto *eObj = o->getObject("expr"))
          tpl.expr = parseMbaExprJson(*eObj);
        if (!tpl.op.empty() && tpl.expr)
          outPlan.mbaTemplates.push_back(std::move(tpl));
      }
    }
  }

  if (const auto *tun = root->getObject("tuning")) {
    outPlan.tuning.mbaNonlinearPct = static_cast<uint8_t>(
        tun->getInteger("mba_nonlinear_pct").value_or(35));
    outPlan.tuning.cffDecoyStates = static_cast<uint8_t>(
        tun->getInteger("cff_decoy_states").value_or(1));
    outPlan.tuning.opaqueDensityPct = static_cast<uint8_t>(
        tun->getInteger("opaque_density_pct").value_or(100));
    outPlan.tuning.vmPaddingMax = static_cast<uint8_t>(
        tun->getInteger("vm_padding_max").value_or(16));
  }

  if (const auto *cppObj = root->getObject("cpp")) {
    if (const auto *ke = cppObj->getArray("keep_exports")) {
      outPlan.cpp.keepExports.clear();
      for (const auto &v : *ke) {
        if (auto s = v.getAsString())
          outPlan.cpp.keepExports.push_back(s->str());
      }
    }
    outPlan.cpp.mangleInternalNames =
        cppObj->getBoolean("mangle_internal_names").value_or(true);
    outPlan.cpp.stripSymbols =
        cppObj->getBoolean("strip_symbols").value_or(true);
  }

  if (const auto *pbt = root->getObject("passes_by_tier")) {
    outPlan.passesByTier.clear();
    for (const auto &kv : *pbt) {
      Tier t = parseTier(kv.first);
      if (const auto *arr = kv.second.getAsArray()) {
        std::set<std::string> set;
        for (const auto &item : *arr) {
          if (auto s = item.getAsString())
            set.insert(s->str());
        }
        outPlan.passesByTier[static_cast<int>(t)] = std::move(set);
      }
    }
  }

  return true;
}

inline bool planHasPass(const ExecutionPlan &plan, Tier tier,
                        const std::string &passName) {
  auto it = plan.passesByTier.find(static_cast<int>(tier));
  if (it == plan.passesByTier.end())
    return false;
  return it->second.count(passName) > 0;
}

inline Tier resolveFileTier(const ExecutionPlan &plan, llvm::StringRef relPath) {
  std::string norm = relPath.str();
  std::replace(norm.begin(), norm.end(), '\\', '/');
  if (norm.rfind("./", 0) == 0)
    norm = norm.substr(2);

  for (const auto &pat : plan.exclude) {
    if (globMatch(pat, norm))
      return Tier::Skip;
  }
  Tier matched = plan.defaultTier;
  for (const auto &rule : plan.tierRules) {
    if (globMatch(rule.pattern, norm))
      matched = rule.tier;
  }
  return matched;
}

} // namespace fogger
