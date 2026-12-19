// util for the webstreams bundle: inspect (the stream classes' custom inspect output) is Node's own internal/util/inspect,
// loaded on first use; every other member is a stub that throws when called (internal/errors reaches
// util.getSystemErrorName only for system errors)
const fallback = require('lo-shim:stub.js')('util')
const real = { inspect: (...args) => require('internal/util/inspect').inspect(...args) }
module.exports = new Proxy(real, {
  get: (target, key) => key in target || typeof key === 'symbol' ? target[key] : fallback[key]
})
