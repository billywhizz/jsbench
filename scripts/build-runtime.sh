#!/bin/sh
# build lo runtimes from runtimes/<name>.config.js, from the repo root against a lo checkout:
#   LO_HOME=/path/to/lo [LO_MIMALLOC_PATH=/path/to/mimalloc.o] scripts/build-runtime.sh <name> [<name> ...]
# LO_HOME is a lo source tree where `make lo` has run (it has ./lo and the V8 library). lo takes each lib in a config
# from the current directory when it exists here (common/measure.js, webstreams/...), else from LO_HOME (lib/loop.js...).
# lo writes the binary (the config's target, e.g. lo-webstreams) to the repo root, and copies each binding's sources
# and objects into lib/<binding>/ (gitignored); this script moves the binary to bin/. CC/CXX/LINK and lo's other build
# variables pass through (lo's own defaults suit an Alpine build image).
set -e
cd "$(dirname "$0")/.."
: "${LO_HOME:?set LO_HOME to a lo checkout where make lo has run}"
export LO_HOME
# the +bm runtimes link bun's allocator (scripts/build-bun-malloc.sh); lo links from LO_HOME, so the path is absolute
LO_BUN_MALLOC_PATH=${LO_BUN_MALLOC_PATH:-$(pwd)/bin/libbun_malloc.a}
export LO_BUN_MALLOC_PATH
[ $# -gt 0 ] || { echo "usage: scripts/build-runtime.sh <name> ... (runtimes/<name>.config.js)" >&2; exit 1; }
for name in "$@"; do
  echo "--- building runtimes/$name.config.js${LO_MIMALLOC_PATH:+ (mimalloc: $LO_MIMALLOC_PATH)}"
  "$LO_HOME/lo" build runtime "runtimes/$name"
  target=$(sed -n "s/^const target = '\\([^']*\\)'.*/\\1/p" "runtimes/$name.config.js")
  mkdir -p bin
  mv "$target" "bin/$target"
  echo "--- bin/$target"
done
