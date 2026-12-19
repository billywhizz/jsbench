#!/bin/sh
# Web Streams benchmark: every configuration interleaved, PASSES times, then scored.
#
#   scripts/run.sh [chunks] [rounds] [passes]          (defaults 100000 5 3; 64 KiB chunks)
#
# Writes results/<host>-<arch>/<date>-<time>/: env.txt (scripts/env.sh), run.log (every line), score.txt (the tables
# without colours). Configurations (CONFIGS, space separated; a missing binary is skipped and noted):
#   lo              bin/lo-webstreams (scripts/build-runtime.sh webstreams): Node 26's Web Streams on lo, mimalloc linked
#   node            node on its own allocator (musl's mallocng in the Alpine image)
#   node+mi         node with MIMALLOC_SO preloaded (in the image: the same mimalloc build that lo links)
#   bun             bun's native Web Streams (bun has its own allocator: bun_malloc, in Rust, since 1.5)
#   bun-aot bun-ts  bun compile (bun build --compile --aot) of webstreams/bench.mjs / bench.ts
#   node26 bun26    node+mi and bun running the bundle of Node 26's Web Streams that lo runs (WEBSTREAMS_IMPL=node)
#   lo+bm node26+bm lo and node26 on bun's allocator, bun_malloc (scripts/build-bun-malloc.sh): with bun26, the same
#                   JavaScript on the same allocator on all three runtimes (lo: bin/lo-webstreams-bm; node: preloaded)
#   node+bm         node's own Web Streams on bun_malloc (not in the default CONFIGS)
# Binaries: LO_BIN NODE BUN AOT AOT_TS; MIMALLOC_SO; CPUS (cores to pin to, default 0,1; empty = no pinning);
# HOST_NAME names the results directory (default: hostname; in Docker pass the host's).
# Outside a container, each process runs under a cgroup memory limit when one is available (scripts/limit.sh,
# MEM_MAX, default 2G); in Docker, use docker run --memory instead.
cd "$(dirname "$0")/.."
CHUNKS=${1:-100000}
ROUNDS=${2:-5}
PASSES=${3:-3}
CONFIGS=${CONFIGS:-"lo lo+bm node node+mi bun bun-aot bun-ts node26 node26+bm bun26"}
LO_BIN=${LO_BIN:-bin/lo-webstreams}
LO_BM_BIN=${LO_BM_BIN:-bin/lo-webstreams-bm}
BUN_MALLOC_SO=${BUN_MALLOC_SO:-bin/libbun_malloc.so}
NODE=${NODE:-node}
BUN=${BUN:-bun}
AOT=${AOT:-bin/bench-bun-aot}
AOT_TS=${AOT_TS:-bin/bench-bun-aot-ts}
MIMALLOC_SO=${MIMALLOC_SO:-}
CPUS=${CPUS-0,1}
B=webstreams/bench.mjs

OUT=${OUT:-results/${HOST_NAME:-$(hostname)}-$(uname -m)/$(date +%Y-%m-%d-%H%M%S)}
mkdir -p "$OUT"
export CHUNKS ROUNDS PASSES CONFIGS LO_BIN LO_BM_BIN NODE BUN AOT AOT_TS MIMALLOC_SO BUN_MALLOC_SO CPUS

# pinning and priority where available. Raising priority needs CAP_SYS_NICE, which a Docker container doesn't have by
# default (--privileged or --cap-add=SYS_NICE), so test it instead of assuming root has it: a failing nice runs nothing
PIN=""
if [ -n "$CPUS" ] && command -v taskset > /dev/null 2>&1; then PIN="taskset -c $CPUS"; fi
NICE_STATE="not applied (no CAP_SYS_NICE)"
if [ "$(nice -n -20 nice 2>/dev/null)" = "-20" ]; then PIN="nice -n -20 $PIN"; NICE_STATE="-20"; fi
export NICE_STATE
scripts/env.sh > "$OUT/env.txt" 2>&1
# a cgroup memory limit per process outside containers (limit.sh defines `limited`; a no-op wrapper otherwise)
if [ ! -f /.dockerenv ] && [ -w /sys/fs/cgroup/cgroup.subtree_control ]; then
  . scripts/limit.sh
else
  limited () { "$@"; }
fi

