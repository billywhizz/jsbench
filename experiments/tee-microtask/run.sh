#!/bin/sh
# tee microtask experiment: Node 26's Web Streams tee on lo, original vs patched (patch.sh), against bun, on the
# "tee + drain both" scenario only, interleaved. See README.md here. lo qm runs the patched bundle with queueMicrotask =
# lo.nextTick (V8's C++ EnqueueMicrotask API); lo qm-v8 runs it with --enable-queue-microtask, V8 15.9's experimental
# native queueMicrotask builtin (allocates the task in generated code, no C++), which the bundle's shim then prefers.
#
#   experiments/tee-microtask/run.sh [chunks] [rounds] [passes]        (defaults 200000 5 5)
#   docker run --rm --privileged --memory=4g --cpuset-cpus=2,3 -e HOST_NAME=$(hostname) \
#     -v "$PWD/results:/jsbench/results" --entrypoint experiments/tee-microtask/run.sh jsbench [chunks] [rounds] [passes]
#
# Writes results/<host>-<arch>/<date>-<time>-tee-microtask/: env.txt, run.log, summary.txt. CPUS pins (default none,
# as in the image); nice -20 where allowed; a cgroup memory limit outside containers (scripts/limit.sh).
cd "$(dirname "$0")/../.."
CHUNKS=${1:-200000} ROUNDS=${2:-5} PASSES=${3:-5}
LO_BIN=${LO_BIN:-bin/lo-webstreams} LO_QM_BIN=${LO_QM_BIN:-bin/lo-webstreams-qm}
BUN=${BUN:-bun} AOT=${AOT:-bin/bench-bun-aot}
CPUS=${CPUS-}
OUT=${OUT:-results/${HOST_NAME:-$(hostname)}-$(uname -m)/$(date +%Y-%m-%d-%H%M%S)-tee-microtask}
mkdir -p "$OUT"
PIN=""
if [ -n "$CPUS" ] && command -v taskset > /dev/null 2>&1; then PIN="taskset -c $CPUS"; fi
NICE_STATE="not applied (no CAP_SYS_NICE)"
if [ "$(nice -n -20 nice 2>/dev/null)" = "-20" ]; then PIN="nice -n -20 $PIN"; NICE_STATE="-20"; fi
CONFIGS="lo lo-qm lo-qm-v8 bun bun-aot"
export CHUNKS ROUNDS PASSES CONFIGS LO_BIN NICE_STATE CPUS BUN AOT
scripts/env.sh > "$OUT/env.txt" 2>&1
if [ ! -f /.dockerenv ] && [ -w /sys/fs/cgroup/cgroup.subtree_control ]; then
  MEM_MAX=${MEM_MAX:-1G} . scripts/limit.sh
else
  limited () { "$@"; }
fi
F='tee \+ drain both'
for b in "$LO_BIN" "$LO_QM_BIN" "$AOT"; do
  [ -x "$b" ] || { echo "missing $b (see experiments/tee-microtask/README.md)" >&2; exit 1; }
done
{
  echo "# experiments/tee-microtask/run.sh $CHUNKS $ROUNDS $PASSES; configs: $CONFIGS; pinned: ${CPUS:-no}; nice: $NICE_STATE"
  i=1
  while [ $i -le $PASSES ]; do
    echo "--- pass $i"
    limited $PIN "$LO_BIN" $CHUNKS $ROUNDS "$F"
    limited $PIN env BENCH_LABEL="lo qm" "$LO_QM_BIN" $CHUNKS $ROUNDS "$F"
    limited $PIN env BENCH_LABEL="lo qm-v8" "$LO_QM_BIN" --enable-queue-microtask $CHUNKS $ROUNDS "$F"
    limited $PIN "$BUN" webstreams/bench.mjs $CHUNKS $ROUNDS "$F"
    limited $PIN env BENCH_LABEL=bun-aot "$AOT" $CHUNKS $ROUNDS "$F"
    i=$((i + 1))
  done
} 2>&1 | tee "$OUT/run.log"
echo
node experiments/tee-microtask/summary.mjs "$OUT/run.log" | tee "$OUT/summary.txt"
echo "results: $OUT"
