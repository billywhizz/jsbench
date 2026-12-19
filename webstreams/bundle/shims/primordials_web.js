// primordials for the webstreams bundle: Node's own (primordials.js), with PromiseResolve() and PromiseReject() also marking
// the promises they create as settled (promise_state.js). PromiseResolve(value) with an argument (per-chunk paths) is
// passed straight through.
const base = require('lo-shim:primordials.js')
const { settled } = require('lo-shim:promise_state.js')
const resolve = base.PromiseResolve
const reject = base.PromiseReject
function PromiseResolve (value) {
  if (arguments.length === 0) {
    const p = resolve()
    settled.add(p)
    return p
  }
  return resolve(value)
}
function PromiseReject (reason) {
  const p = reject(reason)
  settled.add(p)
  return p
}
const descriptors = Object.getOwnPropertyDescriptors(base)
descriptors.PromiseResolve = { value: PromiseResolve, enumerable: true }
descriptors.PromiseReject = { value: PromiseReject, enumerable: true }
module.exports = Object.freeze(Object.create(null, descriptors))
