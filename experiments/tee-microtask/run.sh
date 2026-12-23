#!/bin/sh
# experiment runs on lo variants of Node 26's Web Streams bundle (patch.sh) against lo and bun, interleaved. See
# README.md here. Configurations (CONFIGS, space separated):
#   lo        bin/lo-webstreams: the original bundle
#   lo-pwr    bin/lo-webstreams-qm, WEBSTREAMS_VARIANT=pwr: the PromiseWithResolvers primordial as JavaScript instead of
#             V8's builtin (which calls into C++ on every call to bump a use counter)
#   lo-qm     WEBSTREAMS_VARIANT=qm: tee's chunk-steps microtask via queueMicrotask = lo.nextTick (V8's C++ API)
#   lo-qm-v8  the same with --enable-queue-microtask: V8 15.9's experimental native queueMicrotask builtin
#   lo-v8p    LO_V8P_BIN: the lo runtime built against a patched V8 (mac-native.mjs: the use-counter patch), label
#             "lo v8p"; compare with lo built against the same V8 without it (LO_BIN)
#   node26    node running the same bundle as lo (WEBSTREAMS_IMPL=node): label "node+mi node26" with MIMALLOC_SO preloaded
#             on Linux (the Docker image, as in scripts/run.sh), else "node node26" (system allocator, e.g. macOS)
#   bun bun-aot  bun's native Web Streams, JIT and bin/bench-bun-aot
#   bun-m1    bun with BUN_JSC_numberOfGCMarkers=1: no parallel GC marking helpers (JSC sizes that pool by cores;
#             on a 16-core M3 Max its fan-out cost bun 4x on bytes: BYOB), label "bun m1"
#   node26-t1 node26 with --v8-pool-size=1: one V8 worker thread instead of node's default 4 (lo's runtime config uses
#             2), label "node node26 t1" ("node+mi node26 t1" on Linux with MIMALLOC_SO)
#   lo-mi node26-mi  macOS only: lo (LO_BIN) and node26 with MIMALLOC_DYLIB (a libmimalloc.dylib built with malloc
#             override, MI_OSX_ZONE and MI_OSX_INTERPOSE) inserted by DYLD_INSERT_LIBRARIES, labels "lo+mi" and
#             "node+mi node26"; compare with lo and node26 on macOS's malloc. Before the run each is started once with
#             MIMALLOC_VERBOSE=1 to check mimalloc really loads (macOS ignores DYLD_* for binaries under the hardened
#             runtime that don't allow it); a configuration where it doesn't is left out, with a message.
#
#   experiments/tee-microtask/run.sh [chunks] [rounds] [passes]        (defaults 200000 5 5)
#   docker run --rm --privileged --memory=4g --cpuset-cpus=2,3 -e HOST_NAME=$(hostname) \
#     -v "$PWD/results:/jsbench/results" --entrypoint experiments/tee-microtask/run.sh jsbench [chunks] [rounds] [passes]
#
# CONFIGS (default "lo lo-pwr node26 bun bun-aot"), SCENARIO (a regex over scenario names, default all; e.g. 'tee'), CPUS
# (pinning, default none). Writes results/<host>-<arch>/<date>-<time>-tee-microtask/: env.txt, run.log, summary.txt.
# nice -20 where allowed; a cgroup memory limit outside containers (scripts/limit.sh).
cd "$(dirname "$0")/../.."
CHUNKS=${1:-200000} ROUNDS=${2:-5} PASSES=${3:-5}
LO_BIN=${LO_BIN:-bin/lo-webstreams} LO_QM_BIN=${LO_QM_BIN:-bin/lo-webstreams-qm} LO_V8P_BIN=${LO_V8P_BIN:-}
BUN=${BUN:-bun} AOT=${AOT:-bin/bench-bun-aot} NODE=${NODE:-node} MIMALLOC_SO=${MIMALLOC_SO:-} MIMALLOC_DYLIB=${MIMALLOC_DYLIB:-}
CONFIGS=${CONFIGS:-"lo lo-pwr node26 bun bun-aot"}
SCENARIO=${SCENARIO:-.}
CPUS=${CPUS-}
OUT=${OUT:-results/${HOST_NAME:-$(hostname)}-$(uname -m)/$(date +%Y-%m-%d-%H%M%S)-tee-microtask}
mkdir -p "$OUT"
PIN=""
if [ -n "$CPUS" ] && command -v taskset > /dev/null 2>&1; then PIN="taskset -c $CPUS"; fi
NICE_STATE="not applied (no CAP_SYS_NICE)"
if [ "$(nice -n -20 nice 2>/dev/null)" = "-20" ]; then PIN="nice -n -20 $PIN"; NICE_STATE="-20"; fi
export CHUNKS ROUNDS PASSES CONFIGS LO_BIN NICE_STATE CPUS BUN AOT NODE MIMALLOC_SO MIMALLOC_DYLIB
scripts/env.sh > "$OUT/env.txt" 2>&1
if [ ! -f /.dockerenv ] && [ -w /sys/fs/cgroup/cgroup.subtree_control ]; then
  MEM_MAX=${MEM_MAX:-1G} . scripts/limit.sh
