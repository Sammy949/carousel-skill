#!/usr/bin/env bash
# Build dist/carousel.zip for claude.ai: the zip's root is the carousel/ folder.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf dist && mkdir -p dist
(cd skills && zip -qr ../dist/carousel.zip carousel -x 'carousel/evals/*' '*.DS_Store')
unzip -l dist/carousel.zip | tail -1
