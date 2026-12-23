#include "FoggerPasses.hpp"

#include "llvm/IR/CFG.h"
#include "llvm/IR/Constants.h"
#include "llvm/IR/IRBuilder.h"
#include "llvm/IR/Instructions.h"
#include "llvm/IR/Intrinsics.h"
#include "llvm/IR/Module.h"
#include "llvm/IR/Verifier.h"
#include "llvm/Support/raw_ostream.h"
#include "llvm/Transforms/Utils/Local.h"
#include "llvm/Transforms/Utils/ModuleUtils.h"

#include <cmath>
#include <cstring>
#include <fstream>
#include <set>
#include <sstream>
#include <unordered_map>
#include <unordered_set>
#include <vector>

using namespace llvm;

namespace fogger {
namespace {

uint32_t modInv32(uint32_t a) {
  uint32_t x = a;
  for (int i = 0; i < 5; ++i) {
    x = x * (2u - a * x);
  }
  return x;
}

uint64_t rotr64(uint64_t v, uint32_t s) {
  s &= 63u;
  return s == 0 ? v : ((v >> s) | (v << (64u - s)));
}

uint32_t rotr32(uint32_t v, uint32_t s) {
  s &= 31u;
  return s == 0 ? v : ((v >> s) | (v << (32u - s)));
}

std::string jsonEscape(StringRef s) {
  std::string out;
  out.reserve(s.size() + 8);
  for (unsigned char c : s) {
    switch (c) {
    case '"':
      out += "\\\"";
      break;
    case '\\':
      out += "\\\\";
      break;
    case '\n':
      out += "\\n";
      break;
    case '\r':
      out += "\\r";
      break;
    case '\t':
      out += "\\t";
      break;
    default:
      if (c >= 0x20)
        out.push_back(static_cast<char>(c));
    }
  }
  return out;
}

std::string makeObfIdent(SeededPrng &prng) {
  static const char hex[] = "0123456789abcdef";
  uint32_t v = prng.nextU32();
  std::string out = "_0x";
  for (int i = 7; i >= 0; --i) {
    out.push_back(hex[(v >> (i * 4)) & 0xfu]);
  }
  return out;
}

struct RuntimeAnchors {
  GlobalVariable *opaqueZero = nullptr; // i32 = 0 (volatile load)
  GlobalVariable *key64GV = nullptr;    // i64 = runtime-derived key64
  GlobalVariable *stateMaskGV = nullptr; // i32 = runtime-derived stateMask
  uint64_t key64Val = 0;
  uint32_t stateMaskVal = 0;
  Function *ctorFn = nullptr;
  Function *strDecFn = nullptr;
};

struct AnnotationInfo {
  std::unordered_map<const Function *, Tier> funcTiers;
  std::unordered_set<const GlobalValue *> keepExports;
};

void extractAnnotations(Module &M, AnnotationInfo &info, bool stripMetadata) {
  GlobalVariable *GA = M.getNamedGlobal("llvm.global.annotations");
  if (!GA || !GA->hasInitializer())
    return;

  auto *CA = dyn_cast<ConstantArray>(GA->getInitializer());
  if (!CA)
    return;

  for (unsigned i = 0; i < CA->getNumOperands(); ++i) {
    auto *CS = dyn_cast<ConstantStruct>(CA->getOperand(i));
    if (!CS || CS->getNumOperands() < 2)
      continue;

    Value *target = CS->getOperand(0)->stripPointerCasts();
    auto *annGV = dyn_cast<GlobalVariable>(CS->getOperand(1)->stripPointerCasts());
    if (!annGV || !annGV->hasInitializer())
      continue;
    auto *CDS = dyn_cast<ConstantDataSequential>(annGV->getInitializer());
    if (!CDS || !CDS->isCString())
      continue;

    StringRef ann = CDS->getAsCString();
    if (!ann.starts_with("fogger:"))
      continue;
    StringRef tag = ann.drop_front(7);

    if (tag == "keep-export") {
      if (auto *GV = dyn_cast<GlobalValue>(target))
        info.keepExports.insert(GV);
    } else if (auto *F = dyn_cast<Function>(target)) {
      info.funcTiers[F] = parseTier(tag, Tier::Standard);
    }
  }

  if (!stripMetadata)
    return;

  // Strip @llvm.global.annotations so "fogger:*" metadata strings never appear in .rodata
  std::vector<GlobalVariable *> annStrings;
  for (unsigned i = 0; i < CA->getNumOperands(); ++i) {
    if (auto *CS = dyn_cast<ConstantStruct>(CA->getOperand(i))) {
      if (CS->getNumOperands() >= 2) {
        if (auto *strGV =
                dyn_cast<GlobalVariable>(CS->getOperand(1)->stripPointerCasts())) {
          annStrings.push_back(strGV);
        }
      }
    }
  }
  GA->eraseFromParent();
  for (auto *S : annStrings) {
    if (S->use_empty())
      S->eraseFromParent();
  }
}

bool isKeptExport(const GlobalValue &GV, const ExecutionPlan &plan,
                  const AnnotationInfo &ann) {
  if (ann.keepExports.count(&GV))
    return true;
  StringRef name = GV.getName();
  if (name == "main" || name.starts_with("llvm.") || name.starts_with("__cxa_") ||
      name.starts_with("_GLOBAL__sub_I_")) {
    return true;
  }
  for (const auto &pat : plan.cpp.keepExports) {
    if (globMatch(pat, name))
      return true;
  }
  return false;
}

RuntimeAnchors ensureRuntimeAnchors(Module &M, SeededPrng &prng) {
  RuntimeAnchors A;
  LLVMContext &Ctx = M.getContext();
  Type *I32 = Type::getInt32Ty(Ctx);
  Type *I64 = Type::getInt64Ty(Ctx);

  A.key64Val = prng.nextU64() | 0x0101010101010101ULL;
  A.stateMaskVal = prng.nextU32() | 1u;

  A.opaqueZero = M.getNamedGlobal("__fogger_oz");
  if (!A.opaqueZero) {
    A.opaqueZero = new GlobalVariable(
        M, I32, /*isConstant=*/false, GlobalValue::InternalLinkage,
        ConstantInt::get(I32, 0), "__fogger_oz");
  }

  A.key64GV = new GlobalVariable(
      M, I64, /*isConstant=*/false, GlobalValue::InternalLinkage,
      ConstantInt::get(I64, 0), "__fogger_k64");

  A.stateMaskGV = new GlobalVariable(
      M, I32, /*isConstant=*/false, GlobalValue::InternalLinkage,
      ConstantInt::get(I32, 0), "__fogger_sm");

  A.strDecFn = M.getFunction("__fogger_sdec");

  // Module startup constructor initializes @__fogger_k64 and @__fogger_sm via opaque arithmetic
  FunctionType *CtorTy = FunctionType::get(Type::getVoidTy(Ctx), false);
  A.ctorFn = Function::Create(CtorTy, GlobalValue::InternalLinkage,
                              "__fogger_init", &M);
  A.ctorFn->addFnAttr(Attribute::NoInline);

  BasicBlock *BB = BasicBlock::Create(Ctx, "", A.ctorFn);
  IRBuilder<> B(BB);

  Value *oz = B.CreateLoad(I32, A.opaqueZero, /*isVolatile=*/true);
  Value *oz64 = B.CreateZExt(oz, I64);
  uint64_t mulP1 = prng.nextU64() | 1ULL;
  uint64_t partA = prng.nextU64();
  uint64_t partB = A.key64Val ^ partA;
  Value *k64 = B.CreateXor(
      B.CreateXor(B.CreateMul(oz64, ConstantInt::get(I64, mulP1)),
                  ConstantInt::get(I64, partA)),
      ConstantInt::get(I64, partB));
  B.CreateStore(k64, A.key64GV, /*isVolatile=*/true);

  uint32_t mulP2 = prng.nextU32() | 1u;
  uint32_t smA = prng.nextU32();
  uint32_t smB = A.stateMaskVal ^ smA;
  Value *sm = B.CreateXor(
      B.CreateXor(B.CreateMul(oz, ConstantInt::get(I32, mulP2)),
                  ConstantInt::get(I32, smA)),
      ConstantInt::get(I32, smB));
  B.CreateStore(sm, A.stateMaskGV, /*isVolatile=*/true);

  B.CreateRetVoid();
  appendToGlobalCtors(M, A.ctorFn, /*Priority=*/101);
  return A;
}

Function *ensureStrDecHelper(Module &M, RuntimeAnchors &A) {
  if (A.strDecFn)
    return A.strDecFn;

  LLVMContext &Ctx = M.getContext();
  Type *PtrTy = PointerType::getUnqual(Ctx);
  Type *I8 = Type::getInt8Ty(Ctx);
  Type *I32 = Type::getInt32Ty(Ctx);

  // ptr @__fogger_sdec(ptr %buf, i32 %len, i32 %iv, i32 %stride, ptr %flag)
  FunctionType *FTy =
      FunctionType::get(PtrTy, {PtrTy, I32, I32, I32, PtrTy}, false);
  Function *F = Function::Create(FTy, GlobalValue::InternalLinkage,
                                 "__fogger_sdec", &M);
  F->addFnAttr(Attribute::NoInline);

  auto *argBuf = F->getArg(0);
  auto *argLen = F->getArg(1);
  auto *argIv = F->getArg(2);
  auto *argStride = F->getArg(3);
  auto *argFlag = F->getArg(4);

  BasicBlock *entryBB = BasicBlock::Create(Ctx, "", F);
  BasicBlock *loopHdr = BasicBlock::Create(Ctx, "", F);
  BasicBlock *loopBody = BasicBlock::Create(Ctx, "", F);
  BasicBlock *doneBB = BasicBlock::Create(Ctx, "", F);
  BasicBlock *retBB = BasicBlock::Create(Ctx, "", F);

  IRBuilder<> B(entryBB);
  Value *oz = B.CreateLoad(I32, A.opaqueZero, /*isVolatile=*/true);
  Value *initState =
      B.CreateAnd(B.CreateXor(argIv, oz), ConstantInt::get(I32, 255));
  Value *done = B.CreateLoad(I8, argFlag, /*isVolatile=*/true);
  Value *alreadyDone = B.CreateICmpNE(done, ConstantInt::get(I8, 0));
  B.CreateCondBr(alreadyDone, retBB, loopHdr);

  B.SetInsertPoint(loopHdr);
  PHINode *idx = B.CreatePHI(I32, 2);
  PHINode *state = B.CreatePHI(I32, 2);
  idx->addIncoming(ConstantInt::get(I32, 0), entryBB);
  state->addIncoming(initState, entryBB);
  Value *cond = B.CreateICmpULT(idx, argLen);
  B.CreateCondBr(cond, loopBody, doneBB);

  B.SetInsertPoint(loopBody);
  Value *elemPtr = B.CreateGEP(I8, argBuf, idx);
  Value *encByte = B.CreateZExt(B.CreateLoad(I8, elemPtr, /*isVolatile=*/true), I32);
  Value *plainI32 = B.CreateAnd(B.CreateXor(encByte, state), ConstantInt::get(I32, 255));
  B.CreateStore(B.CreateTrunc(plainI32, I8), elemPtr, /*isVolatile=*/true);
  // CBC feedback: nextState = (((state ^ plain) * stride) + (idx & 31) + 1) & 255
  Value *fb = B.CreateMul(B.CreateXor(state, plainI32), argStride);
  Value *nextState = B.CreateAnd(
      B.CreateAdd(B.CreateAdd(fb, B.CreateAnd(idx, ConstantInt::get(I32, 31))),
                  ConstantInt::get(I32, 1)),
      ConstantInt::get(I32, 255));
  Value *nextIdx = B.CreateAdd(idx, ConstantInt::get(I32, 1));
  idx->addIncoming(nextIdx, loopBody);
  state->addIncoming(nextState, loopBody);
  B.CreateBr(loopHdr);

  B.SetInsertPoint(doneBB);
  B.CreateStore(ConstantInt::get(I8, 1), argFlag, /*isVolatile=*/true);
  B.CreateBr(retBB);

  B.SetInsertPoint(retBB);
  B.CreateRet(argBuf);

  A.strDecFn = F;
  return F;
}

/// Collects all Instruction users of a GlobalVariable (including through ConstantExpr).
void collectInstructionUsers(Value *V, std::vector<Instruction *> &instUsers,
                             bool &hasNonInstGlobalUser) {
  for (User *U : V->users()) {
    if (auto *I = dyn_cast<Instruction>(U)) {
      instUsers.push_back(I);
    } else if (auto *CE = dyn_cast<ConstantExpr>(U)) {
      collectInstructionUsers(CE, instUsers, hasNonInstGlobalUser);
    } else {
      hasNonInstGlobalUser = true;
    }
  }
}

void runStringEncryptPass(
    Module &M, const ExecutionPlan &plan,
    const std::unordered_map<Function *, Tier> &resolvedTiers,
    RuntimeAnchors &A, SeededPrng &prng) {
  LLVMContext &Ctx = M.getContext();
  Type *I8 = Type::getInt8Ty(Ctx);
  Type *I32 = Type::getInt32Ty(Ctx);

  std::vector<GlobalVariable *> candidates;
  for (GlobalVariable &GV : M.globals()) {
    if (GV.isDeclaration() || !GV.hasInitializer() || !GV.isConstant())
      continue;
    if (GV.getName().starts_with("llvm.") || GV.getName().starts_with("__fogger_"))
      continue;
    auto *CDS = dyn_cast<ConstantDataSequential>(GV.getInitializer());
    if (!CDS || !CDS->isCString())
      continue;
    StringRef raw = CDS->getRawDataValues();
    if (raw.size() < 4)
      continue;

    std::vector<Instruction *> instUsers;
    bool hasGlobalUser = false;
    collectInstructionUsers(&GV, instUsers, hasGlobalUser);
    if (hasGlobalUser || instUsers.empty())
      continue;

    bool usedByProtected = false;
    bool usedByUnprotected = false;
    for (Instruction *I : instUsers) {
      Function *F = I->getFunction();
      auto it = resolvedTiers.find(F);
      Tier t = (it != resolvedTiers.end()) ? it->second : Tier::Skip;
      if (planHasPass(plan, t, "string-encrypt")) {
        usedByProtected = true;
      } else {
        usedByUnprotected = true;
      }
    }
    if (usedByProtected && !usedByUnprotected) {
      candidates.push_back(&GV);
    }
  }

  if (candidates.empty())
    return;

  Function *decFn = ensureStrDecHelper(M, A);

  for (GlobalVariable *GV : candidates) {
    auto *CDS = cast<ConstantDataSequential>(GV->getInitializer());
    StringRef raw = CDS->getRawDataValues();
    uint32_t len = static_cast<uint32_t>(raw.size());
    uint32_t iv = prng.rangeU32(19, 241);
    uint32_t stride = (prng.rangeU32(3, 125) | 1u);

    std::vector<uint8_t> enc(len);
    uint32_t st = iv & 255u;
    for (uint32_t i = 0; i < len; ++i) {
      uint8_t p = static_cast<uint8_t>(raw[i]);
      enc[i] = static_cast<uint8_t>(p ^ st);
      st = (((st ^ p) * stride) + (i & 31u) + 1u) & 255u;
    }

    // Replace initializer with encrypted bytes in writable internal storage
    GV->setInitializer(ConstantDataArray::get(Ctx, enc));
    GV->setConstant(false);
    GV->setVisibility(GlobalValue::DefaultVisibility);
    GV->setLinkage(GlobalValue::InternalLinkage);
    GV->setUnnamedAddr(GlobalValue::UnnamedAddr::None);
    GV->setSection("");

    auto *doneFlag = new GlobalVariable(
        M, I8, /*isConstant=*/false, GlobalValue::InternalLinkage,
        ConstantInt::get(I8, 0), "__fogger_sf");

    // Collect direct + ConstantExpr instruction uses to rewrite
    std::vector<std::pair<Instruction *, unsigned>> usesToRewrite;
    std::vector<Instruction *> instUsers;
    bool ignored = false;
    collectInstructionUsers(GV, instUsers, ignored);
    std::unordered_set<Instruction *> uniqueInsts(instUsers.begin(), instUsers.end());

    for (Instruction *I : uniqueInsts) {
      for (unsigned op = 0; op < I->getNumOperands(); ++op) {
        Value *V = I->getOperand(op);
        if (V == GV) {
          usesToRewrite.emplace_back(I, op);
        } else if (auto *CE = dyn_cast<ConstantExpr>(V)) {
          if (CE->stripPointerCasts() == GV &&
              CE->getOpcode() == Instruction::GetElementPtr) {
            // Check zero-offset GEP
            bool allZero = true;
            for (unsigned j = 1; j < CE->getNumOperands(); ++j) {
              if (auto *CI = dyn_cast<ConstantInt>(CE->getOperand(j))) {
                if (!CI->isZero())
                  allZero = false;
              } else {
                allZero = false;
              }
            }
            if (allZero)
              usesToRewrite.emplace_back(I, op);
          }
        }
      }
    }

    for (auto &[I, opIdx] : usesToRewrite) {
      IRBuilder<> B(Ctx);
      if (auto *PHI = dyn_cast<PHINode>(I)) {
        BasicBlock *pred = PHI->getIncomingBlock(opIdx);
        B.SetInsertPoint(pred->getTerminator());
      } else {
        B.SetInsertPoint(I);
      }
      Value *decPtr = B.CreateCall(
          decFn, {GV, ConstantInt::get(I32, len), ConstantInt::get(I32, iv),
                  ConstantInt::get(I32, stride), doneFlag});
      I->setOperand(opIdx, decPtr);
    }
  }
}

Value *emitMbaExprIr(IRBuilder<> &B, const MbaExpr &expr, Value *x, Value *y) {
  Type *I32 = x->getType();
  switch (expr.kind) {
  case MbaExpr::Kind::Var:
    return (expr.varName == "x") ? x : y;
  case MbaExpr::Kind::Num:
    return ConstantInt::get(I32, static_cast<uint32_t>(expr.numVal));
  case MbaExpr::Kind::Not: {
    Value *a = emitMbaExprIr(B, *expr.left, x, y);
    return B.CreateNot(a);
  }
  case MbaExpr::Kind::Bin: {
    Value *l = emitMbaExprIr(B, *expr.left, x, y);
    Value *r = emitMbaExprIr(B, *expr.right, x, y);
    if (expr.binOp == "+")
      return B.CreateAdd(l, r);
    if (expr.binOp == "-")
      return B.CreateSub(l, r);
    if (expr.binOp == "*")
      return B.CreateMul(l, r);
    if (expr.binOp == "&")
      return B.CreateAnd(l, r);
    if (expr.binOp == "|")
      return B.CreateOr(l, r);
    if (expr.binOp == "^")
      return B.CreateXor(l, r);
    return B.CreateAdd(l, r);
  }
  }
  return x;
}

Value *emitMaskedFloat(IRBuilder<> &B, Module &M, ConstantFP *CFP,
                       RuntimeAnchors &A, SeededPrng &prng) {
  LLVMContext &Ctx = M.getContext();
  Type *Ty = CFP->getType();
  Type *I32 = Type::getInt32Ty(Ctx);
  Type *I64 = Type::getInt64Ty(Ctx);

  if (Ty->isDoubleTy()) {
    double val = CFP->getValueAPF().convertToDouble();
    if (!std::isfinite(val) || val == 0.0)
      return nullptr;
    uint64_t bits = 0;
    std::memcpy(&bits, &val, sizeof(bits));
    uint32_t rot = prng.rangeU32(1, 63);
    uint64_t masked = rotr64(bits ^ A.key64Val, rot);

    Function *fshl64 =
        Intrinsic::getOrInsertDeclaration(&M, Intrinsic::fshl, {I64});
    Value *cMasked = ConstantInt::get(I64, masked);
    Value *rotated =
        B.CreateCall(fshl64, {cMasked, cMasked, ConstantInt::get(I64, rot)});
    Value *k64 = B.CreateLoad(I64, A.key64GV, /*isVolatile=*/true);
    Value *unmasked = B.CreateXor(rotated, k64);
    return B.CreateBitCast(unmasked, Ty);
  }

  if (Ty->isFloatTy()) {
    float val = CFP->getValueAPF().convertToFloat();
    if (!std::isfinite(val) || val == 0.0f)
      return nullptr;
    uint32_t bits = 0;
    std::memcpy(&bits, &val, sizeof(bits));
    uint32_t rot = prng.rangeU32(1, 31);
    uint32_t key32 = static_cast<uint32_t>(A.key64Val & 0xffffffffULL);
    uint32_t masked = rotr32(bits ^ key32, rot);

    Function *fshl32 =
        Intrinsic::getOrInsertDeclaration(&M, Intrinsic::fshl, {I32});
    Value *cMasked = ConstantInt::get(I32, masked);
    Value *rotated =
        B.CreateCall(fshl32, {cMasked, cMasked, ConstantInt::get(I32, rot)});
    Value *k64 = B.CreateLoad(I64, A.key64GV, /*isVolatile=*/true);
    Value *k32 = B.CreateTrunc(k64, I32);
    Value *unmasked = B.CreateXor(rotated, k32);
    return B.CreateBitCast(unmasked, Ty);
  }

  return nullptr;
}

void runMbaAndFloatPass(Function &F, Tier tier, const ExecutionPlan &plan,
                        RuntimeAnchors &A, SeededPrng &prng) {
  Module &M = *F.getParent();
  LLVMContext &Ctx = M.getContext();
  Type *I32 = Type::getInt32Ty(Ctx);
  Type *I64 = Type::getInt64Ty(Ctx);

  bool doIntMba = planHasPass(plan, tier, "mba-constants");
  bool doFloatMba = planHasPass(plan, tier, "float-mba");

  // 1. Float MBA + Integer Constant Masking on instruction operands
  if (doFloatMba || doIntMba) {
    std::vector<Instruction *> insts;
    for (BasicBlock &BB : F)
      for (Instruction &I : BB)
        insts.push_back(&I);

    uint32_t key32 = static_cast<uint32_t>(A.key64Val & 0xffffffffULL);

    for (Instruction *I : insts) {
      if (isa<PHINode>(I) || isa<SwitchInst>(I) || isa<GetElementPtrInst>(I) ||
          isa<AllocaInst>(I))
        continue;
      if (auto *CI = dyn_cast<CallInst>(I)) {
        if (CI->getCalledFunction() &&
            CI->getCalledFunction()->getName().starts_with("llvm."))
          continue;
      }

      for (unsigned op = 0; op < I->getNumOperands(); ++op) {
        Value *V = I->getOperand(op);
        if (doFloatMba) {
          if (auto *CFP = dyn_cast<ConstantFP>(V)) {
            IRBuilder<> B(I);
            if (Value *masked = emitMaskedFloat(B, M, CFP, A, prng)) {
              I->setOperand(op, masked);
              continue;
            }
          }
        }
        if (doIntMba && (isa<BinaryOperator>(I) || isa<ICmpInst>(I))) {
          if (auto *CI = dyn_cast<ConstantInt>(V)) {
            if (CI->getBitWidth() == 32) {
              int32_t sval = static_cast<int32_t>(CI->getSExtValue());
              if (sval >= 8 || sval <= -8) {
                IRBuilder<> B(I);
                Value *k64 = B.CreateLoad(I64, A.key64GV, /*isVolatile=*/true);
                Value *k32 = B.CreateTrunc(k64, I32);
                uint32_t uval = static_cast<uint32_t>(sval);
                Value *masked =
                    B.CreateXor(ConstantInt::get(I32, uval ^ key32), k32);
                I->setOperand(op, masked);
              }
            }
          }
        }
      }
    }
  }

  // 2. Rust `egg` E-Graph MBA replacement on i32 add/sub/xor
  if (doIntMba && !plan.mbaTemplates.empty()) {
    std::vector<BinaryOperator *> targets;
    for (BasicBlock &BB : F) {
      for (Instruction &I : BB) {
        auto *BO = dyn_cast<BinaryOperator>(&I);
        if (!BO || !BO->getType()->isIntegerTy(32))
          continue;
        auto opc = BO->getOpcode();
        if (opc == Instruction::Add || opc == Instruction::Sub ||
            opc == Instruction::Xor) {
          targets.push_back(BO);
        }
      }
    }

    size_t rewrites = 0;
    const size_t maxRewrites = 16;
    for (BinaryOperator *BO : targets) {
      if (rewrites >= maxRewrites)
        break;
      std::string opStr =
          BO->getOpcode() == Instruction::Add
              ? "add"
              : (BO->getOpcode() == Instruction::Sub ? "sub" : "xor");

      bool wantNonlinear =
          (prng.rangeU32(0, 99) < plan.tuning.mbaNonlinearPct);
      std::vector<const MbaTemplate *> matching;
      for (const auto &tpl : plan.mbaTemplates) {
        if (tpl.op == opStr && tpl.nonlinear == wantNonlinear)
          matching.push_back(&tpl);
      }
      if (matching.empty()) {
        for (const auto &tpl : plan.mbaTemplates) {
          if (tpl.op == opStr)
            matching.push_back(&tpl);
        }
      }
      if (matching.empty())
        continue;

      const MbaTemplate *chosen =
          matching[prng.rangeU32(0, static_cast<uint32_t>(matching.size() - 1))];
      IRBuilder<> B(BO);
      // Anchor x with volatile @__fogger_oz so backend cannot collapse the MBA identity
      Value *oz = B.CreateLoad(I32, A.opaqueZero, /*isVolatile=*/true);
      Value *xAnchored = B.CreateXor(BO->getOperand(0), oz);
      Value *y = BO->getOperand(1);
      Value *repl = emitMbaExprIr(B, *chosen->expr, xAnchored, y);
      BO->replaceAllUsesWith(repl);
      BO->eraseFromParent();
      ++rewrites;
    }
  }
}

void runOpaqueBogusCfPass(Function &F, const ExecutionPlan &plan,
                          RuntimeAnchors &A, SeededPrng &prng) {
  if (plan.tuning.opaqueDensityPct == 0)
    return;
  // Bail on EH / special terminators
  for (BasicBlock &BB : F) {
    if (isa<InvokeInst>(BB.getTerminator()) ||
        isa<IndirectBrInst>(BB.getTerminator()))
      return;
  }

  LLVMContext &Ctx = F.getContext();
  Type *I32 = Type::getInt32Ty(Ctx);
  Type *I64 = Type::getInt64Ty(Ctx);

  // Pick a non-entry (or entry after allocas) basic block with >= 3 instructions
  BasicBlock *targetBB = nullptr;
  for (BasicBlock &BB : F) {
    if (BB.size() >= 3) {
      targetBB = &BB;
      if (&BB != &F.getEntryBlock())
        break;
    }
  }
  if (!targetBB)
    return;

  // Find safe split point past PHI nodes & AllocaInsts
  Instruction *splitPt = nullptr;
  for (Instruction &I : *targetBB) {
    if (isa<PHINode>(&I) || isa<AllocaInst>(&I))
      continue;
    if (I.isTerminator())
      break;
    splitPt = &I;
    break;
  }
  if (!splitPt)
    return;

  BasicBlock *contBB = targetBB->splitBasicBlock(splitPt, "");
  targetBB->getTerminator()->eraseFromParent();

  BasicBlock *bogusBB = BasicBlock::Create(Ctx, "", &F, contBB);
  {
    IRBuilder<> BBld(bogusBB);
    Value *k = BBld.CreateLoad(I64, A.key64GV, /*isVolatile=*/true);
    Value *scram =
        BBld.CreateXor(k, ConstantInt::get(I64, prng.nextU64()));
    BBld.CreateStore(scram, A.key64GV, /*isVolatile=*/true);
    BBld.CreateBr(contBB);
  }

  // Opaque always-true predicate: ((x * (x + 1)) & 1) == 0 where x = volatile_oz ^ rand
  IRBuilder<> B(targetBB);
  Value *oz = B.CreateLoad(I32, A.opaqueZero, /*isVolatile=*/true);
  Value *x = B.CreateXor(oz, ConstantInt::get(I32, prng.nextU32()));
  Value *prod = B.CreateMul(x, B.CreateAdd(x, ConstantInt::get(I32, 1)));
  Value *cond = B.CreateICmpEQ(B.CreateAnd(prod, ConstantInt::get(I32, 1)),
                               ConstantInt::get(I32, 0));
  B.CreateCondBr(cond, contBB, bogusBB);
}

void runCffSwitchPass(Function &F, const ExecutionPlan &plan,
                      RuntimeAnchors &A, SeededPrng &prng) {
  // Skip EH / indirectbr / tiny declarations
  for (BasicBlock &BB : F) {
    Instruction *T = BB.getTerminator();
    if (!T || isa<InvokeInst>(T) || isa<IndirectBrInst>(T) ||
        isa<CallBrInst>(T) || isa<ResumeInst>(T) || isa<CatchSwitchInst>(T) ||
        isa<SwitchInst>(T)) {
      return;
    }
    for (Instruction &I : BB) {
      if (auto *CI = dyn_cast<CallInst>(&I)) {
        if (CI->getCalledFunction() &&
            CI->getCalledFunction()->getIntrinsicID() == Intrinsic::vastart)
          return;
      }
    }
  }

  LLVMContext &Ctx = F.getContext();
  Type *I32 = Type::getInt32Ty(Ctx);
  Type *I64 = Type::getInt64Ty(Ctx);

  // 1. Separate static allocas into a dedicated prologue entry block
  BasicBlock *origEntry = &F.getEntryBlock();
  Instruction *firstNonAlloca = nullptr;
  for (Instruction &I : *origEntry) {
    if (!isa<AllocaInst>(&I)) {
      firstNonAlloca = &I;
      break;
    }
  }
  if (!firstNonAlloca)
    return;

  BasicBlock *realEntry = origEntry->splitBasicBlock(firstNonAlloca, "");
  // origEntry now holds only static allocas + `br realEntry`

  // 2. If function has few blocks, split sequential instructions into 3-5 basic blocks
  //    so straight-line critical functions become real multi-state CFF machines!
  if (F.size() < 5) {
    std::vector<BasicBlock *> toSplit;
    for (BasicBlock &BB : F) {
      if (&BB != origEntry)
        toSplit.push_back(&BB);
    }
    for (BasicBlock *BB : toSplit) {
      unsigned splits = 0;
      BasicBlock *cur = BB;
      while (splits < 4 && F.size() < 9) {
        std::vector<Instruction *> nonTerms;
        for (Instruction &I : *cur) {
          if (!isa<PHINode>(&I) && !isa<AllocaInst>(&I) && !I.isTerminator())
            nonTerms.push_back(&I);
        }
        if (nonTerms.size() < 6)
          break;
        Instruction *mid = nonTerms[nonTerms.size() / 2];
        cur = cur->splitBasicBlock(mid, "");
        ++splits;
      }
    }
  }

  // 3. Collect all non-prologue real basic blocks
  std::vector<BasicBlock *> realBlocks;
  for (BasicBlock &BB : F) {
    if (&BB != origEntry)
      realBlocks.push_back(&BB);
  }
  if (realBlocks.size() < 2)
    return;

  // 4. Demote all PHIs and cross-block SSA values to allocas in origEntry (100% valid SSA!)
  std::vector<PHINode *> phis;
  for (BasicBlock *BB : realBlocks) {
    for (PHINode &PN : BB->phis())
      phis.push_back(&PN);
  }
  for (PHINode *PN : phis) {
    DemotePHIToStack(PN, origEntry->getTerminator()->getIterator());
  }

  std::vector<Instruction *> crossBlockVals;
  for (BasicBlock *BB : realBlocks) {
    for (Instruction &I : *BB) {
      if (isa<AllocaInst>(&I))
        continue;
      bool usedOutside = false;
      for (User *U : I.users()) {
        if (auto *UI = dyn_cast<Instruction>(U)) {
          if (UI->getParent() != BB) {
            usedOutside = true;
            break;
          }
        }
      }
      if (usedOutside)
        crossBlockVals.push_back(&I);
    }
  }
  for (Instruction *I : crossBlockVals) {
    DemoteRegToStack(*I, /*VolatileLoads=*/false,
                     origEntry->getTerminator()->getIterator());
  }

  // 5. Add decoy blocks (1-2 plausible bogus states with cross-edges to real blocks)
  unsigned decoyCount = std::clamp<unsigned>(plan.tuning.cffDecoyStates, 1u, 2u);
  std::vector<BasicBlock *> allBlocks = realBlocks;
  std::vector<BasicBlock *> decoyBlocks;
  IRBuilder<> EntryB(origEntry->getTerminator());
  AllocaInst *stateVar = EntryB.CreateAlloca(I32, nullptr, "");
  AllocaInst *decoyScratch = EntryB.CreateAlloca(I64, nullptr, "");
  EntryB.CreateStore(ConstantInt::get(I64, 0), decoyScratch);

  for (unsigned d = 0; d < decoyCount; ++d) {
    BasicBlock *decoyBB = BasicBlock::Create(Ctx, "", &F);
    IRBuilder<> DB(decoyBB);
    Value *k = DB.CreateLoad(I64, A.key64GV, /*isVolatile=*/true);
    Value *prev = DB.CreateLoad(I64, decoyScratch);
    Value *mixed = DB.CreateXor(
        DB.CreateAdd(prev, ConstantInt::get(I64, prng.nextU64())), k);
    DB.CreateStore(mixed, decoyScratch);
    // Branch placeholder replaced below
    BasicBlock *target =
        realBlocks[prng.rangeU32(0, static_cast<uint32_t>(realBlocks.size() - 1))];
    DB.CreateBr(target);
    decoyBlocks.push_back(decoyBB);
    allBlocks.push_back(decoyBB);
  }

  // 6. Shuffle block order & assign invertible affine+XOR state tokens bound to @__fogger_sm
  prng.shuffle(allBlocks);
  const uint32_t m = static_cast<uint32_t>(allBlocks.size());
  const uint32_t mulA = (prng.rangeU32(1, 0x3fffffffu) << 1u) | 1u;
  const uint32_t invA = modInv32(mulA);
  const uint32_t offB = prng.nextU32();
  const uint32_t stateMask = A.stateMaskVal;

  std::unordered_map<BasicBlock *, uint32_t> tokenOf;
  for (uint32_t slot = 0; slot < m; ++slot) {
    uint32_t tok = ((slot - offB) * mulA) ^ stateMask;
    tokenOf[allBlocks[slot]] = tok;
  }

  // 7. Create dispatchBB and trapBB
  BasicBlock *dispatchBB = BasicBlock::Create(Ctx, "", &F, realEntry);
  BasicBlock *trapBB = BasicBlock::Create(Ctx, "", &F);
  {
    IRBuilder<> TB(trapBB);
    TB.CreateUnreachable();
  }

  // Wire origEntry -> initialize stateVar = tokenOf[realEntry] -> br dispatchBB
  origEntry->getTerminator()->eraseFromParent();
  {
    IRBuilder<> EB(origEntry);
    EB.CreateStore(ConstantInt::get(I32, tokenOf[realEntry]), stateVar);
    EB.CreateBr(dispatchBB);
  }

  // Build dispatchBB: slot = ((load(stateVar) ^ load_volatile(@__fogger_sm)) * invA) + offB
  {
    IRBuilder<> DB(dispatchBB);
    Value *st = DB.CreateLoad(I32, stateVar);
    Value *sm = DB.CreateLoad(I32, A.stateMaskGV, /*isVolatile=*/true);
    Value *slot = DB.CreateAdd(
        DB.CreateMul(DB.CreateXor(st, sm), ConstantInt::get(I32, invA)),
        ConstantInt::get(I32, offB));
    SwitchInst *sw = DB.CreateSwitch(slot, trapBB, m);
    IntegerType *I32Int = Type::getInt32Ty(Ctx);
    for (uint32_t s = 0; s < m; ++s) {
      sw->addCase(ConstantInt::get(I32Int, s), allBlocks[s]);
    }
  }

  // 8. Rewrite every block terminator into XOR-delta / branchless `select` transitions to dispatchBB
  bool wiredOpaqueDecoy = false;
  for (BasicBlock *BB : allBlocks) {
    Instruction *Term = BB->getTerminator();
    if (!Term)
      continue;

    uint32_t curTok = tokenOf[BB];
    IRBuilder<> B(Term);

    if (auto *UBI = dyn_cast<UncondBrInst>(Term)) {
      BasicBlock *dst = UBI->getSuccessor(0);
      auto itDst = tokenOf.find(dst);
      if (itDst == tokenOf.end())
        continue;
      uint32_t deltaT = curTok ^ itDst->second;

      // Upgrade one real unconditional jump into an opaque always-true `select` referencing decoy0
      bool isReal = std::find(realBlocks.begin(), realBlocks.end(), BB) !=
                    realBlocks.end();
      if (isReal && !wiredOpaqueDecoy && !decoyBlocks.empty()) {
        wiredOpaqueDecoy = true;
        uint32_t deltaDecoy = curTok ^ tokenOf[decoyBlocks[0]];
        Value *oz = B.CreateLoad(I32, A.opaqueZero, /*isVolatile=*/true);
        Value *x = B.CreateXor(oz, ConstantInt::get(I32, prng.nextU32()));
        Value *pred = B.CreateICmpEQ(
            B.CreateAnd(B.CreateMul(x, B.CreateAdd(x, ConstantInt::get(I32, 1))),
                        ConstantInt::get(I32, 1)),
            ConstantInt::get(I32, 0));
        Value *selDelta = B.CreateSelect(pred, ConstantInt::get(I32, deltaT),
                                         ConstantInt::get(I32, deltaDecoy));
        Value *nextSt = B.CreateXor(B.CreateLoad(I32, stateVar), selDelta);
        B.CreateStore(nextSt, stateVar);
      } else {
        Value *nextSt = B.CreateXor(B.CreateLoad(I32, stateVar),
                                    ConstantInt::get(I32, deltaT));
        B.CreateStore(nextSt, stateVar);
      }
      B.CreateBr(dispatchBB);
      UBI->eraseFromParent();
    } else if (auto *CBI = dyn_cast<CondBrInst>(Term)) {
      BasicBlock *dstT = CBI->getSuccessor(0);
      BasicBlock *dstF = CBI->getSuccessor(1);
      auto itT = tokenOf.find(dstT);
      auto itF = tokenOf.find(dstF);
      if (itT == tokenOf.end() || itF == tokenOf.end())
        continue;
      uint32_t deltaT = curTok ^ itT->second;
      uint32_t deltaF = curTok ^ itF->second;
      Value *selDelta = B.CreateSelect(CBI->getCondition(),
                                       ConstantInt::get(I32, deltaT),
                                       ConstantInt::get(I32, deltaF));
      Value *nextSt = B.CreateXor(B.CreateLoad(I32, stateVar), selDelta);
      B.CreateStore(nextSt, stateVar);
      B.CreateBr(dispatchBB);
      CBI->eraseFromParent();
    }
  }
}

void runIndirectCallPass(Function &F, Module &M, RuntimeAnchors &A) {
  LLVMContext &Ctx = M.getContext();
  Type *I64 = Type::getInt64Ty(Ctx);
  Type *PtrTy = PointerType::getUnqual(Ctx);

  std::vector<CallInst *> calls;
  for (BasicBlock &BB : F) {
    for (Instruction &I : BB) {
      auto *CI = dyn_cast<CallInst>(&I);
      if (!CI)
        continue;
      Function *Callee = CI->getCalledFunction();
      if (!Callee || Callee->isDeclaration() || Callee->isIntrinsic() ||
          Callee->isVarArg())
        continue;
      if (Callee->getName().starts_with("__fogger_"))
        continue;
      calls.push_back(CI);
    }
  }
  if (calls.empty())
    return;

  // Insert pointer-encoding stores right before `ret void` of A.ctorFn
  Instruction *ctorRet = A.ctorFn->getEntryBlock().getTerminator();
  std::unordered_map<Function *, GlobalVariable *> encSlots;

  for (CallInst *CI : calls) {
    Function *Callee = CI->getCalledFunction();
    GlobalVariable *slot = nullptr;
    auto it = encSlots.find(Callee);
    if (it != encSlots.end()) {
      slot = it->second;
    } else {
      slot = new GlobalVariable(M, I64, /*isConstant=*/false,
                                GlobalValue::InternalLinkage,
                                ConstantInt::get(I64, 0), "__fogger_ic");

      IRBuilder<> CB(ctorRet);
      Value *k64 = CB.CreateLoad(I64, A.key64GV, /*isVolatile=*/true);
      Value *fnAddr = CB.CreatePtrToInt(Callee, I64);
      CB.CreateStore(CB.CreateXor(fnAddr, k64), slot, /*isVolatile=*/true);
      encSlots[Callee] = slot;
    }

    IRBuilder<> B(CI);
    Value *encAddr = B.CreateLoad(I64, slot, /*isVolatile=*/true);
    Value *k64 = B.CreateLoad(I64, A.key64GV, /*isVolatile=*/true);
    Value *fnPtr = B.CreateIntToPtr(B.CreateXor(encAddr, k64), PtrTy);
    CI->setCalledOperand(fnPtr);
  }
}

} // namespace

PreservedAnalyses FoggerEarlyStringPass::run(Module &M,
                                             ModuleAnalysisManager &) {
  ExecutionPlan plan;
  if (!cfg_.planPath.empty()) {
    loadExecutionPlan(cfg_.planPath, plan);
  }

  std::string srcPath = M.getSourceFileName();
  std::replace(srcPath.begin(), srcPath.end(), '\\', '/');
  if (!cfg_.sourceRoot.empty()) {
    std::string root = cfg_.sourceRoot;
    std::replace(root.begin(), root.end(), '\\', '/');
    if (!root.empty() && root.back() != '/')
      root.push_back('/');
    if (srcPath.rfind(root, 0) == 0)
      srcPath = srcPath.substr(root.size());
  }

  Tier fileTier = resolveFileTier(plan, srcPath);
  AnnotationInfo ann;
  // Keep @llvm.global.annotations intact for Stage 2 (FoggerModulePass)
  extractAnnotations(M, ann, /*stripMetadata=*/false);

  std::unordered_map<Function *, Tier> resolvedTiers;
  bool needsStrEncrypt = false;
  for (Function &F : M) {
    if (F.isDeclaration() || F.getName().starts_with("llvm.") ||
        F.getName().starts_with("__fogger_"))
      continue;
    Tier eff = fileTier;
    if (auto it = ann.funcTiers.find(&F); it != ann.funcTiers.end()) {
      eff = it->second;
    }
    resolvedTiers[&F] = eff;
    if (planHasPass(plan, eff, "string-encrypt")) {
      needsStrEncrypt = true;
    }
  }
  if (!needsStrEncrypt)
    return PreservedAnalyses::all();

  SeededPrng prng(plan.buildSeed, "early-str:" + srcPath);
  LLVMContext &Ctx = M.getContext();
  Type *I32 = Type::getInt32Ty(Ctx);
  RuntimeAnchors earlyAnchors;
  earlyAnchors.opaqueZero = M.getNamedGlobal("__fogger_oz");
  if (!earlyAnchors.opaqueZero) {
    earlyAnchors.opaqueZero = new GlobalVariable(
        M, I32, /*isConstant=*/false, GlobalValue::InternalLinkage,
        ConstantInt::get(I32, 0), "__fogger_oz");
  }

  runStringEncryptPass(M, plan, resolvedTiers, earlyAnchors, prng);
  if (verifyModule(M, &errs())) {
    report_fatal_error("[fogger-llvm] Invalid LLVM IR after early string pass!");
  }
  return PreservedAnalyses::none();
}

PreservedAnalyses FoggerModulePass::run(Module &M, ModuleAnalysisManager &) {
  ExecutionPlan plan;
  if (!cfg_.planPath.empty()) {
    loadExecutionPlan(cfg_.planPath, plan);
  }

  // Compute relative source file path for tier glob resolution
  std::string srcPath = M.getSourceFileName();
  std::replace(srcPath.begin(), srcPath.end(), '\\', '/');
  if (!cfg_.sourceRoot.empty()) {
    std::string root = cfg_.sourceRoot;
    std::replace(root.begin(), root.end(), '\\', '/');
    if (!root.empty() && root.back() != '/')
      root.push_back('/');
    if (srcPath.rfind(root, 0) == 0)
      srcPath = srcPath.substr(root.size());
  }

  Tier fileTier = resolveFileTier(plan, srcPath);
  AnnotationInfo ann;
  extractAnnotations(M, ann, /*stripMetadata=*/true);

  SeededPrng prng(plan.buildSeed, srcPath);

  // Resolve per-function effective Tier: function annotation > file glob > default_tier
  std::unordered_map<Function *, Tier> resolvedTiers;
  bool needsRuntimeAnchors = false;
  for (Function &F : M) {
    if (F.isDeclaration() || F.getName().starts_with("llvm.") ||
        F.getName().starts_with("__fogger_"))
      continue;
    Tier eff = fileTier;
    auto it = ann.funcTiers.find(&F);
    if (it != ann.funcTiers.end()) {
      eff = it->second;
    }
    resolvedTiers[&F] = eff;
    if (eff == Tier::Standard || eff == Tier::Critical) {
      needsRuntimeAnchors = true;
    }
  }

  if (resolvedTiers.empty())
    return PreservedAnalyses::all();

  RuntimeAnchors anchors;
  if (needsRuntimeAnchors) {
    anchors = ensureRuntimeAnchors(M, prng);
  }

  // Pass 1: String Encryption (module-level over protected functions)
  if (needsRuntimeAnchors) {
    runStringEncryptPass(M, plan, resolvedTiers, anchors, prng);
  }

  // Passes 2-5: Per-function IR obfuscation
  for (auto &[F, tier] : resolvedTiers) {
    if (tier == Tier::Skip || tier == Tier::Hot)
      continue;

    runMbaAndFloatPass(*F, tier, plan, anchors, prng);

    if (planHasPass(plan, tier, "cff-switch")) {
      runCffSwitchPass(*F, plan, anchors, prng);
    } else if (planHasPass(plan, tier, "bogus-cf") ||
               planHasPass(plan, tier, "opaque-predicates")) {
      runOpaqueBogusCfPass(*F, plan, anchors, prng);
    }

    if (planHasPass(plan, tier, "indirect-branch")) {
      runIndirectCallPass(*F, M, anchors);
    }
  }

  // Pass 6: Symbol Mangling & IR name stripping + private Symbol Map persistence
  if (plan.cpp.mangleInternalNames) {
    std::vector<std::string> symEntries;

    for (Function &F : M) {
      if (F.isDeclaration())
        continue;
      if (isKeptExport(F, plan, ann))
        continue;

      std::string orig = F.getName().str();
      Tier t = Tier::Standard;
      if (auto it = resolvedTiers.find(&F); it != resolvedTiers.end())
        t = it->second;
      if (t == Tier::Skip)
        continue;

      // Rename TU-local functions and Fogger helpers in IR; cross-TU non-exported functions stay
      // HiddenVisibility (so multi-TU linking succeeds) and are stripped post-link by `strip -x`.
      bool isFoggerInternal = StringRef(orig).starts_with("__fogger_");
      if (F.hasLocalLinkage() || isFoggerInternal) {
        std::string obf = makeObfIdent(prng);
        F.setVisibility(GlobalValue::DefaultVisibility);
        F.setName(obf);

        if (!isFoggerInternal) {
          std::ostringstream oss;
          oss << "{\"original\":\"" << jsonEscape(orig) << "\",\"obfuscated\":\""
              << jsonEscape(obf) << "\",\"file\":\"" << jsonEscape(srcPath)
              << "\",\"kind\":\"function\",\"tier\":\"" << tierName(t) << "\"}";
          symEntries.push_back(oss.str());
        }
      } else {
        F.setVisibility(GlobalValue::HiddenVisibility);
        std::ostringstream oss;
        oss << "{\"original\":\"" << jsonEscape(orig)
            << "\",\"obfuscated\":\"<stripped-hidden>\",\"file\":\""
            << jsonEscape(srcPath) << "\",\"kind\":\"function\",\"tier\":\""
            << tierName(t) << "\"}";
        symEntries.push_back(oss.str());
      }

      // Strip IR basic-block and value names
      for (BasicBlock &BB : F) {
        BB.setName("");
        for (Instruction &I : BB) {
          if (!I.getType()->isVoidTy())
            I.setName("");
        }
      }
    }

    // Rename internal Fogger helper globals too so "__fogger_*" never leaks into symbol tables
    for (GlobalVariable &GV : M.globals()) {
      if (GV.isDeclaration() || isKeptExport(GV, plan, ann))
        continue;
      if (GV.hasLocalLinkage() || StringRef(GV.getName()).starts_with("__fogger_")) {
        GV.setVisibility(GlobalValue::DefaultVisibility);
        GV.setName(makeObfIdent(prng));
      }
    }

    if (!cfg_.symMapPath.empty() && !symEntries.empty()) {
      std::ofstream ofs(cfg_.symMapPath, std::ios::out | std::ios::app);
      for (const auto &line : symEntries) {
        ofs << line << "\n";
      }
    }
  }

  if (verifyModule(M, &errs())) {
    report_fatal_error("[fogger-llvm] Generated invalid LLVM IR!");
  }

  return PreservedAnalyses::none();
}

} // namespace fogger