else
  limited () { "$@"; }
fi
# check only the binaries the chosen configurations use
for c in $CONFIGS; do
  case $c in
    lo|lo-mi) b=$LO_BIN ;; lo-pwr|lo-qm|lo-qm-v8) b=$LO_QM_BIN ;; lo-v8p) b=$LO_V8P_BIN ;; bun-aot) b=$AOT ;; *) continue ;;
  esac
  [ -n "$b" ] && [ -x "$b" ] || { echo "missing binary for $c: '$b' (see experiments/tee-microtask/README.md)" >&2; exit 1; }
done
case " $CONFIGS " in *" bun "*|*" bun-m1 "*) command -v "$BUN" > /dev/null 2>&1 || { echo "no $BUN on PATH" >&2; exit 1; } ;; esac
case " $CONFIGS " in *" node26 "*|*" node26-mi "*|*" node26-t1 "*) command -v "$NODE" > /dev/null 2>&1 || { echo "no $NODE on PATH" >&2; exit 1; } ;; esac
# lo-mi, node26-mi: macOS, a dylib, and mimalloc actually loaded (it prints "mimalloc: ..." lines with MIMALLOC_VERBOSE=1);
# env must be the last hop before the binary: macOS strips DYLD_* when it starts a system-protected one like /usr/bin/env
mi_loads () { env DYLD_INSERT_LIBRARIES="$MIMALLOC_DYLIB" MIMALLOC_VERBOSE=1 "$@" 2>&1 | grep -q '^mimalloc: '; }
case " $CONFIGS " in *" lo-mi "*|*" node26-mi "*)
  [ "$(uname -s)" = Darwin ] || { echo "lo-mi, node26-mi: macOS only (on Linux, lo links mimalloc at build time and node26 preloads MIMALLOC_SO)" >&2; exit 1; }
  [ -f "$MIMALLOC_DYLIB" ] || { echo "lo-mi, node26-mi: MIMALLOC_DYLIB '$MIMALLOC_DYLIB' is not a file" >&2; exit 1; }
  keep=""
  for c in $CONFIGS; do
    case $c in
      lo-mi) mi_loads "$LO_BIN" --version || { echo "lo-mi left out: mimalloc doesn't load into $LO_BIN" >&2; continue; } ;;
      node26-mi) mi_loads "$NODE" -e 0 || { echo "node26-mi left out: mimalloc doesn't load into $NODE (hardened runtime?)" >&2; continue; } ;;
    esac
    keep="$keep $c"
  done
  CONFIGS=${keep# } ;;
esac

run_config () {
  case $1 in
    lo) limited $PIN "$LO_BIN" $CHUNKS $ROUNDS "$SCENARIO" ;;
    lo-pwr) limited $PIN env WEBSTREAMS_VARIANT=pwr BENCH_LABEL="lo pwr" "$LO_QM_BIN" $CHUNKS $ROUNDS "$SCENARIO" ;;
    lo-qm) limited $PIN env WEBSTREAMS_VARIANT=qm BENCH_LABEL="lo qm" "$LO_QM_BIN" $CHUNKS $ROUNDS "$SCENARIO" ;;
    lo-qm-v8) limited $PIN env WEBSTREAMS_VARIANT=qm BENCH_LABEL="lo qm-v8" "$LO_QM_BIN" --enable-queue-microtask \
      $CHUNKS $ROUNDS "$SCENARIO" ;;
    lo-v8p) limited $PIN env BENCH_LABEL="lo v8p" "$LO_V8P_BIN" $CHUNKS $ROUNDS "$SCENARIO" ;;
    node26)
      if [ "$(uname -s)" = Linux ] && [ -n "$MIMALLOC_SO" ] && [ -f "$MIMALLOC_SO" ]; then
        limited $PIN env LD_PRELOAD="$MIMALLOC_SO" WEBSTREAMS_IMPL=node BENCH_LABEL="node+mi node26" \
          "$NODE" --expose-gc webstreams/bench.mjs $CHUNKS $ROUNDS "$SCENARIO"
      else
        limited $PIN env WEBSTREAMS_IMPL=node BENCH_LABEL="node node26" "$NODE" --expose-gc webstreams/bench.mjs $CHUNKS $ROUNDS "$SCENARIO"
      fi ;;
    lo-mi) limited $PIN env DYLD_INSERT_LIBRARIES="$MIMALLOC_DYLIB" BENCH_LABEL="lo+mi" "$LO_BIN" $CHUNKS $ROUNDS "$SCENARIO" ;;
    node26-mi) limited $PIN env DYLD_INSERT_LIBRARIES="$MIMALLOC_DYLIB" WEBSTREAMS_IMPL=node BENCH_LABEL="node+mi node26" \
      "$NODE" --expose-gc webstreams/bench.mjs $CHUNKS $ROUNDS "$SCENARIO" ;;
    node26-t1)
      if [ "$(uname -s)" = Linux ] && [ -n "$MIMALLOC_SO" ] && [ -f "$MIMALLOC_SO" ]; then
        limited $PIN env LD_PRELOAD="$MIMALLOC_SO" WEBSTREAMS_IMPL=node BENCH_LABEL="node+mi node26 t1" \
          "$NODE" --expose-gc --v8-pool-size=1 webstreams/bench.mjs $CHUNKS $ROUNDS "$SCENARIO"
      else
        limited $PIN env WEBSTREAMS_IMPL=node BENCH_LABEL="node node26 t1" "$NODE" --expose-gc --v8-pool-size=1 \
          webstreams/bench.mjs $CHUNKS $ROUNDS "$SCENARIO"
      fi ;;
    bun-m1) limited $PIN env BUN_JSC_numberOfGCMarkers=1 BENCH_LABEL="bun m1" "$BUN" webstreams/bench.mjs $CHUNKS $ROUNDS "$SCENARIO" ;;
    bun) limited $PIN "$BUN" webstreams/bench.mjs $CHUNKS $ROUNDS "$SCENARIO" ;;
    bun-aot) limited $PIN env BENCH_LABEL=bun-aot "$AOT" $CHUNKS $ROUNDS "$SCENARIO" ;;
    *) echo "# unknown configuration $1" ;;
  esac
}

{
  echo "# experiments/tee-microtask/run.sh $CHUNKS $ROUNDS $PASSES; configs: $CONFIGS; scenarios: $SCENARIO; pinned: ${CPUS:-no}; nice: $NICE_STATE"
  i=1
  while [ $i -le $PASSES ]; do
    echo "--- pass $i"
    for c in $CONFIGS; do run_config $c; done
    i=$((i + 1))
  done
} 2>&1 | tee "$OUT/run.log"
echo
node experiments/tee-microtask/summary.mjs "$OUT/run.log" | tee "$OUT/summary.txt"
echo "results: $OUT"
