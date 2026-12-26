#!/usr/bin/env bash
# Build dist/carousel.zip for claude.ai: the zip's root is the carousel/ folder.
# Uses zip if it's installed, otherwise Python's zipfile with the same exclusions.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf dist && mkdir -p dist
if command -v zip >/dev/null 2>&1; then
  (cd skills && zip -qr ../dist/carousel.zip carousel -x 'carousel/evals/*' '*.DS_Store' 'carousel/assets/styles/*/example/out/*' 'carousel/assets/styles/*/example/carousel.html' 'carousel/assets/styles/*/example/lint.json')
  unzip -l dist/carousel.zip | tail -1
else
  python3 - <<'PY'
import os, re, zipfile
skip = re.compile(r"^carousel/(evals/|assets/styles/[^/]+/example/(out/|carousel\.html$|lint\.json$))|\.DS_Store$")
n = 0
with zipfile.ZipFile("dist/carousel.zip", "w", zipfile.ZIP_DEFLATED) as z:
    for root, _, files in os.walk("skills/carousel"):
        for f in files:
            path = os.path.join(root, f)
            arc = os.path.relpath(path, "skills")
            if skip.search(arc):
                continue
            z.write(path, arc)
            n += 1
print(f"{n} files, {os.path.getsize('dist/carousel.zip') // 1024} KB")
PY
fi
