cmake_minimum_required(VERSION 3.20)
project(fogger-llvm LANGUAGES C CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Auto-detect Homebrew LLVM on macOS if LLVM_DIR is not explicitly set
if(NOT DEFINED LLVM_DIR AND EXISTS "/opt/homebrew/opt/llvm/lib/cmake/llvm")
  set(LLVM_DIR "/opt/homebrew/opt/llvm/lib/cmake/llvm")
elseif(NOT DEFINED LLVM_DIR AND EXISTS "/usr/local/opt/llvm/lib/cmake/llvm")
  set(LLVM_DIR "/usr/local/opt/llvm/lib/cmake/llvm")
endif()

find_package(LLVM REQUIRED CONFIG)
message(STATUS "[fogger-cpp] Found LLVM ${LLVM_PACKAGE_VERSION} (${LLVM_CMAKE_DIR})")

add_library(fogger-llvm MODULE
  src/FoggerPlugin.cpp
  src/FoggerPasses.cpp
)

target_include_directories(fogger-llvm PRIVATE
  ${LLVM_INCLUDE_DIRS}
  ${CMAKE_CURRENT_SOURCE_DIR}/src
)

target_compile_definitions(fogger-llvm PRIVATE ${LLVM_DEFINITIONS})

# LLVM is typically built with -fno-rtti; match it so PassPlugin symbols resolve cleanly
if(NOT LLVM_ENABLE_RTTI)
  target_compile_options(fogger-llvm PRIVATE -fno-rtti)
endif()

# Bind LLVM symbols dynamically from the host clang++ process (standard Clang NewPM plugin setup)
if(APPLE)
  target_link_options(fogger-llvm PRIVATE "-undefined" "dynamic_lookup")
endif()

set_target_properties(fogger-llvm PROPERTIES
  PREFIX "lib"
  OUTPUT_NAME "fogger-llvm"
)
if(APPLE)
  set_target_properties(fogger-llvm PROPERTIES SUFFIX ".dylib")
endif()
