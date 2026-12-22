#!/bin/sh
# the environment record of a run (scripts/run.sh writes it to env.txt): machine, kernel, virtualisation, CPU tuning,
# runtime versions and the run's settings. Every value it can't read prints as "?".
v () { "$@" 2>/dev/null || echo "?"; }
first () { for f in "$@"; do [ -r "$f" ] && { cat "$f"; return; }; done; echo "?"; }
echo "date: $(date -u +%Y-%m-%dT%H:%M:%SZ)"
echo "host: $(hostname)"
echo "kernel: $(uname -srvm)"
if [ -r /proc/cpuinfo ]; then
  echo "cpu: $(grep -m1 -E '^(model name|Hardware|CPU part)' /proc/cpuinfo | cut -d: -f2- | sed 's/^ //')"
  echo "cpus online: $(v nproc)"
echo "host cpu: ${HOST_CPU:-?} (HOST_CPU from the host; arm64 /proc/cpuinfo has no model name)"
  echo "memory: $(grep -m1 MemTotal /proc/meminfo | awk '{print int($2 / 1024)" MiB"}')"
else
  echo "cpu: $(v sysctl -n machdep.cpu.brand_string)"
  echo "cpus online: $(v sysctl -n hw.ncpu)"
  echo "memory: $(sysctl -n hw.memsize 2>/dev/null | awk '{print int($1 / 1048576)" MiB"}')"
fi
echo "governor: $(first /sys/devices/system/cpu/cpu0/cpufreq/scaling_governor)"
echo "smt: $(first /sys/devices/system/cpu/smt/control)"
echo "turbo/boost: no_turbo=$(first /sys/devices/system/cpu/intel_pstate/no_turbo) boost=$(first /sys/devices/system/cpu/cpufreq/boost)"
virt=""
[ -f /.dockerenv ] && virt="$virt docker-container"
grep -qi microsoft /proc/version 2>/dev/null && virt="$virt WSL2"
grep -q hypervisor /proc/cpuinfo 2>/dev/null && virt="$virt hypervisor(VM)"
uname -r | grep -q linuxkit && virt="$virt Docker-Desktop-VM(linuxkit)"
echo "virtualisation:${virt:- none detected (bare metal?)}"
echo "cgroup memory.max: $(first /sys/fs/cgroup/memory.max)"
echo "node: $(v ${NODE:-node} -p 'process.version + " v8 " + process.versions.v8')"
echo "bun: $(v ${BUN:-bun} --revision)"
echo "lo runtime: $(v ${LO_BIN:-bin/lo-webstreams} --version)"
echo "MIMALLOC_SO: ${MIMALLOC_SO:-unset}"
echo "MIMALLOC_DYLIB: ${MIMALLOC_DYLIB:-unset}"
echo "BUN_MALLOC_SO: ${BUN_MALLOC_SO:-unset}"
echo "lo+bm runtime: $(v ${LO_BM_BIN:-bin/lo-webstreams-bm} --version)"
command -v apk > /dev/null 2>&1 && echo "apk mimalloc2: $(apk info -v mimalloc2 2>/dev/null | head -1)"
echo "seccomp: $(grep -m1 "^Seccomp:" /proc/self/status 2>/dev/null | awk '{print ($2 == 0 ? "off" : ($2 == 2 ? "filtered" : $2))}' || echo ?)"
echo "nice: ${NICE_STATE:-?}"
echo "settings: chunks=${CHUNKS:-?} rounds=${ROUNDS:-?} passes=${PASSES:-?} cpus=${CPUS:-none} configs=${CONFIGS:-?}"
