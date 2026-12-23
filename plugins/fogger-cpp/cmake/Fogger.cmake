# Fogger.cmake — CMake integration for obfuscating C/C++ & Godot GDExtension targets
#
# Usage:
#   include(/path/to/plugins/fogger-cpp/cmake/Fogger.cmake)
#   fogger_protect_target(my_gdextension CONFIG "${CMAKE_CURRENT_SOURCE_DIR}/fogger.toml")

get_filename_component(_FOGGER_CPP_ROOT "${CMAKE_CURRENT_LIST_DIR}/.." ABSOLUTE)
get_filename_component(_FOGGER_REPO_ROOT "${_FOGGER_CPP_ROOT}/../.." ABSOLUTE)

function(fogger_protect_target TARGET_NAME)
  cmake_parse_arguments(FOG "" "CONFIG;PLUGIN;FOGGER_BIN;SEED" "" ${ARGN})

  if(NOT FOG_CONFIG)
    set(FOG_CONFIG "${CMAKE_CURRENT_SOURCE_DIR}/fogger.toml")
  endif()

  if(NOT FOG_PLUGIN)
    if(APPLE)
      set(_FOG_LIB_NAME "libfogger-llvm.dylib")
    elseif(WIN32)
      set(_FOG_LIB_NAME "fogger-llvm.dll")
    else()
      set(_FOG_LIB_NAME "libfogger-llvm.so")
    endif()
    set(FOG_PLUGIN "${_FOGGER_CPP_ROOT}/build/${_FOG_LIB_NAME}")
  endif()

  if(NOT FOG_FOGGER_BIN)
    if(EXISTS "${_FOGGER_REPO_ROOT}/target/release/fogger")
      set(FOG_FOGGER_BIN "${_FOGGER_REPO_ROOT}/target/release/fogger")
    else()
      set(FOG_FOGGER_BIN "${_FOGGER_REPO_ROOT}/target/debug/fogger")
    endif()
  endif()

  # Always add Fogger Directives header include path
  target_include_directories(${TARGET_NAME} PRIVATE "${_FOGGER_CPP_ROOT}/include")

  if(FOGGER_DISABLE)
    target_compile_definitions(${TARGET_NAME} PRIVATE FOGGER_DISABLE=1)
    return()
  endif()

  if(NOT EXISTS "${FOG_PLUGIN}")
    message(FATAL_ERROR "[Fogger.cmake] Missing LLVM plugin at ${FOG_PLUGIN}. Build plugins/fogger-cpp first.")
  endif()

  if(CMAKE_CXX_COMPILER_ID STREQUAL "AppleClang")
    message(FATAL_ERROR
      "[Fogger.cmake] AppleClang does not support -fpass-plugin. "
      "Configure CMake with -DCMAKE_CXX_COMPILER=/opt/homebrew/opt/llvm/bin/clang++")
  endif()

  # Resolve canonical ExecutionPlan JSON once at configure time via `fogger plan`
  set(_FOG_DIR "${CMAKE_CURRENT_BINARY_DIR}/.fogger")
  file(MAKE_DIRECTORY "${_FOG_DIR}")
  set(_FOG_PLAN "${_FOG_DIR}/execution-plan.json")
  set(_FOG_SYM "${_FOG_DIR}/symbol-map.ndjson")

  set(_PLAN_CMD "${FOG_FOGGER_BIN}" plan --config "${FOG_CONFIG}")
  if(FOG_SEED)
    list(APPEND _PLAN_CMD --seed "${FOG_SEED}")
  endif()

  execute_process(
    COMMAND ${_PLAN_CMD}
    OUTPUT_FILE "${_FOG_PLAN}"
    RESULT_VARIABLE _PLAN_RC
    ERROR_VARIABLE _PLAN_ERR
  )
  if(NOT _PLAN_RC EQUAL 0)
    message(FATAL_ERROR "[Fogger.cmake] fogger plan failed: ${_PLAN_ERR}")
  endif()

  target_compile_options(${TARGET_NAME} PRIVATE
    "-fpass-plugin=${FOG_PLUGIN}"
    "-fvisibility=hidden"
    "-fno-rtti"
    "SHELL:-mllvm -fogger-plan=${_FOG_PLAN}"
    "SHELL:-mllvm -fogger-symmap=${_FOG_SYM}"
    "SHELL:-mllvm -fogger-srcroot=${CMAKE_CURRENT_SOURCE_DIR}"
  )

  # Strip local/non-exported symbols after link while keeping GDExtension *_library_init
  if(APPLE)
    add_custom_command(TARGET ${TARGET_NAME} POST_BUILD
      COMMAND strip -x "$<TARGET_FILE:${TARGET_NAME}>"
      COMMENT "[Fogger] Stripping local Mach-O symbols from ${TARGET_NAME}"
    )
  elseif(UNIX)
    add_custom_command(TARGET ${TARGET_NAME} POST_BUILD
      COMMAND strip --strip-unneeded "$<TARGET_FILE:${TARGET_NAME}>"
      COMMENT "[Fogger] Stripping local ELF symbols from ${TARGET_NAME}"
    )
  endif()
endfunction()
