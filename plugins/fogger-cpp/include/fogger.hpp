#pragma once

// Fogger C/C++ Tier & Export Directives
// Function-level annotations override file-level globs in fogger.toml.
// Define FOGGER_DISABLE=1 (e.g. baseline builds) to compile all Directives as no-ops.

#if defined(FOGGER_DISABLE) && FOGGER_DISABLE
  #define FOGGER_SKIP
  #define FOGGER_HOT
  #define FOGGER_STANDARD
  #define FOGGER_CRITICAL
  #if defined(_WIN32)
    #define FOGGER_KEEP_EXPORT __declspec(dllexport)
  #else
    #define FOGGER_KEEP_EXPORT __attribute__((visibility("default")))
  #endif
#elif defined(__clang__)
  #define FOGGER_SKIP     __attribute__((annotate("fogger:skip")))
  #define FOGGER_HOT      __attribute__((annotate("fogger:hot")))
  #define FOGGER_STANDARD __attribute__((annotate("fogger:standard"), noinline))
  #define FOGGER_CRITICAL __attribute__((annotate("fogger:critical"), noinline))
  #if defined(_WIN32)
    #define FOGGER_KEEP_EXPORT __declspec(dllexport) __attribute__((annotate("fogger:keep-export")))
  #else
    #define FOGGER_KEEP_EXPORT __attribute__((visibility("default"), used, annotate("fogger:keep-export")))
  #endif
#else
  #define FOGGER_SKIP
  #define FOGGER_HOT
  #define FOGGER_STANDARD
  #define FOGGER_CRITICAL
  #if defined(_WIN32)
    #define FOGGER_KEEP_EXPORT __declspec(dllexport)
  #else
    #define FOGGER_KEEP_EXPORT __attribute__((visibility("default")))
  #endif
#endif
