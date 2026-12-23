cmake_minimum_required(VERSION 3.20)
project(vault_breaker LANGUAGES C CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

option(FOGGER_DISABLE "Build unprotected baseline library without Fogger LLVM pass" OFF)

# Locate Fogger.cmake inside the Fogger monorepo
get_filename_component(FOGGER_REPO_ROOT "${CMAKE_CURRENT_SOURCE_DIR}/../../../.." ABSOLUTE)
include("${FOGGER_REPO_ROOT}/plugins/fogger-cpp/cmake/Fogger.cmake")

add_library(vault_breaker SHARED
  src/simulation.cpp
  src/combat.cpp
  src/vault_anticheat.cpp
  src/gdextension_entry.cpp
)

target_include_directories(vault_breaker PRIVATE
  "${CMAKE_CURRENT_SOURCE_DIR}/src"
  "${CMAKE_CURRENT_SOURCE_DIR}/src/gdextension"
)

target_compile_options(vault_breaker PRIVATE -O2)

# Apply Fogger LLVM pass plugin (or baseline no-op when -DFOGGER_DISABLE=ON)
fogger_protect_target(vault_breaker
  CONFIG "${CMAKE_CURRENT_SOURCE_DIR}/fogger.toml"
)

# Place compiled GDExtension into bin/ for Godot 4 (`vault_breaker.gdextension`)
if(NOT FOGGER_DISABLE)
  add_custom_command(TARGET vault_breaker POST_BUILD
    COMMAND ${CMAKE_COMMAND} -E make_directory "${CMAKE_CURRENT_SOURCE_DIR}/bin"
    COMMAND ${CMAKE_COMMAND} -E copy "$<TARGET_FILE:vault_breaker>"
            "${CMAKE_CURRENT_SOURCE_DIR}/bin/$<TARGET_FILE_NAME:vault_breaker>"
    COMMENT "[vault-breaker] Installed obfuscated GDExtension into bin/"
  )
endif()

# Standalone native equivalence + 500-entity hot-loop latency harness
add_executable(equivalence_bench tests/equivalence_bench.cpp)
target_compile_options(equivalence_bench PRIVATE -O2)
if(UNIX AND NOT APPLE)
  target_link_libraries(equivalence_bench PRIVATE dl)
endif()
