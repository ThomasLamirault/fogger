#!/usr/bin/env bash
set -euo pipefail

# Installs NSA Ghidra 12.0 PUBLIC + nneonneo/ghidra-wasm-plugin (v2.4.0)
# into .tools/ghidra/ (gitignored) for headless binary/WASM decompilation benchmarks.

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
TOOLS_DIR="$REPO_ROOT/.tools/ghidra"
GHIDRA_DIR="$TOOLS_DIR/ghidra_12.0_PUBLIC"
GHIDRA_ZIP="$TOOLS_DIR/ghidra_12.0_PUBLIC_20251205.zip"
WASM_ZIP="$TOOLS_DIR/ghidra_12.0_PUBLIC_20251215_ghidra-wasm-plugin.zip"

mkdir -p "$TOOLS_DIR"

if [ ! -d "$GHIDRA_DIR" ]; then
  echo "[fogger-ghidra] Downloading NSA Ghidra 12.0 PUBLIC..."
  gh release download Ghidra_12.0_build \
    --repo NationalSecurityAgency/ghidra \
    --pattern "ghidra_12.0_PUBLIC_20251205.zip" \
    --dir "$TOOLS_DIR" \
    --clobber
  echo "[fogger-ghidra] Unpacking Ghidra..."
  unzip -q -o "$GHIDRA_ZIP" -d "$TOOLS_DIR"
  rm -f "$GHIDRA_ZIP"
fi

EXT_DIR="$GHIDRA_DIR/Ghidra/Extensions"
if [ ! -d "$EXT_DIR/ghidra-wasm-plugin" ]; then
  echo "[fogger-ghidra] Downloading nneonneo/ghidra-wasm-plugin v2.4.0..."
  gh release download v2.4.0 \
    --repo nneonneo/ghidra-wasm-plugin \
    --pattern "ghidra_12.0_PUBLIC_20251215_ghidra-wasm-plugin.zip" \
    --dir "$TOOLS_DIR" \
    --clobber
  echo "[fogger-ghidra] Installing ghidra-wasm-plugin into $EXT_DIR..."
  unzip -q -o "$WASM_ZIP" -d "$EXT_DIR"
  rm -f "$WASM_ZIP"
fi

echo "[fogger-ghidra] Ready: $GHIDRA_DIR/support/analyzeHeadless"
