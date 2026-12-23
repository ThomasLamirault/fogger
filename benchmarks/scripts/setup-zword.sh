#!/usr/bin/env bash
set -euo pipefail

# Installs sai2fast/zword (v0.2.4) into .tools/zword/ (gitignored)
# for fast Rust binary/WASM reverse-engineering benchmarks.

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
VERSION="${ZWORD_VERSION:-v0.2.4}"
TOOLS_DIR="$REPO_ROOT/.tools/zword"
INSTALL_DIR="$TOOLS_DIR/zword-$VERSION"

OS="$(uname -s)"
ARCH="$(uname -m)"

case "${OS}_${ARCH}" in
  Darwin_arm64)  TARGET="aarch64-apple-darwin" ;;
  Darwin_x86_64) TARGET="x86_64-apple-darwin" ;;
  Linux_aarch64) TARGET="aarch64-unknown-linux-gnu" ;;
  Linux_x86_64)  TARGET="x86_64-unknown-linux-gnu" ;;
  *)
    echo "[fogger-zword] Unsupported platform: ${OS}_${ARCH}" >&2
    exit 1
    ;;
esac

ARCHIVE="zword-${VERSION}-${TARGET}.tar.gz"
URL="https://github.com/sai2fast/zword/releases/download/${VERSION}/${ARCHIVE}"

mkdir -p "$INSTALL_DIR"

if [ ! -x "$INSTALL_DIR/zword" ]; then
  echo "[fogger-zword] Downloading $URL..."
  curl -fsSL -o "$TOOLS_DIR/$ARCHIVE" "$URL"
  echo "[fogger-zword] Extracting $ARCHIVE..."
  tar -xzf "$TOOLS_DIR/$ARCHIVE" -C "$INSTALL_DIR"
  # Flatten if tarball contains a single top-level directory
  if [ ! -x "$INSTALL_DIR/zword" ]; then
    FOUND="$(find "$INSTALL_DIR" -maxdepth 3 -name zword -type f | head -n 1)"
    if [ -n "$FOUND" ]; then
      mv "$(dirname "$FOUND")"/* "$INSTALL_DIR/"
    fi
  fi
  chmod +x "$INSTALL_DIR/zword"
  rm -f "$TOOLS_DIR/$ARCHIVE"
fi

echo "[fogger-zword] Ready: $INSTALL_DIR/zword"
