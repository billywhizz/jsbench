// lo only: memory for common/measure.js (use_rss) on macOS, counted the way bun and node count it there.
//
// footprint(): task_info(TASK_VM_INFO).phys_footprint, in bytes. That's what bun's process.memoryUsage().rss reports
// on macOS (bun src/jsc/bindings/BunProcess.cpp getRSS), and libuv's uv_resident_set_memory from 1.53.0 (node's
// memoryUsage().rss), and what Activity Monitor shows. lo's own lib/proc.js mem() reports TASK_BASIC_INFO
// resident_size instead: that counts clean file-backed pages (the executable's code) and pages freed with
// madvise(MADV_FREE_REUSABLE), and leaves out compressed memory, so it reads higher and never comes down.
//
// Layout from <mach/task_info.h> (#pragma pack(4)): phys_footprint is at byte 144 of struct task_vm_info, the last
// field of revision 1; TASK_VM_INFO_REV1_COUNT is 38 natural_t's, the count libuv asks for. TASK_VM_INFO is 22. lo's
// mach binding exports only the TASK_BASIC_INFO constants, so these are written out here.
//
// null off macOS: Linux keeps /proc/self/statm (common/measure.js); the runtime entries fall back to lib/proc.js mem().
const TASK_VM_INFO = 22
const TASK_VM_INFO_REV1_COUNT = 38
const PHYS_FOOTPRINT = 144 / 8 // index in a BigUint64Array

let footprint = null
if (lo.core.os === 'mac') {
  const { task_info, task_self, KERN_SUCCESS } = lo.load('mach').mach
  const info = lo.ptr(new BigUint64Array(TASK_VM_INFO_REV1_COUNT * 4 / 8))
  const count = lo.ptr(new Uint32Array(1))
  footprint = () => {
    count[0] = TASK_VM_INFO_REV1_COUNT
    if (task_info(task_self(), TASK_VM_INFO, info.ptr, count.ptr) !== KERN_SUCCESS) return 0
    return Number(info[PHYS_FOOTPRINT])
  }
}

export { footprint }
