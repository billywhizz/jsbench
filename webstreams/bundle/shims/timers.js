// timers: the runtime's global timer functions (main.js's loop on lo)
module.exports = {
  setTimeout: (...a) => globalThis.setTimeout(...a),
  clearTimeout: t => globalThis.clearTimeout(t),
  setInterval: (...a) => globalThis.setInterval(...a),
  clearInterval: t => globalThis.clearInterval(t),
  setImmediate: (...a) => globalThis.setImmediate(...a),
  clearImmediate () {}
}
