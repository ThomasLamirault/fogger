#include "FoggerPasses.hpp"

#include "llvm/Passes/PassBuilder.h"
#include "llvm/Plugins/PassPlugin.h"
#include "llvm/Support/CommandLine.h"

#include <cstdlib>

using namespace llvm;

namespace {

cl::opt<std::string> FoggerPlanOpt(
    "fogger-plan",
    cl::desc("Path to Fogger ExecutionPlan JSON (overrides FOGGER_PLAN_PATH)"),
    cl::init(""));

cl::opt<std::string> FoggerSymMapOpt(
    "fogger-symmap",
    cl::desc("Path to append NDJSON Symbol Map entries"),
    cl::init(""));

cl::opt<std::string> FoggerSrcRootOpt(
    "fogger-srcroot",
    cl::desc("Workspace root for resolving relative source paths"),
    cl::init(""));

std::string resolveOptOrEnv(const cl::opt<std::string> &opt,
                            const char *envKey) {
  if (!opt.empty())
    return opt;
  if (const char *val = std::getenv(envKey))
    return std::string(val);
  return {};
}

fogger::PluginConfig makePluginConfig() {
  fogger::PluginConfig cfg;
  cfg.planPath = resolveOptOrEnv(FoggerPlanOpt, "FOGGER_PLAN_PATH");
  cfg.symMapPath = resolveOptOrEnv(FoggerSymMapOpt, "FOGGER_SYMBOL_MAP_APPEND");
  cfg.sourceRoot = resolveOptOrEnv(FoggerSrcRootOpt, "FOGGER_SOURCE_ROOT");
  return cfg;
}

} // namespace

extern "C" LLVM_ATTRIBUTE_WEAK ::llvm::PassPluginLibraryInfo
llvmGetPassPluginInfo() {
  return {LLVM_PLUGIN_API_VERSION, "FoggerLLVM", "0.1.0",
          [](PassBuilder &PB) {
            PB.registerPipelineStartEPCallback(
                [](ModulePassManager &MPM, OptimizationLevel) {
                  MPM.addPass(fogger::FoggerEarlyStringPass(makePluginConfig()));
                });
            PB.registerOptimizerLastEPCallback(
                [](ModulePassManager &MPM, OptimizationLevel,
                   ThinOrFullLTOPhase) {
                  MPM.addPass(fogger::FoggerModulePass(makePluginConfig()));
                });
          }};
}
