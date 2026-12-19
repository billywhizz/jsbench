# sourced by the scratch/run*.sh benchmark scripts: run each benchmark process inside a cgroup v2 group with a memory
# limit, so a runaway benchmark is OOM-killed on its own instead of taking the machine down (8 GB, no swap; a web
# streams run did on 2026-12-19 and took Claude and openvscode-server with it).
#   MEM_MAX=2G (default) ... limited <command> [args]
# Enables the memory controller for child groups of /sys/fs/cgroup once (not persistent: / is initramfs) and uses
# /sys/fs/cgroup/bench. Without a writable cgroup2 it warns and runs the commands unlimited.
LIMIT_CG=/sys/fs/cgroup/bench
MEM_MAX=${MEM_MAX:-2G}
LIMIT_OK=0
if [ -w /sys/fs/cgroup/cgroup.subtree_control ]; then
  grep -qw memory /sys/fs/cgroup/cgroup.subtree_control || echo +memory > /sys/fs/cgroup/cgroup.subtree_control
  mkdir -p $LIMIT_CG && echo $MEM_MAX > $LIMIT_CG/memory.max && LIMIT_OK=1
fi
if [ $LIMIT_OK = 1 ]; then
  echo "# each benchmark process limited to $MEM_MAX ($LIMIT_CG/memory.max)" >&2
else
  echo "# warning: no cgroup memory limit available; benchmarks run unlimited" >&2
fi

# limited <command> [args]: run the command in the limited group (its children too); report an OOM kill
limited () {
  if [ $LIMIT_OK = 1 ]; then
    before=$(grep -w oom_kill $LIMIT_CG/memory.events | cut -d' ' -f2)
    sh -c 'echo $$ > '$LIMIT_CG'/cgroup.procs && exec "$@"' sh "$@"
    rc=$?
    after=$(grep -w oom_kill $LIMIT_CG/memory.events | cut -d' ' -f2)
    [ "$after" != "$before" ] && echo "# OOM-killed at the $MEM_MAX limit: $*" >&2
    return $rc
  fi
  "$@"
}