have () { command -v "$1" > /dev/null 2>&1 || [ -x "$1" ]; }
skip () { echo "# skipped $1: $2"; }

run_config () {
  case $1 in
    lo) have "$LO_BIN" || { skip lo "no $LO_BIN (scripts/build-runtime.sh webstreams)"; return; }
      limited $PIN "$LO_BIN" $CHUNKS $ROUNDS ;;
    node) have "$NODE" || { skip node "no $NODE"; return; }
      limited $PIN "$NODE" --expose-gc $B $CHUNKS $ROUNDS ;;
    node+mi) [ -n "$MIMALLOC_SO" ] && [ -f "$MIMALLOC_SO" ] || { skip node+mi "MIMALLOC_SO not set or missing"; return; }
      limited $PIN env LD_PRELOAD="$MIMALLOC_SO" BENCH_LABEL=node+mi "$NODE" --expose-gc $B $CHUNKS $ROUNDS ;;
    bun) have "$BUN" || { skip bun "no $BUN"; return; }
      limited $PIN "$BUN" $B $CHUNKS $ROUNDS ;;
    bun-aot) have "$AOT" || { skip bun-aot "no $AOT (bun compile --outfile=$AOT $B)"; return; }
      limited $PIN env BENCH_LABEL=bun-aot "$AOT" $CHUNKS $ROUNDS ;;
    bun-ts) have "$AOT_TS" || { skip bun-ts "no $AOT_TS"; return; }
      limited $PIN env BENCH_LABEL=bun-ts "$AOT_TS" $CHUNKS $ROUNDS ;;
    node26) [ -n "$MIMALLOC_SO" ] && [ -f "$MIMALLOC_SO" ] || { skip node26 "MIMALLOC_SO not set or missing"; return; }
      limited $PIN env LD_PRELOAD="$MIMALLOC_SO" WEBSTREAMS_IMPL=node BENCH_LABEL="node+mi node26" "$NODE" --expose-gc $B $CHUNKS $ROUNDS ;;
    lo+bm) have "$LO_BM_BIN" || { skip lo+bm "no $LO_BM_BIN (scripts/build-bun-malloc.sh; scripts/build-runtime.sh webstreams-bm)"; return; }
      limited $PIN env BENCH_LABEL=lo+bm "$LO_BM_BIN" $CHUNKS $ROUNDS ;;
    node+bm) [ -f "$BUN_MALLOC_SO" ] || { skip node+bm "no $BUN_MALLOC_SO (scripts/build-bun-malloc.sh)"; return; }
      limited $PIN env LD_PRELOAD="$(cd "$(dirname "$BUN_MALLOC_SO")" && pwd)/$(basename "$BUN_MALLOC_SO")" BENCH_LABEL=node+bm "$NODE" --expose-gc $B $CHUNKS $ROUNDS ;;
    node26+bm) [ -f "$BUN_MALLOC_SO" ] || { skip node26+bm "no $BUN_MALLOC_SO (scripts/build-bun-malloc.sh)"; return; }
      limited $PIN env LD_PRELOAD="$(cd "$(dirname "$BUN_MALLOC_SO")" && pwd)/$(basename "$BUN_MALLOC_SO")" WEBSTREAMS_IMPL=node BENCH_LABEL="node+bm node26" "$NODE" --expose-gc $B $CHUNKS $ROUNDS ;;
    bun26) have "$BUN" || { skip bun26 "no $BUN"; return; }
      limited $PIN env WEBSTREAMS_IMPL=node "$BUN" $B $CHUNKS $ROUNDS ;;
    *) skip "$1" "unknown configuration" ;;
  esac
}

{
  echo "# scripts/run.sh $CHUNKS $ROUNDS $PASSES; configs: $CONFIGS; pinned: ${CPUS:-no}; nice: $NICE_STATE"
  i=1
  while [ $i -le $PASSES ]; do
    echo "--- pass $i"
    for c in $CONFIGS; do run_config $c; done
    i=$((i + 1))
  done
} 2>&1 | tee "$OUT/run.log"

echo
node scripts/score.mjs "$OUT/run.log" > "$OUT/score.ansi"
cat "$OUT/score.ansi"
sed 's/\x1b\[[0-9;]*m//g' "$OUT/score.ansi" > "$OUT/score.txt"
rm -f "$OUT/score.ansi"
echo "results: $OUT"
