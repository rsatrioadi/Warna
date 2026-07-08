#!/bin/sh
# Build Warna as a browser app (web) or a macOS desktop app (desktop).
set -eu
cd "$(dirname "$0")"

tauri_cli() {
  if command -v tauri >/dev/null 2>&1; then
    tauri "$@"
  elif cargo tauri --version >/dev/null 2>&1; then
    cargo tauri "$@"
  else
    npx --yes @tauri-apps/cli@2.11.4 "$@"
  fi
}

case "${1:-}" in
  web)
    rm -rf dist/web
    mkdir -p dist/web
    cp -R src/ dist/web/
    echo "Browser app built at dist/web (open index.html or serve the folder)."
    ;;
  desktop)
    tauri_cli build
    echo "Desktop bundles are in src-tauri/target/release/bundle/"
    ;;
  dev)
    tauri_cli dev
    ;;
  *)
    echo "usage: ./build.sh web|desktop|dev" >&2
    exit 1
    ;;
esac
