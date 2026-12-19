// internalBinding(name) for Node's lib files on lo: JS versions of the members the stream code reaches, with every
// other member a stub that throws when called
const stub = require('lo-shim:stub.js')
const TypedArray = Object.getPrototypeOf(Uint8Array)
const tag = v => Object.prototype.toString.call(v)
const getTypedArrayTag = Object.getOwnPropertyDescriptor(TypedArray.prototype, Symbol.toStringTag).get

const bindings = {
  types: {
    isUint8Array: v => v instanceof Uint8Array,
    isArrayBufferView: v => ArrayBuffer.isView(v),
    isTypedArray: v => ArrayBuffer.isView(v) && !(v instanceof DataView),
    isDataView: v => v instanceof DataView,
    isArrayBuffer: v => v instanceof ArrayBuffer,
    isSharedArrayBuffer: v => typeof SharedArrayBuffer !== 'undefined' && v instanceof SharedArrayBuffer,
    isAnyArrayBuffer: v => v instanceof ArrayBuffer || (typeof SharedArrayBuffer !== 'undefined' && v instanceof SharedArrayBuffer),
    isPromise: v => v instanceof Promise,
    isMap: v => v instanceof Map,
    isSet: v => v instanceof Set,
    isWeakMap: v => v instanceof WeakMap,
    isWeakSet: v => v instanceof WeakSet,
    isDate: v => v instanceof Date,
    isRegExp: v => v instanceof RegExp,
    isNativeError: v => v instanceof Error,
    isAsyncFunction: v => typeof v === 'function' && tag(v) === '[object AsyncFunction]',
    isGeneratorFunction: v => typeof v === 'function' && /GeneratorFunction\]$/.test(tag(v)),
    isGeneratorObject: v => tag(v) === '[object Generator]',
    isMapIterator: v => tag(v) === '[object Map Iterator]',
    isSetIterator: v => tag(v) === '[object Set Iterator]',
    isBoxedPrimitive: v => v instanceof Number || v instanceof String || v instanceof Boolean ||
      v instanceof BigInt || v instanceof Symbol,
    isNumberObject: v => v instanceof Number,
    isStringObject: v => v instanceof String,
    isBooleanObject: v => v instanceof Boolean,
    isBigIntObject: v => typeof v === 'object' && v instanceof BigInt,
    isSymbolObject: v => typeof v === 'object' && v instanceof Symbol,
    isArgumentsObject: v => tag(v) === '[object Arguments]',
    isModuleNamespaceObject: v => tag(v) === '[object Module]',
    isProxy: () => false,
    isExternal: () => false,
    isKeyObject: () => false,
    isCryptoKey: () => false
  },
  util: {
    constants: { kPending: 0, kFulfilled: 1, kRejected: 2, kExiting: 0, kExitCode: 1, kHasExitCode: 2,
      ALL_PROPERTIES: 0, ONLY_ENUMERABLE: 2, kSkipSymbols: 16 },
    privateSymbols: new Proxy({}, { get: (t, k) => t[k] || (t[k] = Symbol(String(k))) }),
    getOwnNonIndexProperties: (obj, filter) => Object.getOwnPropertyNames(obj).filter(k => !/^\d+$/.test(k)),
    getConstructorName: v => (v && v.constructor && v.constructor.name) || '',
    getProxyDetails: () => undefined,
    previewEntries: v => [],
    // settled only when promise_state.js saw it settle (primordials_web.js' PromiseResolve()/PromiseReject())
    getPromiseDetails: p => require('lo-shim:promise_state.js').getPromiseDetails(p),
    isInsideNodeModules: () => false,
    defineLazyProperties: (...args) => require('lo-shim:lazy.js')(...args),
    shouldAbortOnUncaughtToggle: [0],
    guessHandleType: () => 'UNKNOWN',
    sleep () {},
    WeakReference: class WeakReference { constructor (v) { this.ref = new WeakRef(v) } get () { return this.ref.deref() } incRef () {} decRef () {} }
  },
  constants: { os: { signals: {}, errno: {}, priority: {} }, fs: {}, crypto: {}, zlib: {}, trace: {} },
  errors: { exitCodes: { kNoFailure: 0, kGenericUserError: 1 }, setPrepareStackTraceCallback () {},
    noSideEffectsToString: v => String(v), triggerUncaughtException (err) { throw err } },
  uv: { errname: n => `E${-n}`, getErrorMap: () => new Map(), getErrorMessage: n => `error ${n}` },
  os: { getHostname: () => 'localhost' },
  // copyArrayBuffer(destination, destinationOffset, source, sourceOffset, bytes) (Node: a memcpy in C++)
  buffer: {
    copyArrayBuffer (dst, dst_off, src, src_off, n) {
      new Uint8Array(dst, dst_off, n).set(new Uint8Array(src, src_off, n))
    }
  },
  // V8's continuation-preserved embedder data, where Node keeps the AsyncContextFrame: never set on lo
  async_context_frame: {
    getContinuationPreservedEmbedderData () {},
    setContinuationPreservedEmbedderData () {}
  },
  messaging: { get DOMException () { return require('lo-shim:domexception.js').DOMException } },
  symbols: new Proxy({}, { get: (t, k) => t[k] || (t[k] = Symbol(String(k))) }),
  // Node's enum encoding order (src/node.h): ASCII, UTF8, BASE64, UCS2, LATIN1, HEX, BUFFER, BASE64URL
  string_decoder: { encodings: ['ascii', 'utf8', 'base64', 'utf16le', 'latin1', 'hex', 'buffer', 'base64url'] },
  config: { hasIntl: false, noBrowserGlobals: false, bits: 64, hasInspector: false }
}

const cache = {}
module.exports = function internalBinding (name) {
  if (cache[name]) return cache[name]
  const fallback = stub(`internalBinding('${name}')`)
  const real = bindings[name] || {}
  cache[name] = new Proxy(real, {
    get (target, key) {
      if (key in target) return target[key]
      if (typeof key === 'symbol') return undefined
      return fallback[key]
    }
  })
  return cache[name]
}
