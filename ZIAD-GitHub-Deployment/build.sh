#!/usr/bin/env bash
# Build a clean static deployment directory without workspace or source documentation files.
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p dist
cp -- *.html style.css app.js config.js dist/
cp -R -- assets dist/
