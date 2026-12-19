// process for Node's lib files: nextTick is a queue drained in one microtask.
// globalThis.__lo_stream_next_tick (set only by test harnesses running Node's tests under node) substitutes the host's
// own nextTick, so ordering against the test's process.nextTick matches.
const enqueue = globalThis.queueMicrotask || (globalThis.lo && globalThis.lo.nextTick)
const queue = []
let scheduled = false
function drain () {
  for (let i = 0; i < queue.length; i += 2) {
    const fn = queue[i]
    const args = queue[i + 1]
    if (args === undefined) fn()
    else fn(...args)
  }
  queue.length = 0
  scheduled = false
}
const host_next_tick = globalThis.__lo_stream_next_tick
function nextTick (fn, ...args) {
  if (host_next_tick) return host_next_tick(fn, ...args)
  queue.push(fn, args.length ? args : undefined)
  if (!scheduled) {
    scheduled = true
    enqueue(drain)
  }
}
module.exports = {
  nextTick,
  env: {},
  argv: [],
  execArgv: [],
  version: 'v26.14.0',
  versions: {},
  platform: 'linux',
  noDeprecation: false,
  emitWarning () {},
  cwd: () => '/',
  on () {},
  once () {},
  emit () {}
}
