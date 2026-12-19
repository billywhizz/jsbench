// entry of the webstreams bundle: Node's stream/web exports, plus Node's own AbortController, AbortSignal and DOMException
// from the same bundle (pipeTo's { signal } must be this bundle's AbortSignal: it checks Node's internal brand, and lo
// has no global AbortController)
const { AbortController, AbortSignal } = require('internal/abort_controller')
const { DOMException } = require('lo-shim:domexception.js')
module.exports = { ...require('stream/web'), AbortController, AbortSignal, DOMException }
