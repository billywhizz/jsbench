// CPU and memory around a timed section, measured the same way on lo, node and bun:
// - CPU: getrusage(RUSAGE_SELF) user and system time, microsecond resolution (node and bun: process.cpuUsage(), which
//   is getrusage; lo: lo.core.getrusage), as a percentage of the wall time between start() and end(): 100 = one core
//   busy the whole time, more when GC or compiler threads run alongside
// - RSS: resident set size at end() (node and bun: process.memoryUsage().rss; lo: /proc/self/statm on Linux,
//   elsewhere what the runtime entry passes with use_rss()). On macOS all three report the physical footprint
//   (task_info(TASK_VM_INFO).phys_footprint): bun always, node with libuv >= 1.53.0, lo through common/lo_mem.js.
//
//   const m = measure.start()   ...   const { usr, sys, total, rss, elapsed } = m.end()
//
// No other side effects: nothing is added to globalThis.

// lo off Linux (macOS, Windows): the lo runtime entry passes a function here (use_rss): on macOS common/lo_mem.js
// footprint() (phys_footprint, as bun and libuv report), on Windows lo's lib/proc.js mem(). measure.js can't import
// them itself: this file also runs on node and bun. On Linux, lo keeps /proc/self/statm with the real page size
// (lib/proc.js assumes 4 KiB pages).
let lo_rss = null
export function use_rss (fn) { lo_rss = fn }

function lo_measure () {
  const { getrusage, RUSAGE_SELF, sysconf, _SC_PAGESIZE, open, pread, close, O_RDONLY } = lo.core
  const ru = lo.ptr(new BigInt64Array(18)) // struct rusage: ru_utime, ru_stime (2 x timeval), then 14 longs
  const page = sysconf(_SC_PAGESIZE)
  const buf = lo.ptr(new Uint8Array(256))
  const decoder = new TextDecoder()
  return {
    cpu () {
      getrusage(RUSAGE_SELF, ru.ptr)
      return {
        user: Number(ru[0]) * 1e6 + Number(ru[1]),
        system: Number(ru[2]) * 1e6 + Number(ru[3])
      }
    },
    rss () {
      if (lo.core.os !== 'linux') return lo_rss ? lo_rss() : 0
      const fd = open('/proc/self/statm', O_RDONLY)
      if (fd < 0) return 0
      const n = pread(fd, buf.ptr, buf.length, 0)
      close(fd)
      return n > 0 ? Number(decoder.decode(buf.subarray(0, n)).split(' ')[1]) * page : 0
    }
  }
}

function process_measure () {
  return {
    cpu: () => process.cpuUsage(),
    rss: () => process.memoryUsage().rss
  }
}

const probe = globalThis.lo ? lo_measure() : process_measure()

export const measure = {
  start () {
    const t0 = performance.now()
    const c0 = probe.cpu()
    return {
      end () {
        const elapsed = performance.now() - t0 // ms
        const c1 = probe.cpu()
        const pct = us => elapsed > 0 ? Math.round(us / 1000 / elapsed * 100) : 0
        const usr = pct(c1.user - c0.user)
        const sys = pct(c1.system - c0.system)
        return { usr, sys, total: usr + sys, rss: probe.rss(), elapsed }
      }
    }
  }
}
