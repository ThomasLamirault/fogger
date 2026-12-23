#pragma once

#include "FoggerPlan.hpp"
#include "llvm/IR/PassManager.h"
#include <string>

namespace fogger {

struct PluginConfig {
  std::string planPath;
  std::string symMapPath;
  std::string sourceRoot;
};

/// Stage 1 (PipelineStart): encrypts secret string literals in standard/critical
/// functions BEFORE -O2/-O3 can fold strlen/memcpy into scalar immediates.
class FoggerEarlyStringPass : public llvm::PassInfoMixin<FoggerEarlyStringPass> {
public:
  explicit FoggerEarlyStringPass(PluginConfig cfg) : cfg_(std::move(cfg)) {}

  llvm::PreservedAnalyses run(llvm::Module &M,
                              llvm::ModuleAnalysisManager &AM);

  static bool isRequired() { return true; }

private:
  PluginConfig cfg_;
};

/// Stage 2 (OptimizerLast): runs egg MBA, Float MBA, Opaque Predicates, Full switch CFF,
/// Indirect Calls, and Symbol Mangling AFTER -O2/-O3 so hot code stays fast and passes survive.
class FoggerModulePass : public llvm::PassInfoMixin<FoggerModulePass> {
public:
  explicit FoggerModulePass(PluginConfig cfg) : cfg_(std::move(cfg)) {}

  llvm::PreservedAnalyses run(llvm::Module &M,
                              llvm::ModuleAnalysisManager &AM);

  static bool isRequired() { return true; }

private:
  PluginConfig cfg_;
};

} // namespace fogger
