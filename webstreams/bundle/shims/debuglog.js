// internal/util/debuglog: NODE_DEBUG logging is off on lo; debuglog() returns a no-op logger
function noop () {}
noop.enabled = false
module.exports = {
  debuglog: () => noop,
  debugWithTimer: () => noop,
  initializeDebugEnv () {}
}
