#!/bin/sh
# CPU profiles of "tee + drain both" with perf (cpu-clock, call graphs by frame pointer), one process at a time:
#   lo       bin/lo-webstreams-prof: Node 26's JavaScript Web Streams on V8, unstripped, --perf-basic-prof (V8 writes
#            /tmp/perf-<pid>.map, which names JIT code and builtins)
#   bun      bun-profile (bun's own symbol-carrying build of the release): bun's native C++ Web Streams
#   bun26    bun-profile running the same JavaScript bundle as lo: the engine on identical code
# For bun, JavaScriptCore writes a JITDump (BUN_JSC_useJITDump); perf inject skips it (JSC names it jit-<tid>-<pid>.dump),
# so jitdump2map.mjs turns it into /tmp/perf-<pid>.map. Reports are made here, while the maps exist.
#
#   experiments/tee-microtask/profile.sh [chunks] [rounds]          (defaults 200000 3)
#   docker run --rm --privileged --memory=4g --cpuset-cpus=2,3 -e HOST_NAME=$(hostname) \
#     -v "$PWD/results:/jsbench/results" jsbench-profile [chunks] [rounds]   (experiments/tee-microtask/Dockerfile.profile)
#
# Writes results/<host>-<arch>/<date>-<time>-tee-profile/: env.txt, timing.txt (each binary once without perf, profile
# builds next to the release ones), and per configuration <name>.log (its output under perf), <name>-threads.txt
# (samples per thread and binary), <name>-self.txt (top functions by self time), <name>-children.txt (top functions
# including callees). PERF, BUN_PROFILE, BUN, LO_BIN, LO_PROF_BIN override the binaries; CPUS pins (default none);
# KEEP=1 keeps the perf.data files and maps in the output directory's work/ (large).
cd "$(dirname "$0")/../.."
CHUNKS=${1:-200000} ROUNDS=${2:-3}
PERF=${PERF:-perf} BUN_PROFILE=${BUN_PROFILE:-/opt/bun-profile/bun-profile} BUN=${BUN:-bun}
LO_BIN=${LO_BIN:-bin/lo-webstreams} LO_PROF_BIN=${LO_PROF_BIN:-bin/lo-webstreams-prof}
CPUS=${CPUS-}
OUT=${OUT:-results/${HOST_NAME:-$(hostname)}-$(uname -m)/$(date +%Y-%m-%d-%H%M%S)-tee-profile}
W=$OUT/work
mkdir -p "$W"
F='tee \+ drain both'
for b in "$LO_BIN" "$LO_PROF_BIN" "$BUN_PROFILE"; do
  [ -x "$b" ] || { echo "missing $b (see experiments/tee-microtask/README.md)" >&2; exit 1; }
done
"$PERF" --version > /dev/null 2>&1 || { echo "no perf ($PERF)" >&2; exit 1; }
PIN=""
if [ -n "$CPUS" ] && command -v taskset > /dev/null 2>&1; then PIN="taskset -c $CPUS"; fi
NICE_STATE="not applied (no CAP_SYS_NICE)"
if [ "$(nice -n -20 nice 2>/dev/null)" = "-20" ]; then PIN="nice -n -20 $PIN"; NICE_STATE="-20"; fi
CONFIGS="lo bun bun26 (perf)"
export CHUNKS ROUNDS CONFIGS LO_BIN NICE_STATE CPUS BUN
PASSES=1 scripts/env.sh > "$OUT/env.txt" 2>&1
{ echo "perf: $("$PERF" --version)"; echo "bun-profile: $("$BUN_PROFILE" --revision)"; } >> "$OUT/env.txt"

maps_before=$(ls /tmp/perf-*.map 2>/dev/null) # lo-webstreams-prof writes a map even without perf
echo "--- timing without perf (one run each; profile builds next to the release binaries)" | tee "$OUT/timing.txt"
{
  $PIN "$LO_BIN" $CHUNKS $ROUNDS "$F"
  BENCH_LABEL=lo-prof $PIN "$LO_PROF_BIN" $CHUNKS $ROUNDS "$F"
  command -v "$BUN" > /dev/null 2>&1 && $PIN "$BUN" webstreams/bench.mjs $CHUNKS $ROUNDS "$F"
  BENCH_LABEL=bun-profile $PIN "$BUN_PROFILE" webstreams/bench.mjs $CHUNKS $ROUNDS "$F"
} 2>&1 | tee -a "$OUT/timing.txt"

# report <name> <perf.data>: the three text reports
report () {
  "$PERF" report -i "$2" --no-children -g none --sort comm,dso --percent-limit 0.5 2>/dev/null \
    | grep -E '^ +[0-9.]+%' > "$OUT/$1-threads.txt"
  "$PERF" report -i "$2" --no-children -g none --sort dso,sym 2>/dev/null \
    | grep -E '^ +[0-9.]+%' | head -100 > "$OUT/$1-self.txt"
  "$PERF" report -i "$2" --children -g none --sort sym 2>/dev/null \
    | grep -E '^ +[0-9.]+%' | head -80 > "$OUT/$1-children.txt"
  echo "--- $1: top 15 by self time ($OUT/$1-self.txt)"
  head -15 "$OUT/$1-self.txt" | cut -c1-160
}

# profile <name> <jitdump: 0|1> <command...>
profile () {
  name=$1 jd=$2; shift 2
  data=$W/$name.data
  if [ "$jd" = 1 ]; then
    mkdir -p "$W/jitdump-$name"
    env BUN_JSC_useJITDump=1 BUN_JSC_jitDumpDirectory="$W/jitdump-$name" \
      "$PERF" record -q -k 1 -e cpu-clock -F 4000 -g -o "$data" -- $PIN "$@" > "$OUT/$name.log" 2>&1
    dump=$(ls "$W/jitdump-$name"/jit-*.dump 2>/dev/null | head -1)
    if [ -n "$dump" ]; then
      pid=$(basename "$dump" .dump | sed 's/.*-//')
      node experiments/tee-microtask/jitdump2map.mjs "$dump" "$pid" >> "$OUT/$name.log"
    else
      echo "no JITDump written: JIT code stays unnamed" >> "$OUT/$name.log"
    fi
  else
    "$PERF" record -q -e cpu-clock -F 4000 -g -o "$data" -- $PIN "$@" > "$OUT/$name.log" 2>&1
  fi
  cat "$OUT/$name.log"
  report "$name" "$data"
}

profile lo 0 "$LO_PROF_BIN" $CHUNKS $ROUNDS "$F"
profile bun 1 "$BUN_PROFILE" webstreams/bench.mjs $CHUNKS $ROUNDS "$F"
profile bun26 1 env WEBSTREAMS_IMPL=node BENCH_LABEL=bun26 "$BUN_PROFILE" webstreams/bench.mjs $CHUNKS $ROUNDS "$F"

# the perf maps this run created (in /tmp, by pid); keep them with the data only when asked
maps=""
for m in /tmp/perf-*.map; do
  [ -f "$m" ] || continue
  case " $(echo $maps_before) " in *" $m "*) ;; *) maps="$maps $m" ;; esac
done
if [ "${KEEP:-0}" = 1 ]; then
  [ -n "$maps" ] && cp $maps "$W/"
else
  rm -f "$W"/*.data; rm -rf "$W"/jitdump-*; rmdir "$W" 2>/dev/null
fi
[ -n "$maps" ] && rm -f $maps
echo "results: $OUT"
