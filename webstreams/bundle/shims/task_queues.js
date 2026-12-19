// internal/process/task_queues: Node's tick queue; on lo, the process.js queue and the engine's microtasks
const { nextTick } = require('lo-shim:process.js')
const enqueue = globalThis.queueMicrotask || (globalThis.lo && globalThis.lo.nextTick)
module.exports = {
  setupTaskQueue: () => ({ nextTick, runNextTicks () {} }),
  queueMicrotask: fn => enqueue(fn)
}
