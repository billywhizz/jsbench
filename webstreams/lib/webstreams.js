// generated: Node v26.14.0 lib/stream/web.js (Web Streams) bundled by webstreams/bundle/bundle.mjs; do not edit.
// Node's code is under Node's MIT licence: see webstreams/lib/NOTICE.md
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __hasOwnProp = Object.prototype.hasOwnProperty;
function __accessProp(key) {
  return this[key];
}
var __toCommonJS = (from) => {
  var entry = (__moduleCache ??= new WeakMap).get(from), desc;
  if (entry)
    return entry;
  entry = __defProp({}, "__esModule", { value: true });
  if (from && typeof from === "object" || typeof from === "function") {
    for (var key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(entry, key))
        __defProp(entry, key, {
          get: __accessProp.bind(from, key),
          enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
        });
  }
  __moduleCache.set(from, entry);
  return entry;
};
var __moduleCache;
var __commonJS = (cb, mod) => () => (mod || cb((mod = { exports: {} }).exports, mod), mod.exports);
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, {
      get: all[name],
      enumerable: true,
      configurable: true
    });
};
var __esm = (fn, res, err) => () => {
  if (fn)
    try {
      res = fn(fn = 0);
    } catch (e) {
      err = [e];
    }
  if (err)
    throw err[0];
  return res;
};
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined")
    return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});

// webstreams/bundle/shims/primordials.js
var require_primordials = __commonJS(function(exports, module) {
  var primordials = {};
  var {
    defineProperty: ReflectDefineProperty,
    getOwnPropertyDescriptor: ReflectGetOwnPropertyDescriptor,
    ownKeys: ReflectOwnKeys
  } = Reflect;
  var { apply, bind, call } = Function.prototype;
  var uncurryThis = bind.bind(call);
  primordials.uncurryThis = uncurryThis;
  var applyBind = bind.bind(apply);
  primordials.applyBind = applyBind;
  var varargsMethods = [
    "ArrayOf",
    "ArrayPrototypePush",
    "ArrayPrototypeUnshift",
    "MathHypot",
    "MathMax",
    "MathMin",
    "StringFromCharCode",
    "StringFromCodePoint",
    "StringPrototypeConcat",
    "TypedArrayOf"
  ];
  function getNewKey(key) {
    return typeof key === "symbol" ? `Symbol${key.description[7].toUpperCase()}${key.description.slice(8)}` : `${key[0].toUpperCase()}${key.slice(1)}`;
  }
  function copyAccessor(dest, prefix, key, { enumerable, get, set }) {
    ReflectDefineProperty(dest, `${prefix}Get${key}`, {
      __proto__: null,
      value: uncurryThis(get),
      enumerable
    });
    if (set !== undefined) {
      ReflectDefineProperty(dest, `${prefix}Set${key}`, {
        __proto__: null,
        value: uncurryThis(set),
        enumerable
      });
    }
  }
  function copyPropsRenamed(src, dest, prefix) {
    for (const key of ReflectOwnKeys(src)) {
      const newKey = getNewKey(key);
      const desc = ReflectGetOwnPropertyDescriptor(src, key);
      if ("get" in desc) {
        copyAccessor(dest, prefix, newKey, desc);
      } else {
        const name = `${prefix}${newKey}`;
        ReflectDefineProperty(dest, name, { __proto__: null, ...desc });
        if (varargsMethods.includes(name)) {
          ReflectDefineProperty(dest, `${name}Apply`, {
            __proto__: null,
            value: applyBind(desc.value, src)
          });
        }
      }
    }
  }
  function copyPropsRenamedBound(src, dest, prefix) {
    for (const key of ReflectOwnKeys(src)) {
      const newKey = getNewKey(key);
      const desc = ReflectGetOwnPropertyDescriptor(src, key);
      if ("get" in desc) {
        copyAccessor(dest, prefix, newKey, desc);
      } else {
        const { value } = desc;
        if (typeof value === "function") {
          desc.value = value.bind(src);
        }
        const name = `${prefix}${newKey}`;
        ReflectDefineProperty(dest, name, { __proto__: null, ...desc });
        if (varargsMethods.includes(name)) {
          ReflectDefineProperty(dest, `${name}Apply`, {
            __proto__: null,
            value: applyBind(value, src)
          });
        }
      }
    }
  }
  function copyPrototype(src, dest, prefix) {
    for (const key of ReflectOwnKeys(src)) {
      const newKey = getNewKey(key);
      const desc = ReflectGetOwnPropertyDescriptor(src, key);
      if ("get" in desc) {
        copyAccessor(dest, prefix, newKey, desc);
      } else {
        const { value } = desc;
        if (typeof value === "function") {
          desc.value = uncurryThis(value);
        }
        const name = `${prefix}${newKey}`;
        ReflectDefineProperty(dest, name, { __proto__: null, ...desc });
        if (varargsMethods.includes(name)) {
          ReflectDefineProperty(dest, `${name}Apply`, {
            __proto__: null,
            value: applyBind(value)
          });
        }
      }
    }
  }
  [
    "Proxy",
    "globalThis"
  ].forEach((name) => {
    primordials[name] = globalThis[name];
  });
  [
    decodeURI,
    decodeURIComponent,
    encodeURI,
    encodeURIComponent
  ].forEach((fn) => {
    primordials[fn.name] = fn;
  });
  [
    escape,
    eval,
    unescape
  ].forEach((fn) => {
    primordials[fn.name] = fn;
  });
  [
    "Atomics",
    "JSON",
    "Math",
    "Proxy",
    "Reflect"
  ].forEach((name) => {
    copyPropsRenamed(globalThis[name], primordials, name);
  });
  [
    "AggregateError",
    "Array",
    "ArrayBuffer",
    "BigInt",
    "BigInt64Array",
    "BigUint64Array",
    "Boolean",
    "DataView",
    "Date",
    "Error",
    "EvalError",
    "FinalizationRegistry",
    "Float16Array",
    "Float32Array",
    "Float64Array",
    "Function",
    "Int16Array",
    "Int32Array",
    "Int8Array",
    "Iterator",
    "Map",
    "Number",
    "Object",
    "RangeError",
    "ReferenceError",
    "RegExp",
    "Set",
    "String",
    "Symbol",
    "SyntaxError",
    "TypeError",
    "URIError",
    "Uint16Array",
    "Uint32Array",
    "Uint8Array",
    "Uint8ClampedArray",
    "WeakMap",
    "WeakRef",
    "WeakSet"
  ].forEach((name) => {
    const original = globalThis[name];
    primordials[name] = original;
    copyPropsRenamed(original, primordials, name);
    copyPrototype(original.prototype, primordials, `${name}Prototype`);
  });
  [
    "Promise"
  ].forEach((name) => {
    const original = globalThis[name];
    primordials[name] = original;
    copyPropsRenamedBound(original, primordials, name);
    copyPrototype(original.prototype, primordials, `${name}Prototype`);
  });
  [
    { name: "TypedArray", original: Reflect.getPrototypeOf(Uint8Array) }
  ].forEach(({ name, original }) => {
    primordials[name] = original;
    copyPrototype(original, primordials, name);
    copyPrototype(original.prototype, primordials, `${name}Prototype`);
  });
  [
    {
      name: "ArrayIteratorPrototype",
      original: Reflect.getPrototypeOf(Array.prototype[Symbol.iterator]())
    },
    {
      name: "AsyncFunctionPrototype",
      original: Reflect.getPrototypeOf(async function() {})
    },
    {
      name: "AsyncGeneratorFunctionPrototype",
      original: Reflect.getPrototypeOf(async function* () {})
    },
    {
      name: "AsyncIteratorPrototype",
      original: Reflect.getPrototypeOf(Reflect.getPrototypeOf(async function* () {}).prototype)
    },
    {
      name: "GeneratorFunctionPrototype",
      original: Reflect.getPrototypeOf(function* () {})
    },
    {
      name: "IteratorHelperPrototype",
      original: Reflect.getPrototypeOf(primordials.IteratorPrototypeDrop({ __proto__: null }, null))
    },
    {
      name: "MapIteratorPrototype",
      original: Reflect.getPrototypeOf(new primordials.Map()[Symbol.iterator]())
    },
    {
      name: "RegExpStringIteratorPrototype",
      original: Reflect.getPrototypeOf(primordials.RegExp.prototype[Symbol.matchAll]())
    },
    {
      name: "SetIteratorPrototype",
      original: Reflect.getPrototypeOf(new primordials.Set()[Symbol.iterator]())
    },
    {
      name: "StringIteratorPrototype",
      original: Reflect.getPrototypeOf(String.prototype[Symbol.iterator]())
    },
    {
      name: "WrapForValidIteratorPrototype",
      original: Reflect.getPrototypeOf(primordials.IteratorFrom({ __proto__: null }))
    }
  ].forEach(({ name, original }) => {
    primordials[name] = original;
    copyPrototype(original, primordials, name);
  });
  var {
    Array: ArrayConstructor,
    ArrayPrototypeForEach,
    ArrayPrototypeMap,
    ArrayPrototypePushApply,
    ArrayPrototypeSlice,
    FinalizationRegistry,
    FunctionPrototypeCall,
    Map: Map2,
    ObjectDefineProperties,
    ObjectDefineProperty,
    ObjectFreeze,
    ObjectSetPrototypeOf,
    Promise: Promise2,
    PromisePrototypeThen,
    PromiseResolve,
    ReflectApply,
    ReflectConstruct,
    ReflectGet,
    ReflectSet,
    RegExp: RegExp2,
    RegExpPrototype,
    RegExpPrototypeExec,
    RegExpPrototypeGetDotAll,
    RegExpPrototypeGetFlags,
    RegExpPrototypeGetGlobal,
    RegExpPrototypeGetHasIndices,
    RegExpPrototypeGetIgnoreCase,
    RegExpPrototypeGetMultiline,
    RegExpPrototypeGetSource,
    RegExpPrototypeGetSticky,
    RegExpPrototypeGetUnicode,
    Set: Set2,
    SymbolIterator,
    SymbolMatch,
    SymbolMatchAll,
    SymbolReplace,
    SymbolSearch,
    SymbolSpecies,
    SymbolSplit,
    WeakMap: WeakMap2,
    WeakRef: WeakRef2,
    WeakSet: WeakSet2
  } = primordials;
  var createSafeIterator = (factory, next) => {

    class SafeIterator {
      constructor(iterable) {
        this._iterator = factory(iterable);
      }
      next() {
        return next(this._iterator);
      }
      [SymbolIterator]() {
        return this;
      }
    }
    ObjectSetPrototypeOf(SafeIterator.prototype, null);
    ObjectFreeze(SafeIterator.prototype);
    ObjectFreeze(SafeIterator);
    return SafeIterator;
  };
  primordials.SafeArrayIterator = createSafeIterator(primordials.ArrayPrototypeSymbolIterator, primordials.ArrayIteratorPrototypeNext);
  primordials.SafeStringIterator = createSafeIterator(primordials.StringPrototypeSymbolIterator, primordials.StringIteratorPrototypeNext);
  var copyProps = (src, dest) => {
    ArrayPrototypeForEach(ReflectOwnKeys(src), (key) => {
      if (!ReflectGetOwnPropertyDescriptor(dest, key)) {
        ReflectDefineProperty(dest, key, { __proto__: null, ...ReflectGetOwnPropertyDescriptor(src, key) });
      }
    });
  };
  var makeSafe = (unsafe, safe, next) => {
    if (next) {
      const dummy = new unsafe;
      ArrayPrototypeForEach(ReflectOwnKeys(unsafe.prototype), (key) => {
        if (!ReflectGetOwnPropertyDescriptor(safe.prototype, key)) {
          const desc = ReflectGetOwnPropertyDescriptor(unsafe.prototype, key);
          if (typeof desc.value === "function" && desc.value.length === 0 && FunctionPrototypeCall(desc.value, dummy)?.next === next) {
            const createIterator = uncurryThis(desc.value);
            const SafeIterator = createSafeIterator(createIterator, next);
            desc.value = function() {
              return new SafeIterator(this);
            };
          }
          ReflectDefineProperty(safe.prototype, key, { __proto__: null, ...desc });
        }
      });
    } else {
      copyProps(unsafe.prototype, safe.prototype);
    }
    copyProps(unsafe, safe);
    ObjectSetPrototypeOf(safe.prototype, null);
    ObjectFreeze(safe.prototype);
    ObjectFreeze(safe);
    return safe;
  };
  primordials.makeSafe = makeSafe;
  primordials.SafeMap = makeSafe(Map2, class SafeMap extends Map2 {
  }, primordials.MapIteratorPrototypeNext);
  primordials.SafeWeakMap = makeSafe(WeakMap2, class SafeWeakMap extends WeakMap2 {
  });
  primordials.SafeSet = makeSafe(Set2, class SafeSet extends Set2 {
  }, primordials.SetIteratorPrototypeNext);
  primordials.SafeWeakSet = makeSafe(WeakSet2, class SafeWeakSet extends WeakSet2 {
  });
  primordials.SafeFinalizationRegistry = makeSafe(FinalizationRegistry, class SafeFinalizationRegistry extends FinalizationRegistry {
  });
  primordials.SafeWeakRef = makeSafe(WeakRef2, class SafeWeakRef extends WeakRef2 {
  });
  var SafePromise = makeSafe(Promise2, class SafePromise extends Promise2 {
  });
  primordials.SafePromisePrototypeFinally = (thisPromise, onFinally) => new Promise2((a, b) => new SafePromise((a, b) => PromisePrototypeThen(thisPromise, a, b)).finally(onFinally).then(a, b));
  var arrayToSafePromiseIterable = (promises, mapFn) => new primordials.SafeArrayIterator(ArrayPrototypeMap(promises, (promise, i) => new SafePromise((a, b) => PromisePrototypeThen(mapFn == null ? promise : mapFn(promise, i), a, b))));
  primordials.SafePromiseAll = (promises, mapFn) => new Promise2((a, b) => SafePromise.all(arrayToSafePromiseIterable(promises, mapFn)).then(a, b));
  primordials.SafePromiseAllReturnArrayLike = (promises, mapFn) => new Promise2((resolve, reject) => {
    const { length } = promises;
    const returnVal = ArrayConstructor(length);
    ObjectSetPrototypeOf(returnVal, null);
    if (length === 0)
      resolve(returnVal);
    let pendingPromises = length;
    for (let i = 0;i < length; i++) {
      const promise = mapFn != null ? mapFn(promises[i], i) : promises[i];
      PromisePrototypeThen(PromiseResolve(promise), (result) => {
        returnVal[i] = result;
        if (--pendingPromises === 0)
          resolve(returnVal);
      }, reject);
    }
  });
  primordials.SafePromiseAllReturnVoid = (promises, mapFn) => new Promise2((resolve, reject) => {
    let pendingPromises = promises.length;
    if (pendingPromises === 0)
      resolve();
    const onFulfilled = () => {
      if (--pendingPromises === 0) {
        resolve();
      }
    };
    for (let i = 0;i < promises.length; i++) {
      const promise = mapFn != null ? mapFn(promises[i], i) : promises[i];
      PromisePrototypeThen(PromiseResolve(promise), onFulfilled, reject);
    }
  });
  primordials.SafePromiseAllSettled = (promises, mapFn) => new Promise2((a, b) => SafePromise.allSettled(arrayToSafePromiseIterable(promises, mapFn)).then(a, b));
  primordials.SafePromiseAllSettledReturnVoid = (promises, mapFn) => new Promise2((resolve) => {
    let pendingPromises = promises.length;
    if (pendingPromises === 0)
      resolve();
    const onSettle = () => {
      if (--pendingPromises === 0)
        resolve();
    };
    for (let i = 0;i < promises.length; i++) {
      const promise = mapFn != null ? mapFn(promises[i], i) : promises[i];
      PromisePrototypeThen(PromiseResolve(promise), onSettle, onSettle);
    }
  });
  primordials.SafePromiseAny = (promises, mapFn) => new Promise2((a, b) => SafePromise.any(arrayToSafePromiseIterable(promises, mapFn)).then(a, b));
  primordials.SafePromiseRace = (promises, mapFn) => new Promise2((a, b) => SafePromise.race(arrayToSafePromiseIterable(promises, mapFn)).then(a, b));
  var {
    exec: OriginalRegExpPrototypeExec,
    [SymbolMatch]: OriginalRegExpPrototypeSymbolMatch,
    [SymbolMatchAll]: OriginalRegExpPrototypeSymbolMatchAll,
    [SymbolReplace]: OriginalRegExpPrototypeSymbolReplace,
    [SymbolSearch]: OriginalRegExpPrototypeSymbolSearch,
    [SymbolSplit]: OriginalRegExpPrototypeSymbolSplit
  } = RegExpPrototype;

  class RegExpLikeForStringSplitting {
    #regex;
    constructor() {
      this.#regex = ReflectConstruct(RegExp2, arguments);
    }
    get lastIndex() {
      return ReflectGet(this.#regex, "lastIndex");
    }
    set lastIndex(value) {
      ReflectSet(this.#regex, "lastIndex", value);
    }
    exec() {
      return ReflectApply(OriginalRegExpPrototypeExec, this.#regex, arguments);
    }
  }
  ObjectSetPrototypeOf(RegExpLikeForStringSplitting.prototype, null);
  primordials.hardenRegExp = function hardenRegExp(pattern) {
    ObjectDefineProperties(pattern, {
      [SymbolMatch]: {
        __proto__: null,
        configurable: true,
        value: OriginalRegExpPrototypeSymbolMatch
      },
      [SymbolMatchAll]: {
        __proto__: null,
        configurable: true,
        value: OriginalRegExpPrototypeSymbolMatchAll
      },
      [SymbolReplace]: {
        __proto__: null,
        configurable: true,
        value: OriginalRegExpPrototypeSymbolReplace
      },
      [SymbolSearch]: {
        __proto__: null,
        configurable: true,
        value: OriginalRegExpPrototypeSymbolSearch
      },
      [SymbolSplit]: {
        __proto__: null,
        configurable: true,
        value: OriginalRegExpPrototypeSymbolSplit
      },
      constructor: {
        __proto__: null,
        configurable: true,
        value: {
          [SymbolSpecies]: RegExpLikeForStringSplitting
        }
      },
      dotAll: {
        __proto__: null,
        configurable: true,
        value: RegExpPrototypeGetDotAll(pattern)
      },
      exec: {
        __proto__: null,
        configurable: true,
        value: OriginalRegExpPrototypeExec
      },
      global: {
        __proto__: null,
        configurable: true,
        value: RegExpPrototypeGetGlobal(pattern)
      },
      hasIndices: {
        __proto__: null,
        configurable: true,
        value: RegExpPrototypeGetHasIndices(pattern)
      },
      ignoreCase: {
        __proto__: null,
        configurable: true,
        value: RegExpPrototypeGetIgnoreCase(pattern)
      },
      multiline: {
        __proto__: null,
        configurable: true,
        value: RegExpPrototypeGetMultiline(pattern)
      },
      source: {
        __proto__: null,
        configurable: true,
        value: RegExpPrototypeGetSource(pattern)
      },
      sticky: {
        __proto__: null,
        configurable: true,
        value: RegExpPrototypeGetSticky(pattern)
      },
      unicode: {
        __proto__: null,
        configurable: true,
        value: RegExpPrototypeGetUnicode(pattern)
      }
    });
    ObjectDefineProperty(pattern, "flags", {
      __proto__: null,
      configurable: true,
      value: RegExpPrototypeGetFlags(pattern)
    });
    return pattern;
  };
  primordials.SafeStringPrototypeSearch = (str, regexp) => {
    regexp.lastIndex = 0;
    const match = RegExpPrototypeExec(regexp, str);
    return match ? match.index : -1;
  };
  primordials.SafeArrayPrototypePushApply = (arr, items) => {
    let end = 65536;
    if (end < items.length) {
      let start = 0;
      do {
        ArrayPrototypePushApply(arr, ArrayPrototypeSlice(items, start, start = end));
        end += 65536;
      } while (end < items.length);
      items = ArrayPrototypeSlice(items, start);
    }
    return ArrayPrototypePushApply(arr, items);
  };
  ObjectSetPrototypeOf(primordials, null);
  ObjectFreeze(primordials);
  module.exports = primordials;
});

// webstreams/bundle/shims/promise_state.js
var require_promise_state = __commonJS(function(exports, module) {
  var settled = new WeakSet;
  module.exports = {
    settled,
    getPromiseDetails: (p) => settled.has(p) ? [1, undefined] : [0, undefined]
  };
});

// webstreams/bundle/shims/primordials_web.js
var require_primordials_web = __commonJS(function(exports, module) {
  var base = require_primordials();
  var { settled } = require_promise_state();
  var resolve = base.PromiseResolve;
  var reject = base.PromiseReject;
  function PromiseResolve(value) {
    if (arguments.length === 0) {
      const p = resolve();
      settled.add(p);
      return p;
    }
    return resolve(value);
  }
  function PromiseReject(reason) {
    const p = reject(reason);
    settled.add(p);
    return p;
  }
  var descriptors = Object.getOwnPropertyDescriptors(base);
  descriptors.PromiseResolve = { value: PromiseResolve, enumerable: true };
  descriptors.PromiseReject = { value: PromiseReject, enumerable: true };
  module.exports = Object.freeze(Object.create(null, descriptors));
});

// webstreams/bundle/shims/stub.js
var require_stub = __commonJS(function(exports, module) {
  function make(path) {
    const fail = function() {
      throw new Error(`jsbench webstreams: ${path} is not available`);
    };
    return new Proxy(fail, {
      get(target, key) {
        if (key === "__esModule" || key === "then" || typeof key === "symbol")
          return;
        if (key === "prototype")
          return {};
        return make(`${path}.${key}`);
      },
      construct() {
        throw new Error(`jsbench webstreams: new ${path} is not available`);
      }
    });
  }
  module.exports = make;
});

// webstreams/bundle/shims/lazy.js
var require_lazy = __commonJS(function(exports, module) {
  var modules = {};
  function load(id) {
    const fn = modules[id];
    if (!fn)
      throw new Error(`jsbench webstreams: lazy module ${id} is not bundled`);
    return fn();
  }
  module.exports = function defineLazyProperties(target, id, keys, enumerable = true) {
    for (const key of keys) {
      let value;
      let loaded = false;
      Object.defineProperty(target, key, {
        __proto__: null,
        enumerable,
        configurable: true,
        get() {
          if (!loaded) {
            value = typeof id === "string" ? load(id)[key] : load(id[key]);
            loaded = true;
          }
          return value;
        },
        set(v) {
          Object.defineProperty(this, key, { __proto__: null, value: v, writable: true, enumerable, configurable: true });
        }
      });
    }
  };
});

// webstreams/bundle/shims/domexception.js
var require_domexception = __commonJS(function(exports) {
  var primordials = require_primordials();
  var symbols = () => new Proxy({}, { get: (t, k) => t[k] || (t[k] = Symbol(String(k))) });
  var privateSymbols = symbols();
  var perIsolateSymbols = symbols();
  var {
    Error: Error2,
    ErrorPrototype,
    NumberIsFinite,
    NumberIsNaN,
    ObjectDefineProperties,
    ObjectDefineProperty,
    ObjectSetPrototypeOf,
    RangeError,
    SafeMap,
    SafeSet,
    SafeWeakMap,
    SymbolToStringTag,
    TypeError: TypeError2
  } = primordials;
  var {
    transfer_mode_private_symbol
  } = privateSymbols;
  var {
    messaging_clone_symbol,
    messaging_deserialize_symbol
  } = perIsolateSymbols;
  var kCloneable = 2;
  function throwInvalidThisError(Base, type) {
    const err = new Base;
    const key = "ERR_INVALID_THIS";
    ObjectDefineProperties(err, {
      message: {
        __proto__: null,
        value: `Value of "this" must be of ${type}`,
        enumerable: false,
        writable: true,
        configurable: true
      },
      toString: {
        __proto__: null,
        value: function toString() {
          return `${this.name} [${key}]: ${this.message}`;
        },
        enumerable: false,
        writable: true,
        configurable: true
      }
    });
    err.code = key;
    throw err;
  }
  var internalsMap = new SafeWeakMap;
  var nameToCodeMap = new SafeMap;
  var disusedNamesSet = new SafeSet().add("DOMStringSizeError").add("NoDataAllowedError").add("ValidationError");

  class DOMException {
    constructor(message = "", options = "Error") {
      const self = new Error2;
      ObjectSetPrototypeOf(self, new.target.prototype);
      self[transfer_mode_private_symbol] = kCloneable;
      if (options && typeof options === "object") {
        const { name } = options;
        internalsMap.set(self, {
          message: `${message}`,
          name: `${name}`
        });
        if ("cause" in options) {
          ObjectDefineProperty(self, "cause", {
            __proto__: null,
            value: options.cause,
            configurable: true,
            writable: true,
            enumerable: false
          });
        }
      } else {
        internalsMap.set(self, {
          message: `${message}`,
          name: `${options}`
        });
      }
      return self;
    }
    [messaging_clone_symbol]() {
      const internals = internalsMap.get(this);
      return {
        data: {
          message: internals.message,
          name: internals.name,
          stack: this.stack
        },
        deserializeInfo: "internal/worker/clone_dom_exception:DOMException"
      };
    }
    [messaging_deserialize_symbol](data) {
      internalsMap.set(this, {
        message: data.message,
        name: data.name
      });
      this.stack = data.stack;
    }
    get name() {
      const internals = internalsMap.get(this);
      if (internals === undefined) {
        throwInvalidThisError(TypeError2, "DOMException");
      }
      return internals.name;
    }
    get message() {
      const internals = internalsMap.get(this);
      if (internals === undefined) {
        throwInvalidThisError(TypeError2, "DOMException");
      }
      return internals.message;
    }
    get code() {
      const internals = internalsMap.get(this);
      if (internals === undefined) {
        throwInvalidThisError(TypeError2, "DOMException");
      }
      if (disusedNamesSet.has(internals.name)) {
        return 0;
      }
      const code = nameToCodeMap.get(internals.name);
      return code === undefined ? 0 : code;
    }
  }
  var DOMExceptionPrototype = DOMException.prototype;
  ObjectSetPrototypeOf(DOMExceptionPrototype, ErrorPrototype);
  ObjectDefineProperties(DOMExceptionPrototype, {
    [SymbolToStringTag]: { __proto__: null, configurable: true, value: "DOMException" },
    name: { __proto__: null, enumerable: true, configurable: true },
    message: { __proto__: null, enumerable: true, configurable: true },
    code: { __proto__: null, enumerable: true, configurable: true }
  });
  for (const { 0: name, 1: codeName, 2: value } of [
    ["IndexSizeError", "INDEX_SIZE_ERR", 1],
    ["DOMStringSizeError", "DOMSTRING_SIZE_ERR", 2],
    ["HierarchyRequestError", "HIERARCHY_REQUEST_ERR", 3],
    ["WrongDocumentError", "WRONG_DOCUMENT_ERR", 4],
    ["InvalidCharacterError", "INVALID_CHARACTER_ERR", 5],
    ["NoDataAllowedError", "NO_DATA_ALLOWED_ERR", 6],
    ["NoModificationAllowedError", "NO_MODIFICATION_ALLOWED_ERR", 7],
    ["NotFoundError", "NOT_FOUND_ERR", 8],
    ["NotSupportedError", "NOT_SUPPORTED_ERR", 9],
    ["InUseAttributeError", "INUSE_ATTRIBUTE_ERR", 10],
    ["InvalidStateError", "INVALID_STATE_ERR", 11],
    ["SyntaxError", "SYNTAX_ERR", 12],
    ["InvalidModificationError", "INVALID_MODIFICATION_ERR", 13],
    ["NamespaceError", "NAMESPACE_ERR", 14],
    ["InvalidAccessError", "INVALID_ACCESS_ERR", 15],
    ["ValidationError", "VALIDATION_ERR", 16],
    ["TypeMismatchError", "TYPE_MISMATCH_ERR", 17],
    ["SecurityError", "SECURITY_ERR", 18],
    ["NetworkError", "NETWORK_ERR", 19],
    ["AbortError", "ABORT_ERR", 20],
    ["URLMismatchError", "URL_MISMATCH_ERR", 21],
    ["QuotaExceededError", "QUOTA_EXCEEDED_ERR", 22],
    ["TimeoutError", "TIMEOUT_ERR", 23],
    ["InvalidNodeTypeError", "INVALID_NODE_TYPE_ERR", 24],
    ["DataCloneError", "DATA_CLONE_ERR", 25]
  ]) {
    const desc = { __proto__: null, enumerable: true, value };
    ObjectDefineProperty(DOMException, codeName, desc);
    ObjectDefineProperty(DOMExceptionPrototype, codeName, desc);
    nameToCodeMap.set(name, value);
  }
  exports.DOMException = DOMException;

  class QuotaExceededError extends DOMException {
    #quota;
    #requested;
    constructor(message = "", options = { __proto__: null }) {
      super(message, "QuotaExceededError");
      this[transfer_mode_private_symbol] = kCloneable;
      let quota = null;
      let requested = null;
      if (options !== null && options !== undefined) {
        if ("quota" in options) {
          quota = +options.quota;
          if (!NumberIsFinite(quota)) {
            throw new TypeError2(`Cannot convert options.quota to a double: the value is ${NumberIsNaN(quota) ? "NaN" : "Infinity"}`);
          }
          if (quota < 0) {
            throw new RangeError("options.quota must not be negative");
          }
        }
        if ("requested" in options) {
          requested = +options.requested;
          if (!NumberIsFinite(requested)) {
            throw new TypeError2(`Cannot convert options.requested to a double: the value is ${NumberIsNaN(requested) ? "NaN" : "Infinity"}`);
          }
          if (requested < 0) {
            throw new RangeError("options.requested must not be negative");
          }
        }
      }
      if (quota !== null && requested !== null && requested < quota) {
        throw new RangeError("options.requested must not be less than options.quota");
      }
      this.#quota = quota;
      this.#requested = requested;
    }
    [messaging_clone_symbol]() {
      const domExceptionClone = DOMExceptionPrototype[messaging_clone_symbol].call(this);
      domExceptionClone.data.quota = this.#quota;
      domExceptionClone.data.requested = this.#requested;
      domExceptionClone.deserializeInfo = "internal/worker/clone_dom_exception:QuotaExceededError";
      return domExceptionClone;
    }
    [messaging_deserialize_symbol](data) {
      DOMExceptionPrototype[messaging_deserialize_symbol].call(this, data);
      this.#quota = data.quota;
      this.#requested = data.requested;
    }
    get quota() {
      if (!(#quota in this)) {
        throwInvalidThisError(TypeError2, "QuotaExceededError");
      }
      return this.#quota;
    }
    get requested() {
      if (!(#requested in this)) {
        throwInvalidThisError(TypeError2, "QuotaExceededError");
      }
      return this.#requested;
    }
  }
  ObjectDefineProperties(QuotaExceededError.prototype, {
    [SymbolToStringTag]: { __proto__: null, configurable: true, value: "QuotaExceededError" },
    quota: { __proto__: null, enumerable: true, configurable: true },
    requested: { __proto__: null, enumerable: true, configurable: true }
  });
  exports.QuotaExceededError = QuotaExceededError;
});

// webstreams/bundle/shims/internal_binding.js
var require_internal_binding = __commonJS(function(exports, module) {
  var stub = require_stub();
  var TypedArray = Object.getPrototypeOf(Uint8Array);
  var tag = (v) => Object.prototype.toString.call(v);
  var getTypedArrayTag = Object.getOwnPropertyDescriptor(TypedArray.prototype, Symbol.toStringTag).get;
  var bindings = {
    types: {
      isUint8Array: (v) => v instanceof Uint8Array,
      isArrayBufferView: (v) => ArrayBuffer.isView(v),
      isTypedArray: (v) => ArrayBuffer.isView(v) && !(v instanceof DataView),
      isDataView: (v) => v instanceof DataView,
      isArrayBuffer: (v) => v instanceof ArrayBuffer,
      isSharedArrayBuffer: (v) => typeof SharedArrayBuffer !== "undefined" && v instanceof SharedArrayBuffer,
      isAnyArrayBuffer: (v) => v instanceof ArrayBuffer || typeof SharedArrayBuffer !== "undefined" && v instanceof SharedArrayBuffer,
      isPromise: (v) => v instanceof Promise,
      isMap: (v) => v instanceof Map,
      isSet: (v) => v instanceof Set,
      isWeakMap: (v) => v instanceof WeakMap,
      isWeakSet: (v) => v instanceof WeakSet,
      isDate: (v) => v instanceof Date,
      isRegExp: (v) => v instanceof RegExp,
      isNativeError: (v) => v instanceof Error,
      isAsyncFunction: (v) => typeof v === "function" && tag(v) === "[object AsyncFunction]",
      isGeneratorFunction: (v) => typeof v === "function" && /GeneratorFunction\]$/.test(tag(v)),
      isGeneratorObject: (v) => tag(v) === "[object Generator]",
      isMapIterator: (v) => tag(v) === "[object Map Iterator]",
      isSetIterator: (v) => tag(v) === "[object Set Iterator]",
      isBoxedPrimitive: (v) => v instanceof Number || v instanceof String || v instanceof Boolean || v instanceof BigInt || v instanceof Symbol,
      isNumberObject: (v) => v instanceof Number,
      isStringObject: (v) => v instanceof String,
      isBooleanObject: (v) => v instanceof Boolean,
      isBigIntObject: (v) => typeof v === "object" && v instanceof BigInt,
      isSymbolObject: (v) => typeof v === "object" && v instanceof Symbol,
      isArgumentsObject: (v) => tag(v) === "[object Arguments]",
      isModuleNamespaceObject: (v) => tag(v) === "[object Module]",
      isProxy: () => false,
      isExternal: () => false,
      isKeyObject: () => false,
      isCryptoKey: () => false
    },
    util: {
      constants: {
        kPending: 0,
        kFulfilled: 1,
        kRejected: 2,
        kExiting: 0,
        kExitCode: 1,
        kHasExitCode: 2,
        ALL_PROPERTIES: 0,
        ONLY_ENUMERABLE: 2,
        kSkipSymbols: 16
      },
      privateSymbols: new Proxy({}, { get: (t, k) => t[k] || (t[k] = Symbol(String(k))) }),
      getOwnNonIndexProperties: (obj, filter) => Object.getOwnPropertyNames(obj).filter((k) => !/^\d+$/.test(k)),
      getConstructorName: (v) => v && v.constructor && v.constructor.name || "",
      getProxyDetails: () => {
        return;
      },
      previewEntries: (v) => [],
      getPromiseDetails: (p) => require_promise_state().getPromiseDetails(p),
      isInsideNodeModules: () => false,
      defineLazyProperties: (...args) => require_lazy()(...args),
      shouldAbortOnUncaughtToggle: [0],
      guessHandleType: () => "UNKNOWN",
      sleep() {},
      WeakReference: class WeakReference {
        constructor(v) {
          this.ref = new WeakRef(v);
        }
        get() {
          return this.ref.deref();
        }
        incRef() {}
        decRef() {}
      }
    },
    constants: { os: { signals: {}, errno: {}, priority: {} }, fs: {}, crypto: {}, zlib: {}, trace: {} },
    errors: {
      exitCodes: { kNoFailure: 0, kGenericUserError: 1 },
      setPrepareStackTraceCallback() {},
      noSideEffectsToString: (v) => String(v),
      triggerUncaughtException(err) {
        throw err;
      }
    },
    uv: { errname: (n) => `E${-n}`, getErrorMap: () => new Map, getErrorMessage: (n) => `error ${n}` },
    os: { getHostname: () => "localhost" },
    buffer: {
      copyArrayBuffer(dst, dst_off, src, src_off, n) {
        new Uint8Array(dst, dst_off, n).set(new Uint8Array(src, src_off, n));
      }
    },
    async_context_frame: {
      getContinuationPreservedEmbedderData() {},
      setContinuationPreservedEmbedderData() {}
    },
    messaging: { get DOMException() {
      return require_domexception().DOMException;
    } },
    symbols: new Proxy({}, { get: (t, k) => t[k] || (t[k] = Symbol(String(k))) }),
    string_decoder: { encodings: ["ascii", "utf8", "base64", "utf16le", "latin1", "hex", "buffer", "base64url"] },
    config: { hasIntl: false, noBrowserGlobals: false, bits: 64, hasInspector: false }
  };
  var cache = {};
  module.exports = function internalBinding(name) {
    if (cache[name])
      return cache[name];
    const fallback = stub(`internalBinding('${name}')`);
    const real = bindings[name] || {};
    cache[name] = new Proxy(real, {
      get(target, key) {
        if (key in target)
          return target[key];
        if (typeof key === "symbol")
          return;
        return fallback[key];
      }
    });
    return cache[name];
  };
});

// webstreams/bundle/shims/process.js
var require_process = __commonJS(function(exports, module) {
  var enqueue = globalThis.queueMicrotask || globalThis.lo && globalThis.lo.nextTick;
  var queue = [];
  var scheduled = false;
  function drain() {
    for (let i = 0;i < queue.length; i += 2) {
      const fn = queue[i];
      const args = queue[i + 1];
      if (args === undefined)
        fn();
      else
        fn(...args);
    }
    queue.length = 0;
    scheduled = false;
  }
  var host_next_tick = globalThis.__lo_stream_next_tick;
  function nextTick(fn, ...args) {
    if (host_next_tick)
      return host_next_tick(fn, ...args);
    queue.push(fn, args.length ? args : undefined);
    if (!scheduled) {
      scheduled = true;
      enqueue(drain);
    }
  }
  module.exports = {
    nextTick,
    env: {},
    argv: [],
    execArgv: [],
    version: "v26.14.0",
    versions: {},
    platform: "linux",
    noDeprecation: false,
    emitWarning() {},
    cwd: () => "/",
    on() {},
    once() {},
    emit() {}
  };
});

// node/lib/internal/assert.js
var require_assert = __commonJS(function(exports, module) {
  (function(primordials, internalBinding, process) {
    "use strict";
    let error;
    function lazyError() {
      return error ??= require_errors().codes.ERR_INTERNAL_ASSERTION;
    }
    function assert(value, message) {
      if (!value) {
        const ERR_INTERNAL_ASSERTION = lazyError();
        throw new ERR_INTERNAL_ASSERTION(message);
      }
    }
    function fail(message) {
      const ERR_INTERNAL_ASSERTION = lazyError();
      throw new ERR_INTERNAL_ASSERTION(message);
    }
    assert.fail = fail;
    module.exports = assert;
  })(require_primordials_web(), require_internal_binding(), require_process());
});

// webstreams/bundle/shims/options.js
var require_options = __commonJS(function(exports, module) {
  var defaults = {};
  module.exports = {
    getOptionValue: (name) => defaults[name],
    getAllowUnauthorized: () => false,
    getEmbedderOptions: () => ({}),
    refreshOptions() {}
  };
});

// stub:internal/process/warning
var require_warning = __commonJS(function(exports, module) {
  module.exports = require_stub()("internal/process/warning");
});

// stub:internal/crypto/keys
var require_keys = __commonJS(function(exports, module) {
  module.exports = require_stub()("internal/crypto/keys");
});

// node/lib/internal/util/types.js
var require_types = __commonJS(function(exports, module) {
  (function(primordials, internalBinding, process) {
    "use strict";
    const {
      ArrayBufferIsView,
      ObjectDefineProperties,
      TypedArrayPrototypeGetSymbolToStringTag
    } = primordials;
    function isDataView(value) {
      return ArrayBufferIsView(value) && TypedArrayPrototypeGetSymbolToStringTag(value) === undefined;
    }
    function isTypedArray(value) {
      return TypedArrayPrototypeGetSymbolToStringTag(value) !== undefined;
    }
    function isUint8Array(value) {
      return TypedArrayPrototypeGetSymbolToStringTag(value) === "Uint8Array";
    }
    function isUint8ClampedArray(value) {
      return TypedArrayPrototypeGetSymbolToStringTag(value) === "Uint8ClampedArray";
    }
    function isUint16Array(value) {
      return TypedArrayPrototypeGetSymbolToStringTag(value) === "Uint16Array";
    }
    function isUint32Array(value) {
      return TypedArrayPrototypeGetSymbolToStringTag(value) === "Uint32Array";
    }
    function isInt8Array(value) {
      return TypedArrayPrototypeGetSymbolToStringTag(value) === "Int8Array";
    }
    function isInt16Array(value) {
      return TypedArrayPrototypeGetSymbolToStringTag(value) === "Int16Array";
    }
    function isInt32Array(value) {
      return TypedArrayPrototypeGetSymbolToStringTag(value) === "Int32Array";
    }
    function isFloat16Array(value) {
      return TypedArrayPrototypeGetSymbolToStringTag(value) === "Float16Array";
    }
    function isFloat32Array(value) {
      return TypedArrayPrototypeGetSymbolToStringTag(value) === "Float32Array";
    }
    function isFloat64Array(value) {
      return TypedArrayPrototypeGetSymbolToStringTag(value) === "Float64Array";
    }
    function isBigInt64Array(value) {
      return TypedArrayPrototypeGetSymbolToStringTag(value) === "BigInt64Array";
    }
    function isBigUint64Array(value) {
      return TypedArrayPrototypeGetSymbolToStringTag(value) === "BigUint64Array";
    }
    module.exports = {
      ...internalBinding("types"),
      isArrayBufferView: ArrayBufferIsView,
      isDataView,
      isTypedArray,
      isUint8Array,
      isUint8ClampedArray,
      isUint16Array,
      isUint32Array,
      isInt8Array,
      isInt16Array,
      isInt32Array,
      isFloat16Array,
      isFloat32Array,
      isFloat64Array,
      isBigInt64Array,
      isBigUint64Array
    };
    let isCryptoKeyFn;
    let isKeyObjectFn;
    ObjectDefineProperties(module.exports, {
      isKeyObject: {
        __proto__: null,
        configurable: false,
        enumerable: true,
        value: function isKeyObject(obj) {
          if (!process.versions.openssl) {
            return false;
          }
          if (!isKeyObjectFn) {
            ({ isKeyObject: isKeyObjectFn } = require_keys());
          }
          return isKeyObjectFn(obj);
        }
      },
      isCryptoKey: {
        __proto__: null,
        configurable: false,
        enumerable: true,
        value: function isCryptoKey(obj) {
          if (!process.versions.openssl) {
            return false;
          }
          if (!isCryptoKeyFn) {
            ({ isCryptoKey: isCryptoKeyFn } = require_keys());
          }
          return isCryptoKeyFn(obj);
        }
      }
    });
  })(require_primordials_web(), require_internal_binding(), require_process());
});

// node/lib/internal/validators.js
var require_validators = __commonJS(function(exports, module) {
  (function(primordials, internalBinding, process) {
    "use strict";
    const {
      ArrayIsArray,
      ArrayPrototypeIncludes,
      ArrayPrototypeJoin,
      ArrayPrototypeMap,
      NumberIsFinite,
      NumberIsInteger,
      NumberIsNaN,
      NumberMAX_SAFE_INTEGER,
      NumberMIN_SAFE_INTEGER,
      NumberParseInt,
      ObjectPrototypeHasOwnProperty,
      RegExpPrototypeExec,
      String: String2,
      StringPrototypeIncludes,
      StringPrototypeToUpperCase,
      StringPrototypeTrim
    } = primordials;
    const {
      codes: {
        ERR_INVALID_ARG_TYPE: { HideStackFramesError: ERR_INVALID_ARG_TYPE },
        ERR_INVALID_ARG_VALUE: { HideStackFramesError: ERR_INVALID_ARG_VALUE },
        ERR_INVALID_THIS: { HideStackFramesError: ERR_INVALID_THIS },
        ERR_OUT_OF_RANGE: { HideStackFramesError: ERR_OUT_OF_RANGE },
        ERR_SOCKET_BAD_PORT: { HideStackFramesError: ERR_SOCKET_BAD_PORT },
        ERR_UNKNOWN_SIGNAL: { HideStackFramesError: ERR_UNKNOWN_SIGNAL }
      },
      hideStackFrames
    } = require_errors();
    const { normalizeEncoding } = require_util();
    const {
      isAsyncFunction,
      isArrayBufferView,
      isRegExp
    } = require_types();
    const { signals } = internalBinding("constants").os;
    function isInt32(value) {
      return value === (value | 0);
    }
    function isUint32(value) {
      return value === value >>> 0;
    }
    const octalReg = /^[0-7]+$/;
    const modeDesc = "must be a 32-bit unsigned integer or an octal string";
    function parseFileMode(value, name, def) {
      value ??= def;
      if (typeof value === "string") {
        if (RegExpPrototypeExec(octalReg, value) === null) {
          throw new ERR_INVALID_ARG_VALUE(name, value, modeDesc);
        }
        value = NumberParseInt(value, 8);
      }
      validateUint32(value, name);
      return value + 0;
    }
    const validateInteger = hideStackFrames((value, name, min = NumberMIN_SAFE_INTEGER, max = NumberMAX_SAFE_INTEGER) => {
      if (typeof value !== "number")
        throw new ERR_INVALID_ARG_TYPE(name, "number", value);
      if (!NumberIsInteger(value))
        throw new ERR_OUT_OF_RANGE(name, "an integer", value);
      if (value < min || value > max)
        throw new ERR_OUT_OF_RANGE(name, `>= ${min} && <= ${max}`, value);
    });
    const validateInt32 = hideStackFrames((value, name, min = -2147483648, max = 2147483647) => {
      if (typeof value !== "number") {
        throw new ERR_INVALID_ARG_TYPE(name, "number", value);
      }
      if (!NumberIsInteger(value)) {
        throw new ERR_OUT_OF_RANGE(name, "an integer", value);
      }
      if (value < min || value > max) {
        throw new ERR_OUT_OF_RANGE(name, `>= ${min} && <= ${max}`, value);
      }
    });
    const validateUint32 = hideStackFrames((value, name, positive = false) => {
      if (typeof value !== "number") {
        throw new ERR_INVALID_ARG_TYPE(name, "number", value);
      }
      if (!NumberIsInteger(value)) {
        throw new ERR_OUT_OF_RANGE(name, "an integer", value);
      }
      const min = positive ? 1 : 0;
      const max = 4294967295;
      if (value < min || value > max) {
        throw new ERR_OUT_OF_RANGE(name, `>= ${min} && <= ${max}`, value);
      }
    });
    const validateString = hideStackFrames((value, name) => {
      if (typeof value !== "string")
        throw new ERR_INVALID_ARG_TYPE(name, "string", value);
    });
    const validateStringWithoutNullBytes = hideStackFrames((value, name) => {
      validateString(value, name);
      if (StringPrototypeIncludes(value, "\x00")) {
        throw new ERR_INVALID_ARG_VALUE(name, value, "must be a string without null bytes");
      }
    });
    const validateNumber = hideStackFrames((value, name, min = undefined, max) => {
      if (typeof value !== "number")
        throw new ERR_INVALID_ARG_TYPE(name, "number", value);
      if (min != null && value < min || max != null && value > max || (min != null || max != null) && NumberIsNaN(value)) {
        throw new ERR_OUT_OF_RANGE(name, `${min != null ? `>= ${min}` : ""}${min != null && max != null ? " && " : ""}${max != null ? `<= ${max}` : ""}`, value);
      }
    });
    const validateOneOf = hideStackFrames((value, name, oneOf) => {
      if (!ArrayPrototypeIncludes(oneOf, value)) {
        const allowed = ArrayPrototypeJoin(ArrayPrototypeMap(oneOf, (v) => typeof v === "string" ? `'${v}'` : String2(v)), ", ");
        const reason = "must be one of: " + allowed;
        throw new ERR_INVALID_ARG_VALUE(name, value, reason);
      }
    });
    const validateBoolean = hideStackFrames((value, name) => {
      if (typeof value !== "boolean")
        throw new ERR_INVALID_ARG_TYPE(name, "boolean", value);
    });
    const kValidateObjectNone = 0;
    const kValidateObjectAllowNullable = 1 << 0;
    const kValidateObjectAllowArray = 1 << 1;
    const kValidateObjectAllowFunction = 1 << 2;
    const kValidateObjectAllowObjects = kValidateObjectAllowArray | kValidateObjectAllowFunction;
    const kValidateObjectAllowObjectsAndNull = kValidateObjectAllowNullable | kValidateObjectAllowArray | kValidateObjectAllowFunction;
    const validateObject = hideStackFrames((value, name, options = kValidateObjectNone) => {
      if (options === kValidateObjectNone) {
        if (value === null || ArrayIsArray(value)) {
          throw new ERR_INVALID_ARG_TYPE(name, "Object", value);
        }
        if (typeof value !== "object") {
          throw new ERR_INVALID_ARG_TYPE(name, "Object", value);
        }
      } else {
        const throwOnNullable = (kValidateObjectAllowNullable & options) === 0;
        if (throwOnNullable && value === null) {
          throw new ERR_INVALID_ARG_TYPE(name, "Object", value);
        }
        const throwOnArray = (kValidateObjectAllowArray & options) === 0;
        if (throwOnArray && ArrayIsArray(value)) {
          throw new ERR_INVALID_ARG_TYPE(name, "Object", value);
        }
        const throwOnFunction = (kValidateObjectAllowFunction & options) === 0;
        const typeofValue = typeof value;
        if (typeofValue !== "object" && (throwOnFunction || typeofValue !== "function")) {
          throw new ERR_INVALID_ARG_TYPE(name, "Object", value);
        }
      }
    });
    const validateDictionary = hideStackFrames((value, name) => {
      if (value != null && typeof value !== "object" && typeof value !== "function") {
        throw new ERR_INVALID_ARG_TYPE(name, "a dictionary", value);
      }
    });
    const validateArray = hideStackFrames((value, name, minLength = 0) => {
      if (!ArrayIsArray(value)) {
        throw new ERR_INVALID_ARG_TYPE(name, "Array", value);
      }
      if (value.length < minLength) {
        const reason = `must have a length of at least ${minLength}`;
        throw new ERR_INVALID_ARG_VALUE(name, value, reason);
      }
    });
    const validateStringArray = hideStackFrames((value, name) => {
      validateArray(value, name);
      for (let i = 0;i < value.length; ++i) {
        if (typeof value[i] !== "string") {
          throw new ERR_INVALID_ARG_TYPE(`${name}[${i}]`, "string", value[i]);
        }
      }
    });
    const validateBooleanArray = hideStackFrames((value, name) => {
      validateArray(value, name);
      for (let i = 0;i < value.length; ++i) {
        if (value[i] !== true && value[i] !== false) {
          throw new ERR_INVALID_ARG_TYPE(`${name}[${i}]`, "boolean", value[i]);
        }
      }
    });
    function validateAbortSignalArray(value, name) {
      validateArray(value, name);
      for (let i = 0;i < value.length; i++) {
        const signal = value[i];
        const indexedName = `${name}[${i}]`;
        if (signal == null) {
          throw new ERR_INVALID_ARG_TYPE(indexedName, "AbortSignal", signal);
        }
        validateAbortSignal(signal, indexedName);
      }
    }
    const validateSignalName = hideStackFrames((signal, name = "signal") => {
      validateString(signal, name);
      if (signals[signal] === undefined) {
        if (signals[StringPrototypeToUpperCase(signal)] !== undefined) {
          throw new ERR_UNKNOWN_SIGNAL(signal + " (signals must use all capital letters)");
        }
        throw new ERR_UNKNOWN_SIGNAL(signal);
      }
    });
    const validateBuffer = hideStackFrames((buffer, name = "buffer") => {
      if (!isArrayBufferView(buffer)) {
        throw new ERR_INVALID_ARG_TYPE(name, ["Buffer", "TypedArray", "DataView"], buffer);
      }
    });
    const validateEncoding = hideStackFrames((data, encoding) => {
      const normalizedEncoding = normalizeEncoding(encoding);
      const length = data.length;
      if (normalizedEncoding === "hex" && length % 2 !== 0) {
        throw new ERR_INVALID_ARG_VALUE("encoding", encoding, `is invalid for data of length ${length}`);
      }
    });
    const validatePort = hideStackFrames((port, name = "Port", allowZero = true) => {
      if (typeof port !== "number" && typeof port !== "string" || typeof port === "string" && StringPrototypeTrim(port).length === 0 || +port !== +port >>> 0 || port > 65535 || +port === 0 && !allowZero) {
        throw new ERR_SOCKET_BAD_PORT(name, port, allowZero);
      }
      return port | 0;
    });
    const validateAbortSignal = hideStackFrames((signal, name) => {
      if (signal !== undefined && (signal === null || typeof signal !== "object" || !("aborted" in signal))) {
        throw new ERR_INVALID_ARG_TYPE(name, "AbortSignal", signal);
      }
    });
    const validateFunction = hideStackFrames((value, name) => {
      if (typeof value !== "function")
        throw new ERR_INVALID_ARG_TYPE(name, "Function", value);
    });
    const validatePlainFunction = hideStackFrames((value, name) => {
      if (typeof value !== "function" || isAsyncFunction(value))
        throw new ERR_INVALID_ARG_TYPE(name, "Function", value);
    });
    const validateUndefined = hideStackFrames((value, name) => {
      if (value !== undefined)
        throw new ERR_INVALID_ARG_TYPE(name, "undefined", value);
    });
    function validateUnion(value, name, union) {
      if (!ArrayPrototypeIncludes(union, value)) {
        throw new ERR_INVALID_ARG_TYPE(name, `('${ArrayPrototypeJoin(union, "|")}')`, value);
      }
    }
    const linkValueRegExp = /^(?:<[^>\r\n]*>)(?:\s*;\s*[^;"\s]+(?:=(")?[^;"\s]*\1)?)*$/;
    const validateLinkHeaderFormat = hideStackFrames((value, name) => {
      if (typeof value === "undefined" || !RegExpPrototypeExec(linkValueRegExp, value)) {
        throw new ERR_INVALID_ARG_VALUE(name, value, 'must be an array or string of format "</styles.css>; rel=preload; as=style"');
      }
    });
    const validateThisInternalField = hideStackFrames((object, fieldKey, className) => {
      if (typeof object !== "object" || object === null || !ObjectPrototypeHasOwnProperty(object, fieldKey)) {
        throw new ERR_INVALID_THIS(className);
      }
    });
    const validateLinkHeaderValue = hideStackFrames((hints) => {
      if (typeof hints === "string") {
        validateLinkHeaderFormat.withoutStackTrace(hints, "hints");
        return hints;
      } else if (ArrayIsArray(hints)) {
        const hintsLength = hints.length;
        let result = "";
        if (hintsLength === 0) {
          return result;
        }
        for (let i = 0;i < hintsLength; i++) {
          const link = hints[i];
          validateLinkHeaderFormat.withoutStackTrace(link, "hints");
          result += link;
          if (i !== hintsLength - 1) {
            result += ", ";
          }
        }
        return result;
      }
      throw new ERR_INVALID_ARG_VALUE("hints", hints, 'must be an array or string of format "</styles.css>; rel=preload; as=style"');
    });
    const validateIgnoreOptionElement = hideStackFrames((value, name) => {
      if (typeof value === "string") {
        if (value.length === 0)
          throw new ERR_INVALID_ARG_VALUE(name, value, "must be a non-empty string");
        return;
      }
      if (isRegExp(value))
        return;
      if (typeof value === "function")
        return;
      throw new ERR_INVALID_ARG_TYPE(name, ["string", "RegExp", "Function"], value);
    });
    const validateIgnoreOption = hideStackFrames((value, name) => {
      if (value == null)
        return;
      if (ArrayIsArray(value)) {
        for (let i = 0;i < value.length; i++) {
          validateIgnoreOptionElement(value[i], `${name}[${i}]`);
        }
        return;
      }
      validateIgnoreOptionElement(value, name);
    });
    const validateFiniteNumber = hideStackFrames((number, name) => {
      if (number === undefined) {
        return false;
      }
      if (NumberIsFinite(number)) {
        return true;
      }
      if (NumberIsNaN(number)) {
        return false;
      }
      validateNumber(number, name);
      throw new ERR_OUT_OF_RANGE(name, "a finite number", number);
    });
    const checkRangesOrGetDefault = hideStackFrames((number, name, lower, upper, def) => {
      if (!validateFiniteNumber(number, name)) {
        return def;
      }
      if (number < lower || number > upper) {
        throw new ERR_OUT_OF_RANGE(name, `>= ${lower} and <= ${upper}`, number);
      }
      return number;
    });
    module.exports = {
      isInt32,
      isUint32,
      parseFileMode,
      validateArray,
      validateStringArray,
      validateBooleanArray,
      validateAbortSignalArray,
      validateBoolean,
      validateBuffer,
      validateDictionary,
      validateEncoding,
      validateFunction,
      validateIgnoreOption,
      validateInt32,
      validateInteger,
      validateNumber,
      validateObject,
      kValidateObjectNone,
      kValidateObjectAllowNullable,
      kValidateObjectAllowArray,
      kValidateObjectAllowFunction,
      kValidateObjectAllowObjects,
      kValidateObjectAllowObjectsAndNull,
      validateOneOf,
      validatePlainFunction,
      validatePort,
      validateSignalName,
      validateString,
      validateStringWithoutNullBytes,
      validateUint32,
      validateUndefined,
      validateUnion,
      validateAbortSignal,
      validateLinkHeaderValue,
      validateThisInternalField,
      validateFiniteNumber,
      checkRangesOrGetDefault
    };
  })(require_primordials_web(), require_internal_binding(), require_process());
});

// stub:path
var require_path = __commonJS(function(exports, module) {
  module.exports = require_stub()("path");
});

// stub:internal/url
var require_url = __commonJS(function(exports, module) {
  module.exports = require_stub()("internal/url");
});

// webstreams/bundle/shims/vm.js
var require_vm = __commonJS(function(exports, module) {
  module.exports = {
    runInNewContext(code) {
      if (code === "this")
        return globalThis;
      throw new Error("jsbench webstreams: vm.runInNewContext is not available");
    }
  };
});

// stub:internal/process/execution
var require_execution = __commonJS(function(exports, module) {
  module.exports = require_stub()("internal/process/execution");
});

// stub:internal/source_map/source_map_cache
var require_source_map_cache = __commonJS(function(exports, module) {
  module.exports = require_stub()("internal/source_map/source_map_cache");
});

// node/lib/internal/util.js
var require_util = __commonJS(function(exports, module) {
  (function(primordials, internalBinding, process) {
    "use strict";
    const {
      ArrayFrom,
      ArrayPrototypePush,
      ArrayPrototypeSlice,
      ArrayPrototypeSort,
      Error: Error2,
      ErrorCaptureStackTrace,
      FunctionPrototypeCall,
      FunctionPrototypeSymbolHasInstance,
      NumberParseInt,
      ObjectDefineProperties,
      ObjectDefineProperty,
      ObjectFreeze,
      ObjectGetOwnPropertyDescriptor,
      ObjectGetOwnPropertyDescriptors,
      ObjectGetPrototypeOf,
      ObjectKeys,
      ObjectSetPrototypeOf,
      ObjectValues,
      Promise: Promise2,
      ReflectApply,
      ReflectConstruct,
      RegExpPrototypeExec,
      RegExpPrototypeGetDotAll,
      RegExpPrototypeGetGlobal,
      RegExpPrototypeGetHasIndices,
      RegExpPrototypeGetIgnoreCase,
      RegExpPrototypeGetMultiline,
      RegExpPrototypeGetSource,
      RegExpPrototypeGetSticky,
      RegExpPrototypeGetUnicode,
      SafeMap,
      SafeSet,
      SafeWeakMap,
      SafeWeakRef,
      StringPrototypeIncludes,
      StringPrototypeReplace,
      StringPrototypeSlice,
      StringPrototypeToLowerCase,
      StringPrototypeToUpperCase,
      Symbol: Symbol2,
      SymbolFor,
      SymbolPrototypeGetDescription,
      SymbolReplace,
      SymbolSplit,
      globalThis: globalThis2
    } = primordials;
    const {
      codes: {
        ERR_NO_CRYPTO,
        ERR_NO_TYPESCRIPT,
        ERR_UNKNOWN_SIGNAL,
        ERR_WEBASSEMBLY_NOT_SUPPORTED
      },
      isErrorStackTraceLimitWritable,
      overrideStackTrace,
      uvErrmapGet
    } = require_errors();
    const { signals } = internalBinding("constants").os;
    const {
      constructSharedArrayBuffer,
      guessHandleType: _guessHandleType,
      defineLazyProperties,
      privateSymbols: {
        arrow_message_private_symbol,
        decorated_private_symbol
      },
      sleep: _sleep
    } = internalBinding("util");
    const { isNativeError, isPromise } = internalBinding("types");
    const { getOptionValue } = require_options();
    const assert = require_assert();
    const { encodings } = internalBinding("string_decoder");
    const noCrypto = !process.versions.openssl;
    const noTypeScript = !process.versions.amaro;
    const isWindows = process.platform === "win32";
    const isMacOS = process.platform === "darwin";
    const experimentalWarnings = new SafeSet;
    const colorRegExp = /\u001b\[\d\d?m/g;
    let uvBinding;
    function lazyUv() {
      uvBinding ??= internalBinding("uv");
      return uvBinding;
    }
    function removeColors(str) {
      return StringPrototypeReplace(str, colorRegExp, "");
    }
    function isError(e) {
      return isNativeError(e) || FunctionPrototypeSymbolHasInstance(Error2, e);
    }
    const codesWarned = new SafeSet;
    let validateString;
    let validateOneOf;
    function getDeprecationWarningEmitter(code, msg, deprecated, useEmitSync, shouldEmitWarning = () => true) {
      let warned = false;
      return function(arg) {
        if (!warned && shouldEmitWarning(arg)) {
          warned = true;
          if (code === "ExperimentalWarning") {
            process.emitWarning(msg, code, deprecated);
          } else if (code !== undefined) {
            if (!codesWarned.has(code)) {
              const emitWarning = useEmitSync ? require_warning().emitWarningSync : process.emitWarning;
              emitWarning(msg, "DeprecationWarning", code, deprecated);
              codesWarned.add(code);
            }
          } else {
            process.emitWarning(msg, "DeprecationWarning", deprecated);
          }
        }
      };
    }
    function isPendingDeprecation() {
      return getOptionValue("--pending-deprecation") && !getOptionValue("--no-deprecation");
    }
    function deprecateProperty(key, msg, code, isPendingDeprecation) {
      const emitDeprecationWarning = getDeprecationWarningEmitter(code, msg, undefined, false, isPendingDeprecation);
      return (options) => {
        if (key in options) {
          emitDeprecationWarning();
        }
      };
    }
    function pendingDeprecate(fn, msg, code) {
      const emitDeprecationWarning = getDeprecationWarningEmitter(code, msg, deprecated, false, isPendingDeprecation);
      function deprecated(...args) {
        emitDeprecationWarning();
        return ReflectApply(fn, this, args);
      }
      ObjectDefineProperty(deprecated, "length", {
        __proto__: null,
        ...ObjectGetOwnPropertyDescriptor(fn, "length")
      });
      return deprecated;
    }
    function deprecate(fn, msg, code, useEmitSync, modifyPrototype = true) {
      if (validateString === undefined)
        ({ validateString } = require_validators());
      if (code !== undefined)
        validateString(code, "code");
      const emitDeprecationWarning = getDeprecationWarningEmitter(code, msg, deprecated, useEmitSync);
      function deprecated(...args) {
        if (!process.noDeprecation) {
          emitDeprecationWarning();
        }
        if (new.target) {
          return ReflectConstruct(fn, args, new.target);
        }
        return ReflectApply(fn, this, args);
      }
      if (modifyPrototype) {
        ObjectSetPrototypeOf(deprecated, fn);
        if (fn.prototype) {
          deprecated.prototype = fn.prototype;
        }
        ObjectDefineProperty(deprecated, "length", {
          __proto__: null,
          ...ObjectGetOwnPropertyDescriptor(fn, "length")
        });
      }
      return deprecated;
    }
    function deprecateInstantiation(target, code, ...args) {
      assert(typeof code === "string");
      getDeprecationWarningEmitter(code, `Instantiating ${target.name} without the 'new' keyword has been deprecated.`, target)();
      return ReflectConstruct(target, args);
    }
    function decorateErrorStack(err) {
      if (!(isError(err) && err.stack) || err[decorated_private_symbol])
        return;
      const arrow = err[arrow_message_private_symbol];
      if (arrow) {
        err.stack = arrow + err.stack;
        err[decorated_private_symbol] = true;
      }
    }
    function assertCrypto() {
      if (noCrypto)
        throw new ERR_NO_CRYPTO;
    }
    function assertTypeScript() {
      if (noTypeScript)
        throw new ERR_NO_TYPESCRIPT;
      if (globalThis2.WebAssembly === undefined)
        throw new ERR_WEBASSEMBLY_NOT_SUPPORTED("TypeScript");
    }
    function normalizeEncoding(enc) {
      if (enc == null || enc === "utf8" || enc === "utf-8")
        return "utf8";
      return slowCases(enc);
    }
    function slowCases(enc) {
      switch (enc.length) {
        case 4:
          if (enc === "UTF8")
            return "utf8";
          if (enc === "ucs2" || enc === "UCS2")
            return "utf16le";
          enc = StringPrototypeToLowerCase(enc);
          if (enc === "utf8")
            return "utf8";
          if (enc === "ucs2")
            return "utf16le";
          break;
        case 3:
          if (enc === "hex" || enc === "HEX" || StringPrototypeToLowerCase(enc) === "hex")
            return "hex";
          break;
        case 5:
          if (enc === "ascii")
            return "ascii";
          if (enc === "ucs-2")
            return "utf16le";
          if (enc === "UTF-8")
            return "utf8";
          if (enc === "ASCII")
            return "ascii";
          if (enc === "UCS-2")
            return "utf16le";
          enc = StringPrototypeToLowerCase(enc);
          if (enc === "utf-8")
            return "utf8";
          if (enc === "ascii")
            return "ascii";
          if (enc === "ucs-2")
            return "utf16le";
          break;
        case 6:
          if (enc === "base64")
            return "base64";
          if (enc === "latin1" || enc === "binary")
            return "latin1";
          if (enc === "BASE64")
            return "base64";
          if (enc === "LATIN1" || enc === "BINARY")
            return "latin1";
          enc = StringPrototypeToLowerCase(enc);
          if (enc === "base64")
            return "base64";
          if (enc === "latin1" || enc === "binary")
            return "latin1";
          break;
        case 7:
          if (enc === "utf16le" || enc === "UTF16LE" || StringPrototypeToLowerCase(enc) === "utf16le")
            return "utf16le";
          break;
        case 8:
          if (enc === "utf-16le" || enc === "UTF-16LE" || StringPrototypeToLowerCase(enc) === "utf-16le")
            return "utf16le";
          break;
        case 9:
          if (enc === "base64url" || enc === "BASE64URL" || StringPrototypeToLowerCase(enc) === "base64url")
            return "base64url";
          break;
        default:
          if (enc === "")
            return "utf8";
      }
    }
    function emitExperimentalWarning(feature, messagePrefix, code, ctor) {
      if (experimentalWarnings.has(feature))
        return;
      experimentalWarnings.add(feature);
      let msg = `${feature} is an experimental feature and might change at any time`;
      if (messagePrefix) {
        msg = messagePrefix + msg;
      }
      process.emitWarning(msg, "ExperimentalWarning", code, ctor);
    }
    function filterDuplicateStrings(items, low) {
      const map = new SafeMap;
      for (let i = 0;i < items.length; i++) {
        const item = items[i];
        const key = StringPrototypeToLowerCase(item);
        if (low) {
          map.set(key, key);
        } else {
          map.set(key, item);
        }
      }
      return ArrayPrototypeSort(ArrayFrom(map.values()));
    }
    function cachedResult(fn) {
      let result;
      return () => {
        if (result === undefined)
          result = fn();
        return ArrayPrototypeSlice(result);
      };
    }
    let signalsToNamesMapping;
    function getSignalsToNamesMapping() {
      if (signalsToNamesMapping !== undefined)
        return signalsToNamesMapping;
      signalsToNamesMapping = { __proto__: null };
      for (const key in signals) {
        signalsToNamesMapping[signals[key]] = key;
      }
      return signalsToNamesMapping;
    }
    function convertToValidSignal(signal) {
      if (typeof signal === "number" && getSignalsToNamesMapping()[signal])
        return signal;
      if (typeof signal === "string") {
        const signalName = signals[StringPrototypeToUpperCase(signal)];
        if (signalName)
          return signalName;
      }
      throw new ERR_UNKNOWN_SIGNAL(signal);
    }
    function convertProcessSignalToExitCode(signalCode) {
      if (validateOneOf === undefined)
        ({ validateOneOf } = require_validators());
      validateOneOf(signalCode, "signalCode", ObjectKeys(signals));
      return 128 + signals[signalCode];
    }
    function getConstructorOf(obj) {
      while (obj) {
        const descriptor = ObjectGetOwnPropertyDescriptor(obj, "constructor");
        if (descriptor !== undefined && typeof descriptor.value === "function" && descriptor.value.name !== "") {
          return descriptor.value;
        }
        obj = ObjectGetPrototypeOf(obj);
      }
      return null;
    }
    let cachedURL;
    let cachedCWD;
    function getCWDURL() {
      const { sep } = require_path();
      const { pathToFileURL } = require_url();
      let cwd;
      try {
        cwd = process.cwd();
      } catch {
        cachedURL ??= pathToFileURL(sep);
      }
      if (cwd != null && cwd !== cachedCWD) {
        cachedURL = pathToFileURL(cwd + sep);
        cachedCWD = cwd;
      }
      return cachedURL;
    }
    function getSystemErrorMessage(err) {
      return lazyUv().getErrorMessage(err);
    }
    function getSystemErrorName(err) {
      const entry = uvErrmapGet(err);
      return entry ? entry[0] : `Unknown system error ${err}`;
    }
    function getSystemErrorMap() {
      return lazyUv().getErrorMap();
    }
    const kCustomPromisifiedSymbol = SymbolFor("nodejs.util.promisify.custom");
    const kCustomPromisifyArgsSymbol = Symbol2("customPromisifyArgs");
    let validateFunction;
    function promisify(original) {
      if (validateFunction === undefined)
        ({ validateFunction } = require_validators());
      validateFunction(original, "original");
      if (original[kCustomPromisifiedSymbol]) {
        const fn = original[kCustomPromisifiedSymbol];
        validateFunction(fn, "util.promisify.custom");
        return ObjectDefineProperty(fn, kCustomPromisifiedSymbol, {
          __proto__: null,
          value: fn,
          enumerable: false,
          writable: false,
          configurable: true
        });
      }
      const argumentNames = original[kCustomPromisifyArgsSymbol];
      function fn(...args) {
        return new Promise2((resolve, reject) => {
          ArrayPrototypePush(args, (err, ...values) => {
            if (err) {
              return reject(err);
            }
            if (argumentNames !== undefined && values.length > 1) {
              const obj = {};
              for (let i = 0;i < argumentNames.length; i++)
                obj[argumentNames[i]] = values[i];
              resolve(obj);
            } else {
              resolve(values[0]);
            }
          });
          if (isPromise(ReflectApply(original, this, args))) {
            process.emitWarning("Calling promisify on a function that returns a Promise is likely a mistake.", "DeprecationWarning", "DEP0174");
          }
        });
      }
      ObjectSetPrototypeOf(fn, ObjectGetPrototypeOf(original));
      ObjectDefineProperty(fn, kCustomPromisifiedSymbol, {
        __proto__: null,
        value: fn,
        enumerable: false,
        writable: false,
        configurable: true
      });
      const descriptors = ObjectGetOwnPropertyDescriptors(original);
      const propertiesValues = ObjectValues(descriptors);
      for (let i = 0;i < propertiesValues.length; i++) {
        ObjectSetPrototypeOf(propertiesValues[i], null);
      }
      return ObjectDefineProperties(fn, descriptors);
    }
    promisify.custom = kCustomPromisifiedSymbol;
    function join(output, separator) {
      let str = "";
      if (output.length !== 0) {
        const lastIndex = output.length - 1;
        for (let i = 0;i < lastIndex; i++) {
          str += output[i];
          str += separator;
        }
        str += output[lastIndex];
      }
      return str;
    }
    function spliceOne(list, index) {
      for (;index + 1 < list.length; index++)
        list[index] = list[index + 1];
      list.pop();
    }
    const kNodeModulesRE = /^(?:.*)[\\/]node_modules[\\/]/;
    function isUnderNodeModules(filename) {
      return filename && RegExpPrototypeExec(kNodeModulesRE, filename) !== null;
    }
    let getStructuredStackImpl;
    function lazyGetStructuredStack() {
      if (getStructuredStackImpl === undefined) {
        const { runInNewContext } = require_vm();
        getStructuredStackImpl = runInNewContext(`(function() {
      try { Error.stackTraceLimit = Infinity; } catch {}
      return function structuredStack() {
        const e = new Error();
        overrideStackTrace.set(e, (err, trace) => trace);
        return e.stack;
      };
    })()`, { overrideStackTrace }, { filename: "structured-stack" });
      }
      return getStructuredStackImpl;
    }
    function getStructuredStack() {
      const getStructuredStackImpl = lazyGetStructuredStack();
      return getStructuredStackImpl();
    }
    function once(callback, { preserveReturnValue = false } = kEmptyObject) {
      let called = false;
      let returnValue;
      return function(...args) {
        if (called)
          return returnValue;
        called = true;
        const result = ReflectApply(callback, this, args);
        returnValue = preserveReturnValue ? result : undefined;
        return result;
      };
    }
    let validateUint32;
    function sleep(msec) {
      if (validateUint32 === undefined)
        ({ validateUint32 } = require_validators());
      validateUint32(msec, "msec");
      _sleep(msec);
    }
    function defineOperation(target, name, method) {
      ObjectDefineProperty(target, name, {
        __proto__: null,
        writable: true,
        enumerable: true,
        configurable: true,
        value: method
      });
    }
    function exposeInterface(target, name, interfaceObject) {
      ObjectDefineProperty(target, name, {
        __proto__: null,
        writable: true,
        enumerable: false,
        configurable: true,
        value: interfaceObject
      });
    }
    function exposeNamespace(target, name, namespaceObject) {
      ObjectDefineProperty(target, name, {
        __proto__: null,
        writable: true,
        enumerable: false,
        configurable: true,
        value: namespaceObject
      });
    }
    function defineReplaceableLazyAttribute(target, id, keys, writable = true, check) {
      let mod;
      for (let i = 0;i < keys.length; i++) {
        let get = function() {
          if (check !== undefined) {
            FunctionPrototypeCall(check, this);
          }
          if (setterCalled) {
            return value;
          }
          mod ??= __require(id);
          value ??= mod[key];
          return value;
        }, set = function(val) {
          setterCalled = true;
          value = val;
        };
        const key = keys[i];
        let value;
        let setterCalled = false;
        ObjectDefineProperty(get, "name", {
          __proto__: null,
          value: `get ${key}`
        });
        ObjectDefineProperty(set, "name", {
          __proto__: null,
          value: `set ${key}`
        });
        ObjectDefineProperty(target, key, {
          __proto__: null,
          enumerable: true,
          configurable: true,
          get,
          set: writable ? set : undefined
        });
      }
    }
    function exposeLazyInterfaces(target, id, keys) {
      defineLazyProperties(target, id, keys, false);
    }
    let _DOMException;
    const lazyDOMExceptionClass = () => {
      _DOMException ??= internalBinding("messaging").DOMException;
      return _DOMException;
    };
    const lazyDOMException = (message, name) => {
      _DOMException ??= internalBinding("messaging").DOMException;
      if (isErrorStackTraceLimitWritable()) {
        const limit = Error2.stackTraceLimit;
        Error2.stackTraceLimit = 0;
        const ex = new _DOMException(message, name);
        Error2.stackTraceLimit = limit;
        ErrorCaptureStackTrace(ex, lazyDOMException);
        return ex;
      }
      return new _DOMException(message, name);
    };
    const kEnumerableProperty = ObjectFreeze({
      __proto__: null,
      enumerable: true
    });
    const kEmptyObject = ObjectFreeze({ __proto__: null });
    function setOwnProperty(obj, key, value) {
      ObjectDefineProperty(obj, key, {
        __proto__: null,
        configurable: true,
        enumerable: true,
        value,
        writable: true
      });
      return value;
    }
    let internalGlobal;
    function getInternalGlobal() {
      if (internalGlobal == null) {
        const { runInNewContext } = require_vm();
        internalGlobal = runInNewContext("this", undefined, { contextName: "internal" });
      }
      return internalGlobal;
    }
    function SideEffectFreeRegExpPrototypeExec(regex, string) {
      const { RegExp: RegExpFromAnotherRealm } = getInternalGlobal();
      return FunctionPrototypeCall(RegExpFromAnotherRealm.prototype.exec, regex, string);
    }
    const crossRealmRegexes = new SafeWeakMap;
    function getCrossRealmRegex(regex) {
      const cached = crossRealmRegexes.get(regex);
      if (cached)
        return cached;
      let flagString = "";
      if (RegExpPrototypeGetHasIndices(regex))
        flagString += "d";
      if (RegExpPrototypeGetGlobal(regex))
        flagString += "g";
      if (RegExpPrototypeGetIgnoreCase(regex))
        flagString += "i";
      if (RegExpPrototypeGetMultiline(regex))
        flagString += "m";
      if (RegExpPrototypeGetDotAll(regex))
        flagString += "s";
      if (RegExpPrototypeGetUnicode(regex))
        flagString += "u";
      if (RegExpPrototypeGetSticky(regex))
        flagString += "y";
      const { RegExp: RegExpFromAnotherRealm } = getInternalGlobal();
      const crossRealmRegex = new RegExpFromAnotherRealm(RegExpPrototypeGetSource(regex), flagString);
      crossRealmRegexes.set(regex, crossRealmRegex);
      return crossRealmRegex;
    }
    function SideEffectFreeRegExpPrototypeSymbolReplace(regex, string, replacement) {
      return getCrossRealmRegex(regex)[SymbolReplace](string, replacement);
    }
    function SideEffectFreeRegExpPrototypeSymbolSplit(regex, string, limit = undefined) {
      return getCrossRealmRegex(regex)[SymbolSplit](string, limit);
    }
    function getLazy(initializer) {
      let value;
      let initialized = false;
      return function() {
        if (initialized === false) {
          value = initializer();
          initialized = true;
        }
        return value;
      };
    }
    function setupCoverageHooks(dir) {
      const cwd = require_execution().tryGetCwd();
      const { resolve } = require_path();
      const coverageDirectory = resolve(cwd, dir);
      const { sourceMapCacheToObject } = require_source_map_cache();
      if (process.features.inspector) {
        internalBinding("profiler").setCoverageDirectory(coverageDirectory);
        internalBinding("profiler").setSourceMapCacheGetter(sourceMapCacheToObject);
      } else {
        process.emitWarning("The inspector is disabled, " + "coverage could not be collected", "Warning");
        return "";
      }
      return coverageDirectory;
    }
    function countBinaryOnes(n) {
      n = n - (n >>> 1 & 1431655765);
      n = (n & 858993459) + (n >>> 2 & 858993459);
      return (n + (n >>> 4) & 252645135) * 16843009 >>> 24;
    }
    function getCIDR(address, netmask, family) {
      let ones = 0;
      let split = ".";
      let range = 10;
      let groupLength = 8;
      let hasZeros = false;
      let lastPos = 0;
      if (family === "IPv6") {
        split = ":";
        range = 16;
        groupLength = 16;
      }
      for (let i = 0;i < netmask.length; i++) {
        if (netmask[i] !== split) {
          if (i + 1 < netmask.length) {
            continue;
          }
          i++;
        }
        const part = StringPrototypeSlice(netmask, lastPos, i);
        lastPos = i + 1;
        if (part !== "") {
          if (hasZeros) {
            if (part !== "0") {
              return null;
            }
          } else {
            const binary = NumberParseInt(part, range);
            const binaryOnes = countBinaryOnes(binary);
            ones += binaryOnes;
            if (binaryOnes !== groupLength) {
              if (StringPrototypeIncludes(binary.toString(2), "01")) {
                return null;
              }
              hasZeros = true;
            }
          }
        }
      }
      return `${address}/${ones}`;
    }
    const handleTypes = ["TCP", "TTY", "UDP", "FILE", "PIPE", "UNKNOWN"];
    function guessHandleType(fd) {
      const type = _guessHandleType(fd);
      return handleTypes[type];
    }

    class WeakReference {
      #weak = null;
      #strong = null;
      #refCount = 0;
      constructor(object) {
        this.#weak = new SafeWeakRef(object);
      }
      incRef() {
        this.#refCount++;
        if (this.#refCount === 1) {
          const derefed = this.#weak.deref();
          if (derefed !== undefined) {
            this.#strong = derefed;
          }
        }
        return this.#refCount;
      }
      decRef() {
        this.#refCount--;
        if (this.#refCount === 0) {
          this.#strong = null;
        }
        return this.#refCount;
      }
      get() {
        return this.#weak.deref();
      }
    }
    const encodingsMap = { __proto__: null };
    for (let i = 0;i < encodings.length; ++i)
      encodingsMap[encodings[i]] = i;
    function assignFunctionName(name, fn, descriptor = kEmptyObject) {
      if (typeof name !== "string") {
        const symbolDescription = SymbolPrototypeGetDescription(name);
        assert(symbolDescription !== undefined, "Attempted to name function after descriptionless Symbol");
        name = `[${symbolDescription}]`;
      }
      return ObjectDefineProperty(fn, "name", {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        ...ObjectGetOwnPropertyDescriptor(fn, "name"),
        ...descriptor,
        value: name
      });
    }
    module.exports = {
      getLazy,
      assertCrypto,
      assertTypeScript,
      assignFunctionName,
      cachedResult,
      constructSharedArrayBuffer,
      convertProcessSignalToExitCode,
      convertToValidSignal,
      decorateErrorStack,
      defineOperation,
      defineLazyProperties,
      defineReplaceableLazyAttribute,
      deprecate,
      deprecateInstantiation,
      deprecateProperty,
      emitExperimentalWarning,
      encodingsMap,
      exposeInterface,
      exposeLazyInterfaces,
      exposeNamespace,
      filterDuplicateStrings,
      getConstructorOf,
      getCIDR,
      getCWDURL,
      getStructuredStack,
      getSystemErrorMap,
      getSystemErrorName,
      getSystemErrorMessage,
      guessHandleType,
      isError,
      isUnderNodeModules,
      isMacOS,
      isWindows,
      join,
      lazyDOMException,
      lazyDOMExceptionClass,
      normalizeEncoding,
      once,
      promisify,
      SideEffectFreeRegExpPrototypeExec,
      SideEffectFreeRegExpPrototypeSymbolReplace,
      SideEffectFreeRegExpPrototypeSymbolSplit,
      sleep,
      spliceOne,
      setupCoverageHooks,
      removeColors,
      customPromisifyArgs: kCustomPromisifyArgsSymbol,
      customInspectSymbol: SymbolFor("nodejs.util.inspect.custom"),
      kIsEncodingSymbol: Symbol2("kIsEncodingSymbol"),
      kVmBreakFirstLineSymbol: Symbol2("kVmBreakFirstLineSymbol"),
      kEmptyObject,
      kEnumerableProperty,
      setOwnProperty,
      pendingDeprecate,
      WeakReference,
      isPendingDeprecation,
      getDeprecationWarningEmitter
    };
  })(require_primordials_web(), require_internal_binding(), require_process());
});

// stub:internal/bootstrap/realm
var require_realm = __commonJS(function(exports, module) {
  module.exports = require_stub()("internal/bootstrap/realm");
});

// webstreams/bundle/shims/buffer.js
var exports_buffer = {};
__export(exports_buffer, {
  Buffer: () => Buffer
});
function normalize(encoding = "utf8") {
  const e = String(encoding).toLowerCase();
  if (!encodings.has(e))
    throw new TypeError(`Unknown encoding: ${encoding}`);
  if (e === "utf-8")
    return "utf8";
  if (e === "binary")
    return "latin1";
  return e;
}
function encode(str, encoding) {
  const e = normalize(encoding);
  if (e === "utf8")
    return encoder.encode(str);
  if (e === "hex") {
    const u8 = new Uint8Array(str.length >> 1);
    for (let i = 0;i < u8.length; i++)
      u8[i] = parseInt(str.substr(i * 2, 2), 16);
    return u8;
  }
  const u8 = new Uint8Array(str.length);
  const mask = e === "ascii" ? 127 : 255;
  for (let i = 0;i < str.length; i++)
    u8[i] = str.charCodeAt(i) & mask;
  return u8;
}
function decode(u8, encoding, start = 0, end = u8.length) {
  const e = normalize(encoding);
  const view = start === 0 && end === u8.length ? u8 : u8.subarray(start, end);
  if (e === "utf8")
    return decoder.decode(view);
  let s = "";
  if (e === "hex") {
    for (let i = 0;i < view.length; i++)
      s += view[i].toString(16).padStart(2, "0");
    return s;
  }
  const mask = e === "ascii" ? 127 : 255;
  for (let i = 0;i < view.length; i++)
    s += String.fromCharCode(view[i] & mask);
  return s;
}
function from(value, encodingOrOffset, length) {
  if (typeof value === "string")
    return encode(value, encodingOrOffset);
  if (value instanceof ArrayBuffer || typeof SharedArrayBuffer !== "undefined" && value instanceof SharedArrayBuffer) {
    return new Uint8Array(value, encodingOrOffset || 0, length === undefined ? value.byteLength - (encodingOrOffset || 0) : length);
  }
  if (ArrayBuffer.isView(value))
    return new Uint8Array(value.buffer.slice(value.byteOffset, value.byteOffset + value.byteLength));
  return Uint8Array.from(value);
}
function concat(list, total) {
  if (total === undefined)
    total = list.reduce((n, b) => n + b.length, 0);
  const out = new Uint8Array(total);
  let off = 0;
  for (const b of list) {
    if (off + b.length > total) {
      out.set(b.subarray(0, total - off), off);
      break;
    }
    out.set(b, off);
    off += b.length;
  }
  return out;
}
function Buffer() {
  throw new TypeError("lib/readable-stream Buffer is not constructible: use Buffer.from/alloc");
}
var encoder, decoder, encodings;
var init_buffer = __esm(() => {
  encoder = new TextEncoder;
  decoder = new TextDecoder;
  encodings = new Set(["utf8", "utf-8", "latin1", "binary", "ascii", "hex"]);
  Object.defineProperty(Buffer, Symbol.hasInstance, { value: (v) => v instanceof Uint8Array });
  Object.defineProperty(Buffer, Symbol.species, { value: Uint8Array });
  Buffer.from = from;
  Buffer.alloc = (n, fill) => fill === undefined ? new Uint8Array(n) : new Uint8Array(n).fill(fill);
  Buffer.allocUnsafe = (n) => new Uint8Array(n);
  Buffer.isBuffer = (v) => v instanceof Uint8Array;
  Buffer.isEncoding = (e) => typeof e === "string" && encodings.has(e.toLowerCase());
  Buffer.byteLength = (v, encoding) => typeof v === "string" ? encode(v, encoding).length : v.byteLength;
  Buffer.concat = concat;
  Buffer.decode = decode;
});

// webstreams/bundle/shims/internal_buffer.js
var require_internal_buffer = __commonJS(function(exports, module) {
  init_buffer();
  module.exports = { FastBuffer: Buffer[Symbol.species] || Uint8Array };
});

// node/lib/internal/util/inspect.js
var require_inspect = __commonJS(function(exports, module) {
  (function(primordials, internalBinding, process) {
    "use strict";
    const {
      AggregateError,
      AggregateErrorPrototype,
      Array: Array2,
      ArrayBuffer: ArrayBuffer2,
      ArrayBufferPrototype,
      ArrayIsArray,
      ArrayPrototype,
      ArrayPrototypeFilter,
      ArrayPrototypeForEach,
      ArrayPrototypeIncludes,
      ArrayPrototypeIndexOf,
      ArrayPrototypeJoin,
      ArrayPrototypeMap,
      ArrayPrototypePop,
      ArrayPrototypePush,
      ArrayPrototypePushApply,
      ArrayPrototypeSlice,
      ArrayPrototypeSort,
      ArrayPrototypeSplice,
      ArrayPrototypeUnshift,
      BigIntPrototypeValueOf,
      Boolean: Boolean2,
      BooleanPrototype,
      BooleanPrototypeValueOf,
      DataView: DataView2,
      DataViewPrototype,
      Date: Date2,
      DatePrototype,
      DatePrototypeGetTime,
      DatePrototypeToISOString,
      DatePrototypeToString,
      Error: Error2,
      ErrorPrototype,
      ErrorPrototypeToString,
      Function: Function2,
      FunctionPrototype,
      FunctionPrototypeBind,
      FunctionPrototypeCall,
      FunctionPrototypeSymbolHasInstance,
      FunctionPrototypeToString,
      JSONStringify,
      Map: Map2,
      MapPrototype,
      MapPrototypeEntries,
      MapPrototypeGetSize,
      MathFloor,
      MathMax,
      MathMin,
      MathRound,
      MathSqrt,
      MathTrunc,
      Number: Number2,
      NumberIsFinite,
      NumberIsNaN,
      NumberParseFloat,
      NumberParseInt,
      NumberPrototype,
      NumberPrototypeToString,
      NumberPrototypeValueOf,
      Object: Object2,
      ObjectAssign,
      ObjectDefineProperty,
      ObjectGetOwnPropertyDescriptor,
      ObjectGetOwnPropertyNames,
      ObjectGetOwnPropertySymbols,
      ObjectGetPrototypeOf,
      ObjectIs,
      ObjectKeys,
      ObjectPrototype,
      ObjectPrototypeHasOwnProperty,
      ObjectPrototypePropertyIsEnumerable,
      ObjectPrototypeToString,
      ObjectSeal,
      ObjectSetPrototypeOf,
      Promise: Promise2,
      PromisePrototype,
      RangeError,
      RangeErrorPrototype,
      ReflectApply,
      ReflectOwnKeys,
      RegExp: RegExp2,
      RegExpPrototype,
      RegExpPrototypeExec,
      RegExpPrototypeSymbolReplace,
      RegExpPrototypeSymbolSplit,
      RegExpPrototypeToString,
      SafeMap,
      SafeSet,
      SafeStringIterator,
      Set: Set2,
      SetPrototype,
      SetPrototypeGetSize,
      SetPrototypeValues,
      String: String2,
      StringPrototype,
      StringPrototypeCharCodeAt,
      StringPrototypeCodePointAt,
      StringPrototypeEndsWith,
      StringPrototypeIncludes,
      StringPrototypeIndexOf,
      StringPrototypeLastIndexOf,
      StringPrototypeNormalize,
      StringPrototypePadEnd,
      StringPrototypePadStart,
      StringPrototypeRepeat,
      StringPrototypeReplace,
      StringPrototypeReplaceAll,
      StringPrototypeSlice,
      StringPrototypeSplit,
      StringPrototypeStartsWith,
      StringPrototypeToLowerCase,
      StringPrototypeValueOf,
      SymbolIterator,
      SymbolPrototypeToString,
      SymbolPrototypeValueOf,
      SymbolToPrimitive,
      SymbolToStringTag,
      TypeError: TypeError2,
      TypeErrorPrototype,
      TypedArray,
      TypedArrayPrototype,
      TypedArrayPrototypeGetLength,
      TypedArrayPrototypeGetSymbolToStringTag,
      Uint8Array: Uint8Array2,
      WeakMap: WeakMap2,
      WeakMapPrototype,
      WeakSet: WeakSet2,
      WeakSetPrototype,
      globalThis: globalThis2
    } = primordials;
    const {
      constants: {
        ALL_PROPERTIES,
        ONLY_ENUMERABLE,
        kPending,
        kRejected
      },
      getOwnNonIndexProperties,
      getPromiseDetails,
      getProxyDetails,
      previewEntries,
      getConstructorName: internalGetConstructorName,
      getExternalValue
    } = internalBinding("util");
    const {
      customInspectSymbol,
      isError,
      join,
      removeColors
    } = require_util();
    const {
      isStackOverflowError
    } = require_errors();
    const {
      isAsyncFunction,
      isGeneratorFunction,
      isAnyArrayBuffer,
      isArrayBuffer,
      isArgumentsObject,
      isBoxedPrimitive,
      isDataView,
      isExternal,
      isMap,
      isMapIterator,
      isModuleNamespaceObject,
      isNativeError,
      isPromise,
      isSet,
      isSetIterator,
      isWeakMap,
      isWeakSet,
      isRegExp,
      isDate,
      isTypedArray,
      isStringObject,
      isNumberObject,
      isBooleanObject,
      isBigIntObject
    } = require_types();
    const assert = require_assert();
    const { BuiltinModule } = require_realm();
    const {
      validateObject,
      validateString,
      kValidateObjectAllowArray
    } = require_validators();
    const {
      hexSlice
    } = require_internal_buffer();
    let internalUrl;
    function pathToFileUrlHref(filepath) {
      internalUrl ??= require_url();
      return internalUrl.pathToFileURL(filepath).href;
    }
    function isURL(value) {
      internalUrl ??= require_url();
      return internalUrl.isURLInstance(value) && typeof value.href === "string";
    }
    const builtInObjects = new SafeSet(ArrayPrototypeFilter(ObjectGetOwnPropertyNames(globalThis2), (e) => RegExpPrototypeExec(/^[A-Z][a-zA-Z0-9]+$/, e) !== null));
    const isUndetectableObject = (v) => typeof v === "undefined" && v !== undefined;
    const inspectDefaultOptions = ObjectSeal({
      showHidden: false,
      depth: 2,
      colors: false,
      customInspect: true,
      showProxy: false,
      maxArrayLength: 100,
      maxStringLength: 1e4,
      breakLength: 80,
      compact: 3,
      sorted: false,
      getters: false,
      numericSeparator: false
    });
    const kObjectType = 0;
    const kArrayType = 1;
    const kArrayExtrasType = 2;
    const strEscapeSequencesRegExp = /[\x00-\x1f\x27\x5c\x7f-\x9f]|[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]/;
    const strEscapeSequencesReplacer = /[\x00-\x1f\x27\x5c\x7f-\x9f]|[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]/g;
    const strEscapeSequencesRegExpSingle = /[\x00-\x1f\x5c\x7f-\x9f]|[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]/;
    const strEscapeSequencesReplacerSingle = /[\x00-\x1f\x5c\x7f-\x9f]|[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]/g;
    const keyStrRegExp = /^[a-zA-Z_][a-zA-Z_0-9]*$/;
    const numberRegExp = /^(0|[1-9][0-9]*)$/;
    const coreModuleRegExp = /^ {4}at (?:[^/\\(]+ \(|)node:(.+):\d+:\d+\)?$/;
    const classRegExp = /^(\s+[^(]*?)\s*{/;
    const stripCommentsRegExp = /(\/\/.*?\n)|(\/\*(.|\n)*?\*\/)/g;
    const kMinLineLength = 16;
    const kWeak = 0;
    const kIterator = 1;
    const kMapEntries = 2;
    const meta = [
      "\\x00",
      "\\x01",
      "\\x02",
      "\\x03",
      "\\x04",
      "\\x05",
      "\\x06",
      "\\x07",
      "\\b",
      "\\t",
      "\\n",
      "\\x0B",
      "\\f",
      "\\r",
      "\\x0E",
      "\\x0F",
      "\\x10",
      "\\x11",
      "\\x12",
      "\\x13",
      "\\x14",
      "\\x15",
      "\\x16",
      "\\x17",
      "\\x18",
      "\\x19",
      "\\x1A",
      "\\x1B",
      "\\x1C",
      "\\x1D",
      "\\x1E",
      "\\x1F",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "\\'",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "\\\\",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "\\x7F",
      "\\x80",
      "\\x81",
      "\\x82",
      "\\x83",
      "\\x84",
      "\\x85",
      "\\x86",
      "\\x87",
      "\\x88",
      "\\x89",
      "\\x8A",
      "\\x8B",
      "\\x8C",
      "\\x8D",
      "\\x8E",
      "\\x8F",
      "\\x90",
      "\\x91",
      "\\x92",
      "\\x93",
      "\\x94",
      "\\x95",
      "\\x96",
      "\\x97",
      "\\x98",
      "\\x99",
      "\\x9A",
      "\\x9B",
      "\\x9C",
      "\\x9D",
      "\\x9E",
      "\\x9F"
    ];
    const ansi = new RegExp2("(?:\\u001B\\][\\s\\S]*?(?:\\u0007|\\u001B\\u005C|\\u009C))" + "|[\\u001B\\u009B][[\\]()#;?]*" + "(?:\\d{1,4}(?:[;:]\\d{0,4})*)?" + "[\\dA-PR-TZcf-nq-uy=><~]", "g");
    let getStringWidth;
    function getUserOptions(ctx, isCrossContext) {
      const ret = {
        stylize: ctx.stylize,
        showHidden: ctx.showHidden,
        depth: ctx.depth,
        colors: ctx.colors,
        customInspect: ctx.customInspect,
        showProxy: ctx.showProxy,
        maxArrayLength: ctx.maxArrayLength,
        maxStringLength: ctx.maxStringLength,
        breakLength: ctx.breakLength,
        compact: ctx.compact,
        sorted: ctx.sorted,
        getters: ctx.getters,
        numericSeparator: ctx.numericSeparator,
        ...ctx.userOptions
      };
      if (isCrossContext) {
        ObjectSetPrototypeOf(ret, null);
        for (const key of ObjectKeys(ret)) {
          if ((typeof ret[key] === "object" || typeof ret[key] === "function") && ret[key] !== null) {
            delete ret[key];
          }
        }
        ret.stylize = ObjectSetPrototypeOf((value, flavour) => {
          let stylized;
          try {
            stylized = `${ctx.stylize(value, flavour)}`;
          } catch {}
          if (typeof stylized !== "string")
            return value;
          return stylized;
        }, null);
      }
      return ret;
    }
    function inspect(value, opts) {
      const ctx = {
        budget: {},
        indentationLvl: 0,
        seen: [],
        currentDepth: 0,
        stylize: stylizeNoColor,
        showHidden: inspectDefaultOptions.showHidden,
        depth: inspectDefaultOptions.depth,
        colors: inspectDefaultOptions.colors,
        customInspect: inspectDefaultOptions.customInspect,
        showProxy: inspectDefaultOptions.showProxy,
        maxArrayLength: inspectDefaultOptions.maxArrayLength,
        maxStringLength: inspectDefaultOptions.maxStringLength,
        breakLength: inspectDefaultOptions.breakLength,
        compact: inspectDefaultOptions.compact,
        sorted: inspectDefaultOptions.sorted,
        getters: inspectDefaultOptions.getters,
        numericSeparator: inspectDefaultOptions.numericSeparator
      };
      if (arguments.length > 1) {
        if (arguments.length > 2) {
          if (arguments[2] !== undefined) {
            ctx.depth = arguments[2];
          }
          if (arguments.length > 3 && arguments[3] !== undefined) {
            ctx.colors = arguments[3];
          }
        }
        if (typeof opts === "boolean") {
          ctx.showHidden = opts;
        } else if (opts) {
          const optKeys = ObjectKeys(opts);
          for (let i = 0;i < optKeys.length; ++i) {
            const key = optKeys[i];
            if (ObjectPrototypeHasOwnProperty(inspectDefaultOptions, key) || key === "stylize") {
              ctx[key] = opts[key];
            } else if (ctx.userOptions === undefined) {
              ctx.userOptions = opts;
            }
          }
        }
      }
      if (ctx.colors)
        ctx.stylize = stylizeWithColor;
      if (ctx.maxArrayLength === null)
        ctx.maxArrayLength = Infinity;
      if (ctx.maxStringLength === null)
        ctx.maxStringLength = Infinity;
      return formatValue(ctx, value, 0);
    }
    inspect.custom = customInspectSymbol;
    ObjectDefineProperty(inspect, "defaultOptions", {
      __proto__: null,
      get() {
        return inspectDefaultOptions;
      },
      set(options) {
        validateObject(options, "options");
        return ObjectAssign(inspectDefaultOptions, options);
      }
    });
    const defaultFG = 39;
    const defaultBG = 49;
    inspect.colors = {
      __proto__: null,
      reset: [0, 0],
      bold: [1, 22],
      dim: [2, 22],
      italic: [3, 23],
      underline: [4, 24],
      blink: [5, 25],
      inverse: [7, 27],
      hidden: [8, 28],
      strikethrough: [9, 29],
      doubleunderline: [21, 24],
      black: [30, defaultFG],
      red: [31, defaultFG],
      green: [32, defaultFG],
      yellow: [33, defaultFG],
      blue: [34, defaultFG],
      magenta: [35, defaultFG],
      cyan: [36, defaultFG],
      white: [37, defaultFG],
      bgBlack: [40, defaultBG],
      bgRed: [41, defaultBG],
      bgGreen: [42, defaultBG],
      bgYellow: [43, defaultBG],
      bgBlue: [44, defaultBG],
      bgMagenta: [45, defaultBG],
      bgCyan: [46, defaultBG],
      bgWhite: [47, defaultBG],
      framed: [51, 54],
      overlined: [53, 55],
      gray: [90, defaultFG],
      redBright: [91, defaultFG],
      greenBright: [92, defaultFG],
      yellowBright: [93, defaultFG],
      blueBright: [94, defaultFG],
      magentaBright: [95, defaultFG],
      cyanBright: [96, defaultFG],
      whiteBright: [97, defaultFG],
      bgGray: [100, defaultBG],
      bgRedBright: [101, defaultBG],
      bgGreenBright: [102, defaultBG],
      bgYellowBright: [103, defaultBG],
      bgBlueBright: [104, defaultBG],
      bgMagentaBright: [105, defaultBG],
      bgCyanBright: [106, defaultBG],
      bgWhiteBright: [107, defaultBG]
    };
    function defineColorAlias(target, alias) {
      ObjectDefineProperty(inspect.colors, alias, {
        __proto__: null,
        get() {
          return this[target];
        },
        set(value) {
          this[target] = value;
        },
        configurable: true,
        enumerable: false
      });
    }
    defineColorAlias("gray", "grey");
    defineColorAlias("gray", "blackBright");
    defineColorAlias("bgGray", "bgGrey");
    defineColorAlias("bgGray", "bgBlackBright");
    defineColorAlias("dim", "faint");
    defineColorAlias("strikethrough", "crossedout");
    defineColorAlias("strikethrough", "strikeThrough");
    defineColorAlias("strikethrough", "crossedOut");
    defineColorAlias("hidden", "conceal");
    defineColorAlias("inverse", "swapColors");
    defineColorAlias("inverse", "swapcolors");
    defineColorAlias("doubleunderline", "doubleUnderline");
    inspect.styles = ObjectAssign({ __proto__: null }, {
      special: "cyan",
      number: "yellow",
      bigint: "yellow",
      boolean: "yellow",
      undefined: "grey",
      null: "bold",
      string: "green",
      symbol: "green",
      date: "magenta",
      regexp: highlightRegExp,
      module: "underline"
    });
    inspect.styles.regexp.colors = ["green", "red", "yellow", "cyan", "magenta"];
    const highlightRegExpColors = inspect.styles.regexp.colors.slice();
    function highlightRegExp(regexpString) {
      let out = "";
      let i = 0;
      let depth = 0;
      let inClass = false;
      const paletteNames = highlightRegExp.colors?.length > 0 ? highlightRegExp.colors : highlightRegExpColors;
      const palette = paletteNames.reduce((acc, name) => {
        const color = inspect.colors[name];
        if (color)
          acc.push([`\x1B[${color[0]}m`, `\x1B[${color[1]}m`]);
        return acc;
      }, []);
      function writeGroup(start, end, decreaseDepth = 1) {
        let seq = "";
        i++;
        while (i < regexpString.length && regexpString[i] !== end) {
          seq += regexpString[i++];
        }
        if (i < regexpString.length) {
          depth -= decreaseDepth;
          write(start);
          writeDepth(seq, 1, 1);
          write(end);
          depth += decreaseDepth;
        } else {
          writeDepth(start, 1, -seq.length);
        }
      }
      const write = (str) => {
        const idx = depth % palette.length;
        const color = palette[idx] ?? palette[0];
        out += color[0] + str + color[1];
        return idx;
      };
      function writeDepth(str, incDepth, incI) {
        depth += incDepth;
        write(str);
        depth -= incDepth;
        i += incI;
      }
      write("/");
      depth++;
      i = 1;
      while (i < regexpString.length) {
        const ch = regexpString[i];
        if (inClass) {
          if (ch === "\\") {
            let seq = "\\";
            i++;
            if (i < regexpString.length) {
              seq += regexpString[i++];
              const next = seq[1];
              if (next === "u" && regexpString[i] === "{") {
                writeGroup(`${seq}{`, "}", 0);
                continue;
              } else if ((next === "p" || next === "P") && regexpString[i] === "{") {
                writeGroup(`${seq}{`, "}", 0);
                continue;
              } else if (seq[1] === "x") {
                seq += regexpString.slice(i, i + 2);
                i += 2;
              }
            }
            write(seq);
          } else if (ch === "]") {
            depth--;
            write("]");
            i++;
            inClass = false;
          } else if (ch === "-" && regexpString[i - 1] !== "[" && i + 1 < regexpString.length && regexpString[i + 1] !== "]") {
            writeDepth("-", 1, 1);
          } else {
            write(ch);
            i++;
          }
        } else if (ch === "[") {
          write("[");
          depth++;
          i++;
          inClass = true;
        } else if (ch === "(") {
          write("(");
          depth++;
          i++;
          if (i < regexpString.length && regexpString[i] === "?") {
            i++;
            const a = i < regexpString.length ? regexpString[i] : "";
            if (a === ":" || a === "=" || a === "!") {
              writeDepth(`?${a}`, -1, 1);
            } else {
              const b = i + 1 < regexpString.length ? regexpString[i + 1] : "";
              if (a === "<" && (b === "=" || b === "!")) {
                writeDepth(`?<${b}`, -1, 2);
              } else if (a === "<") {
                i++;
                const start = i;
                while (i < regexpString.length && regexpString[i] !== ">") {
                  i++;
                }
                const name = regexpString.slice(start, i);
                if (i < regexpString.length && regexpString[i] === ">") {
                  depth--;
                  write("?<");
                  writeDepth(name, 1, 0);
                  write(">");
                  depth++;
                  i++;
                } else {
                  writeDepth("?<", -1, 0);
                  write(name);
                }
              } else {
                write("?");
              }
            }
          }
        } else if (ch === ")") {
          depth--;
          write(")");
          i++;
        } else if (ch === "\\") {
          let seq = "\\";
          i++;
          if (i < regexpString.length) {
            seq += regexpString[i++];
            const next = seq[1];
            if (i < regexpString.length) {
              if (next === "u" && regexpString[i] === "{") {
                writeGroup(`${seq}{`, "}", 0);
                continue;
              } else if (next === "x") {
                seq += regexpString.slice(i, i + 2);
                i += 2;
              } else if (next >= "0" && next <= "9") {
                while (i < regexpString.length && regexpString[i] >= "0" && regexpString[i] <= "9") {
                  seq += regexpString[i++];
                }
              } else if (next === "k" && regexpString[i] === "<") {
                writeGroup(`${seq}<`, ">");
                continue;
              } else if ((next === "p" || next === "P") && regexpString[i] === "{") {
                writeGroup(`${seq}{`, "}", 0);
                continue;
              }
            }
          }
          writeDepth(seq, 1, 0);
        } else if (ch === "|" || ch === "+" || ch === "*" || ch === "?" || ch === "," || ch === "^" || ch === "$") {
          writeDepth(ch, 3, 1);
        } else if (ch === "{") {
          i++;
          let digits = "";
          while (i < regexpString.length && regexpString[i] >= "0" && regexpString[i] <= "9") {
            digits += regexpString[i++];
          }
          if (digits) {
            write("{");
            depth++;
            writeDepth(digits, 1, 0);
          }
          if (i < regexpString.length) {
            if (regexpString[i] === ",") {
              if (!digits) {
                write("{");
                depth++;
              }
              write(",");
              i++;
            } else if (!digits) {
              depth += 1;
              write("{");
              depth -= 1;
              continue;
            }
          }
          let digits2 = "";
          while (i < regexpString.length && regexpString[i] >= "0" && regexpString[i] <= "9") {
            digits2 += regexpString[i++];
          }
          if (digits2) {
            writeDepth(digits2, 1, 0);
          }
          if (i < regexpString.length && regexpString[i] === "}") {
            depth--;
            write("}");
            i++;
          }
          if (i < regexpString.length && regexpString[i] === "?") {
            writeDepth("?", 3, 1);
          }
        } else if (ch === ".") {
          writeDepth(ch, 2, 1);
        } else if (ch === "/") {
          break;
        } else {
          writeDepth(ch, 1, 1);
        }
      }
      writeDepth("/", -1, 1);
      if (i < regexpString.length) {
        write(regexpString.slice(i));
      }
      return out;
    }
    function addQuotes(str, quotes) {
      if (quotes === -1) {
        return `"${str}"`;
      }
      if (quotes === -2) {
        return `\`${str}\``;
      }
      return `'${str}'`;
    }
    function escapeFn(str) {
      const charCode = StringPrototypeCharCodeAt(str);
      return meta.length > charCode ? meta[charCode] : `\\u${NumberPrototypeToString(charCode, 16)}`;
    }
    function strEscape(str) {
      let escapeTest = strEscapeSequencesRegExp;
      let escapeReplace = strEscapeSequencesReplacer;
      let singleQuote = 39;
      if (StringPrototypeIncludes(str, "'")) {
        if (!StringPrototypeIncludes(str, '"')) {
          singleQuote = -1;
        } else if (!StringPrototypeIncludes(str, "`") && !StringPrototypeIncludes(str, "${")) {
          singleQuote = -2;
        }
        if (singleQuote !== 39) {
          escapeTest = strEscapeSequencesRegExpSingle;
          escapeReplace = strEscapeSequencesReplacerSingle;
        }
      }
      if (str.length < 5000 && RegExpPrototypeExec(escapeTest, str) === null)
        return addQuotes(str, singleQuote);
      if (str.length > 100) {
        str = RegExpPrototypeSymbolReplace(escapeReplace, str, escapeFn);
        return addQuotes(str, singleQuote);
      }
      let result = "";
      let last = 0;
      for (let i = 0;i < str.length; i++) {
        const point = StringPrototypeCharCodeAt(str, i);
        if (point === singleQuote || point === 92 || point < 32 || point > 126 && point < 160) {
          if (last === i) {
            result += meta[point];
          } else {
            result += `${StringPrototypeSlice(str, last, i)}${meta[point]}`;
          }
          last = i + 1;
        } else if (point >= 55296 && point <= 57343) {
          if (point <= 56319 && i + 1 < str.length) {
            const point = StringPrototypeCharCodeAt(str, i + 1);
            if (point >= 56320 && point <= 57343) {
              i++;
              continue;
            }
          }
          result += `${StringPrototypeSlice(str, last, i)}\\u${NumberPrototypeToString(point, 16)}`;
          last = i + 1;
        }
      }
      if (last !== str.length) {
        result += StringPrototypeSlice(str, last);
      }
      return addQuotes(result, singleQuote);
    }
    function stylizeWithColor(str, styleType) {
      const style = inspect.styles[styleType];
      if (style !== undefined) {
        const color = inspect.colors[style];
        if (color !== undefined) {
          return `\x1B[${color[0]}m${str}\x1B[${color[1]}m`;
        }
        if (typeof style === "function") {
          return style(str);
        }
      }
      return str;
    }
    function stylizeNoColor(str) {
      return str;
    }
    function getEmptyFormatArray() {
      return [];
    }
    function isInstanceof(object, proto) {
      try {
        return object instanceof proto;
      } catch {
        return false;
      }
    }
    const wellKnownPrototypes = new SafeMap().set(ArrayPrototype, { name: "Array", constructor: Array2 }).set(ArrayBufferPrototype, { name: "ArrayBuffer", constructor: ArrayBuffer2 }).set(FunctionPrototype, { name: "Function", constructor: Function2 }).set(MapPrototype, { name: "Map", constructor: Map2 }).set(SetPrototype, { name: "Set", constructor: Set2 }).set(ObjectPrototype, { name: "Object", constructor: Object2 }).set(TypedArrayPrototype, { name: "TypedArray", constructor: TypedArray }).set(RegExpPrototype, { name: "RegExp", constructor: RegExp2 }).set(DatePrototype, { name: "Date", constructor: Date2 }).set(DataViewPrototype, { name: "DataView", constructor: DataView2 }).set(ErrorPrototype, { name: "Error", constructor: Error2 }).set(AggregateErrorPrototype, { name: "AggregateError", constructor: AggregateError }).set(RangeErrorPrototype, { name: "RangeError", constructor: RangeError }).set(TypeErrorPrototype, { name: "TypeError", constructor: TypeError2 }).set(BooleanPrototype, { name: "Boolean", constructor: Boolean2 }).set(NumberPrototype, { name: "Number", constructor: Number2 }).set(StringPrototype, { name: "String", constructor: String2 }).set(PromisePrototype, { name: "Promise", constructor: Promise2 }).set(WeakMapPrototype, { name: "WeakMap", constructor: WeakMap2 }).set(WeakSetPrototype, { name: "WeakSet", constructor: WeakSet2 });
    function getConstructorName(obj, ctx, recurseTimes, protoProps) {
      let firstProto;
      const tmp = obj;
      while (obj || isUndetectableObject(obj)) {
        const wellKnownPrototypeNameAndConstructor = wellKnownPrototypes.get(obj);
        if (wellKnownPrototypeNameAndConstructor !== undefined) {
          const { name, constructor } = wellKnownPrototypeNameAndConstructor;
          if (FunctionPrototypeSymbolHasInstance(constructor, tmp)) {
            if (protoProps !== undefined && firstProto !== obj) {
              addPrototypeProperties(ctx, tmp, firstProto || tmp, recurseTimes, protoProps);
            }
            return name;
          }
        }
        const descriptor = ObjectGetOwnPropertyDescriptor(obj, "constructor");
        if (descriptor !== undefined && typeof descriptor.value === "function" && descriptor.value.name !== "" && isInstanceof(tmp, descriptor.value)) {
          if (protoProps !== undefined && (firstProto !== obj || !builtInObjects.has(descriptor.value.name))) {
            addPrototypeProperties(ctx, tmp, firstProto || tmp, recurseTimes, protoProps);
          }
          return String2(descriptor.value.name);
        }
        obj = ObjectGetPrototypeOf(obj);
        if (firstProto === undefined) {
          firstProto = obj;
        }
      }
      if (firstProto === null) {
        return null;
      }
      const res = internalGetConstructorName(tmp);
      if (recurseTimes > ctx.depth && ctx.depth !== null) {
        return `${res} <Complex prototype>`;
      }
      const protoConstr = getConstructorName(firstProto, ctx, recurseTimes + 1, protoProps);
      if (protoConstr === null) {
        return `${res} <${inspect(firstProto, {
          ...ctx,
          customInspect: false,
          depth: -1
        })}>`;
      }
      return `${res} <${protoConstr}>`;
    }
    function addPrototypeProperties(ctx, main, obj, recurseTimes, output) {
      let depth = 0;
      let keys;
      let keySet;
      do {
        if (depth !== 0 || main === obj) {
          obj = ObjectGetPrototypeOf(obj);
          if (obj === null) {
            return;
          }
          const descriptor = ObjectGetOwnPropertyDescriptor(obj, "constructor");
          if (descriptor !== undefined && typeof descriptor.value === "function" && builtInObjects.has(descriptor.value.name)) {
            return;
          }
        }
        if (depth === 0) {
          keySet = new SafeSet;
        } else {
          ArrayPrototypeForEach(keys, (key) => keySet.add(key));
        }
        keys = ReflectOwnKeys(obj);
        ArrayPrototypePush(ctx.seen, main);
        for (const key of keys) {
          if (key === "constructor" || ObjectPrototypeHasOwnProperty(main, key) || depth !== 0 && keySet.has(key)) {
            continue;
          }
          const desc = ObjectGetOwnPropertyDescriptor(obj, key);
          if (typeof desc.value === "function") {
            continue;
          }
          const value = formatProperty(ctx, obj, recurseTimes, key, kObjectType, desc, main);
          if (ctx.colors) {
            ArrayPrototypePush(output, `\x1B[2m${value}\x1B[22m`);
          } else {
            ArrayPrototypePush(output, value);
          }
        }
        ArrayPrototypePop(ctx.seen);
      } while (++depth !== 3);
    }
    function getPrefix(constructor, tag, fallback, size = "") {
      if (constructor === null) {
        if (tag !== "" && fallback !== tag) {
          return `[${fallback}${size}: null prototype] [${tag}] `;
        }
        return `[${fallback}${size}: null prototype] `;
      }
      if (tag !== "") {
        const dot = StringPrototypeLastIndexOf(tag, ".");
        if (constructor === (dot >= 1 ? StringPrototypeSlice(tag, dot + 1) : tag)) {
          return `${tag}${size} `;
        }
        return `${constructor}${size} [${tag}] `;
      }
      return `${constructor}${size} `;
    }
    function getKeys(value, showHidden) {
      let keys;
      const symbols = ObjectGetOwnPropertySymbols(value);
      if (showHidden) {
        keys = ObjectGetOwnPropertyNames(value);
        if (symbols.length !== 0)
          ArrayPrototypePushApply(keys, symbols);
      } else {
        try {
          keys = ObjectKeys(value);
        } catch (err) {
          assert(isNativeError(err) && err.name === "ReferenceError" && isModuleNamespaceObject(value));
          keys = ObjectGetOwnPropertyNames(value);
        }
        if (symbols.length !== 0) {
          const filter = (key) => ObjectPrototypePropertyIsEnumerable(value, key);
          ArrayPrototypePushApply(keys, ArrayPrototypeFilter(symbols, filter));
        }
      }
      return keys;
    }
    function getCtxStyle(value, constructor, tag) {
      let fallback = "";
      if (constructor === null) {
        fallback = internalGetConstructorName(value);
        if (fallback === tag) {
          fallback = "Object";
        }
      }
      return getPrefix(constructor, tag, fallback);
    }
    function formatProxy(ctx, proxy, recurseTimes) {
      if (recurseTimes > ctx.depth && ctx.depth !== null) {
        return ctx.stylize("Proxy [Array]", "special");
      }
      recurseTimes += 1;
      ctx.indentationLvl += 2;
      const res = [
        formatValue(ctx, proxy[0], recurseTimes),
        formatValue(ctx, proxy[1], recurseTimes)
      ];
      ctx.indentationLvl -= 2;
      return reduceToSingleString(ctx, res, "", ["Proxy [", "]"], kArrayExtrasType, recurseTimes);
    }
    function formatValue(ctx, value, recurseTimes, typedArray) {
      if (typeof value !== "object" && typeof value !== "function" && !isUndetectableObject(value)) {
        return formatPrimitive(ctx.stylize, value, ctx);
      }
      if (value === null) {
        return ctx.stylize("null", "null");
      }
      const context = value;
      let proxies = 0;
      let proxy = getProxyDetails(value, !!ctx.showProxy);
      if (proxy !== undefined) {
        if (ctx.showProxy) {
          if (proxy[0] === null) {
            return ctx.stylize("<Revoked Proxy>", "special");
          }
          return formatProxy(ctx, proxy, recurseTimes);
        }
        do {
          if (proxy === null) {
            let formatted = ctx.stylize("<Revoked Proxy>", "special");
            for (let i = 0;i < proxies; i++) {
              formatted = `${ctx.stylize("Proxy(", "special")}${formatted}${ctx.stylize(")", "special")}`;
            }
            return formatted;
          }
          value = proxy;
          proxy = getProxyDetails(value, false);
          proxies += 1;
        } while (proxy !== undefined);
      }
      if (ctx.customInspect) {
        const maybeCustom = value[customInspectSymbol];
        if (typeof maybeCustom === "function" && maybeCustom !== inspect && ObjectGetOwnPropertyDescriptor(value, "constructor")?.value?.prototype !== value) {
          const depth = ctx.depth === null ? null : ctx.depth - recurseTimes;
          const isCrossContext = proxies !== 0 || !FunctionPrototypeSymbolHasInstance(Object2, context);
          const ret = FunctionPrototypeCall(maybeCustom, context, depth, getUserOptions(ctx, isCrossContext), inspect);
          if (ret !== context) {
            if (typeof ret !== "string") {
              return formatValue(ctx, ret, recurseTimes);
            }
            return StringPrototypeReplaceAll(ret, `
`, `
${StringPrototypeRepeat(" ", ctx.indentationLvl)}`);
          }
        }
      }
      if (ctx.seen.includes(value)) {
        let index = 1;
        if (ctx.circular === undefined) {
          ctx.circular = new SafeMap;
          ctx.circular.set(value, index);
        } else {
          index = ctx.circular.get(value);
          if (index === undefined) {
            index = ctx.circular.size + 1;
            ctx.circular.set(value, index);
          }
        }
        return ctx.stylize(`[Circular *${index}]`, "special");
      }
      let formatted = formatRaw(ctx, value, recurseTimes, typedArray);
      if (proxies !== 0) {
        for (let i = 0;i < proxies; i++) {
          formatted = `${ctx.stylize("Proxy(", "special")}${formatted}${ctx.stylize(")", "special")}`;
        }
      }
      return formatted;
    }
    function formatRaw(ctx, value, recurseTimes, typedArray) {
      let keys;
      let protoProps;
      if (ctx.showHidden && (recurseTimes <= ctx.depth || ctx.depth === null)) {
        protoProps = [];
      }
      const constructor = getConstructorName(value, ctx, recurseTimes, protoProps);
      if (protoProps !== undefined && protoProps.length === 0) {
        protoProps = undefined;
      }
      let tag = "";
      try {
        tag = value[SymbolToStringTag];
      } catch {}
      if (typeof tag !== "string" || tag !== "" && (ctx.showHidden ? ObjectPrototypeHasOwnProperty : ObjectPrototypePropertyIsEnumerable)(value, SymbolToStringTag)) {
        tag = "";
      }
      let base = "";
      let formatter = getEmptyFormatArray;
      let braces;
      let noIterator = true;
      let i = 0;
      const filter = ctx.showHidden ? ALL_PROPERTIES : ONLY_ENUMERABLE;
      let extrasType = kObjectType;
      let extraKeys;
      if (SymbolIterator in value || constructor === null) {
        noIterator = false;
        if (ArrayIsArray(value)) {
          const prefix = constructor !== "Array" || tag !== "" ? getPrefix(constructor, tag, "Array", `(${value.length})`) : "";
          keys = getOwnNonIndexProperties(value, filter);
          braces = [`${prefix}[`, "]"];
          if (value.length === 0 && keys.length === 0 && protoProps === undefined)
            return `${braces[0]}]`;
          extrasType = kArrayExtrasType;
          formatter = formatArray;
        } else if (isSet(value)) {
          const size = SetPrototypeGetSize(value);
          const prefix = getPrefix(constructor, tag, "Set", `(${size})`);
          keys = getKeys(value, ctx.showHidden);
          formatter = constructor !== null ? FunctionPrototypeBind(formatSet, null, value) : FunctionPrototypeBind(formatSet, null, SetPrototypeValues(value));
          if (size === 0 && keys.length === 0 && protoProps === undefined)
            return `${prefix}{}`;
          braces = [`${prefix}{`, "}"];
        } else if (isMap(value)) {
          const size = MapPrototypeGetSize(value);
          const prefix = getPrefix(constructor, tag, "Map", `(${size})`);
          keys = getKeys(value, ctx.showHidden);
          formatter = constructor !== null ? FunctionPrototypeBind(formatMap, null, value) : FunctionPrototypeBind(formatMap, null, MapPrototypeEntries(value));
          if (size === 0 && keys.length === 0 && protoProps === undefined)
            return `${prefix}{}`;
          braces = [`${prefix}{`, "}"];
        } else if (isTypedArray(value)) {
          keys = getOwnNonIndexProperties(value, filter);
          let bound = value;
          let fallback = "";
          if (constructor === null) {
            fallback = TypedArrayPrototypeGetSymbolToStringTag(value);
            bound = new primordials[fallback](value);
          }
          const size = TypedArrayPrototypeGetLength(value);
          const prefix = getPrefix(constructor, tag, fallback, `(${size})`);
          braces = [`${prefix}[`, "]"];
          if (value.length === 0 && keys.length === 0 && !ctx.showHidden)
            return `${braces[0]}]`;
          formatter = FunctionPrototypeBind(formatTypedArray, null, bound, size);
          extrasType = kArrayExtrasType;
          if (ctx.showHidden) {
            extraKeys = ["BYTES_PER_ELEMENT", "length", "byteLength", "byteOffset", "buffer"];
            typedArray = true;
          }
        } else if (isMapIterator(value)) {
          keys = getKeys(value, ctx.showHidden);
          braces = getIteratorBraces("Map", tag);
          formatter = FunctionPrototypeBind(formatIterator, null, braces);
        } else if (isSetIterator(value)) {
          keys = getKeys(value, ctx.showHidden);
          braces = getIteratorBraces("Set", tag);
          formatter = FunctionPrototypeBind(formatIterator, null, braces);
        } else {
          noIterator = true;
        }
      }
      if (noIterator) {
        keys = getKeys(value, ctx.showHidden);
        braces = ["{", "}"];
        if (typeof value === "function") {
          base = getFunctionBase(ctx, value, constructor, tag);
          if (keys.length === 0 && protoProps === undefined)
            return ctx.stylize(base, "special");
        } else if (constructor === "Object") {
          if (isArgumentsObject(value)) {
            braces[0] = "[Arguments] {";
          } else if (tag !== "") {
            braces[0] = `${getPrefix(constructor, tag, "Object")}{`;
          }
          if (keys.length === 0 && protoProps === undefined) {
            return `${braces[0]}}`;
          }
        } else if (isRegExp(value)) {
          base = RegExpPrototypeToString(constructor !== null ? value : new RegExp2(value));
          const prefix = getPrefix(constructor, tag, "RegExp");
          if (prefix !== "RegExp ")
            base = `${prefix}${base}`;
          base = ctx.stylize(base, "regexp");
          if (keys.length === 0 && protoProps === undefined || recurseTimes > ctx.depth && ctx.depth !== null) {
            return base;
          }
        } else if (isDate(value)) {
          base = NumberIsNaN(DatePrototypeGetTime(value)) ? DatePrototypeToString(value) : DatePrototypeToISOString(value);
          const prefix = getPrefix(constructor, tag, "Date");
          if (prefix !== "Date ")
            base = `${prefix}${base}`;
          if (keys.length === 0 && protoProps === undefined) {
            return ctx.stylize(base, "date");
          }
        } else if (isError(value)) {
          base = formatError(value, constructor, tag, ctx, keys);
          if (keys.length === 0 && protoProps === undefined)
            return base;
        } else if (isAnyArrayBuffer(value)) {
          const arrayType = isArrayBuffer(value) ? "ArrayBuffer" : "SharedArrayBuffer";
          const prefix = getPrefix(constructor, tag, arrayType);
          if (typedArray === undefined) {
            formatter = formatArrayBuffer;
          } else if (keys.length === 0 && protoProps === undefined) {
            return prefix + `{ [byteLength]: ${formatNumber(ctx.stylize, value.byteLength, false)} }`;
          }
          braces[0] = `${prefix}{`;
          extraKeys = ["byteLength"];
        } else if (isDataView(value)) {
          braces[0] = `${getPrefix(constructor, tag, "DataView")}{`;
          extraKeys = ["byteLength", "byteOffset", "buffer"];
        } else if (isPromise(value)) {
          braces[0] = `${getPrefix(constructor, tag, "Promise")}{`;
          formatter = formatPromise;
        } else if (isWeakSet(value)) {
          braces[0] = `${getPrefix(constructor, tag, "WeakSet")}{`;
          formatter = ctx.showHidden ? formatWeakSet : formatWeakCollection;
        } else if (isWeakMap(value)) {
          braces[0] = `${getPrefix(constructor, tag, "WeakMap")}{`;
          formatter = ctx.showHidden ? formatWeakMap : formatWeakCollection;
        } else if (isModuleNamespaceObject(value)) {
          braces[0] = `${getPrefix(constructor, tag, "Module")}{`;
          formatter = formatNamespaceObject.bind(null, keys);
        } else if (isBoxedPrimitive(value)) {
          base = getBoxedBase(value, ctx, keys, constructor, tag);
          if (keys.length === 0 && protoProps === undefined) {
            return base;
          }
        } else if (isURL(value) && !(recurseTimes > ctx.depth && ctx.depth !== null)) {
          base = value.href;
          if (keys.length === 0 && protoProps === undefined) {
            return base;
          }
        } else {
          if (keys.length === 0 && protoProps === undefined) {
            if (isExternal(value)) {
              const address = getExternalValue(value).toString(16);
              return ctx.stylize(`[External: ${address}]`, "special");
            }
            return `${getCtxStyle(value, constructor, tag)}{}`;
          }
          braces[0] = `${getCtxStyle(value, constructor, tag)}{`;
        }
      }
      if (recurseTimes > ctx.depth && ctx.depth !== null) {
        let constructorName = StringPrototypeSlice(getCtxStyle(value, constructor, tag), 0, -1);
        if (constructor !== null)
          constructorName = `[${constructorName}]`;
        return ctx.stylize(constructorName, "special");
      }
      recurseTimes += 1;
      ctx.seen.push(value);
      ctx.currentDepth = recurseTimes;
      let output;
      const indentationLvl = ctx.indentationLvl;
      try {
        output = formatter(ctx, value, recurseTimes);
        if (extraKeys !== undefined) {
          for (i = 0;i < extraKeys.length; i++) {
            let formatted;
            try {
              formatted = formatExtraProperties(ctx, value, recurseTimes, extraKeys[i], typedArray);
            } catch {
              const tempValue = { [extraKeys[i]]: value.buffer[extraKeys[i]] };
              formatted = formatExtraProperties(ctx, tempValue, recurseTimes, extraKeys[i], typedArray);
            }
            ArrayPrototypePush(output, formatted);
          }
        }
        for (i = 0;i < keys.length; i++) {
          ArrayPrototypePush(output, formatProperty(ctx, value, recurseTimes, keys[i], extrasType));
        }
        if (protoProps !== undefined) {
          ArrayPrototypePushApply(output, protoProps);
        }
      } catch (err) {
        if (!isStackOverflowError(err))
          throw err;
        const constructorName = StringPrototypeSlice(getCtxStyle(value, constructor, tag), 0, -1);
        return handleMaxCallStackSize(ctx, err, constructorName, indentationLvl);
      }
      if (ctx.circular !== undefined) {
        const index = ctx.circular.get(value);
        if (index !== undefined) {
          const reference = ctx.stylize(`<ref *${index}>`, "special");
          if (ctx.compact !== true) {
            base = base === "" ? reference : `${reference} ${base}`;
          } else {
            braces[0] = `${reference} ${braces[0]}`;
          }
        }
      }
      ctx.seen.pop();
      if (ctx.sorted) {
        const comparator = ctx.sorted === true ? undefined : ctx.sorted;
        if (extrasType === kObjectType) {
          ArrayPrototypeSort(output, comparator);
        } else if (keys.length > 1) {
          const sorted = ArrayPrototypeSort(ArrayPrototypeSlice(output, output.length - keys.length), comparator);
          ArrayPrototypeUnshift(sorted, output, output.length - keys.length, keys.length);
          ReflectApply(ArrayPrototypeSplice, null, sorted);
        }
      }
      const res = reduceToSingleString(ctx, output, base, braces, extrasType, recurseTimes, value);
      const budget = ctx.budget[ctx.indentationLvl] || 0;
      const newLength = budget + res.length;
      ctx.budget[ctx.indentationLvl] = newLength;
      if (newLength > 2 ** 27) {
        ctx.depth = -1;
      }
      return res;
    }
    function getIteratorBraces(type, tag) {
      if (tag !== `${type} Iterator`) {
        if (tag !== "")
          tag += "] [";
        tag += `${type} Iterator`;
      }
      return [`[${tag}] {`, "}"];
    }
    function getBoxedBase(value, ctx, keys, constructor, tag) {
      let fn;
      let type;
      if (isNumberObject(value)) {
        fn = NumberPrototypeValueOf;
        type = "Number";
      } else if (isStringObject(value)) {
        fn = StringPrototypeValueOf;
        type = "String";
        keys.splice(0, value.length);
      } else if (isBooleanObject(value)) {
        fn = BooleanPrototypeValueOf;
        type = "Boolean";
      } else if (isBigIntObject(value)) {
        fn = BigIntPrototypeValueOf;
        type = "BigInt";
      } else {
        fn = SymbolPrototypeValueOf;
        type = "Symbol";
      }
      let base = `[${type}`;
      if (type !== constructor) {
        if (constructor === null) {
          base += " (null prototype)";
        } else {
          base += ` (${constructor})`;
        }
      }
      base += `: ${formatPrimitive(stylizeNoColor, fn(value), ctx)}]`;
      if (tag !== "" && tag !== constructor) {
        base += ` [${tag}]`;
      }
      if (keys.length !== 0 || ctx.stylize === stylizeNoColor)
        return base;
      return ctx.stylize(base, StringPrototypeToLowerCase(type));
    }
    function getClassBase(value, constructor, tag) {
      const hasName = ObjectPrototypeHasOwnProperty(value, "name");
      const name = hasName && value.name || "(anonymous)";
      let base = `class ${name}`;
      if (constructor !== "Function" && constructor !== null) {
        base += ` [${constructor}]`;
      }
      if (tag !== "" && constructor !== tag) {
        base += ` [${tag}]`;
      }
      if (constructor !== null) {
        const superName = ObjectGetPrototypeOf(value).name;
        if (superName) {
          base += ` extends ${superName}`;
        }
      } else {
        base += " extends [null prototype]";
      }
      return `[${base}]`;
    }
    function getFunctionBase(ctx, value, constructor, tag) {
      const stringified = FunctionPrototypeToString(value);
      if (StringPrototypeStartsWith(stringified, "class") && stringified[stringified.length - 1] === "}") {
        const slice = StringPrototypeSlice(stringified, 5, -1);
        const bracketIndex = StringPrototypeIndexOf(slice, "{");
        if (bracketIndex !== -1 && (!StringPrototypeIncludes(StringPrototypeSlice(slice, 0, bracketIndex), "(") || RegExpPrototypeExec(classRegExp, RegExpPrototypeSymbolReplace(stripCommentsRegExp, slice)) !== null)) {
          return getClassBase(value, constructor, tag);
        }
      }
      let type = "Function";
      if (isGeneratorFunction(value)) {
        type = `Generator${type}`;
      }
      if (isAsyncFunction(value)) {
        type = `Async${type}`;
      }
      let base = `[${type}`;
      if (constructor === null) {
        base += " (null prototype)";
      }
      if (value.name === "") {
        base += " (anonymous)";
      } else {
        base += `: ${typeof value.name === "string" ? value.name : formatValue(ctx, value.name)}`;
      }
      base += "]";
      if (constructor !== type && constructor !== null) {
        base += ` ${constructor}`;
      }
      if (tag !== "" && constructor !== tag) {
        base += ` [${tag}]`;
      }
      return base;
    }
    function identicalSequenceRange(a, b) {
      for (let i = 0;i < a.length - 3; i++) {
        const pos = ArrayPrototypeIndexOf(b, a[i]);
        if (pos !== -1) {
          const rest = b.length - pos;
          if (rest > 3) {
            let len = 1;
            const maxLen = MathMin(a.length - i, rest);
            while (maxLen > len && a[i + len] === b[pos + len]) {
              len++;
            }
            if (len > 3) {
              return [len, i];
            }
          }
        }
      }
      return [0, 0];
    }
    function getDuplicateErrorFrameRanges(frames) {
      const result = [];
      const lineToPositions = new SafeMap;
      for (let i = 0;i < frames.length; i++) {
        const positions = lineToPositions.get(frames[i]);
        if (positions === undefined) {
          lineToPositions.set(frames[i], [i]);
        } else {
          positions[positions.length] = i;
        }
      }
      const minimumDuplicateRange = 3;
      if (frames.length - lineToPositions.size <= minimumDuplicateRange) {
        return result;
      }
      for (let i = 0;i < frames.length - minimumDuplicateRange; i++) {
        const positions = lineToPositions.get(frames[i]);
        if (positions.length === 1 || positions[positions.length - 1] === i) {
          continue;
        }
        const current = positions.indexOf(i) + 1;
        if (current === positions.length) {
          continue;
        }
        let range = positions[positions.length - 1] - i;
        if (range < minimumDuplicateRange) {
          continue;
        }
        let extraSteps;
        if (current + 1 < positions.length) {
          let gcdRange = 0;
          for (let j = current;j < positions.length; j++) {
            let distance = positions[j] - i;
            while (distance !== 0) {
              const remainder = gcdRange % distance;
              if (gcdRange !== 0) {
                extraSteps ??= new SafeSet;
                extraSteps.add(gcdRange);
              }
              gcdRange = distance;
              distance = remainder;
            }
            if (gcdRange === 1)
              break;
          }
          range = gcdRange;
          if (extraSteps) {
            extraSteps.delete(range);
            extraSteps = [...extraSteps];
          }
        }
        let maxRange = range;
        let maxDuplicates = 0;
        let duplicateRanges = 0;
        for (let nextStart = i + range;; nextStart += range) {
          let equalFrames = 0;
          for (let j = 0;j < range; j++) {
            if (frames[i + j] !== frames[nextStart + j]) {
              break;
            }
            equalFrames++;
          }
          if (equalFrames !== range) {
            if (!extraSteps?.length) {
              break;
            }
            if (duplicateRanges !== 0 && maxRange * maxDuplicates < range * duplicateRanges) {
              maxRange = range;
              maxDuplicates = duplicateRanges;
            }
            range = extraSteps.pop();
            nextStart = i;
            duplicateRanges = 0;
            continue;
          }
          duplicateRanges++;
        }
        if (maxDuplicates !== 0 && maxRange * maxDuplicates >= range * duplicateRanges) {
          range = maxRange;
          duplicateRanges = maxDuplicates;
        }
        if (duplicateRanges * range >= 3) {
          result.push(i + range, range, duplicateRanges);
          i += range * (duplicateRanges + 1) - 1;
        }
      }
      return result;
    }
    function getStackString(ctx, error) {
      let stack;
      try {
        stack = error.stack;
      } catch {}
      if (stack) {
        if (typeof stack === "string") {
          return stack;
        }
        ctx.seen.push(error);
        ctx.indentationLvl += 4;
        const result = formatValue(ctx, stack);
        ctx.indentationLvl -= 4;
        ctx.seen.pop();
        return `${ErrorPrototypeToString(error)}
    ${result}`;
      }
      return ErrorPrototypeToString(error);
    }
    function getStackFrames(ctx, err, stack) {
      const frames = StringPrototypeSplit(stack, `
`);
      let cause;
      try {
        ({ cause } = err);
      } catch {}
      if (cause != null && isError(cause)) {
        const causeStack = getStackString(ctx, cause);
        const causeStackStart = StringPrototypeIndexOf(causeStack, `
    at`);
        if (causeStackStart !== -1) {
          const causeFrames = StringPrototypeSplit(StringPrototypeSlice(causeStack, causeStackStart + 1), `
`);
          const { 0: len, 1: offset } = identicalSequenceRange(frames, causeFrames);
          if (len > 0) {
            const skipped = len - 2;
            const msg = `    ... ${skipped} lines matching cause stack trace ...`;
            frames.splice(offset + 1, skipped, ctx.stylize(msg, "undefined"));
          }
        }
      }
      if (frames.length > 10) {
        const ranges = getDuplicateErrorFrameRanges(frames);
        for (let i = ranges.length - 3;i >= 0; i -= 3) {
          const offset = ranges[i];
          const length = ranges[i + 1];
          const duplicateRanges = ranges[i + 2];
          const msg = `    ... collapsed ${length * duplicateRanges} duplicate lines ` + "matching above " + (duplicateRanges > 1 ? `${length} lines ${duplicateRanges} times...` : "lines ...");
          frames.splice(offset, length * duplicateRanges, ctx.stylize(msg, "undefined"));
        }
      }
      return frames;
    }
    function improveStack(stack, constructor, name, tag) {
      let len = name.length;
      if (typeof name !== "string") {
        stack = StringPrototypeReplace(stack, `${name}`, `${name} [${StringPrototypeSlice(getPrefix(constructor, tag, "Error"), 0, -1)}]`);
      }
      if (constructor === null || StringPrototypeEndsWith(name, "Error") && StringPrototypeStartsWith(stack, name) && (stack.length === len || stack[len] === ":" || stack[len] === `
`)) {
        let fallback = "Error";
        if (constructor === null) {
          const start = RegExpPrototypeExec(/^([A-Z][a-z_ A-Z0-9[\]()-]+)(?::|\n {4}at)/, stack) || RegExpPrototypeExec(/^([a-z_A-Z0-9-]*Error)$/, stack);
          fallback = start?.[1] || "";
          len = fallback.length;
          fallback ||= "Error";
        }
        const prefix = StringPrototypeSlice(getPrefix(constructor, tag, fallback), 0, -1);
        if (name !== prefix) {
          if (StringPrototypeIncludes(prefix, name)) {
            if (len === 0) {
              stack = `${prefix}: ${stack}`;
            } else {
              stack = `${prefix}${StringPrototypeSlice(stack, len)}`;
            }
          } else {
            stack = `${prefix} [${name}]${StringPrototypeSlice(stack, len)}`;
          }
        }
      }
      return stack;
    }
    function markNodeModules(ctx, line) {
      let tempLine = "";
      let lastPos = 0;
      let searchFrom = 0;
      while (true) {
        const nodeModulePosition = StringPrototypeIndexOf(line, "node_modules", searchFrom);
        if (nodeModulePosition === -1) {
          break;
        }
        const separator = line[nodeModulePosition - 1];
        const after = line[nodeModulePosition + 12];
        if (after !== "/" && after !== "\\" || separator !== "/" && separator !== "\\") {
          searchFrom = nodeModulePosition + 1;
          continue;
        }
        const moduleStart = nodeModulePosition + 13;
        tempLine += StringPrototypeSlice(line, lastPos, moduleStart);
        let moduleEnd = StringPrototypeIndexOf(line, separator, moduleStart);
        if (moduleEnd === -1) {
          moduleEnd = line.length;
        } else if (line[moduleStart] === "@") {
          moduleEnd = StringPrototypeIndexOf(line, separator, moduleEnd + 1);
          if (moduleEnd === -1) {
            moduleEnd = line.length;
          }
        }
        const nodeModule = StringPrototypeSlice(line, moduleStart, moduleEnd);
        tempLine += ctx.stylize(nodeModule, "module");
        lastPos = moduleEnd;
        searchFrom = moduleEnd;
      }
      if (lastPos !== 0) {
        line = tempLine + StringPrototypeSlice(line, lastPos);
      }
      return line;
    }
    function markCwd(ctx, line, workingDirectory) {
      let cwdStartPos = StringPrototypeIndexOf(line, workingDirectory);
      let tempLine = "";
      let cwdLength = workingDirectory.length;
      if (cwdStartPos !== -1) {
        if (StringPrototypeSlice(line, cwdStartPos - 7, cwdStartPos) === "file://") {
          cwdLength += 7;
          cwdStartPos -= 7;
        }
        const start = line[cwdStartPos - 1] === "(" ? cwdStartPos - 1 : cwdStartPos;
        const end = start !== cwdStartPos && StringPrototypeEndsWith(line, ")") ? -1 : line.length;
        const workingDirectoryEndPos = cwdStartPos + cwdLength + 1;
        const cwdSlice = StringPrototypeSlice(line, start, workingDirectoryEndPos);
        tempLine += StringPrototypeSlice(line, 0, start);
        tempLine += ctx.stylize(cwdSlice, "undefined");
        tempLine += StringPrototypeSlice(line, workingDirectoryEndPos, end);
        if (end === -1) {
          tempLine += ctx.stylize(")", "undefined");
        }
      } else {
        tempLine += line;
      }
      return tempLine;
    }
    function safeGetCWD() {
      let workingDirectory;
      try {
        workingDirectory = process.cwd();
      } catch {
        return;
      }
      return workingDirectory;
    }
    function formatError(err, constructor, tag, ctx, keys) {
      let message, name, stack;
      try {
        stack = getStackString(ctx, err);
      } catch {
        return ObjectPrototypeToString(err);
      }
      let messageIsGetterThatThrows = false;
      try {
        message = err.message;
      } catch {
        messageIsGetterThatThrows = true;
      }
      let nameIsGetterThatThrows = false;
      try {
        name = err.name;
      } catch {
        nameIsGetterThatThrows = true;
      }
      if (!ctx.showHidden && keys.length !== 0) {
        const index = ArrayPrototypeIndexOf(keys, "stack");
        if (index !== -1) {
          ArrayPrototypeSplice(keys, index, 1);
        }
        if (!messageIsGetterThatThrows) {
          const index = ArrayPrototypeIndexOf(keys, "message");
          if (index !== -1 && (typeof message !== "string" || StringPrototypeIncludes(stack, message))) {
            ArrayPrototypeSplice(keys, index, 1);
          }
        }
        if (!nameIsGetterThatThrows) {
          const index = ArrayPrototypeIndexOf(keys, "name");
          if (index !== -1 && (typeof name !== "string" || StringPrototypeIncludes(stack, name))) {
            ArrayPrototypeSplice(keys, index, 1);
          }
        }
      }
      name ??= "Error";
      if (ObjectPrototypeHasOwnProperty(err, "cause") && (keys.length === 0 || !ArrayPrototypeIncludes(keys, "cause"))) {
        ArrayPrototypePush(keys, "cause");
      }
      try {
        const errors = err.errors;
        if (ArrayIsArray(errors) && ObjectPrototypeHasOwnProperty(err, "errors") && (keys.length === 0 || !ArrayPrototypeIncludes(keys, "errors"))) {
          ArrayPrototypePush(keys, "errors");
        }
      } catch {}
      if (ObjectPrototypeHasOwnProperty(err, "error") && (keys.length === 0 || !ArrayPrototypeIncludes(keys, "error"))) {
        ArrayPrototypePush(keys, "error");
      }
      if (ObjectPrototypeHasOwnProperty(err, "suppressed") && (keys.length === 0 || !ArrayPrototypeIncludes(keys, "suppressed"))) {
        ArrayPrototypePush(keys, "suppressed");
      }
      stack = improveStack(stack, constructor, name, tag);
      let pos = message && StringPrototypeIndexOf(stack, message) || -1;
      if (pos !== -1)
        pos += message.length;
      const stackStart = StringPrototypeIndexOf(stack, `
    at`, pos);
      if (stackStart === -1) {
        stack = `[${stack}]`;
      } else {
        let newStack = StringPrototypeSlice(stack, 0, stackStart);
        const stackFramePart = StringPrototypeSlice(stack, stackStart + 1);
        const lines = getStackFrames(ctx, err, stackFramePart);
        if (ctx.colors) {
          const workingDirectory = safeGetCWD();
          let esmWorkingDirectory;
          for (let line of lines) {
            const core = RegExpPrototypeExec(coreModuleRegExp, line);
            if (core !== null && BuiltinModule.exists(core[1])) {
              newStack += `
${ctx.stylize(line, "undefined")}`;
            } else {
              newStack += `
`;
              line = markNodeModules(ctx, line);
              if (workingDirectory !== undefined) {
                let newLine = markCwd(ctx, line, workingDirectory);
                if (newLine === line) {
                  esmWorkingDirectory ??= pathToFileUrlHref(workingDirectory);
                  newLine = markCwd(ctx, line, esmWorkingDirectory);
                }
                line = newLine;
              }
              newStack += line;
            }
          }
        } else {
          newStack += `
${ArrayPrototypeJoin(lines, `
`)}`;
        }
        stack = newStack;
      }
      if (ctx.indentationLvl !== 0) {
        const indentation = StringPrototypeRepeat(" ", ctx.indentationLvl);
        stack = StringPrototypeReplaceAll(stack, `
`, `
${indentation}`);
      }
      return stack;
    }
    function groupArrayElements(ctx, output, value) {
      let totalLength = 0;
      let maxLength = 0;
      let i = 0;
      let outputLength = output.length;
      if (ctx.maxArrayLength < output.length) {
        outputLength--;
      }
      const separatorSpace = 2;
      const dataLen = new Array2(outputLength);
      for (;i < outputLength; i++) {
        const len = getStringWidth(output[i], ctx.colors);
        dataLen[i] = len;
        totalLength += len + separatorSpace;
        if (maxLength < len)
          maxLength = len;
      }
      const actualMax = maxLength + separatorSpace;
      if (actualMax * 3 + ctx.indentationLvl < ctx.breakLength && (totalLength / actualMax > 5 || maxLength <= 6)) {
        const approxCharHeights = 2.5;
        const averageBias = MathSqrt(actualMax - totalLength / output.length);
        const biasedMax = MathMax(actualMax - 3 - averageBias, 1);
        const columns = MathMin(MathRound(MathSqrt(approxCharHeights * biasedMax * outputLength) / biasedMax), MathFloor((ctx.breakLength - ctx.indentationLvl) / actualMax), ctx.compact * 4, 15);
        if (columns <= 1) {
          return output;
        }
        const tmp = [];
        const maxLineLength = [];
        for (let i = 0;i < columns; i++) {
          let lineMaxLength = 0;
          for (let j = i;j < output.length; j += columns) {
            if (dataLen[j] > lineMaxLength)
              lineMaxLength = dataLen[j];
          }
          lineMaxLength += separatorSpace;
          maxLineLength[i] = lineMaxLength;
        }
        let order = StringPrototypePadStart;
        if (value !== undefined) {
          for (let i = 0;i < output.length; i++) {
            if (typeof value[i] !== "number" && typeof value[i] !== "bigint") {
              order = StringPrototypePadEnd;
              break;
            }
          }
        }
        for (let i = 0;i < outputLength; i += columns) {
          const max = MathMin(i + columns, outputLength);
          let str = "";
          let j = i;
          for (;j < max - 1; j++) {
            const padding = maxLineLength[j - i] + output[j].length - dataLen[j];
            str += order(`${output[j]}, `, padding, " ");
          }
          if (order === StringPrototypePadStart) {
            const padding = maxLineLength[j - i] + output[j].length - dataLen[j] - separatorSpace;
            str += StringPrototypePadStart(output[j], padding, " ");
          } else {
            str += output[j];
          }
          ArrayPrototypePush(tmp, str);
        }
        if (ctx.maxArrayLength < output.length) {
          ArrayPrototypePush(tmp, output[outputLength]);
        }
        output = tmp;
      }
      return output;
    }
    function handleMaxCallStackSize(ctx, err, constructorName, indentationLvl) {
      ctx.seen.pop();
      ctx.indentationLvl = indentationLvl;
      return ctx.stylize(`[${constructorName}: Inspection interrupted ` + "prematurely. Maximum call stack size exceeded.]", "special");
    }
    function addNumericSeparator(integerString) {
      let result = "";
      let i = integerString.length;
      assert(i !== 0);
      const start = integerString[0] === "-" ? 1 : 0;
      for (;i >= start + 4; i -= 3) {
        result = `_${StringPrototypeSlice(integerString, i - 3, i)}${result}`;
      }
      return i === integerString.length ? integerString : `${StringPrototypeSlice(integerString, 0, i)}${result}`;
    }
    function addNumericSeparatorEnd(integerString) {
      let result = "";
      let i = 0;
      for (;i < integerString.length - 3; i += 3) {
        result += `${StringPrototypeSlice(integerString, i, i + 3)}_`;
      }
      return i === 0 ? integerString : `${result}${StringPrototypeSlice(integerString, i)}`;
    }
    const remainingText = (remaining) => `... ${remaining} more item${remaining > 1 ? "s" : ""}`;
    function formatNumber(fn, number, numericSeparator) {
      if (ObjectIs(number, -0)) {
        return fn("-0", "number");
      }
      if (!numericSeparator) {
        return fn(`${number}`, "number");
      }
      const numberString = String2(number);
      const integer = MathTrunc(number);
      if (integer === number) {
        if (!NumberIsFinite(number) || StringPrototypeIncludes(numberString, "e")) {
          return fn(numberString, "number");
        }
        return fn(addNumericSeparator(numberString), "number");
      }
      if (NumberIsNaN(number) || StringPrototypeIncludes(numberString, "e")) {
        return fn(numberString, "number");
      }
      const decimalIndex = StringPrototypeIndexOf(numberString, ".");
      const integerPart = StringPrototypeSlice(numberString, 0, decimalIndex);
      const fractionalPart = StringPrototypeSlice(numberString, decimalIndex + 1);
      return fn(`${addNumericSeparator(integerPart)}.${addNumericSeparatorEnd(fractionalPart)}`, "number");
    }
    function formatBigInt(fn, bigint, numericSeparator) {
      const string = String2(bigint);
      if (!numericSeparator) {
        return fn(`${string}n`, "bigint");
      }
      return fn(`${addNumericSeparator(string)}n`, "bigint");
    }
    function formatPrimitive(fn, value, ctx) {
      if (typeof value === "string") {
        let trailer = "";
        if (value.length > ctx.maxStringLength) {
          const remaining = value.length - ctx.maxStringLength;
          value = StringPrototypeSlice(value, 0, ctx.maxStringLength);
          trailer = `... ${remaining} more character${remaining > 1 ? "s" : ""}`;
        }
        if (ctx.compact !== true && value.length > kMinLineLength && value.length > ctx.breakLength - ctx.indentationLvl - 4) {
          return ArrayPrototypeJoin(ArrayPrototypeMap(RegExpPrototypeSymbolSplit(/(?<=\n)/, value), (line) => fn(strEscape(line), "string")), ` +
${StringPrototypeRepeat(" ", ctx.indentationLvl + 2)}`) + trailer;
        }
        return fn(strEscape(value), "string") + trailer;
      }
      if (typeof value === "number")
        return formatNumber(fn, value, ctx.numericSeparator);
      if (typeof value === "bigint")
        return formatBigInt(fn, value, ctx.numericSeparator);
      if (typeof value === "boolean")
        return fn(`${value}`, "boolean");
      if (typeof value === "undefined")
        return fn("undefined", "undefined");
      return fn(SymbolPrototypeToString(value), "symbol");
    }
    function formatNamespaceObject(keys, ctx, value, recurseTimes) {
      const output = new Array2(keys.length);
      for (let i = 0;i < keys.length; i++) {
        try {
          output[i] = formatProperty(ctx, value, recurseTimes, keys[i], kObjectType);
        } catch (err) {
          assert(isNativeError(err) && err.name === "ReferenceError");
          const tmp = { [keys[i]]: "" };
          output[i] = formatProperty(ctx, tmp, recurseTimes, keys[i], kObjectType);
          const pos = StringPrototypeLastIndexOf(output[i], " ");
          output[i] = StringPrototypeSlice(output[i], 0, pos + 1) + ctx.stylize("<uninitialized>", "special");
        }
      }
      keys.length = 0;
      return output;
    }
    function formatSpecialArray(ctx, value, recurseTimes, maxLength, output, i) {
      const keys = ObjectKeys(value);
      let index = i;
      for (;i < keys.length && output.length < maxLength; i++) {
        const key = keys[i];
        const tmp = +key;
        if (tmp > 2 ** 32 - 2) {
          break;
        }
        if (`${index}` !== key) {
          if (RegExpPrototypeExec(numberRegExp, key) === null) {
            break;
          }
          const emptyItems = tmp - index;
          const ending = emptyItems > 1 ? "s" : "";
          const message = `<${emptyItems} empty item${ending}>`;
          ArrayPrototypePush(output, ctx.stylize(message, "undefined"));
          index = tmp;
          if (output.length === maxLength) {
            break;
          }
        }
        ArrayPrototypePush(output, formatProperty(ctx, value, recurseTimes, key, kArrayType));
        index++;
      }
      const remaining = value.length - index;
      if (output.length !== maxLength) {
        if (remaining > 0) {
          const ending = remaining > 1 ? "s" : "";
          const message = `<${remaining} empty item${ending}>`;
          ArrayPrototypePush(output, ctx.stylize(message, "undefined"));
        }
      } else if (remaining > 0) {
        ArrayPrototypePush(output, remainingText(remaining));
      }
      return output;
    }
    function formatArrayBuffer(ctx, value) {
      let buffer;
      try {
        buffer = new Uint8Array2(value);
      } catch {
        return [ctx.stylize("(detached)", "special")];
      }
      const rawString = hexSlice(buffer, 0, MathMin(ctx.maxArrayLength, buffer.length));
      let str = "";
      let i = 0;
      for (;i < rawString.length - 2; i += 2) {
        str += `${rawString[i]}${rawString[i + 1]} `;
      }
      if (rawString.length > 0) {
        str += `${rawString[i]}${rawString[i + 1]}`;
      }
      const remaining = buffer.length - ctx.maxArrayLength;
      if (remaining > 0)
        str += ` ... ${remaining} more byte${remaining > 1 ? "s" : ""}`;
      return [`${ctx.stylize("[Uint8Contents]", "special")}: <${str}>`];
    }
    function formatArray(ctx, value, recurseTimes) {
      const valLen = value.length;
      const len = MathMin(MathMax(0, ctx.maxArrayLength), valLen);
      const remaining = valLen - len;
      const output = [];
      for (let i = 0;i < len; i++) {
        const desc = ObjectGetOwnPropertyDescriptor(value, i);
        if (desc === undefined) {
          return formatSpecialArray(ctx, value, recurseTimes, len, output, i);
        }
        ArrayPrototypePush(output, formatProperty(ctx, value, recurseTimes, i, kArrayType, desc));
      }
      if (remaining > 0) {
        ArrayPrototypePush(output, remainingText(remaining));
      }
      return output;
    }
    function formatTypedArray(value, length, ctx) {
      const maxLength = MathMin(MathMax(0, ctx.maxArrayLength), length);
      const remaining = value.length - maxLength;
      const output = new Array2(maxLength);
      const elementFormatter = value.length > 0 && typeof value[0] === "number" ? formatNumber : formatBigInt;
      for (let i = 0;i < maxLength; ++i) {
        output[i] = elementFormatter(ctx.stylize, value[i], ctx.numericSeparator);
      }
      if (remaining > 0) {
        output[maxLength] = remainingText(remaining);
      }
      return output;
    }
    function formatSet(value, ctx, ignored, recurseTimes) {
      const length = value.size;
      const maxLength = MathMin(MathMax(0, ctx.maxArrayLength), length);
      const remaining = length - maxLength;
      const output = [];
      ctx.indentationLvl += 2;
      let i = 0;
      for (const v of value) {
        if (i >= maxLength)
          break;
        ArrayPrototypePush(output, formatValue(ctx, v, recurseTimes));
        i++;
      }
      if (remaining > 0) {
        ArrayPrototypePush(output, remainingText(remaining));
      }
      ctx.indentationLvl -= 2;
      return output;
    }
    function formatMap(value, ctx, ignored, recurseTimes) {
      const length = value.size;
      const maxLength = MathMin(MathMax(0, ctx.maxArrayLength), length);
      const remaining = length - maxLength;
      const output = [];
      ctx.indentationLvl += 2;
      let i = 0;
      for (const { 0: k, 1: v } of value) {
        if (i >= maxLength)
          break;
        ArrayPrototypePush(output, `${formatValue(ctx, k, recurseTimes)} => ${formatValue(ctx, v, recurseTimes)}`);
        i++;
      }
      if (remaining > 0) {
        ArrayPrototypePush(output, remainingText(remaining));
      }
      ctx.indentationLvl -= 2;
      return output;
    }
    function formatSetIterInner(ctx, recurseTimes, entries, state) {
      const maxArrayLength = MathMax(ctx.maxArrayLength, 0);
      const maxLength = MathMin(maxArrayLength, entries.length);
      const output = new Array2(maxLength);
      ctx.indentationLvl += 2;
      for (let i = 0;i < maxLength; i++) {
        output[i] = formatValue(ctx, entries[i], recurseTimes);
      }
      ctx.indentationLvl -= 2;
      if (state === kWeak && !ctx.sorted) {
        ArrayPrototypeSort(output);
      }
      const remaining = entries.length - maxLength;
      if (remaining > 0) {
        ArrayPrototypePush(output, remainingText(remaining));
      }
      return output;
    }
    function formatMapIterInner(ctx, recurseTimes, entries, state) {
      const maxArrayLength = MathMax(ctx.maxArrayLength, 0);
      const len = entries.length / 2;
      const remaining = len - maxArrayLength;
      const maxLength = MathMin(maxArrayLength, len);
      const output = new Array2(maxLength);
      let i = 0;
      ctx.indentationLvl += 2;
      if (state === kWeak) {
        for (;i < maxLength; i++) {
          const pos = i * 2;
          output[i] = `${formatValue(ctx, entries[pos], recurseTimes)} => ${formatValue(ctx, entries[pos + 1], recurseTimes)}`;
        }
        if (!ctx.sorted)
          ArrayPrototypeSort(output);
      } else {
        for (;i < maxLength; i++) {
          const pos = i * 2;
          const res = [
            formatValue(ctx, entries[pos], recurseTimes),
            formatValue(ctx, entries[pos + 1], recurseTimes)
          ];
          output[i] = reduceToSingleString(ctx, res, "", ["[", "]"], kArrayExtrasType, recurseTimes);
        }
      }
      ctx.indentationLvl -= 2;
      if (remaining > 0) {
        ArrayPrototypePush(output, remainingText(remaining));
      }
      return output;
    }
    function formatWeakCollection(ctx) {
      return [ctx.stylize("<items unknown>", "special")];
    }
    function formatWeakSet(ctx, value, recurseTimes) {
      const entries = previewEntries(value);
      return formatSetIterInner(ctx, recurseTimes, entries, kWeak);
    }
    function formatWeakMap(ctx, value, recurseTimes) {
      const entries = previewEntries(value);
      return formatMapIterInner(ctx, recurseTimes, entries, kWeak);
    }
    function formatIterator(braces, ctx, value, recurseTimes) {
      const { 0: entries, 1: isKeyValue } = previewEntries(value, true);
      if (isKeyValue) {
        braces[0] = RegExpPrototypeSymbolReplace(/ Iterator] {$/, braces[0], " Entries] {");
        return formatMapIterInner(ctx, recurseTimes, entries, kMapEntries);
      }
      return formatSetIterInner(ctx, recurseTimes, entries, kIterator);
    }
    function formatPromise(ctx, value, recurseTimes) {
      let output;
      const { 0: state, 1: result } = getPromiseDetails(value);
      if (state === kPending) {
        output = [ctx.stylize("<pending>", "special")];
      } else {
        ctx.indentationLvl += 2;
        const str = formatValue(ctx, result, recurseTimes);
        ctx.indentationLvl -= 2;
        output = [
          state === kRejected ? `${ctx.stylize("<rejected>", "special")} ${str}` : str
        ];
      }
      return output;
    }
    function formatExtraProperties(ctx, value, recurseTimes, key, typedArray) {
      const extraValue = value[key];
      ctx.indentationLvl += 2;
      const str = formatValue(ctx, extraValue, recurseTimes, typedArray);
      ctx.indentationLvl -= 2;
      const name = ctx.stylize(`[${key}]`, "string");
      return `${name}: ${str}`;
    }
    function formatProperty(ctx, value, recurseTimes, key, type, desc, original = value) {
      let name, str;
      let extra = " ";
      desc ??= ObjectGetOwnPropertyDescriptor(value, key);
      if (desc.value !== undefined) {
        const diff = ctx.compact !== true || type !== kObjectType ? 2 : 3;
        ctx.indentationLvl += diff;
        str = formatValue(ctx, desc.value, recurseTimes);
        if (diff === 3 && ctx.breakLength < getStringWidth(str, ctx.colors)) {
          extra = `
${StringPrototypeRepeat(" ", ctx.indentationLvl)}`;
        }
        ctx.indentationLvl -= diff;
      } else if (desc.get !== undefined) {
        const label = desc.set !== undefined ? "Getter/Setter" : "Getter";
        const s = ctx.stylize;
        const sp = "special";
        if (ctx.getters && (ctx.getters === true || ctx.getters === "get" && desc.set === undefined || ctx.getters === "set" && desc.set !== undefined)) {
          ctx.indentationLvl += 2;
          try {
            const tmp = FunctionPrototypeCall(desc.get, original);
            if (tmp === null) {
              str = `${s(`[${label}:`, sp)} ${s("null", "null")}${s("]", sp)}`;
            } else if (typeof tmp === "object" || typeof tmp === "function") {
              str = `${s(`[${label}]`, sp)} ${formatValue(ctx, tmp, recurseTimes)}`;
            } else {
              const primitive = formatPrimitive(s, tmp, ctx);
              str = `${s(`[${label}:`, sp)} ${primitive}${s("]", sp)}`;
            }
          } catch (err) {
            const message = `<Inspection threw (${formatValue(ctx, err, recurseTimes)})>`;
            str = `${s(`[${label}:`, sp)} ${message}${s("]", sp)}`;
          }
          ctx.indentationLvl -= 2;
        } else {
          str = ctx.stylize(`[${label}]`, sp);
        }
      } else if (desc.set !== undefined) {
        str = ctx.stylize("[Setter]", "special");
      } else {
        str = ctx.stylize("undefined", "undefined");
      }
      if (type === kArrayType) {
        return str;
      }
      if (typeof key === "symbol") {
        const tmp = RegExpPrototypeSymbolReplace(strEscapeSequencesReplacer, SymbolPrototypeToString(key), escapeFn);
        name = ctx.stylize(tmp, "symbol");
      } else if (RegExpPrototypeExec(keyStrRegExp, key) !== null) {
        name = key === "__proto__" ? "['__proto__']" : ctx.stylize(key, "name");
      } else {
        name = ctx.stylize(strEscape(key), "string");
      }
      if (desc.enumerable === false) {
        name = `[${name}]`;
      }
      return `${name}:${extra}${str}`;
    }
    function isBelowBreakLength(ctx, output, start, base) {
      if (ctx.breakLength === Infinity) {
        if (base !== "" && StringPrototypeIncludes(base, `
`))
          return false;
        for (let i = 0;i < output.length; i++) {
          if (typeof output[i] === "string" && StringPrototypeIncludes(output[i], `
`))
            return false;
        }
        return true;
      }
      let totalLength = output.length + start;
      if (totalLength + output.length > ctx.breakLength)
        return false;
      for (let i = 0;i < output.length; i++) {
        if (ctx.colors) {
          totalLength += removeColors(output[i]).length;
        } else {
          totalLength += output[i].length;
        }
        if (totalLength > ctx.breakLength) {
          return false;
        }
      }
      return base === "" || !StringPrototypeIncludes(base, `
`);
    }
    function reduceToSingleString(ctx, output, base, braces, extrasType, recurseTimes, value) {
      if (ctx.compact !== true) {
        if (typeof ctx.compact === "number" && ctx.compact >= 1) {
          const entries = output.length;
          if (extrasType === kArrayExtrasType && entries > 6) {
            output = groupArrayElements(ctx, output, value);
          }
          if (ctx.currentDepth - recurseTimes < ctx.compact && entries === output.length) {
            const start = output.length + ctx.indentationLvl + braces[0].length + base.length + 10;
            if (isBelowBreakLength(ctx, output, start, base)) {
              const joinedOutput = join(output, ", ");
              if (!StringPrototypeIncludes(joinedOutput, `
`)) {
                return `${base ? `${base} ` : ""}${braces[0]} ${joinedOutput}` + ` ${braces[1]}`;
              }
            }
          }
        }
        const indentation = `
${StringPrototypeRepeat(" ", ctx.indentationLvl)}`;
        return `${base ? `${base} ` : ""}${braces[0]}${indentation}  ` + `${join(output, `,${indentation}  `)}${indentation}${braces[1]}`;
      }
      if (isBelowBreakLength(ctx, output, 0, base)) {
        return `${braces[0]}${base ? ` ${base}` : ""} ${join(output, ", ")} ` + braces[1];
      }
      const indentation = StringPrototypeRepeat(" ", ctx.indentationLvl);
      const ln = base === "" && braces[0].length === 1 ? " " : `${base ? ` ${base}` : ""}
${indentation}  `;
      return `${braces[0]}${ln}${join(output, `,
${indentation}  `)} ${braces[1]}`;
    }
    function hasBuiltInToString(value) {
      const getFullProxy = false;
      const proxyTarget = getProxyDetails(value, getFullProxy);
      if (proxyTarget !== undefined) {
        if (proxyTarget === null) {
          return true;
        }
        return hasBuiltInToString(proxyTarget);
      }
      let hasOwnToString = ObjectPrototypeHasOwnProperty;
      let hasOwnToPrimitive = ObjectPrototypeHasOwnProperty;
      if (typeof value.toString !== "function") {
        if (typeof value[SymbolToPrimitive] !== "function") {
          return true;
        } else if (ObjectPrototypeHasOwnProperty(value, SymbolToPrimitive)) {
          return false;
        }
        hasOwnToString = returnFalse;
      } else if (ObjectPrototypeHasOwnProperty(value, "toString")) {
        return false;
      } else if (typeof value[SymbolToPrimitive] !== "function") {
        hasOwnToPrimitive = returnFalse;
      } else if (ObjectPrototypeHasOwnProperty(value, SymbolToPrimitive)) {
        return false;
      }
      let pointer = value;
      do {
        pointer = ObjectGetPrototypeOf(pointer);
      } while (!hasOwnToString(pointer, "toString") && !hasOwnToPrimitive(pointer, SymbolToPrimitive));
      const descriptor = ObjectGetOwnPropertyDescriptor(pointer, "constructor");
      return descriptor !== undefined && typeof descriptor.value === "function" && builtInObjects.has(descriptor.value.name);
    }
    function returnFalse() {
      return false;
    }
    const firstErrorLine = (error) => StringPrototypeSplit(error.message, `
`, 1)[0];
    let CIRCULAR_ERROR_MESSAGE;
    function tryStringify(arg) {
      try {
        return JSONStringify(arg);
      } catch (err) {
        if (!CIRCULAR_ERROR_MESSAGE) {
          try {
            const a = {};
            a.a = a;
            JSONStringify(a);
          } catch (circularError) {
            CIRCULAR_ERROR_MESSAGE = firstErrorLine(circularError);
          }
        }
        if (err.name === "TypeError" && firstErrorLine(err) === CIRCULAR_ERROR_MESSAGE) {
          return "[Circular]";
        }
        throw err;
      }
    }
    function format(...args) {
      return formatWithOptionsInternal(undefined, args);
    }
    function formatWithOptions(inspectOptions, ...args) {
      validateObject(inspectOptions, "inspectOptions", kValidateObjectAllowArray);
      return formatWithOptionsInternal(inspectOptions, args);
    }
    function formatNumberNoColor(number, options) {
      return formatNumber(stylizeNoColor, number, options?.numericSeparator ?? inspectDefaultOptions.numericSeparator);
    }
    function formatBigIntNoColor(bigint, options) {
      return formatBigInt(stylizeNoColor, bigint, options?.numericSeparator ?? inspectDefaultOptions.numericSeparator);
    }
    function formatWithOptionsInternal(inspectOptions, args) {
      const first = args[0];
      let a = 0;
      let str = "";
      let join = "";
      if (typeof first === "string") {
        if (args.length === 1) {
          return first;
        }
        let tempStr;
        let lastPos = 0;
        for (let i = 0;i < first.length - 1; i++) {
          if (StringPrototypeCharCodeAt(first, i) === 37) {
            const nextChar = StringPrototypeCharCodeAt(first, ++i);
            if (a + 1 !== args.length) {
              switch (nextChar) {
                case 115: {
                  const tempArg = args[++a];
                  if (typeof tempArg === "number") {
                    tempStr = formatNumberNoColor(tempArg, inspectOptions);
                  } else if (typeof tempArg === "bigint") {
                    tempStr = formatBigIntNoColor(tempArg, inspectOptions);
                  } else if (typeof tempArg !== "object" || tempArg === null || !hasBuiltInToString(tempArg)) {
                    tempStr = String2(tempArg);
                  } else {
                    tempStr = inspect(tempArg, {
                      ...inspectOptions,
                      compact: 3,
                      colors: false,
                      depth: 0
                    });
                  }
                  break;
                }
                case 106:
                  tempStr = tryStringify(args[++a]);
                  break;
                case 100: {
                  const tempNum = args[++a];
                  if (typeof tempNum === "bigint") {
                    tempStr = formatBigIntNoColor(tempNum, inspectOptions);
                  } else if (typeof tempNum === "symbol") {
                    tempStr = "NaN";
                  } else {
                    tempStr = formatNumberNoColor(Number2(tempNum), inspectOptions);
                  }
                  break;
                }
                case 79:
                  tempStr = inspect(args[++a], inspectOptions);
                  break;
                case 111:
                  tempStr = inspect(args[++a], {
                    ...inspectOptions,
                    showHidden: true,
                    showProxy: true,
                    depth: 4
                  });
                  break;
                case 105: {
                  const tempInteger = args[++a];
                  if (typeof tempInteger === "bigint") {
                    tempStr = formatBigIntNoColor(tempInteger, inspectOptions);
                  } else if (typeof tempInteger === "symbol") {
                    tempStr = "NaN";
                  } else {
                    tempStr = formatNumberNoColor(NumberParseInt(tempInteger), inspectOptions);
                  }
                  break;
                }
                case 102: {
                  const tempFloat = args[++a];
                  if (typeof tempFloat === "symbol") {
                    tempStr = "NaN";
                  } else {
                    tempStr = formatNumberNoColor(NumberParseFloat(tempFloat), inspectOptions);
                  }
                  break;
                }
                case 99:
                  a += 1;
                  tempStr = "";
                  break;
                case 37:
                  str += StringPrototypeSlice(first, lastPos, i);
                  lastPos = i + 1;
                  continue;
                default:
                  continue;
              }
              if (lastPos !== i - 1) {
                str += StringPrototypeSlice(first, lastPos, i - 1);
              }
              str += tempStr;
              lastPos = i + 1;
            } else if (nextChar === 37) {
              str += StringPrototypeSlice(first, lastPos, i);
              lastPos = i + 1;
            }
          }
        }
        if (lastPos !== 0) {
          a++;
          join = " ";
          if (lastPos < first.length) {
            str += StringPrototypeSlice(first, lastPos);
          }
        }
      }
      while (a < args.length) {
        const value = args[a];
        str += join;
        str += typeof value !== "string" ? inspect(value, inspectOptions) : value;
        join = " ";
        a++;
      }
      return str;
    }
    function isZeroWidthCodePoint(code) {
      return code <= 31 || code >= 127 && code <= 159 || code >= 768 && code <= 879 || code >= 8203 && code <= 8207 || code >= 8400 && code <= 8447 || code >= 65024 && code <= 65039 || code >= 65056 && code <= 65071 || code >= 917760 && code <= 917999;
    }
    if (internalBinding("config").hasIntl) {
      const icu = internalBinding("icu");
      getStringWidth = function getStringWidth(str, removeControlChars = true) {
        let width = 0;
        if (removeControlChars) {
          str = stripVTControlCharacters(str);
        }
        for (let i = 0;i < str.length; i++) {
          const code = str.charCodeAt(i);
          if (code >= 127) {
            width += icu.getStringWidth(StringPrototypeNormalize(StringPrototypeSlice(str, i), "NFC"));
            break;
          }
          width += code >= 32 ? 1 : 0;
        }
        return width;
      };
    } else {
      getStringWidth = function getStringWidth(str, removeControlChars = true) {
        let width = 0;
        if (removeControlChars)
          str = stripVTControlCharacters(str);
        str = StringPrototypeNormalize(str, "NFC");
        for (const char of new SafeStringIterator(str)) {
          const code = StringPrototypeCodePointAt(char, 0);
          if (isFullWidthCodePoint(code)) {
            width += 2;
          } else if (!isZeroWidthCodePoint(code)) {
            width++;
          }
        }
        return width;
      };
      const isFullWidthCodePoint = (code) => {
        return code >= 4352 && (code <= 4447 || code === 9001 || code === 9002 || code >= 11904 && code <= 12871 && code !== 12351 || code >= 12880 && code <= 19903 || code >= 19968 && code <= 42182 || code >= 43360 && code <= 43388 || code >= 44032 && code <= 55203 || code >= 63744 && code <= 64255 || code >= 65040 && code <= 65049 || code >= 65072 && code <= 65131 || code >= 65281 && code <= 65376 || code >= 65504 && code <= 65510 || code >= 110592 && code <= 110593 || code >= 127488 && code <= 127569 || code >= 127744 && code <= 128591 || code >= 131072 && code <= 262141);
      };
    }
    function stripVTControlCharacters(str) {
      validateString(str, "str");
      if (StringPrototypeIndexOf(str, "\x1B") === -1 && StringPrototypeIndexOf(str, "") === -1)
        return str;
      return RegExpPrototypeSymbolReplace(ansi, str, "");
    }
    module.exports = {
      identicalSequenceRange,
      inspect,
      inspectDefaultOptions,
      stylizeWithColor,
      format,
      formatWithOptions,
      getStringWidth,
      stripVTControlCharacters,
      isZeroWidthCodePoint
    };
  })(require_primordials_web(), require_internal_binding(), require_process());
});

// stub:internal/util/colors
var require_colors = __commonJS(function(exports, module) {
  module.exports = require_stub()("internal/util/colors");
});

// webstreams/bundle/shims/startup_snapshot.js
var require_startup_snapshot = __commonJS(function(exports, module) {
  var no = () => false;
  module.exports = {
    namespace: { isBuildingSnapshot: no, addSerializeCallback() {}, addDeserializeCallback() {}, setDeserializeMainFunction() {} },
    isBuildingSnapshot: no,
    addAfterUserSerializeCallback() {},
    runDeserializeCallbacks() {},
    throwIfBuildingSnapshot() {}
  };
});

// webstreams/bundle/shims/util.js
var require_util2 = __commonJS(function(exports, module) {
  var fallback = require_stub()("util");
  var real = { inspect: (...args) => require_inspect().inspect(...args) };
  module.exports = new Proxy(real, {
    get: (target, key) => key in target || typeof key === "symbol" ? target[key] : fallback[key]
  });
});

// stub:internal/modules/helpers
var require_helpers = __commonJS(function(exports, module) {
  module.exports = require_stub()("internal/modules/helpers");
});

// node/lib/internal/errors.js
var require_errors = __commonJS(function(exports, module) {
  (function(primordials, internalBinding, process) {
    "use strict";
    const {
      AggregateError,
      ArrayIsArray,
      ArrayPrototypeFilter,
      ArrayPrototypeIncludes,
      ArrayPrototypeIndexOf,
      ArrayPrototypeJoin,
      ArrayPrototypeMap,
      ArrayPrototypePush,
      ArrayPrototypeSlice,
      ArrayPrototypeSplice,
      ArrayPrototypeUnshift,
      Error: Error2,
      ErrorCaptureStackTrace,
      ErrorPrototypeToString,
      JSONStringify,
      MapPrototypeGet,
      MathAbs,
      MathMax,
      Number: Number2,
      NumberIsInteger,
      ObjectAssign,
      ObjectDefineProperties,
      ObjectDefineProperty,
      ObjectGetOwnPropertyDescriptor,
      ObjectIsExtensible,
      ObjectKeys,
      ObjectPrototypeHasOwnProperty,
      RangeError,
      ReflectApply,
      RegExpPrototypeExec,
      SafeArrayIterator,
      SafeMap,
      SafeWeakMap,
      String: String2,
      StringPrototypeEndsWith,
      StringPrototypeIncludes,
      StringPrototypeIndexOf,
      StringPrototypeRepeat,
      StringPrototypeSlice,
      StringPrototypeSplit,
      StringPrototypeStartsWith,
      StringPrototypeToLowerCase,
      Symbol: Symbol2,
      SymbolFor,
      SyntaxError,
      TypeError: TypeError2,
      URIError
    } = primordials;
    const kIsNodeError = Symbol2("kIsNodeError");
    const isWindows = process.platform === "win32";
    const messages = new SafeMap;
    const codes = {};
    const classRegExp = /^[A-Z][a-zA-Z0-9]*$/;
    const kTypes = [
      "string",
      "function",
      "number",
      "object",
      "Function",
      "Object",
      "boolean",
      "bigint",
      "symbol"
    ];
    const MainContextError = Error2;
    const overrideStackTrace = new SafeWeakMap;
    let internalPrepareStackTrace = defaultPrepareStackTrace;
    function defaultPrepareStackTrace(error, trace) {
      let errorString;
      if (kIsNodeError in error) {
        errorString = `${error.name} [${error.code}]: ${error.message}`;
      } else {
        errorString = ErrorPrototypeToString(error);
      }
      if (trace.length === 0) {
        return errorString;
      }
      return `${errorString}
    at ${ArrayPrototypeJoin(trace, `
    at `)}`;
    }
    function setInternalPrepareStackTrace(callback) {
      internalPrepareStackTrace = callback;
    }
    function isPermissionModelError(err) {
      return typeof err !== "number" && err.code && err.code === "ERR_ACCESS_DENIED";
    }
    function prepareStackTraceCallback(globalThis2, error, trace) {
      if (overrideStackTrace.has(error)) {
        const f = overrideStackTrace.get(error);
        overrideStackTrace.delete(error);
        return f(error, trace);
      }
      if (typeof globalThis2.Error?.prepareStackTrace === "function") {
        return globalThis2.Error.prepareStackTrace(error, trace);
      }
      if (typeof MainContextError.prepareStackTrace === "function") {
        return MainContextError.prepareStackTrace(error, trace);
      }
      return internalPrepareStackTrace(error, trace);
    }
    function ErrorPrepareStackTrace(error, trace) {
      return internalPrepareStackTrace(error, trace);
    }
    const aggregateTwoErrors = (innerError, outerError) => {
      if (innerError && outerError && innerError !== outerError) {
        if (ArrayIsArray(outerError.errors)) {
          ArrayPrototypePush(outerError.errors, innerError);
          return outerError;
        }
        let err;
        if (isErrorStackTraceLimitWritable()) {
          const limit = Error2.stackTraceLimit;
          Error2.stackTraceLimit = 0;
          err = new AggregateError(new SafeArrayIterator([
            outerError,
            innerError
          ]), outerError.message);
          Error2.stackTraceLimit = limit;
          ErrorCaptureStackTrace(err, aggregateTwoErrors);
        } else {
          err = new AggregateError(new SafeArrayIterator([
            outerError,
            innerError
          ]), outerError.message);
        }
        err.code = outerError.code;
        return err;
      }
      return innerError || outerError;
    };

    class NodeAggregateError extends AggregateError {
      constructor(errors, message) {
        super(new SafeArrayIterator(errors), message);
        this.code = errors[0]?.code;
      }
      get [kIsNodeError]() {
        return true;
      }
      get ["constructor"]() {
        return AggregateError;
      }
    }
    const assert = require_assert();
    let util;
    let internalUtil = null;
    function lazyInternalUtil() {
      internalUtil ??= require_util();
      return internalUtil;
    }
    let internalUtilInspect = null;
    function lazyInternalUtilInspect() {
      internalUtilInspect ??= require_inspect();
      return internalUtilInspect;
    }
    let utilColors;
    function lazyUtilColors() {
      utilColors ??= require_colors();
      return utilColors;
    }
    let buffer;
    function lazyBuffer() {
      buffer ??= (init_buffer(), __toCommonJS(exports_buffer)).Buffer;
      return buffer;
    }
    function isErrorStackTraceLimitWritable() {
      if (require_startup_snapshot().namespace.isBuildingSnapshot()) {
        return false;
      }
      const desc = ObjectGetOwnPropertyDescriptor(Error2, "stackTraceLimit");
      if (desc === undefined) {
        return ObjectIsExtensible(Error2);
      }
      return ObjectPrototypeHasOwnProperty(desc, "writable") ? desc.writable : desc.set !== undefined;
    }
    function inspectWithNoCustomRetry(obj, options) {
      const utilInspect = lazyInternalUtilInspect();
      try {
        return utilInspect.inspect(obj, options);
      } catch {
        return utilInspect.inspect(obj, { ...options, customInspect: false });
      }
    }

    class SystemError extends Error2 {
      constructor(key, context) {
        super();
        const prefix = getMessage(key, [], this);
        let message = `${prefix}: ${context.syscall} returned ` + `${context.code} (${context.message})`;
        if (context.path !== undefined)
          message += ` ${context.path}`;
        if (context.dest !== undefined)
          message += ` => ${context.dest}`;
        this.code = key;
        ObjectDefineProperties(this, {
          [kIsNodeError]: {
            __proto__: null,
            value: true,
            enumerable: false,
            writable: false,
            configurable: true
          },
          name: {
            __proto__: null,
            value: "SystemError",
            enumerable: false,
            writable: true,
            configurable: true
          },
          message: {
            __proto__: null,
            value: message,
            enumerable: false,
            writable: true,
            configurable: true
          },
          info: {
            __proto__: null,
            value: context,
            enumerable: true,
            configurable: true,
            writable: false
          },
          errno: {
            __proto__: null,
            get() {
              return context.errno;
            },
            set: (value) => {
              context.errno = value;
            },
            enumerable: true,
            configurable: true
          },
          syscall: {
            __proto__: null,
            get() {
              return context.syscall;
            },
            set: (value) => {
              context.syscall = value;
            },
            enumerable: true,
            configurable: true
          }
        });
        if (context.path !== undefined) {
          ObjectDefineProperty(this, "path", {
            __proto__: null,
            get() {
              return context.path != null ? context.path.toString() : context.path;
            },
            set: (value) => {
              context.path = value ? lazyBuffer().from(value.toString()) : undefined;
            },
            enumerable: true,
            configurable: true
          });
        }
        if (context.dest !== undefined) {
          ObjectDefineProperty(this, "dest", {
            __proto__: null,
            get() {
              return context.dest != null ? context.dest.toString() : context.dest;
            },
            set: (value) => {
              context.dest = value ? lazyBuffer().from(value.toString()) : undefined;
            },
            enumerable: true,
            configurable: true
          });
        }
      }
      toString() {
        return `${this.name} [${this.code}]: ${this.message}`;
      }
      [SymbolFor("nodejs.util.inspect.custom")](recurseTimes, ctx) {
        return lazyInternalUtilInspect().inspect(this, {
          ...ctx,
          getters: true,
          customInspect: false
        });
      }
    }
    function makeSystemErrorWithCode(key) {
      return class NodeError extends SystemError {
        constructor(ctx) {
          super(key, ctx);
        }
      };
    }

    class HideStackFramesError extends Error2 {
    }
    function makeNodeErrorForHideStackFrame(Base, clazz) {

      class HideStackFramesError extends Base {
        constructor(...args) {
          if (isErrorStackTraceLimitWritable()) {
            const limit = Error2.stackTraceLimit;
            Error2.stackTraceLimit = 0;
            super(...args);
            Error2.stackTraceLimit = limit;
          } else {
            super(...args);
          }
        }
        get ["constructor"]() {
          return clazz;
        }
      }
      return HideStackFramesError;
    }
    function makeNodeErrorWithCode(Base, key) {
      const msg = messages.get(key);
      const expectedLength = typeof msg !== "string" ? -1 : getExpectedArgumentLength(msg);
      switch (expectedLength) {
        case 0: {

          class NodeError extends Base {
            code = key;
            constructor(...args) {
              assert(args.length === 0, `Code: ${key}; The provided arguments length (${args.length}) does not ` + `match the required ones (${expectedLength}).`);
              super(msg);
            }
            get ["constructor"]() {
              return Base;
            }
            get [kIsNodeError]() {
              return true;
            }
            toString() {
              return `${this.name} [${key}]: ${this.message}`;
            }
          }
          return NodeError;
        }
        case -1: {

          class NodeError extends Base {
            code = key;
            constructor(...args) {
              super();
              ObjectDefineProperty(this, "message", {
                __proto__: null,
                value: getMessage(key, args, this),
                enumerable: false,
                writable: true,
                configurable: true
              });
            }
            get ["constructor"]() {
              return Base;
            }
            get [kIsNodeError]() {
              return true;
            }
            toString() {
              return `${this.name} [${key}]: ${this.message}`;
            }
          }
          return NodeError;
        }
        default: {

          class NodeError extends Base {
            code = key;
            constructor(...args) {
              assert(args.length === expectedLength, `Code: ${key}; The provided arguments length (${args.length}) does not ` + `match the required ones (${expectedLength}).`);
              ArrayPrototypeUnshift(args, msg);
              super(ReflectApply(lazyInternalUtilInspect().format, null, args));
            }
            get ["constructor"]() {
              return Base;
            }
            get [kIsNodeError]() {
              return true;
            }
            toString() {
              return `${this.name} [${key}]: ${this.message}`;
            }
          }
          return NodeError;
        }
      }
    }
    function hideStackFrames(fn) {
      function wrappedFn(...args) {
        try {
          return ReflectApply(fn, this, args);
        } catch (error) {
          Error2.stackTraceLimit && ErrorCaptureStackTrace(error, wrappedFn);
          throw error;
        }
      }
      wrappedFn.withoutStackTrace = fn;
      return wrappedFn;
    }
    function E(sym, val, def, ...otherClasses) {
      messages.set(sym, val);
      const ErrClass = def === SystemError ? makeSystemErrorWithCode(sym) : makeNodeErrorWithCode(def, sym);
      if (otherClasses.length !== 0) {
        if (otherClasses.includes(HideStackFramesError)) {
          if (otherClasses.length !== 1) {
            otherClasses.forEach((clazz) => {
              if (clazz !== HideStackFramesError) {
                ErrClass[clazz.name] = makeNodeErrorWithCode(clazz, sym);
                ErrClass[clazz.name].HideStackFramesError = makeNodeErrorForHideStackFrame(ErrClass[clazz.name], clazz);
              }
            });
          }
        } else {
          otherClasses.forEach((clazz) => {
            ErrClass[clazz.name] = makeNodeErrorWithCode(clazz, sym);
          });
        }
      }
      if (otherClasses.includes(HideStackFramesError)) {
        ErrClass.HideStackFramesError = makeNodeErrorForHideStackFrame(ErrClass, def);
      }
      codes[sym] = ErrClass;
    }
    function getExpectedArgumentLength(msg) {
      let expectedLength = 0;
      const regex = /%[dfijoOs]/g;
      while (RegExpPrototypeExec(regex, msg) !== null)
        expectedLength++;
      return expectedLength;
    }
    function getMessage(key, args, self) {
      const msg = messages.get(key);
      if (typeof msg === "function") {
        assert(msg.length <= args.length, `Code: ${key}; The provided arguments length (${args.length}) does not ` + `match the required ones (${msg.length}).`);
        return ReflectApply(msg, self, args);
      }
      const expectedLength = getExpectedArgumentLength(msg);
      assert(expectedLength === args.length, `Code: ${key}; The provided arguments length (${args.length}) does not ` + `match the required ones (${expectedLength}).`);
      if (args.length === 0)
        return msg;
      ArrayPrototypeUnshift(args, msg);
      return ReflectApply(lazyInternalUtilInspect().format, null, args);
    }
    let uvBinding;
    function lazyUv() {
      uvBinding ??= internalBinding("uv");
      return uvBinding;
    }
    const uvUnmappedError = ["UNKNOWN", "unknown error"];
    function uvErrmapGet(name) {
      uvBinding = lazyUv();
      uvBinding.errmap ??= uvBinding.getErrorMap();
      return MapPrototypeGet(uvBinding.errmap, name);
    }

    class UVException extends Error2 {
      constructor(ctx) {
        const { 0: code, 1: uvmsg } = uvErrmapGet(ctx.errno) || uvUnmappedError;
        let message = `${code}: ${ctx.message || uvmsg}, ${ctx.syscall}`;
        let path;
        let dest;
        if (ctx.path) {
          path = ctx.path.toString();
          message += ` '${path}'`;
        }
        if (ctx.dest) {
          dest = ctx.dest.toString();
          message += ` -> '${dest}'`;
        }
        super(message);
        for (const prop of ObjectKeys(ctx)) {
          if (prop === "message" || prop === "path" || prop === "dest") {
            continue;
          }
          this[prop] = ctx[prop];
        }
        this.code = code;
        if (path) {
          this.path = path;
        }
        if (dest) {
          this.dest = dest;
        }
      }
      get ["constructor"]() {
        return Error2;
      }
    }

    class UVExceptionWithHostPort extends Error2 {
      constructor(err, syscall, address, port) {
        const { 0: code, 1: uvmsg } = uvErrmapGet(err) || uvUnmappedError;
        const message = `${syscall} ${code}: ${uvmsg}`;
        let details = "";
        if (port && port > 0) {
          details = ` ${address}:${port}`;
        } else if (address) {
          details = ` ${address}`;
        }
        super(`${message}${details}`);
        this.code = code;
        this.errno = err;
        this.syscall = syscall;
        this.address = address;
        if (port) {
          this.port = port;
        }
      }
      get ["constructor"]() {
        return Error2;
      }
    }

    class ErrnoException extends Error2 {
      constructor(err, syscall, original) {
        util ??= require_util2();
        const code = util.getSystemErrorName(err);
        const message = original ? `${syscall} ${code} ${original}` : `${syscall} ${code}`;
        super(message);
        this.errno = err;
        this.code = code;
        this.syscall = syscall;
      }
      get ["constructor"]() {
        return Error2;
      }
    }

    class ExceptionWithHostPort extends Error2 {
      constructor(err, syscall, address, port, additional) {
        util ??= require_util2();
        let code;
        let details = "";
        if (isPermissionModelError(err)) {
          code = err.code;
          details = ` ${err.message}`;
        } else {
          code = util.getSystemErrorName(err);
          if (port && port > 0) {
            details = ` ${address}:${port}`;
          } else if (address) {
            details = ` ${address}`;
          }
          if (additional) {
            details += ` - Local (${additional})`;
          }
        }
        super(`${syscall} ${code}${details}`);
        this.errno = err;
        this.code = code;
        this.syscall = syscall;
        this.address = address;
        if (port) {
          this.port = port;
        }
      }
      get ["constructor"]() {
        return Error2;
      }
    }

    class DNSException extends Error2 {
      constructor(code, syscall, hostname) {
        let errno;
        if (typeof code === "number") {
          errno = code;
          if (code === lazyUv().UV_EAI_NODATA || code === lazyUv().UV_EAI_NONAME) {
            code = "ENOTFOUND";
          } else {
            code = lazyInternalUtil().getSystemErrorName(code);
          }
        } else if (isPermissionModelError(code)) {
          code = code.code;
        }
        super(`${syscall} ${code}${hostname ? ` ${hostname}` : ""}`);
        this.errno = errno;
        this.code = code;
        this.syscall = syscall;
        if (hostname) {
          this.hostname = hostname;
        }
      }
      get ["constructor"]() {
        return Error2;
      }
    }

    class ConnResetException extends Error2 {
      constructor(msg, options) {
        super(msg, options);
        this.code = "ECONNRESET";
      }
      get ["constructor"]() {
        return Error2;
      }
    }
    let maxStack_ErrorName;
    let maxStack_ErrorMessage;
    function isStackOverflowError(err) {
      if (maxStack_ErrorMessage === undefined) {
        try {
          let overflowStack = function() {
            overflowStack();
          };
          overflowStack();
        } catch (err) {
          maxStack_ErrorMessage = err.message;
          maxStack_ErrorName = err.name;
        }
      }
      return err && err.name === maxStack_ErrorName && err.message === maxStack_ErrorMessage;
    }
    function addNumericalSeparator(val) {
      let res = "";
      let i = val.length;
      const start = val[0] === "-" ? 1 : 0;
      for (;i >= start + 4; i -= 3) {
        res = `_${StringPrototypeSlice(val, i - 3, i)}${res}`;
      }
      return `${StringPrototypeSlice(val, 0, i)}${res}`;
    }
    const kEnhanceStackBeforeInspector = Symbol2("kEnhanceStackBeforeInspector");
    const fatalExceptionStackEnhancers = {
      beforeInspector(error) {
        if (typeof error[kEnhanceStackBeforeInspector] !== "function") {
          return error.stack;
        }
        try {
          error.stack = error[kEnhanceStackBeforeInspector]();
        } catch {}
        return error.stack;
      },
      afterInspector(error) {
        const originalStack = error.stack;
        let useColors = true;
        if (isWindows) {
          const info = internalBinding("os").getOSInformation();
          const ver = ArrayPrototypeMap(StringPrototypeSplit(info[2], ".", 3), Number2);
          if (ver[0] !== 10 || ver[2] < 14393) {
            useColors = false;
          }
        }
        const {
          inspect,
          inspectDefaultOptions: {
            colors: defaultColors
          }
        } = lazyInternalUtilInspect();
        const colors = useColors && (lazyUtilColors().shouldColorize(process.stderr) || defaultColors);
        try {
          return inspect(error, {
            colors,
            customInspect: false,
            depth: MathMax(inspect.defaultOptions.depth, 5)
          });
        } catch {
          return originalStack;
        }
      }
    };
    const {
      privateSymbols: {
        arrow_message_private_symbol
      }
    } = internalBinding("util");
    function setArrowMessage(err, arrowMessage) {
      err[arrow_message_private_symbol] = arrowMessage;
    }
    function hideInternalStackFrames(error) {
      overrideStackTrace.set(error, (error, stackFrames) => {
        let frames = stackFrames;
        if (typeof stackFrames === "object") {
          frames = ArrayPrototypeFilter(stackFrames, (frm) => !StringPrototypeStartsWith(frm.getFileName() || "", "node:internal"));
        }
        ArrayPrototypeUnshift(frames, error);
        return ArrayPrototypeJoin(frames, `
    at `);
      });
    }

    class AbortError extends Error2 {
      constructor(message = "The operation was aborted", options = undefined) {
        if (options !== undefined && typeof options !== "object") {
          throw new codes.ERR_INVALID_ARG_TYPE("options", "Object", options);
        }
        super(message, options);
        this.code = "ABORT_ERR";
        this.name = "AbortError";
      }
    }
    const genericNodeError = hideStackFrames(function genericNodeError(message, errorProperties) {
      const err = new Error2(message);
      ObjectAssign(err, errorProperties);
      return err;
    });
    function determineSpecificType(value) {
      if (value === null) {
        return "null";
      } else if (value === undefined) {
        return "undefined";
      }
      const type = typeof value;
      switch (type) {
        case "bigint":
          return `type bigint (${value}n)`;
        case "number":
          if (value === 0) {
            return 1 / value === -Infinity ? "type number (-0)" : "type number (0)";
          } else if (value !== value) {
            return "type number (NaN)";
          } else if (value === Infinity) {
            return "type number (Infinity)";
          } else if (value === -Infinity) {
            return "type number (-Infinity)";
          }
          return `type number (${value})`;
        case "boolean":
          return value ? "type boolean (true)" : "type boolean (false)";
        case "symbol":
          return `type symbol (${String2(value)})`;
        case "function":
          return `function ${value.name}`;
        case "object": {
          const name = value.constructor?.name;
          if (typeof name === "string" && name !== "") {
            return `an instance of ${name}`;
          }
          return `${lazyInternalUtilInspect().inspect(value, { depth: -1 })}`;
        }
        case "string":
          value.length > 28 && (value = `${StringPrototypeSlice(value, 0, 25)}...`);
          if (StringPrototypeIndexOf(value, "'") === -1) {
            return `type string ('${value}')`;
          }
          return `type string (${JSONStringify(value)})`;
        default:
          value = lazyInternalUtilInspect().inspect(value, { colors: false });
          if (value.length > 28) {
            value = `${StringPrototypeSlice(value, 0, 25)}...`;
          }
          return `type ${type} (${value})`;
      }
    }
    function formatList(array, type = "and") {
      switch (array.length) {
        case 0:
          return "";
        case 1:
          return `${array[0]}`;
        case 2:
          return `${array[0]} ${type} ${array[1]}`;
        case 3:
          return `${array[0]}, ${array[1]}, ${type} ${array[2]}`;
        default:
          return `${ArrayPrototypeJoin(ArrayPrototypeSlice(array, 0, -1), ", ")}, ${type} ${array[array.length - 1]}`;
      }
    }
    module.exports = {
      AbortError,
      aggregateTwoErrors,
      NodeAggregateError,
      codes,
      ConnResetException,
      DNSException,
      determineSpecificType,
      E,
      ErrnoException,
      ExceptionWithHostPort,
      fatalExceptionStackEnhancers,
      formatList,
      genericNodeError,
      getMessage,
      hideInternalStackFrames,
      hideStackFrames,
      inspectWithNoCustomRetry,
      isErrorStackTraceLimitWritable,
      isStackOverflowError,
      kEnhanceStackBeforeInspector,
      kIsNodeError,
      defaultPrepareStackTrace,
      setInternalPrepareStackTrace,
      overrideStackTrace,
      prepareStackTraceCallback,
      ErrorPrepareStackTrace,
      setArrowMessage,
      SystemError,
      uvErrmapGet,
      UVException,
      UVExceptionWithHostPort
    };
    E("ERR_ACCESS_DENIED", function(msg, permission = "", resource = "") {
      this.permission = permission;
      this.resource = resource;
      return msg;
    }, Error2);
    E("ERR_AMBIGUOUS_ARGUMENT", 'The "%s" argument is ambiguous. %s', TypeError2);
    E("ERR_ARG_NOT_ITERABLE", "%s must be iterable", TypeError2);
    E("ERR_ASSERTION", "%s", Error2);
    E("ERR_ASYNC_CALLBACK", "%s must be a function", TypeError2);
    E("ERR_ASYNC_LOADER_REQUEST_NEVER_SETTLED", "Async loader request never settled", Error2);
    E("ERR_ASYNC_TYPE", 'Invalid name for async "type": %s', TypeError2);
    E("ERR_BROTLI_INVALID_PARAM", "%s is not a valid Brotli parameter", RangeError);
    E("ERR_BUFFER_OUT_OF_BOUNDS", (name = undefined) => {
      if (name) {
        return `"${name}" is outside of buffer bounds`;
      }
      return "Attempt to access memory outside buffer bounds";
    }, RangeError);
    E("ERR_BUFFER_TOO_LARGE", "Cannot create a Buffer larger than %s bytes", RangeError);
    E("ERR_CANNOT_WATCH_SIGINT", "Cannot watch for SIGINT signals", Error2);
    E("ERR_CHILD_CLOSED_BEFORE_REPLY", "Child closed before reply received", Error2);
    E("ERR_CHILD_PROCESS_IPC_REQUIRED", "Forked processes must have an IPC channel, missing value 'ipc' in %s", Error2);
    E("ERR_CHILD_PROCESS_STDIO_MAXBUFFER", "%s maxBuffer length exceeded", RangeError);
    E("ERR_CONSOLE_WRITABLE_STREAM", "Console expects a writable stream instance for %s", TypeError2);
    E("ERR_CONSTRUCT_CALL_REQUIRED", "Class constructor %s cannot be invoked without `new`", TypeError2);
    E("ERR_CONTEXT_NOT_INITIALIZED", "context used is not initialized", Error2);
    E("ERR_CRYPTO_ARGON2_NOT_SUPPORTED", "Argon2 algorithm not supported", Error2);
    E("ERR_CRYPTO_CUSTOM_ENGINE_NOT_SUPPORTED", "Custom engines not supported by this OpenSSL", Error2);
    E("ERR_CRYPTO_ECDH_INVALID_FORMAT", "Invalid ECDH format: %s", TypeError2);
    E("ERR_CRYPTO_ECDH_INVALID_PUBLIC_KEY", "Public key is not valid for specified curve", Error2);
    E("ERR_CRYPTO_ENGINE_UNKNOWN", 'Engine "%s" was not found', Error2);
    E("ERR_CRYPTO_FIPS_FORCED", "Cannot set FIPS mode, it was forced with --force-fips at startup.", Error2);
    E("ERR_CRYPTO_FIPS_UNAVAILABLE", "Cannot set FIPS mode in a non-FIPS build.", Error2);
    E("ERR_CRYPTO_HASH_FINALIZED", "Digest already called", Error2);
    E("ERR_CRYPTO_HASH_UPDATE_FAILED", "Hash update failed", Error2);
    E("ERR_CRYPTO_INCOMPATIBLE_KEY", "Incompatible %s: %s", Error2);
    E("ERR_CRYPTO_INCOMPATIBLE_KEY_OPTIONS", "The selected key encoding %s %s.", Error2);
    E("ERR_CRYPTO_INVALID_DIGEST", "Invalid digest: %s", TypeError2);
    E("ERR_CRYPTO_INVALID_JWK", "Invalid JWK data", TypeError2);
    E("ERR_CRYPTO_INVALID_KEY_OBJECT_TYPE", "Invalid key object type %s, expected %s.", TypeError2);
    E("ERR_CRYPTO_INVALID_MAC", "Invalid MAC: %s", TypeError2);
    E("ERR_CRYPTO_INVALID_STATE", "Invalid state for operation %s", Error2);
    E("ERR_CRYPTO_INVALID_X509_CERTIFICATE", "Invalid X.509 certificate: %s", Error2);
    E("ERR_CRYPTO_KEM_NOT_SUPPORTED", "KEM is not supported", Error2);
    E("ERR_CRYPTO_MAC_FINALIZED", "MAC already finalized", Error2);
    E("ERR_CRYPTO_MAC_NOT_SUPPORTED", "MAC is not supported", Error2);
    E("ERR_CRYPTO_MAC_UPDATE_FAILED", "MAC update failed", Error2);
    E("ERR_CRYPTO_PBKDF2_ERROR", "PBKDF2 error", Error2);
    E("ERR_CRYPTO_SCRYPT_NOT_SUPPORTED", "Scrypt algorithm not supported", Error2);
    E("ERR_CRYPTO_SIGN_KEY_REQUIRED", "No key provided to sign", Error2);
    E("ERR_DEBUGGER_ERROR", "%s", Error2);
    E("ERR_DEBUGGER_STARTUP_ERROR", function(message, details = undefined) {
      if (details !== undefined) {
        ObjectAssign(this, details);
      }
      return message;
    }, Error2);
    E("ERR_DIR_CLOSED", "Directory handle was closed", Error2);
    E("ERR_DIR_CONCURRENT_OPERATION", "Cannot do synchronous work on directory handle with concurrent " + "asynchronous operations", Error2);
    E("ERR_DNS_SET_SERVERS_FAILED", 'c-ares failed to set servers: "%s" [%s]', Error2);
    E("ERR_DOMAIN_CALLBACK_NOT_AVAILABLE", "A callback was registered through " + "process.setUncaughtExceptionCaptureCallback(), which is mutually " + "exclusive with using the `domain` module", Error2);
    E("ERR_DOMAIN_CANNOT_SET_UNCAUGHT_EXCEPTION_CAPTURE", "The `domain` module is in use, which is mutually exclusive with calling " + "process.setUncaughtExceptionCaptureCallback()", Error2);
    E("ERR_DUPLICATE_STARTUP_SNAPSHOT_MAIN_FUNCTION", "Deserialize main function is already configured.", Error2);
    E("ERR_ENCODING_INVALID_ENCODED_DATA", function(encoding, ret) {
      this.errno = ret;
      return `The encoded data was not valid for encoding ${encoding}`;
    }, TypeError2);
    E("ERR_ENCODING_NOT_SUPPORTED", 'The "%s" encoding is not supported', RangeError);
    E("ERR_EVAL_ESM_CANNOT_PRINT", "--print cannot be used with ESM input", Error2);
    E("ERR_EVENT_RECURSION", 'The event "%s" is already being dispatched', Error2);
    E("ERR_FALSY_VALUE_REJECTION", function(reason) {
      this.reason = reason;
      return "Promise was rejected with falsy value";
    }, Error2, HideStackFramesError);
    E("ERR_FEATURE_UNAVAILABLE_ON_PLATFORM", "The feature %s is unavailable on the current platform" + ", which is being used to run Node.js", TypeError2);
    E("ERR_FFI_LIBRARY_CLOSED", "Library is closed", Error2);
    E("ERR_FS_CP_DIR_TO_NON_DIR", "Cannot overwrite non-directory with directory", SystemError);
    E("ERR_FS_CP_EEXIST", "Target already exists", SystemError);
    E("ERR_FS_CP_EINVAL", "Invalid src or dest", SystemError);
    E("ERR_FS_CP_FIFO_PIPE", "Cannot copy a FIFO pipe", SystemError);
    E("ERR_FS_CP_NON_DIR_TO_DIR", "Cannot overwrite directory with non-directory", SystemError);
    E("ERR_FS_CP_SOCKET", "Cannot copy a socket file", SystemError);
    E("ERR_FS_CP_SYMLINK_TO_SUBDIRECTORY", "Cannot overwrite symlink in subdirectory of self", SystemError);
    E("ERR_FS_CP_UNKNOWN", "Cannot copy an unknown file type", SystemError);
    E("ERR_FS_EISDIR", "Path is a directory", SystemError, HideStackFramesError);
    E("ERR_FS_FILE_TOO_LARGE", "File size (%s) is greater than 2 GiB", RangeError);
    E("ERR_FS_WATCH_QUEUE_OVERFLOW", "fs.watch() queued more than %d events", Error2);
    E("ERR_HTTP2_ALTSVC_INVALID_ORIGIN", "HTTP/2 ALTSVC frames require a valid origin", TypeError2);
    E("ERR_HTTP2_ALTSVC_LENGTH", "HTTP/2 ALTSVC frames are limited to 16382 bytes", TypeError2);
    E("ERR_HTTP2_CONNECT_AUTHORITY", ":authority header is required for CONNECT requests", Error2);
    E("ERR_HTTP2_CONNECT_PATH", "The :path header is forbidden for CONNECT requests", Error2);
    E("ERR_HTTP2_CONNECT_SCHEME", "The :scheme header is forbidden for CONNECT requests", Error2);
    E("ERR_HTTP2_GOAWAY_SESSION", "New streams cannot be created after receiving a GOAWAY", Error2);
    E("ERR_HTTP2_HEADERS_AFTER_RESPOND", "Cannot specify additional headers after response initiated", Error2);
    E("ERR_HTTP2_HEADERS_SENT", "Response has already been initiated.", Error2);
    E("ERR_HTTP2_HEADER_SINGLE_VALUE", 'Header field "%s" must only have a single value', TypeError2);
    E("ERR_HTTP2_INFO_STATUS_NOT_ALLOWED", "Informational status codes cannot be used", RangeError);
    E("ERR_HTTP2_INVALID_CONNECTION_HEADERS", 'HTTP/1 Connection specific headers are forbidden: "%s"', TypeError2);
    E("ERR_HTTP2_INVALID_HEADER_VALUE", 'Invalid value "%s" for header "%s"', TypeError2, HideStackFramesError);
    E("ERR_HTTP2_INVALID_INFO_STATUS", "Invalid informational status code: %s", RangeError);
    E("ERR_HTTP2_INVALID_ORIGIN", "HTTP/2 ORIGIN frames require a valid origin", TypeError2);
    E("ERR_HTTP2_INVALID_PACKED_SETTINGS_LENGTH", "Packed settings length must be a multiple of six", RangeError);
    E("ERR_HTTP2_INVALID_PSEUDOHEADER", '"%s" is an invalid pseudoheader or is used incorrectly', TypeError2, HideStackFramesError);
    E("ERR_HTTP2_INVALID_SESSION", "The session has been destroyed", Error2);
    E("ERR_HTTP2_INVALID_SETTING_VALUE", function(name, actual, min = undefined, max = undefined) {
      this.actual = actual;
      if (min !== undefined) {
        this.min = min;
        this.max = max;
      }
      return `Invalid value for setting "${name}": ${actual}`;
    }, TypeError2, RangeError, HideStackFramesError);
    E("ERR_HTTP2_INVALID_STREAM", "The stream has been destroyed", Error2);
    E("ERR_HTTP2_MAX_PENDING_SETTINGS_ACK", "Maximum number of pending settings acknowledgements", Error2);
    E("ERR_HTTP2_NESTED_PUSH", "A push stream cannot initiate another push stream.", Error2);
    E("ERR_HTTP2_NO_MEM", "Out of memory", Error2);
    E("ERR_HTTP2_NO_SOCKET_MANIPULATION", "HTTP/2 sockets should not be directly manipulated (e.g. read and written)", Error2);
    E("ERR_HTTP2_ORIGIN_LENGTH", "HTTP/2 ORIGIN frames are limited to 16382 bytes", TypeError2);
    E("ERR_HTTP2_OUT_OF_STREAMS", "No stream ID is available because maximum stream ID has been reached", Error2);
    E("ERR_HTTP2_PAYLOAD_FORBIDDEN", "Responses with %s status must not have a payload", Error2);
    E("ERR_HTTP2_PING_CANCEL", "HTTP2 ping cancelled", Error2);
    E("ERR_HTTP2_PING_LENGTH", "HTTP2 ping payload must be 8 bytes", RangeError);
    E("ERR_HTTP2_PSEUDOHEADER_NOT_ALLOWED", "Cannot set HTTP/2 pseudo-headers", TypeError2, HideStackFramesError);
    E("ERR_HTTP2_PUSH_DISABLED", "HTTP/2 client has disabled push streams", Error2);
    E("ERR_HTTP2_SEND_FILE", "Directories cannot be sent", Error2);
    E("ERR_HTTP2_SEND_FILE_NOSEEK", "Offset or length can only be specified for regular files", Error2);
    E("ERR_HTTP2_SESSION_ERROR", "Session closed with error code %s", Error2);
    E("ERR_HTTP2_SETTINGS_CANCEL", "HTTP2 session settings canceled", Error2);
    E("ERR_HTTP2_SOCKET_BOUND", "The socket is already bound to an Http2Session", Error2);
    E("ERR_HTTP2_SOCKET_UNBOUND", "The socket has been disconnected from the Http2Session", Error2);
    E("ERR_HTTP2_STATUS_101", "HTTP status code 101 (Switching Protocols) is forbidden in HTTP/2", Error2);
    E("ERR_HTTP2_STATUS_INVALID", "Invalid status code: %s", RangeError);
    E("ERR_HTTP2_STREAM_CANCEL", function(error) {
      let msg = "The pending stream has been canceled";
      if (error) {
        this.cause = error;
        if (typeof error.message === "string")
          msg += ` (caused by: ${error.message})`;
      }
      return msg;
    }, Error2);
    E("ERR_HTTP2_STREAM_ERROR", "Stream closed with error code %s", Error2);
    E("ERR_HTTP2_STREAM_SELF_DEPENDENCY", "A stream cannot depend on itself", Error2);
    E("ERR_HTTP2_TOO_MANY_CUSTOM_SETTINGS", "Number of custom settings exceeds MAX_ADDITIONAL_SETTINGS", Error2);
    E("ERR_HTTP2_TOO_MANY_INVALID_FRAMES", "Too many invalid HTTP/2 frames", Error2);
    E("ERR_HTTP2_TOO_MANY_ORIGINS", "The server sent more ORIGIN frames than the allowed number of %s", Error2);
    E("ERR_HTTP2_TRAILERS_ALREADY_SENT", "Trailing headers have already been sent", Error2);
    E("ERR_HTTP2_TRAILERS_NOT_READY", "Trailing headers cannot be sent until after the wantTrailers event is " + "emitted", Error2);
    E("ERR_HTTP2_UNSUPPORTED_PROTOCOL", 'protocol "%s" is unsupported.', Error2);
    E("ERR_HTTP_BODY_NOT_ALLOWED", "Adding content for this request method or response status is not allowed.", Error2);
    E("ERR_HTTP_CONTENT_LENGTH_MISMATCH", "Response body's content-length of %s byte(s) does not match the content-length of %s byte(s) set in header", Error2);
    E("ERR_HTTP_HEADERS_SENT", "Cannot %s headers after they are sent to the client", Error2);
    E("ERR_HTTP_INVALID_HEADER_VALUE", 'Invalid value "%s" for header "%s"', TypeError2, HideStackFramesError);
    E("ERR_HTTP_INVALID_STATUS_CODE", "Invalid status code: %s", RangeError);
    E("ERR_HTTP_REQUEST_TIMEOUT", "Request timeout", Error2);
    E("ERR_HTTP_SOCKET_ASSIGNED", "ServerResponse has an already assigned socket", Error2);
    E("ERR_HTTP_SOCKET_ENCODING", "Changing the socket encoding is not allowed per RFC7230 Section 3.", Error2);
    E("ERR_HTTP_TRAILER_INVALID", "Trailers are invalid with this transfer encoding", Error2);
    E("ERR_ILLEGAL_CONSTRUCTOR", "Illegal constructor", TypeError2);
    E("ERR_IMPORT_ATTRIBUTE_MISSING", 'Module "%s" needs an import attribute of "%s: %s"', TypeError2);
    E("ERR_IMPORT_ATTRIBUTE_TYPE_INCOMPATIBLE", 'Module "%s" is not of type "%s"', TypeError2);
    E("ERR_IMPORT_ATTRIBUTE_UNSUPPORTED", function error(attribute, value, url = undefined) {
      if (url === undefined) {
        return `Import attribute "${attribute}" with value "${value}" is not supported`;
      }
      return `Import attribute "${attribute}" with value "${value}" is not supported in ${url}`;
    }, TypeError2);
    E("ERR_INCOMPATIBLE_OPTION_PAIR", 'Option "%s" cannot be used in combination with option "%s"', TypeError2, HideStackFramesError);
    E("ERR_INPUT_TYPE_NOT_ALLOWED", "--input-type can only be used with string " + "input via --eval, --print, or STDIN", Error2);
    E("ERR_INSPECTOR_ALREADY_ACTIVATED", "Inspector is already activated. Close it with inspector.close() " + "before activating it again.", Error2);
    E("ERR_INSPECTOR_ALREADY_CONNECTED", "%s is already connected", Error2);
    E("ERR_INSPECTOR_CLOSED", "Session was closed", Error2);
    E("ERR_INSPECTOR_COMMAND", "Inspector error %d: %s", Error2);
    E("ERR_INSPECTOR_NOT_ACTIVE", "Inspector is not active", Error2);
    E("ERR_INSPECTOR_NOT_AVAILABLE", "Inspector is not available", Error2);
    E("ERR_INSPECTOR_NOT_CONNECTED", "Session is not connected", Error2);
    E("ERR_INSPECTOR_NOT_WORKER", "Current thread is not a worker", Error2);
    E("ERR_INTERNAL_ASSERTION", (message) => {
      const suffix = "This is caused by either a bug in Node.js " + `or incorrect usage of Node.js internals.
` + "Please open an issue with this stack trace at " + `https://github.com/nodejs/node/issues
`;
      return message === undefined ? suffix : `${message}
${suffix}`;
    }, Error2);
    E("ERR_INVALID_ADDRESS_FAMILY", function(addressType, host, port) {
      this.host = host;
      this.port = port;
      return `Invalid address family: ${addressType} ${host}:${port}`;
    }, RangeError);
    E("ERR_INVALID_ARG_TYPE", (name, expected, actual) => {
      assert(typeof name === "string", "'name' must be a string");
      if (!ArrayIsArray(expected)) {
        expected = [expected];
      }
      let msg = "The ";
      if (StringPrototypeEndsWith(name, " argument")) {
        msg += `${name} `;
      } else {
        const type = StringPrototypeIncludes(name, ".") ? "property" : "argument";
        msg += `"${name}" ${type} `;
      }
      msg += "must be ";
      const types = [];
      const instances = [];
      const other = [];
      for (const value of expected) {
        assert(typeof value === "string", "All expected entries have to be of type string");
        if (ArrayPrototypeIncludes(kTypes, value)) {
          ArrayPrototypePush(types, StringPrototypeToLowerCase(value));
        } else if (RegExpPrototypeExec(classRegExp, value) !== null) {
          ArrayPrototypePush(instances, value);
        } else {
          assert(value !== "object", 'The value "object" should be written as "Object"');
          ArrayPrototypePush(other, value);
        }
      }
      if (instances.length > 0) {
        const pos = ArrayPrototypeIndexOf(types, "object");
        if (pos !== -1) {
          ArrayPrototypeSplice(types, pos, 1);
          ArrayPrototypePush(instances, "Object");
        }
      }
      if (types.length > 0) {
        msg += `${types.length > 1 ? "one of type" : "of type"} ${formatList(types, "or")}`;
        if (instances.length > 0 || other.length > 0)
          msg += " or ";
      }
      if (instances.length > 0) {
        msg += `an instance of ${formatList(instances, "or")}`;
        if (other.length > 0)
          msg += " or ";
      }
      if (other.length > 0) {
        if (other.length > 1) {
          msg += `one of ${formatList(other, "or")}`;
        } else {
          if (StringPrototypeToLowerCase(other[0]) !== other[0])
            msg += "an ";
          msg += `${other[0]}`;
        }
      }
      msg += `. Received ${determineSpecificType(actual)}`;
      return msg;
    }, TypeError2, HideStackFramesError);
    E("ERR_INVALID_ARG_VALUE", (name, value, reason = "is invalid") => {
      let inspected = lazyInternalUtilInspect().inspect(value);
      if (inspected.length > 128) {
        inspected = `${StringPrototypeSlice(inspected, 0, 128)}...`;
      }
      const type = StringPrototypeIncludes(name, ".") ? "property" : "argument";
      return `The ${type} '${name}' ${reason}. Received ${inspected}`;
    }, TypeError2, RangeError, HideStackFramesError);
    E("ERR_INVALID_ASYNC_ID", "Invalid %s value: %s", RangeError);
    E("ERR_INVALID_BUFFER_SIZE", "Buffer size must be a multiple of %s", RangeError);
    E("ERR_INVALID_CHAR", (name, field = undefined) => {
      let msg = `Invalid character in ${name}`;
      if (field !== undefined) {
        msg += ` ["${field}"]`;
      }
      return msg;
    }, TypeError2, HideStackFramesError);
    E("ERR_INVALID_CURSOR_POS", "Cannot set cursor row without setting its column", TypeError2);
    E("ERR_INVALID_FD", '"fd" must be a positive integer: %s', RangeError);
    E("ERR_INVALID_FD_TYPE", "Unsupported fd type: %s", TypeError2);
    E("ERR_INVALID_FILE_URL_HOST", 'File URL host must be "localhost" or empty on %s', TypeError2);
    E("ERR_INVALID_FILE_URL_PATH", function(reason, input) {
      this.input = input;
      return `File URL path ${reason}`;
    }, TypeError2);
    E("ERR_INVALID_HANDLE_TYPE", "This handle type cannot be sent", TypeError2);
    E("ERR_INVALID_HTTP_TOKEN", '%s must be a valid HTTP token ["%s"]', TypeError2, HideStackFramesError);
    E("ERR_INVALID_IP_ADDRESS", "Invalid IP address: %s", TypeError2);
    E("ERR_INVALID_MIME_SYNTAX", (production, str, invalidIndex) => {
      const msg = invalidIndex !== -1 ? ` at ${invalidIndex}` : "";
      return `The MIME syntax for a ${production} in "${str}" is invalid` + msg;
    }, TypeError2);
    E("ERR_INVALID_MODULE_SPECIFIER", (request, reason, base = undefined) => {
      return `Invalid module "${request}" ${reason}${base ? ` imported from ${base}` : ""}`;
    }, TypeError2);
    E("ERR_INVALID_PACKAGE_CONFIG", (path, base, message) => {
      return `Invalid package config ${path}${base ? ` while importing ${base}` : ""}${message ? `. ${message}` : ""}`;
    }, Error2);
    E("ERR_INVALID_PACKAGE_TARGET", (pkgPath, key, target, isImport = false, base = undefined) => {
      const relError = typeof target === "string" && !isImport && target.length && !StringPrototypeStartsWith(target, "./");
      if (key === ".") {
        assert(isImport === false);
        return `Invalid "exports" main target ${JSONStringify(target)} defined ` + `in the package config ${pkgPath}package.json${base ? ` imported from ${base}` : ""}${relError ? '; targets must start with "./"' : ""}`;
      }
      return `Invalid "${isImport ? "imports" : "exports"}" target ${JSONStringify(target)} defined for '${key}' in the package config ${pkgPath}package.json${base ? ` imported from ${base}` : ""}${relError ? '; targets must start with "./"' : ""}`;
    }, Error2);
    E("ERR_INVALID_PROTOCOL", 'Protocol "%s" not supported. Expected "%s"', TypeError2);
    E("ERR_INVALID_REPL_EVAL_CONFIG", 'Cannot specify both "breakEvalOnSigint" and "eval" for REPL', TypeError2);
    E("ERR_INVALID_REPL_INPUT", "%s", TypeError2);
    E("ERR_INVALID_RETURN_PROPERTY", (input, name, prop, value) => {
      return `Expected a valid ${input} to be returned for the "${prop}" from the` + ` "${name}" hook but got ${determineSpecificType(value)}.`;
    }, TypeError2);
    E("ERR_INVALID_RETURN_PROPERTY_VALUE", (input, name, prop, value) => {
      return `Expected ${input} to be returned for the "${prop}" from the` + ` "${name}" hook but got ${determineSpecificType(value)}.`;
    }, TypeError2);
    E("ERR_INVALID_RETURN_VALUE", (input, name, value) => {
      const type = determineSpecificType(value);
      return `Expected ${input} to be returned from the "${name}"` + ` function but got ${type}.`;
    }, TypeError2, RangeError);
    E("ERR_INVALID_STATE", "Invalid state: %s", Error2, TypeError2, RangeError);
    E("ERR_INVALID_SYNC_FORK_INPUT", "Asynchronous forks do not support " + "Buffer, TypedArray, DataView or string input: %s", TypeError2);
    E("ERR_INVALID_THIS", 'Value of "this" must be of type %s', TypeError2, HideStackFramesError);
    E("ERR_INVALID_TUPLE", "%s must be an iterable %s tuple", TypeError2);
    E("ERR_INVALID_TYPESCRIPT_SYNTAX", "%s", SyntaxError);
    E("ERR_INVALID_URI", "URI malformed", URIError);
    E("ERR_INVALID_URL", function(input, base = null) {
      this.input = input;
      if (base != null) {
        this.base = base;
      }
      return "Invalid URL";
    }, TypeError2);
    E("ERR_INVALID_URL_SCHEME", (expected) => {
      if (typeof expected === "string")
        expected = [expected];
      assert(expected.length <= 2);
      const res = expected.length === 2 ? `one of scheme ${expected[0]} or ${expected[1]}` : `of scheme ${expected[0]}`;
      return `The URL must be ${res}`;
    }, TypeError2);
    E("ERR_IPC_CHANNEL_CLOSED", "Channel closed", Error2);
    E("ERR_IPC_DISCONNECTED", "IPC channel is already disconnected", Error2);
    E("ERR_IPC_ONE_PIPE", "Child process can have only one IPC pipe", Error2);
    E("ERR_IPC_SYNC_FORK", "IPC cannot be used with synchronous forks", Error2);
    E("ERR_IP_BLOCKED", function(ip) {
      return `IP(${ip}) is blocked by net.BlockList`;
    }, Error2);
    E("ERR_LOADER_CHAIN_INCOMPLETE", '"%s" did not call the next hook in its chain and did not' + " explicitly signal a short circuit. If this is intentional, include" + " `shortCircuit: true` in the hook's return.", Error2);
    E("ERR_METHOD_NOT_IMPLEMENTED", "The %s method is not implemented", Error2);
    E("ERR_MISSING_ARGS", (...args) => {
      assert(args.length > 0, "At least one arg needs to be specified");
      let msg = "The ";
      const len = args.length;
      const wrap = (a) => `"${a}"`;
      args = ArrayPrototypeMap(args, (a) => ArrayIsArray(a) ? ArrayPrototypeJoin(ArrayPrototypeMap(a, wrap), " or ") : wrap(a));
      msg += `${formatList(args)} argument${len > 1 ? "s" : ""}`;
      return `${msg} must be specified`;
    }, TypeError2);
    E("ERR_MISSING_OPTION", "%s is required", TypeError2);
    E("ERR_MODULE_LINK_MISMATCH", "%s", TypeError2);
    E("ERR_MODULE_NOT_FOUND", function(path, base, exactUrl) {
      if (exactUrl) {
        lazyInternalUtil().setOwnProperty(this, "url", `${exactUrl}`);
      }
      return `Cannot find ${exactUrl ? "module" : "package"} '${path}' imported from ${base}`;
    }, Error2);
    E("ERR_MULTIPLE_CALLBACK", "Callback called multiple times", Error2);
    E("ERR_NAPI_CONS_FUNCTION", "Constructor must be a function", TypeError2);
    E("ERR_NAPI_INVALID_DATAVIEW_ARGS", "byte_offset + byte_length should be less than or equal to the size in " + "bytes of the array passed in", RangeError);
    E("ERR_NAPI_INVALID_TYPEDARRAY_ALIGNMENT", "start offset of %s should be a multiple of %s", RangeError);
    E("ERR_NAPI_INVALID_TYPEDARRAY_LENGTH", "Invalid typed array length", RangeError);
    E("ERR_NOT_BUILDING_SNAPSHOT", "Operation cannot be invoked when not building startup snapshot", Error2);
    E("ERR_NOT_IN_SINGLE_EXECUTABLE_APPLICATION", "Operation cannot be invoked when not in a single-executable application", Error2);
    E("ERR_NOT_SUPPORTED_IN_SNAPSHOT", "%s is not supported in startup snapshot", Error2);
    E("ERR_NO_CRYPTO", "Node.js is not compiled with OpenSSL crypto support", Error2);
    E("ERR_NO_ICU", "%s is not supported on Node.js compiled without ICU", TypeError2);
    E("ERR_NO_TEMPORAL", "Temporal is not supported in this environment", Error2);
    E("ERR_NO_TYPESCRIPT", "Node.js is not compiled with TypeScript support", Error2);
    E("ERR_OPERATION_FAILED", "Operation failed: %s", Error2, TypeError2);
    E("ERR_OUT_OF_RANGE", (str, range, input, replaceDefaultBoolean = false) => {
      assert(range, 'Missing "range" argument');
      let msg = replaceDefaultBoolean ? str : `The value of "${str}" is out of range.`;
      let received;
      if (NumberIsInteger(input) && MathAbs(input) > 2 ** 32) {
        received = addNumericalSeparator(String2(input));
      } else if (typeof input === "bigint") {
        received = String2(input);
        if (input > 2n ** 32n || input < -(2n ** 32n)) {
          received = addNumericalSeparator(received);
        }
        received += "n";
      } else {
        received = lazyInternalUtilInspect().inspect(input);
      }
      msg += ` It must be ${range}. Received ${received}`;
      return msg;
    }, RangeError, HideStackFramesError);
    E("ERR_PACKAGE_IMPORT_NOT_DEFINED", (specifier, packagePath, base) => {
      return `Package import specifier "${specifier}" is not defined${packagePath ? ` in package ${packagePath}package.json` : ""} imported from ${base}`;
    }, TypeError2);
    E("ERR_PACKAGE_MAP_EXTERNAL_FILE", (specifier, parentPath, configPath) => {
      return `Cannot resolve "${specifier}" from "${parentPath}": file is not within any package defined in ${configPath}`;
    }, Error2);
    E("ERR_PACKAGE_MAP_INVALID", (configPath, reason) => {
      return `Invalid package-map.json at "${configPath}": ${reason}`;
    }, SyntaxError);
    E("ERR_PACKAGE_MAP_KEY_NOT_FOUND", (key, configPath) => {
      return `Package key "${key}" referenced in dependencies but not defined in ${configPath}`;
    }, Error2);
    E("ERR_PACKAGE_PATH_NOT_EXPORTED", (pkgPath, subpath, base = undefined) => {
      if (subpath === ".")
        return `No "exports" main defined in ${pkgPath}package.json${base ? ` imported from ${base}` : ""}`;
      return `Package subpath '${subpath}' is not defined by "exports" in ${pkgPath}package.json${base ? ` imported from ${base}` : ""}`;
    }, Error2);
    E("ERR_PARSE_ARGS_INVALID_OPTION_VALUE", "%s", TypeError2);
    E("ERR_PARSE_ARGS_UNEXPECTED_POSITIONAL", "Unexpected argument '%s'. This " + "command does not take positional arguments", TypeError2);
    E("ERR_PARSE_ARGS_UNKNOWN_OPTION", (option, allowPositionals) => {
      const suggestDashDash = allowPositionals ? ". To specify a positional " + "argument starting with a '-', place it at the end of the command after " + `'--', as in '-- ${JSONStringify(option)}` : "";
      return `Unknown option '${option}'${suggestDashDash}`;
    }, TypeError2);
    E("ERR_PERFORMANCE_INVALID_TIMESTAMP", "%d is not a valid timestamp", TypeError2);
    E("ERR_PERFORMANCE_MEASURE_INVALID_OPTIONS", "%s", TypeError2);
    E("ERR_PROXY_INVALID_CONFIG", "%s", Error2);
    E("ERR_PROXY_TUNNEL", "%s", Error2);
    E("ERR_QUIC_CONNECTION_FAILED", "QUIC connection failed", Error2);
    E("ERR_QUIC_ENDPOINT_CLOSED", "QUIC endpoint closed: %s (%d)", Error2);
    E("ERR_QUIC_OPEN_STREAM_FAILED", "Failed to open QUIC stream", Error2);
    E("ERR_QUIC_STREAM_ABORTED", "%s", Error2);
    E("ERR_QUIC_VERSION_NEGOTIATION_ERROR", "The QUIC session requires version negotiation", Error2);
    E("ERR_REQUIRE_ASYNC_MODULE", function(filename, parent, locations) {
      let message = "require() cannot be used on an ESM graph with top-level await. Use import() instead.";
      const { getOptionValue } = require_options();
      if (!getOptionValue("--experimental-print-required-tla")) {
        message += " To see where the top-level await comes from, use --experimental-print-required-tla.";
      }
      if (filename) {
        message += `
Required module: ${filename}`;
      }
      if (parent) {
        const { getRequireStack } = require_helpers();
        const requireStack = getRequireStack(parent);
        if (requireStack.length > 0) {
          message += `
Require stack:
- ` + ArrayPrototypeJoin(requireStack, `
- `);
        }
        ObjectDefineProperty(this, "requireStack", {
          __proto__: null,
          enumerable: false,
          configurable: true,
          writable: true,
          value: requireStack
        });
      }
      if (locations && locations.length > 0) {
        const { urlToFilename } = require_helpers();
        const frames = ArrayPrototypeMap(locations, ({ url, line, column, sourceLine }) => `${urlToFilename(url)}:${line}

${sourceLine}
${StringPrototypeRepeat(" ", column - 1)}^
`);
        setArrowMessage(this, ArrayPrototypeJoin(frames, `
`));
        ObjectDefineProperty(this, "topLevelAwaitLocations", {
          __proto__: null,
          enumerable: false,
          configurable: true,
          writable: true,
          value: locations
        });
      }
      return message;
    }, Error2);
    E("ERR_REQUIRE_CYCLE_MODULE", "%s", Error2);
    E("ERR_REQUIRE_ESM", function(filename, hasEsmSyntax, parentPath = null, packageJsonPath = null) {
      hideInternalStackFrames(this);
      let msg = `require() of ES Module ${filename}${parentPath ? ` from ${parentPath}` : ""} not supported.`;
      if (!packageJsonPath) {
        if (StringPrototypeEndsWith(filename, ".mjs"))
          msg += `
Instead change the require of ${filename} to a dynamic ` + "import() which is available in all CommonJS modules.";
        return msg;
      }
      const path = require_path();
      const basename2 = parentPath && path.basename(filename) === path.basename(parentPath) ? filename : path.basename(filename);
      if (hasEsmSyntax) {
        msg += `
Instead change the require of ${basename2} in ${parentPath} to` + " a dynamic import() which is available in all CommonJS modules.";
        return msg;
      }
      msg += `
${basename2} is treated as an ES module file as it is a .js ` + 'file whose nearest parent package.json contains "type": "module" ' + "which declares all .js files in that package scope as ES modules." + `
Instead either rename ${basename2} to end in .cjs, change the requiring ` + "code to use dynamic import() which is available in all CommonJS " + 'modules, or change "type": "module" to "type": "commonjs" in ' + `${packageJsonPath} to treat all .js files as CommonJS (using .mjs for ` + `all ES modules instead).
`;
      return msg;
    }, Error2);
    E("ERR_REQUIRE_ESM_RACE_CONDITION", (filename, parentFilename, isForAsyncLoaderHookWorker) => {
      let raceMessage = `Cannot require() ES Module ${filename} because it is not yet fully loaded.
`;
      raceMessage += "This may be caused by a race condition if the module is simultaneously dynamically ";
      raceMessage += `import()-ed via Promise.all().
`;
      raceMessage += `Try await-ing the import() sequentially in a loop instead.
`;
      raceMessage += ` (From ${parentFilename ? `${parentFilename} in ` : " "}`;
      raceMessage += `${isForAsyncLoaderHookWorker ? "loader hook worker thread" : "non-loader-hook thread"})`;
      return raceMessage;
    }, Error2);
    E("ERR_SCRIPT_EXECUTION_INTERRUPTED", "Script execution was interrupted by `SIGINT`", Error2);
    E("ERR_SERVER_ALREADY_LISTEN", "Listen method has been called more than once without closing.", Error2);
    E("ERR_SERVER_NOT_RUNNING", "Server is not running.", Error2);
    E("ERR_SINGLE_EXECUTABLE_APPLICATION_ASSET_NOT_FOUND", "Cannot find asset %s for the single executable application", Error2);
    E("ERR_SOCKET_ALREADY_BOUND", "Socket is already bound", Error2);
    E("ERR_SOCKET_BAD_BUFFER_SIZE", "Buffer size must be a positive integer", TypeError2);
    E("ERR_SOCKET_BAD_PORT", (name, port, allowZero = true) => {
      assert(typeof allowZero === "boolean", "The 'allowZero' argument must be of type boolean.");
      const operator = allowZero ? ">=" : ">";
      return `${name} should be ${operator} 0 and < 65536. Received ${determineSpecificType(port)}.`;
    }, RangeError, HideStackFramesError);
    E("ERR_SOCKET_BAD_TYPE", "Bad socket type specified. Valid types are: udp4, udp6", TypeError2);
    E("ERR_SOCKET_BUFFER_SIZE", "Could not get or set buffer size", SystemError);
    E("ERR_SOCKET_CLOSED", "Socket is closed", Error2);
    E("ERR_SOCKET_CLOSED_BEFORE_CONNECTION", "Socket closed before the connection was established", Error2);
    E("ERR_SOCKET_CONNECTION_TIMEOUT", "Socket connection timeout", Error2);
    E("ERR_SOCKET_DGRAM_IS_CONNECTED", "Already connected", Error2);
    E("ERR_SOCKET_DGRAM_NOT_CONNECTED", "Not connected", Error2);
    E("ERR_SOCKET_DGRAM_NOT_RUNNING", "Not running", Error2);
    E("ERR_SOCKET_HANDLE_ADOPTED", "The bound socket has already been adopted by a server or socket", Error2);
    E("ERR_SOURCE_MAP_CORRUPT", `The source map for '%s' does not exist or is corrupt.`, Error2);
    E("ERR_SOURCE_MAP_MISSING_SOURCE", `Cannot find '%s' imported from the source map for '%s'`, Error2);
    E("ERR_SRI_PARSE", "Subresource Integrity string %j had an unexpected %j at position %d", SyntaxError);
    E("ERR_STREAM_ALREADY_FINISHED", "Cannot call %s after a stream was finished", Error2);
    E("ERR_STREAM_CANNOT_PIPE", "Cannot pipe, not readable", Error2);
    E("ERR_STREAM_DESTROYED", "Cannot call %s after a stream was destroyed", Error2);
    E("ERR_STREAM_ITER_MISSING_FLAG", "The stream/iter API requires the --experimental-stream-iter flag", TypeError2);
    E("ERR_STREAM_NULL_VALUES", "May not write null values to stream", TypeError2);
    E("ERR_STREAM_PREMATURE_CLOSE", "Premature close", Error2);
    E("ERR_STREAM_PUSH_AFTER_EOF", "stream.push() after EOF", Error2);
    E("ERR_STREAM_UNABLE_TO_PIPE", "Cannot pipe to a closed or destroyed stream", Error2);
    E("ERR_STREAM_UNSHIFT_AFTER_END_EVENT", "stream.unshift() after end event", Error2);
    E("ERR_STREAM_WRAP", "Stream has StringDecoder set or is in objectMode", Error2);
    E("ERR_STREAM_WRITE_AFTER_END", "write after end", Error2, TypeError2);
    E("ERR_SYNTHETIC", "JavaScript Callstack", Error2);
    E("ERR_SYSTEM_ERROR", "A system error occurred", SystemError, HideStackFramesError);
    E("ERR_TEST_FAILURE", function(error, failureType) {
      hideInternalStackFrames(this);
      assert(typeof failureType === "string" || typeof failureType === "symbol", "The 'failureType' argument must be of type string or symbol.");
      let msg = error?.message ?? error;
      if (typeof msg !== "string") {
        msg = inspectWithNoCustomRetry(msg);
      }
      this.failureType = failureType;
      this.cause = error;
      return msg;
    }, Error2);
    E("ERR_THROTTLED", "The call was dropped by the throttled function", Error2);
    E("ERR_TLS_ALPN_CALLBACK_INVALID_RESULT", (value, protocols) => {
      return `ALPN callback returned a value (${value}) that did not match any of the client's offered protocols (${protocols.join(", ")})`;
    }, TypeError2);
    E("ERR_TLS_ALPN_CALLBACK_WITH_PROTOCOLS", "The ALPNCallback and ALPNProtocols TLS options are mutually exclusive", TypeError2);
    E("ERR_TLS_CERT_ALTNAME_FORMAT", "Invalid subject alternative name string", SyntaxError);
    E("ERR_TLS_CERT_ALTNAME_INVALID", function(reason, host, cert) {
      this.reason = reason;
      this.host = host;
      this.cert = cert;
      return `Hostname/IP does not match certificate's altnames: ${reason}`;
    }, Error2);
    E("ERR_TLS_DH_PARAM_SIZE", "DH parameter size %s is less than 2048", Error2);
    E("ERR_TLS_HANDSHAKE_TIMEOUT", "TLS handshake timeout", Error2);
    E("ERR_TLS_INVALID_CONTEXT", "%s must be a SecureContext", TypeError2);
    E("ERR_TLS_INVALID_PROTOCOL_VERSION", "%j is not a valid %s TLS protocol version", TypeError2);
    E("ERR_TLS_INVALID_STATE", "TLS socket connection must be securely established", Error2);
    E("ERR_TLS_PROTOCOL_VERSION_CONFLICT", "TLS protocol version %j conflicts with secureProtocol %j", TypeError2);
    E("ERR_TLS_RENEGOTIATION_DISABLED", "TLS session renegotiation disabled for this socket", Error2);
    E("ERR_TLS_RENEGOTIATION_UNSUPPORTED", "TLS session renegotiation is unsupported by this TLS implementation", Error2);
    E("ERR_TLS_REQUIRED_SERVER_NAME", '"servername" is required parameter for Server.addContext', Error2);
    E("ERR_TLS_SESSION_ATTACK", "TLS session renegotiation attack detected", Error2);
    E("ERR_TLS_SNI_FROM_SERVER", "Cannot issue SNI from a TLS server-side socket", Error2);
    E("ERR_TRACE_EVENTS_CATEGORY_REQUIRED", "At least one category is required", TypeError2);
    E("ERR_TRACE_EVENTS_UNAVAILABLE", "Trace events are unavailable", Error2);
    E("ERR_TRAILING_JUNK_AFTER_STREAM_END", "Trailing junk found after the end of the compressed stream", TypeError2);
    E("ERR_TTY_INIT_FAILED", "TTY initialization failed", SystemError);
    E("ERR_UNAVAILABLE_DURING_EXIT", "Cannot call function in process exit " + "handler", Error2);
    E("ERR_UNCAUGHT_EXCEPTION_CAPTURE_ALREADY_SET", "`process.setupUncaughtExceptionCapture()` was called while a capture " + "callback was already active", Error2);
    E("ERR_UNESCAPED_CHARACTERS", "%s contains unescaped characters", TypeError2);
    E("ERR_UNHANDLED_ERROR", (err = undefined) => {
      const msg = "Unhandled error.";
      if (err === undefined)
        return msg;
      return `${msg} (${err})`;
    }, Error2);
    E("ERR_UNKNOWN_BUILTIN_MODULE", "No such built-in module: %s", Error2);
    E("ERR_UNKNOWN_CREDENTIAL", "%s identifier does not exist: %s", Error2);
    E("ERR_UNKNOWN_ENCODING", "Unknown encoding: %s", TypeError2);
    E("ERR_UNKNOWN_FILE_EXTENSION", 'Unknown file extension "%s" for %s', TypeError2);
    E("ERR_UNKNOWN_MODULE_FORMAT", "Unknown module format: %s for URL %s", RangeError);
    E("ERR_UNKNOWN_SIGNAL", "Unknown signal: %s", TypeError2, HideStackFramesError);
    E("ERR_UNSUPPORTED_DIR_IMPORT", function(path, base, exactUrl) {
      lazyInternalUtil().setOwnProperty(this, "url", exactUrl);
      return `Directory import '${path}' is not supported ` + `resolving ES modules imported from ${base}`;
    }, Error2);
    E("ERR_UNSUPPORTED_ESM_URL_SCHEME", (url, supported) => {
      let msg = `Only URLs with a scheme in: ${formatList(supported)} are supported by the default ESM loader`;
      if (isWindows && url.protocol.length === 2) {
        msg += ". On Windows, absolute paths must be valid file:// URLs";
      }
      msg += `. Received protocol '${url.protocol}'`;
      return msg;
    }, Error2);
    E("ERR_UNSUPPORTED_NODE_MODULES_TYPE_STRIPPING", 'Stripping types is currently unsupported for files under node_modules, for "%s"', Error2);
    E("ERR_UNSUPPORTED_RESOLVE_REQUEST", 'Failed to resolve module specifier "%s" from "%s": Invalid relative URL or base scheme is not hierarchical.', TypeError2);
    E("ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX", "%s", SyntaxError);
    E("ERR_USE_AFTER_CLOSE", "%s was closed", Error2);
    E("ERR_VALID_PERFORMANCE_ENTRY_TYPE", "At least one valid performance entry type is required", Error2);
    E("ERR_VFS_INVALID_TARGET", "%s is not a valid --vfs-load source: must be an existing file or directory", Error2);
    E("ERR_VM_DYNAMIC_IMPORT_CALLBACK_MISSING", "A dynamic import callback was not specified.", TypeError2);
    E("ERR_VM_DYNAMIC_IMPORT_CALLBACK_MISSING_FLAG", "A dynamic import callback was invoked without --experimental-vm-modules", TypeError2);
    E("ERR_VM_MODULE_ALREADY_LINKED", "Module has already been linked", Error2);
    E("ERR_VM_MODULE_CANNOT_CREATE_CACHED_DATA", "Cached data cannot be created for a module which has been evaluated", Error2);
    E("ERR_VM_MODULE_DIFFERENT_CONTEXT", "Linked modules must use the same context", Error2);
    E("ERR_VM_MODULE_LINK_FAILURE", function(message, cause) {
      this.cause = cause;
      return message;
    }, Error2);
    E("ERR_VM_MODULE_NOT_MODULE", "Provided module is not an instance of Module", Error2);
    E("ERR_VM_MODULE_STATUS", "Module status %s", Error2);
    E("ERR_WASI_ALREADY_STARTED", "WASI instance has already started", Error2);
    E("ERR_WEBASSEMBLY_NOT_SUPPORTED", "WebAssembly is not supported in this environment, but is required for %s", Error2);
    E("ERR_WEBASSEMBLY_RESPONSE", "WebAssembly response %s", TypeError2);
    E("ERR_WORKER_HANDLE_NOT_TRANSFERABLE", "%s cannot be transferred in its current state; it must be a freshly " + "created or accepted handle that has not started reading and has no " + "pending writes", Error2);
    E("ERR_WORKER_INIT_FAILED", "Worker initialization failure: %s", Error2);
    E("ERR_WORKER_INVALID_EXEC_ARGV", (errors, msg = "invalid execArgv flags") => `Initiated Worker with ${msg}: ${ArrayPrototypeJoin(errors, ", ")}`, Error2);
    E("ERR_WORKER_MESSAGING_ERRORED", "The destination thread threw an error while processing the message", Error2);
    E("ERR_WORKER_MESSAGING_FAILED", "Cannot find the destination thread or listener", Error2);
    E("ERR_WORKER_MESSAGING_SAME_THREAD", "Cannot sent a message to the same thread", Error2);
    E("ERR_WORKER_MESSAGING_TIMEOUT", "Sending a message to another thread timed out", Error2);
    E("ERR_WORKER_NOT_RUNNING", "Worker instance not running", Error2);
    E("ERR_WORKER_OUT_OF_MEMORY", "Worker terminated due to reaching memory limit: %s", Error2);
    E("ERR_WORKER_PATH", (filename) => "The worker script or module filename must be an absolute path or a " + "relative path starting with './' or '../'." + (StringPrototypeStartsWith(filename, "file://") ? " Wrap file:// URLs with `new URL`." : "") + (StringPrototypeStartsWith(filename, "data:text/javascript") ? " Wrap data: URLs with `new URL`." : "") + ` Received "${filename}"`, TypeError2);
    E("ERR_WORKER_UNSERIALIZABLE_ERROR", "Serializing an uncaught exception failed", Error2);
    E("ERR_WORKER_UNSUPPORTED_OPERATION", "%s is not supported in workers", TypeError2);
    E("ERR_ZIP_ARCHIVE_TOO_LARGE", "ZIP archive structure exceeds the allowed size: %s", RangeError);
    E("ERR_ZIP_ENTRY_CORRUPT", "ZIP entry is corrupt: %s", Error2);
    E("ERR_ZIP_ENTRY_NOT_FOUND", "no such entry %j in the archive", Error2);
    E("ERR_ZIP_ENTRY_TOO_LARGE", "ZIP entry exceeds the allowed size: %s", RangeError);
    E("ERR_ZIP_INVALID_ARCHIVE", "invalid ZIP archive: %s", Error2);
    E("ERR_ZIP_NOT_WRITABLE", "this archive was not opened for writing", TypeError2);
    E("ERR_ZIP_UNSUPPORTED_FEATURE", "unsupported ZIP feature: %s", Error2);
    E("ERR_ZSTD_INVALID_PARAM", "%s is not a valid zstd parameter", RangeError);
  })(require_primordials_web(), require_internal_binding(), require_process());
});

// node/lib/internal/webidl.js
var require_webidl = __commonJS(function(exports, module) {
  (function(primordials, internalBinding, process) {
    "use strict";
    const {
      ArrayBufferIsView,
      ArrayBufferPrototypeGetResizable,
      ArrayIsArray,
      ArrayPrototypePush,
      ArrayPrototypeToSorted,
      BigInt: BigInt2,
      DataViewPrototypeGetBuffer,
      FunctionPrototypeCall,
      MathAbs,
      MathMax,
      MathMin,
      MathPow,
      MathSign,
      MathTrunc,
      Number: Number2,
      NumberIsFinite,
      NumberIsNaN,
      NumberMAX_SAFE_INTEGER,
      NumberMIN_SAFE_INTEGER,
      ObjectPrototypeHasOwnProperty,
      SafeArrayIterator,
      SafeSet,
      String: String2,
      StringPrototypeToWellFormed,
      SymbolIterator,
      TypeError: TypeError2,
      TypedArrayPrototypeGetBuffer,
      TypedArrayPrototypeGetSymbolToStringTag
    } = primordials;
    const { kEmptyObject, setOwnProperty } = require_util();
    const {
      isSharedArrayBuffer,
      isTypedArray
    } = require_types();
    const { getSharedArrayBufferGrowable } = internalBinding("util");
    const BIGINT_2_63 = 1n << 63n;
    const BIGINT_2_64 = 1n << 64n;
    const converters = { __proto__: null };
    function codedTypeError(message, code) {
      const err = new TypeError2(message);
      setOwnProperty(err, "code", code);
      return err;
    }
    function makeException(message, options = kEmptyObject) {
      const prefix = options.prefix ? options.prefix + ": " : "";
      const context = options.context?.length === 0 ? "" : (options.context ?? "Value") + " ";
      return codedTypeError(`${prefix}${context}${message}`, options.code || "ERR_INVALID_ARG_TYPE");
    }
    function makeOptions(options, context = options.context, code = options.code) {
      return {
        prefix: options.prefix,
        context,
        code,
        enforceRange: options.enforceRange,
        clamp: options.clamp,
        allowShared: options.allowShared,
        allowResizable: options.allowResizable
      };
    }
    function type(V) {
      switch (typeof V) {
        case "undefined":
          return "Undefined";
        case "boolean":
          return "Boolean";
        case "string":
          return "String";
        case "symbol":
          return "Symbol";
        case "number":
          return "Number";
        case "bigint":
          return "BigInt";
        case "object":
        case "function":
        default:
          if (V === null) {
            return "Null";
          }
          return "Object";
      }
    }
    function integerPart(n) {
      const integer = MathTrunc(n);
      return integer === 0 ? 0 : integer;
    }
    function evenRound(x) {
      const i = integerPart(x);
      const remainder = MathAbs(x % 1);
      const sign = MathSign(x);
      if (remainder === 0.5) {
        return i % 2 === 0 ? i : i + sign;
      }
      const r = remainder < 0.5 ? i : i + sign;
      if (r === 0) {
        return 0;
      }
      return r;
    }
    function pow2(exponent) {
      if (exponent < 31) {
        return 1 << exponent;
      }
      if (exponent === 31) {
        return 2147483648;
      }
      if (exponent === 32) {
        return 4294967296;
      }
      return MathPow(2, exponent);
    }
    function modulo(x, y) {
      const r = x % y;
      if (r === 0) {
        return 0;
      }
      return r > 0 ? r : r + y;
    }
    function bigIntModulo(x, y) {
      const r = x % y;
      return r >= 0n ? r : r + y;
    }
    function toNumber(V, options = kEmptyObject) {
      if (typeof V === "bigint") {
        throw makeException("is a BigInt and cannot be converted to a number.", options);
      }
      if (typeof V === "symbol") {
        throw makeException("is a Symbol and cannot be converted to a number.", options);
      }
      return +V;
    }
    function toString(V, options = kEmptyObject) {
      if (typeof V === "symbol") {
        throw makeException("is a Symbol and cannot be converted to a string.", options);
      }
      return String2(V);
    }
    function convertToInt(V, bitLength, signedness = "unsigned", options = kEmptyObject) {
      const signed = signedness === "signed";
      let upperBound;
      let lowerBound;
      if (bitLength === 64) {
        upperBound = NumberMAX_SAFE_INTEGER;
        lowerBound = signed ? NumberMIN_SAFE_INTEGER : 0;
      } else if (!signed) {
        lowerBound = 0;
        if (bitLength === 8) {
          upperBound = 255;
        } else if (bitLength === 16) {
          upperBound = 65535;
        } else if (bitLength === 32) {
          upperBound = 4294967295;
        } else {
          upperBound = pow2(bitLength) - 1;
        }
      } else if (bitLength === 8) {
        lowerBound = -128;
        upperBound = 127;
      } else if (bitLength === 16) {
        lowerBound = -32768;
        upperBound = 32767;
      } else if (bitLength === 32) {
        lowerBound = -2147483648;
        upperBound = 2147483647;
      } else {
        lowerBound = -pow2(bitLength - 1);
        upperBound = pow2(bitLength - 1) - 1;
      }
      let x;
      if (typeof V === "number") {
        if (V >= lowerBound && V <= upperBound) {
          const integer = MathTrunc(V);
          if (integer === V) {
            return V === 0 ? 0 : V;
          }
          if (options !== kEmptyObject && options.clamp) {
            return evenRound(V);
          }
          return integer === 0 ? 0 : integer;
        }
        if (options !== kEmptyObject && options.enforceRange) {
          if (!NumberIsFinite(V)) {
            throw makeException("is not a finite number.", options);
          }
          const integer = integerPart(V);
          if (integer < lowerBound || integer > upperBound) {
            throw makeException(`is outside the expected range of ${lowerBound} to ${upperBound}.`, makeOptions(options, options.context, "ERR_OUT_OF_RANGE"));
          }
          return integer;
        }
        if (options !== kEmptyObject && options.clamp && !NumberIsNaN(V)) {
          if (V <= lowerBound) {
            return lowerBound === 0 ? 0 : lowerBound;
          }
          if (V >= upperBound) {
            return upperBound === 0 ? 0 : upperBound;
          }
        }
        x = V;
      } else {
        x = toNumber(V, options);
      }
      if (x === 0) {
        x = 0;
      }
      if (options.enforceRange) {
        if (!NumberIsFinite(x)) {
          throw makeException("is not a finite number.", options);
        }
        x = integerPart(x);
        if (x < lowerBound || x > upperBound) {
          throw makeException(`is outside the expected range of ${lowerBound} to ${upperBound}.`, makeOptions(options, options.context, "ERR_OUT_OF_RANGE"));
        }
        return x;
      }
      if (options.clamp && !NumberIsNaN(x)) {
        x = MathMin(MathMax(x, lowerBound), upperBound);
        return evenRound(x);
      }
      if (!NumberIsFinite(x) || x === 0) {
        return 0;
      }
      x = integerPart(x);
      if (x >= lowerBound && x <= upperBound) {
        return x;
      }
      if (bitLength === 64) {
        let xBigInt = BigInt2(x);
        xBigInt = bigIntModulo(xBigInt, BIGINT_2_64);
        if (signed && xBigInt >= BIGINT_2_63) {
          return Number2(xBigInt - BIGINT_2_64);
        }
        return Number2(xBigInt);
      }
      if (bitLength === 8) {
        return signed ? x << 24 >> 24 : x & 255;
      }
      if (bitLength === 16) {
        return signed ? x << 16 >> 16 : x & 65535;
      }
      if (bitLength === 32) {
        return signed ? x | 0 : x >>> 0;
      }
      const twoToTheBitLength = pow2(bitLength);
      x = modulo(x, twoToTheBitLength);
      if (signed && x >= pow2(bitLength - 1)) {
        return x - twoToTheBitLength;
      }
      return x;
    }
    function createIntegerConverter(bitLength, signedness = "unsigned") {
      return (V, options = kEmptyObject) => {
        return convertToInt(V, bitLength, signedness, options);
      };
    }
    converters.boolean = (V) => {
      return !!V;
    };
    converters.object = (V, options = kEmptyObject) => {
      if (type(V) !== "Object") {
        throw makeException("is not an object.", options);
      }
      return V;
    };
    converters.octet = createIntegerConverter(8);
    converters["unsigned short"] = createIntegerConverter(16);
    converters["unsigned long"] = createIntegerConverter(32);
    converters["long long"] = createIntegerConverter(64, "signed");
    converters.DOMString = function DOMString(V, options = kEmptyObject) {
      return toString(V, options);
    };
    converters.USVString = function USVString(V, options = kEmptyObject) {
      return StringPrototypeToWellFormed(converters.DOMString(V, options));
    };
    function requiredArguments(length, required, options = kEmptyObject) {
      if (length < required) {
        throw makeException(`${required} argument${required === 1 ? "" : "s"} required, but only ${length} present.`, makeOptions(options, "", "ERR_MISSING_ARGS"));
      }
    }
    function createEnumConverter(name, values) {
      const E = new SafeSet(new SafeArrayIterator(values));
      return function(V, options = kEmptyObject) {
        const S = toString(V, options);
        if (!E.has(S)) {
          throw makeException(`'${S}' is not a valid enum value of type ${name}.`, makeOptions(options, options.context, "ERR_INVALID_ARG_VALUE"));
        }
        return S;
      };
    }
    function dictionaryMemberContext(key, options) {
      return options.context ? `${key} in ${options.context}` : key;
    }
    function sequenceElementContext(index, options) {
      return `${options.context ?? "Value"}[${index}]`;
    }
    function missingDictionaryMemberMessage(dictionaryName, key) {
      return `cannot be converted to '${dictionaryName}' because ` + `'${key}' is required in '${dictionaryName}'.`;
    }
    function createDictionaryConverter(dictionaryName, members) {
      const compareMembers = (a, b) => {
        if (a.key === b.key) {
          return 0;
        }
        return a.key < b.key ? -1 : 1;
      };
      const dictionaries = ArrayIsArray(members[0]) ? members : [members];
      const sortedMembers = [];
      function ownMember(member, key) {
        return ObjectPrototypeHasOwnProperty(member, key) ? member[key] : undefined;
      }
      let anyMissingMemberHandling = false;
      for (let i = 0;i < dictionaries.length; i++) {
        const sortedDictionary = ArrayPrototypeToSorted(dictionaries[i], compareMembers);
        for (let j = 0;j < sortedDictionary.length; j++) {
          const member = sortedDictionary[j];
          const defaultValue = ownMember(member, "defaultValue");
          const required = ownMember(member, "required");
          if (typeof defaultValue === "function" || required) {
            anyMissingMemberHandling = true;
          }
          setOwnProperty(sortedMembers, sortedMembers.length, {
            key: ownMember(member, "key"),
            converter: ownMember(member, "converter"),
            defaultValue,
            required,
            validator: ownMember(member, "validator")
          });
        }
      }
      const hasMissingMemberHandling = anyMissingMemberHandling;
      return function(jsDict, options = kEmptyObject) {
        if (jsDict != null && type(jsDict) !== "Object") {
          throw makeException("cannot be converted to a dictionary", options);
        }
        const idlDict = { __proto__: null };
        if (jsDict == null && !hasMissingMemberHandling)
          return idlDict;
        for (let i = 0;i < sortedMembers.length; i++) {
          const member = sortedMembers[i];
          const key = member.key;
          const jsMemberValue = jsDict == null ? undefined : jsDict[key];
          if (jsMemberValue !== undefined) {
            const converter = member.converter;
            const idlMemberValue = converter(jsMemberValue, makeOptions(options, dictionaryMemberContext(key, options)));
            member.validator?.(idlMemberValue, jsDict);
            idlDict[key] = idlMemberValue;
          } else if (hasMissingMemberHandling) {
            if (typeof member.defaultValue === "function") {
              idlDict[key] = member.defaultValue();
            } else if (member.required) {
              throw makeException(missingDictionaryMemberMessage(dictionaryName, key), makeOptions(options, options.context, "ERR_MISSING_OPTION"));
            }
          }
        }
        return idlDict;
      };
    }
    function createSequenceConverter(converter) {
      return function(V, options = kEmptyObject, method = undefined) {
        if (type(V) !== "Object") {
          throw makeException("cannot be converted to sequence.", options);
        }
        if (method === undefined) {
          method = V[SymbolIterator];
        }
        if (typeof method !== "function") {
          throw makeException("cannot be converted to sequence.", options);
        }
        const iterator = FunctionPrototypeCall(method, V);
        if (type(iterator) !== "Object") {
          throw makeException("cannot be converted to sequence.", options);
        }
        const nextMethod = iterator.next;
        if (typeof nextMethod !== "function") {
          throw makeException("cannot be converted to sequence.", options);
        }
        const idlSequence = [];
        while (true) {
          const next = FunctionPrototypeCall(nextMethod, iterator);
          if (type(next) !== "Object") {
            throw makeException("cannot be converted to sequence.", options);
          }
          if (next.done) {
            break;
          }
          const idlValue = converter(next.value, makeOptions(options, sequenceElementContext(idlSequence.length, options)));
          ArrayPrototypePush(idlSequence, idlValue);
        }
        return idlSequence;
      };
    }
    function createInterfaceConverter(name, brandCheck) {
      return (V, options = kEmptyObject) => {
        if (brandCheck(V)) {
          return V;
        }
        throw makeException(`is not of type ${name}.`, options);
      };
    }
    function getViewedArrayBuffer(V) {
      return isTypedArray(V) ? TypedArrayPrototypeGetBuffer(V) : DataViewPrototypeGetBuffer(V);
    }
    converters.ArrayBufferView = (V, options = kEmptyObject) => {
      if (!ArrayBufferIsView(V)) {
        throw makeException("is not an ArrayBufferView.", options);
      }
      validateBufferSourceBacking(getViewedArrayBuffer(V), options);
      return V;
    };
    function validateBufferSourceBacking(buffer, options) {
      let resizable;
      try {
        resizable = ArrayBufferPrototypeGetResizable(buffer);
      } catch {
        if (!options.allowShared) {
          throw makeException("is a view on a SharedArrayBuffer, which is not allowed.", options);
        }
        validateAllowGrowableSharedArrayBuffer(buffer, options);
        return;
      }
      validateAllowResizableArrayBuffer(resizable, options);
    }
    function validateAllowGrowableSharedArrayBuffer(buffer, options) {
      if (!options.allowResizable && FunctionPrototypeCall(getSharedArrayBufferGrowable, buffer)) {
        throw makeException("is backed by a growable SharedArrayBuffer, which is not allowed.", options);
      }
    }
    function validateAllowResizableArrayBuffer(resizable, options) {
      if (resizable && !options.allowResizable) {
        throw makeException("is backed by a resizable ArrayBuffer, which is not allowed.", options);
      }
    }
    converters.Uint8Array = (V, options = kEmptyObject) => {
      if (!ArrayBufferIsView(V) || TypedArrayPrototypeGetSymbolToStringTag(V) !== "Uint8Array") {
        throw makeException("is not an Uint8Array object.", options);
      }
      validateBufferSourceBacking(TypedArrayPrototypeGetBuffer(V), options);
      return V;
    };
    converters.BufferSource = (V, options = kEmptyObject) => {
      if (ArrayBufferIsView(V)) {
        const buffer = getViewedArrayBuffer(V);
        let resizable;
        try {
          resizable = ArrayBufferPrototypeGetResizable(buffer);
        } catch {
          throw makeException("is a view on a SharedArrayBuffer, which is not allowed.", options);
        }
        if (resizable && !options.allowResizable) {
          throw makeException("is backed by a resizable ArrayBuffer, which is not allowed.", options);
        }
        return V;
      }
      let resizable;
      try {
        resizable = ArrayBufferPrototypeGetResizable(V);
      } catch {
        throw makeException("is not instance of ArrayBuffer, Buffer, TypedArray, or DataView.", options);
      }
      if (resizable && !options.allowResizable) {
        throw makeException("is backed by a resizable ArrayBuffer, which is not allowed.", options);
      }
      return V;
    };
    converters.AllowSharedBufferSource = (V, options = kEmptyObject) => {
      if (ArrayBufferIsView(V)) {
        const buffer = getViewedArrayBuffer(V);
        let resizable;
        try {
          resizable = ArrayBufferPrototypeGetResizable(buffer);
        } catch {
          validateAllowGrowableSharedArrayBuffer(buffer, options);
          return V;
        }
        validateAllowResizableArrayBuffer(resizable, options);
        return V;
      }
      let resizable;
      try {
        resizable = ArrayBufferPrototypeGetResizable(V);
      } catch {
        if (isSharedArrayBuffer(V)) {
          validateAllowGrowableSharedArrayBuffer(V, options);
          return V;
        }
        throw makeException("is not instance of ArrayBuffer, SharedArrayBuffer, Buffer, " + "TypedArray, or DataView.", options);
      }
      validateAllowResizableArrayBuffer(resizable, options);
      return V;
    };
    converters["sequence<DOMString>"] = createSequenceConverter(converters.DOMString);
    converters["sequence<object>"] = createSequenceConverter(converters.object);
    converters.StructuredSerializeOptions = createDictionaryConverter("StructuredSerializeOptions", [
      {
        key: "transfer",
        converter: converters["sequence<object>"],
        defaultValue: () => []
      }
    ]);
    module.exports = {
      converters,
      convertToInt,
      createDictionaryConverter,
      createEnumConverter,
      createInterfaceConverter,
      createSequenceConverter,
      requiredArguments,
      type
    };
  })(require_primordials_web(), require_internal_binding(), require_process());
});

// webstreams/bundle/shims/task_queues.js
var require_task_queues = __commonJS(function(exports, module) {
  var { nextTick } = require_process();
  var enqueue = globalThis.queueMicrotask || globalThis.lo && globalThis.lo.nextTick;
  module.exports = {
    setupTaskQueue: () => ({ nextTick, runNextTicks() {} }),
    queueMicrotask: (fn) => enqueue(fn)
  };
});

// node/lib/internal/events/abort_listener.js
var require_abort_listener = __commonJS(function(exports, module) {
  (function(primordials, internalBinding, process) {
    "use strict";
    const {
      ObjectFreeze,
      SymbolDispose
    } = primordials;
    const {
      validateAbortSignal,
      validateFunction
    } = require_validators();
    const {
      codes: {
        ERR_INVALID_ARG_TYPE
      }
    } = require_errors();
    let queueMicrotask;
    let kResistStopPropagation;
    let abortListenerOptions;
    let eventTarget;
    function addAbortListener(signal, listener) {
      if (signal === undefined) {
        throw new ERR_INVALID_ARG_TYPE("signal", "AbortSignal", signal);
      }
      validateAbortSignal(signal, "signal");
      validateFunction(listener, "listener");
      let removeEventListener;
      if (signal.aborted) {
        queueMicrotask ??= require_task_queues().queueMicrotask;
        eventTarget ??= require_event_target();
        let disposed = false;
        queueMicrotask(() => {
          if (disposed)
            return;
          const { Event, kIsBeingDispatched, kTarget, kTrustEvent } = eventTarget;
          const event = new Event("abort", { [kTrustEvent]: true });
          event[kTarget] = signal;
          event[kIsBeingDispatched] = true;
          listener(event);
          event[kIsBeingDispatched] = false;
        });
        removeEventListener = () => {
          disposed = true;
        };
      } else {
        kResistStopPropagation ??= require_event_target().kResistStopPropagation;
        abortListenerOptions ??= ObjectFreeze({ __proto__: null, once: true, [kResistStopPropagation]: true });
        signal.addEventListener("abort", listener, abortListenerOptions);
        removeEventListener = () => {
          signal.removeEventListener("abort", listener);
        };
      }
      return {
        __proto__: null,
        [SymbolDispose]() {
          removeEventListener?.();
        }
      };
    }
    module.exports = {
      __proto__: null,
      addAbortListener
    };
  })(require_primordials_web(), require_internal_binding(), require_process());
});

// stub:async_hooks
var require_async_hooks = __commonJS(function(exports, module) {
  module.exports = require_stub()("async_hooks");
});

// node/lib/internal/fixed_queue.js
var require_fixed_queue = __commonJS(function(exports, module) {
  (function(primordials, internalBinding, process) {
    "use strict";
    const {
      Array: Array2,
      ArrayPrototypeFill
    } = primordials;
    const kSize = 2048;
    const kMask = kSize - 1;

    class FixedCircularBuffer {
      constructor() {
        this.bottom = 0;
        this.top = 0;
        this.list = ArrayPrototypeFill(new Array2(kSize), undefined);
        this.next = null;
      }
      isEmpty() {
        return this.top === this.bottom;
      }
      isFull() {
        return (this.top + 1 & kMask) === this.bottom;
      }
      push(data) {
        this.list[this.top] = data;
        this.top = this.top + 1 & kMask;
      }
      shift() {
        const nextItem = this.list[this.bottom];
        if (nextItem === undefined)
          return null;
        this.list[this.bottom] = undefined;
        this.bottom = this.bottom + 1 & kMask;
        return nextItem;
      }
    }
    module.exports = class FixedQueue {
      static #pool = [];
      constructor() {
        this.head = this.tail = FixedQueue.#pool.pop() ?? new FixedCircularBuffer;
      }
      isEmpty() {
        return this.head.isEmpty();
      }
      push(data) {
        if (this.head.isFull()) {
          this.head = this.head.next = FixedQueue.#pool.pop() ?? new FixedCircularBuffer;
        }
        this.head.push(data);
      }
      shift() {
        const tail = this.tail;
        const next = tail.shift();
        if (tail.isEmpty() && tail.next !== null) {
          this.tail = tail.next;
          tail.next = null;
          tail.bottom = 0;
          tail.top = 0;
          if (FixedQueue.#pool.length < 64) {
            FixedQueue.#pool.push(tail);
          }
        }
        return next;
      }
    };
  })(require_primordials_web(), require_internal_binding(), require_process());
});

// node/lib/internal/events/symbols.js
var require_symbols = __commonJS(function(exports, module) {
  (function(primordials, internalBinding, process) {
    "use strict";
    const {
      Symbol: Symbol2
    } = primordials;
    const kFirstEventParam = Symbol2("kFirstEventParam");
    module.exports = {
      kFirstEventParam
    };
  })(require_primordials_web(), require_internal_binding(), require_process());
});

// node/lib/events.js
var require_events = __commonJS(function(exports, module) {
  (function(primordials, internalBinding, process) {
    "use strict";
    const {
      ArrayPrototypeJoin,
      ArrayPrototypePop,
      ArrayPrototypePush,
      ArrayPrototypeSlice,
      ArrayPrototypeSplice,
      ArrayPrototypeUnshift,
      AsyncIteratorPrototype,
      Boolean: Boolean2,
      Error: Error2,
      ErrorCaptureStackTrace,
      FunctionPrototypeBind,
      NumberMAX_SAFE_INTEGER,
      ObjectDefineProperties,
      ObjectDefineProperty,
      ObjectGetPrototypeOf,
      ObjectSetPrototypeOf,
      Promise: Promise2,
      PromiseReject,
      PromiseResolve,
      ReflectApply,
      ReflectOwnKeys,
      String: String2,
      StringPrototypeSplit,
      Symbol: Symbol2,
      SymbolAsyncIterator,
      SymbolDispose,
      SymbolFor
    } = primordials;
    const kRejection = SymbolFor("nodejs.rejection");
    const { kEmptyObject, spliceOne } = require_util();
    const {
      inspect,
      identicalSequenceRange
    } = require_inspect();
    let FixedQueue;
    let kFirstEventParam;
    let kResistStopPropagation;
    const {
      AbortError,
      codes: {
        ERR_INVALID_ARG_TYPE,
        ERR_UNHANDLED_ERROR
      },
      genericNodeError,
      kEnhanceStackBeforeInspector
    } = require_errors();
    const {
      validateInteger,
      validateAbortSignal,
      validateBoolean,
      validateFunction,
      validateNumber,
      validateObject,
      validateString
    } = require_validators();
    const { addAbortListener } = require_abort_listener();
    const kCapture = Symbol2("kCapture");
    const kErrorMonitor = Symbol2("events.errorMonitor");
    const kShapeMode = Symbol2("shapeMode");
    const kEmitting = Symbol2("events.emitting");
    const kMaxEventTargetListeners = Symbol2("events.maxEventTargetListeners");
    const kMaxEventTargetListenersWarned = Symbol2("events.maxEventTargetListenersWarned");
    const kWatermarkData = SymbolFor("nodejs.watermarkData");
    let EventEmitterAsyncResource;
    function lazyEventEmitterAsyncResource() {
      if (EventEmitterAsyncResource === undefined) {
        const {
          AsyncResource
        } = require_async_hooks();

        class EventEmitterReferencingAsyncResource extends AsyncResource {
          #eventEmitter;
          constructor(ee, type, options) {
            super(type, options);
            this.#eventEmitter = ee;
          }
          get eventEmitter() {
            return this.#eventEmitter;
          }
        }
        EventEmitterAsyncResource = class EventEmitterAsyncResource extends EventEmitter {
          #asyncResource;
          constructor(options = undefined) {
            let name;
            if (typeof options === "string") {
              name = options;
              options = undefined;
            } else {
              if (new.target === EventEmitterAsyncResource) {
                validateString(options?.name, "options.name");
              }
              name = options?.name || new.target.name;
            }
            super(options);
            this.#asyncResource = new EventEmitterReferencingAsyncResource(this, name, options);
          }
          emit(event, ...args) {
            const asyncResource = this.#asyncResource;
            ArrayPrototypeUnshift(args, super.emit, this, event);
            return ReflectApply(asyncResource.runInAsyncScope, asyncResource, args);
          }
          emitDestroy() {
            this.#asyncResource.emitDestroy();
          }
          get asyncId() {
            return this.#asyncResource.asyncId();
          }
          get triggerAsyncId() {
            return this.#asyncResource.triggerAsyncId();
          }
          get asyncResource() {
            return this.#asyncResource;
          }
        };
      }
      return EventEmitterAsyncResource;
    }
    function EventEmitter(opts) {
      EventEmitter.init.call(this, opts);
    }
    module.exports = EventEmitter;
    module.exports.addAbortListener = addAbortListener;
    module.exports.once = once;
    module.exports.on = on;
    module.exports.getEventListeners = getEventListeners;
    module.exports.getMaxListeners = getMaxListeners;
    module.exports.listenerCount = listenerCount;
    EventEmitter.EventEmitter = EventEmitter;
    EventEmitter.usingDomains = false;
    EventEmitter.captureRejectionSymbol = kRejection;
    ObjectDefineProperty(EventEmitter, "captureRejections", {
      __proto__: null,
      get() {
        return EventEmitter.prototype[kCapture];
      },
      set(value) {
        validateBoolean(value, "EventEmitter.captureRejections");
        EventEmitter.prototype[kCapture] = value;
      },
      enumerable: true
    });
    ObjectDefineProperty(EventEmitter, "EventEmitterAsyncResource", {
      __proto__: null,
      enumerable: true,
      get: lazyEventEmitterAsyncResource,
      set: undefined,
      configurable: true
    });
    EventEmitter.errorMonitor = kErrorMonitor;
    ObjectDefineProperty(EventEmitter.prototype, kCapture, {
      __proto__: null,
      value: false,
      writable: true,
      enumerable: false
    });
    EventEmitter.prototype._events = undefined;
    EventEmitter.prototype._eventsCount = 0;
    EventEmitter.prototype._maxListeners = undefined;
    let defaultMaxListeners = 10;
    let isEventTarget;
    function checkListener(listener) {
      validateFunction(listener, "listener");
    }
    ObjectDefineProperty(EventEmitter, "defaultMaxListeners", {
      __proto__: null,
      enumerable: true,
      get: function() {
        return defaultMaxListeners;
      },
      set: function(arg) {
        validateNumber(arg, "defaultMaxListeners", 0);
        defaultMaxListeners = arg;
      }
    });
    ObjectDefineProperties(EventEmitter, {
      kMaxEventTargetListeners: {
        __proto__: null,
        value: kMaxEventTargetListeners,
        enumerable: false,
        configurable: false,
        writable: false
      },
      kMaxEventTargetListenersWarned: {
        __proto__: null,
        value: kMaxEventTargetListenersWarned,
        enumerable: false,
        configurable: false,
        writable: false
      }
    });
    EventEmitter.setMaxListeners = function(n = defaultMaxListeners, ...eventTargets) {
      validateNumber(n, "setMaxListeners", 0);
      if (eventTargets.length === 0) {
        defaultMaxListeners = n;
      } else {
        if (isEventTarget === undefined)
          isEventTarget = require_event_target().isEventTarget;
        for (let i = 0;i < eventTargets.length; i++) {
          const target = eventTargets[i];
          if (isEventTarget(target)) {
            target[kMaxEventTargetListeners] = n;
            target[kMaxEventTargetListenersWarned] = false;
          } else if (typeof target.setMaxListeners === "function") {
            target.setMaxListeners(n);
          } else {
            throw new ERR_INVALID_ARG_TYPE("eventTargets", ["EventEmitter", "EventTarget"], target);
          }
        }
      }
    };
    EventEmitter.init = function(opts) {
      if (this._events === undefined || this._events === ObjectGetPrototypeOf(this)._events) {
        this._events = { __proto__: null };
        this._eventsCount = 0;
        this[kShapeMode] = false;
      } else {
        this[kShapeMode] = true;
      }
      this._maxListeners ||= undefined;
      if (opts?.captureRejections) {
        validateBoolean(opts.captureRejections, "options.captureRejections");
        this[kCapture] = Boolean2(opts.captureRejections);
      } else {
        this[kCapture] = EventEmitter.prototype[kCapture];
      }
    };
    function addCatch(that, promise, type, args) {
      if (!that[kCapture]) {
        return;
      }
      try {
        const then = promise.then;
        if (typeof then === "function") {
          then.call(promise, undefined, function(err) {
            process.nextTick(emitUnhandledRejectionOrErr, that, err, type, args);
          });
        }
      } catch (err) {
        that.emit("error", err);
      }
    }
    function emitUnhandledRejectionOrErr(ee, err, type, args) {
      if (typeof ee[kRejection] === "function") {
        ee[kRejection](err, type, ...args);
      } else {
        const prev = ee[kCapture];
        try {
          ee[kCapture] = false;
          ee.emit("error", err);
        } finally {
          ee[kCapture] = prev;
        }
      }
    }
    EventEmitter.prototype.setMaxListeners = function setMaxListeners(n) {
      validateNumber(n, "setMaxListeners", 0);
      this._maxListeners = n;
      return this;
    };
    function _getMaxListeners(that) {
      if (that._maxListeners === undefined)
        return EventEmitter.defaultMaxListeners;
      return that._maxListeners;
    }
    EventEmitter.prototype.getMaxListeners = function getMaxListeners() {
      return _getMaxListeners(this);
    };
    function enhanceStackTrace(err, own) {
      let ctorInfo = "";
      try {
        const { name } = this.constructor;
        if (name !== "EventEmitter")
          ctorInfo = ` on ${name} instance`;
      } catch {}
      const sep = `
Emitted 'error' event${ctorInfo} at:
`;
      const errStack = ArrayPrototypeSlice(StringPrototypeSplit(err.stack, `
`), 1);
      const ownStack = ArrayPrototypeSlice(StringPrototypeSplit(own.stack, `
`), 1);
      const { len, offset } = identicalSequenceRange(ownStack, errStack);
      if (len > 0) {
        ArrayPrototypeSplice(ownStack, offset + 1, len - 2, "    [... lines matching original stack trace ...]");
      }
      return err.stack + sep + ArrayPrototypeJoin(ownStack, `
`);
    }
    function getUnhandledErrorException(ee, args) {
      let er;
      if (args.length > 0)
        er = args[0];
      if (er instanceof Error2) {
        try {
          const capture = {};
          ErrorCaptureStackTrace(capture, EventEmitter.prototype.emit);
          ObjectDefineProperty(er, kEnhanceStackBeforeInspector, {
            __proto__: null,
            value: FunctionPrototypeBind(enhanceStackTrace, ee, er, capture),
            configurable: true
          });
        } catch {}
        return er;
      }
      let stringifiedEr;
      try {
        stringifiedEr = inspect(er);
      } catch {
        stringifiedEr = er;
      }
      const err = new ERR_UNHANDLED_ERROR(stringifiedEr);
      err.context = er;
      return err;
    }
    EventEmitter.prototype.emit = function emit(type, ...args) {
      let doError = type === "error";
      const events = this._events;
      if (events !== undefined) {
        if (doError && events[kErrorMonitor] !== undefined)
          this.emit(kErrorMonitor, ...args);
        doError &&= events.error === undefined;
      } else if (!doError)
        return false;
      if (doError) {
        const er = getUnhandledErrorException(this, args);
        throw er;
      }
      const handler = events[type];
      if (handler === undefined)
        return false;
      if (typeof handler === "function") {
        const result = ReflectApply(handler, this, args);
        if (result !== undefined && result !== null) {
          addCatch(this, result, type, args);
        }
      } else {
        handler[kEmitting]++;
        try {
          for (let i = 0;i < handler.length; ++i) {
            const result = ReflectApply(handler[i], this, args);
            if (result !== undefined && result !== null) {
              addCatch(this, result, type, args);
            }
          }
        } finally {
          handler[kEmitting]--;
        }
      }
      return true;
    };
    function _addListener(target, type, listener, prepend) {
      let m;
      let events;
      let existing;
      checkListener(listener);
      events = target._events;
      if (events === undefined) {
        events = target._events = { __proto__: null };
        target._eventsCount = 0;
      } else {
        if (events.newListener !== undefined) {
          target.emit("newListener", type, listener.listener ?? listener);
          events = target._events;
        }
        existing = events[type];
      }
      if (existing === undefined) {
        events[type] = listener;
        ++target._eventsCount;
      } else {
        if (typeof existing === "function") {
          existing = prepend ? [listener, existing] : [existing, listener];
          existing[kEmitting] = 0;
          events[type] = existing;
        } else {
          existing = ensureMutableListenerArray(events, type, existing);
          if (prepend) {
            existing.unshift(listener);
          } else {
            existing.push(listener);
          }
        }
        m = _getMaxListeners(target);
        if (m > 0 && existing.length > m && !existing.warned)
          warnMaxListenersExceeded(target, type, existing, m);
      }
      return target;
    }
    function warnMaxListenersExceeded(target, type, existing, m) {
      existing.warned = true;
      const w = genericNodeError(`Possible EventEmitter memory leak detected. ${existing.length} ${String2(type)} listeners ` + `added to ${inspect(target, { depth: -1 })}. MaxListeners is ${m}. Use emitter.setMaxListeners() to increase limit`, { name: "MaxListenersExceededWarning", emitter: target, type, count: existing.length });
      process.emitWarning(w);
    }
    EventEmitter.prototype.addListener = function addListener(type, listener) {
      return _addListener(this, type, listener, false);
    };
    EventEmitter.prototype.on = EventEmitter.prototype.addListener;
    EventEmitter.prototype.prependListener = function prependListener(type, listener) {
      return _addListener(this, type, listener, true);
    };
    function _onceWrap(target, type, listener) {
      let fired = false;
      function wrapper(...args) {
        if (fired)
          return;
        fired = true;
        target.removeListener(type, wrapper);
        return ReflectApply(listener, target, args);
      }
      wrapper.listener = listener;
      return wrapper;
    }
    EventEmitter.prototype.once = function once(type, listener) {
      checkListener(listener);
      this.on(type, _onceWrap(this, type, listener));
      return this;
    };
    EventEmitter.prototype.prependOnceListener = function prependOnceListener(type, listener) {
      checkListener(listener);
      this.prependListener(type, _onceWrap(this, type, listener));
      return this;
    };
    EventEmitter.prototype.removeListener = function removeListener(type, listener) {
      checkListener(listener);
      const events = this._events;
      if (events === undefined)
        return this;
      let list = events[type];
      if (list === undefined)
        return this;
      if (list === listener || list.listener === listener) {
        this._eventsCount -= 1;
        if (this[kShapeMode]) {
          events[type] = undefined;
        } else if (this._eventsCount === 0) {
          this._events = { __proto__: null };
        } else {
          delete events[type];
        }
        if (events.removeListener !== undefined)
          this.emit("removeListener", type, list.listener || listener);
      } else if (typeof list !== "function") {
        list = ensureMutableListenerArray(events, type, list);
        let position = -1;
        for (let i = list.length - 1;i >= 0; i--) {
          if (list[i] === listener || list[i].listener === listener) {
            position = i;
            break;
          }
        }
        if (position < 0)
          return this;
        if (position === 0)
          list.shift();
        else {
          spliceOne(list, position);
        }
        if (list.length === 1)
          events[type] = list[0];
        if (events.removeListener !== undefined)
          this.emit("removeListener", type, listener.listener || listener);
      }
      return this;
    };
    EventEmitter.prototype.off = EventEmitter.prototype.removeListener;
    EventEmitter.prototype.removeAllListeners = function removeAllListeners(type) {
      const events = this._events;
      if (events === undefined)
        return this;
      if (events.removeListener === undefined) {
        if (arguments.length === 0) {
          this._events = { __proto__: null };
          this._eventsCount = 0;
        } else if (events[type] !== undefined) {
          if (--this._eventsCount === 0)
            this._events = { __proto__: null };
          else
            delete events[type];
        }
        this[kShapeMode] = false;
        return this;
      }
      if (arguments.length === 0) {
        for (const key of ReflectOwnKeys(events)) {
          if (key === "removeListener")
            continue;
          this.removeAllListeners(key);
        }
        this.removeAllListeners("removeListener");
        this._events = { __proto__: null };
        this._eventsCount = 0;
        this[kShapeMode] = false;
        return this;
      }
      const listeners = events[type];
      if (typeof listeners === "function") {
        this.removeListener(type, listeners);
      } else if (listeners !== undefined) {
        for (let i = listeners.length - 1;i >= 0; i--) {
          this.removeListener(type, listeners[i]);
        }
      }
      return this;
    };
    function _listeners(target, type, unwrap) {
      const events = target._events;
      if (events === undefined)
        return [];
      const evlistener = events[type];
      if (evlistener === undefined)
        return [];
      if (typeof evlistener === "function")
        return unwrap ? [evlistener.listener || evlistener] : [evlistener];
      return unwrap ? unwrapListeners(evlistener) : arrayClone(evlistener);
    }
    EventEmitter.prototype.listeners = function listeners(type) {
      return _listeners(this, type, true);
    };
    EventEmitter.prototype.rawListeners = function rawListeners(type) {
      return _listeners(this, type, false);
    };
    EventEmitter.prototype.listenerCount = function listenerCount(type, listener) {
      const events = this._events;
      if (events !== undefined) {
        const evlistener = events[type];
        if (typeof evlistener === "function") {
          if (listener != null) {
            return listener === evlistener || listener === evlistener.listener ? 1 : 0;
          }
          return 1;
        } else if (evlistener !== undefined) {
          if (listener != null) {
            let matching = 0;
            for (let i = 0, l = evlistener.length;i < l; i++) {
              if (evlistener[i] === listener || evlistener[i].listener === listener) {
                matching++;
              }
            }
            return matching;
          }
          return evlistener.length;
        }
      }
      return 0;
    };
    EventEmitter.prototype.eventNames = function eventNames() {
      if (this._eventsCount === 0)
        return [];
      const events = this._events;
      const names = [];
      for (const key of ReflectOwnKeys(events)) {
        if (events[key] !== undefined)
          ArrayPrototypePush(names, key);
      }
      return names;
    };
    function arrayClone(arr) {
      switch (arr.length) {
        case 2:
          return [arr[0], arr[1]];
        case 3:
          return [arr[0], arr[1], arr[2]];
        case 4:
          return [arr[0], arr[1], arr[2], arr[3]];
        case 5:
          return [arr[0], arr[1], arr[2], arr[3], arr[4]];
        case 6:
          return [arr[0], arr[1], arr[2], arr[3], arr[4], arr[5]];
      }
      return ArrayPrototypeSlice(arr);
    }
    function cloneEventListenerArray(arr) {
      const copy = arrayClone(arr);
      copy[kEmitting] = 0;
      if (arr.warned) {
        copy.warned = true;
      }
      return copy;
    }
    function ensureMutableListenerArray(events, type, handler) {
      if (handler[kEmitting] > 0) {
        const copy = cloneEventListenerArray(handler);
        events[type] = copy;
        return copy;
      }
      return handler;
    }
    function unwrapListeners(arr) {
      const ret = arrayClone(arr);
      for (let i = 0;i < ret.length; ++i) {
        const orig = ret[i].listener;
        if (typeof orig === "function")
          ret[i] = orig;
      }
      return ret;
    }
    function getEventListeners(emitterOrTarget, type) {
      if (typeof emitterOrTarget.listeners === "function") {
        return emitterOrTarget.listeners(type);
      }
      const { isEventTarget, kEvents } = require_event_target();
      if (isEventTarget(emitterOrTarget)) {
        const root = emitterOrTarget[kEvents]?.get(type);
        const listeners = [];
        let handler = root?.next;
        while (handler?.listener !== undefined) {
          const listener = handler.listener?.deref ? handler.listener.deref() : handler.listener;
          listeners.push(listener);
          handler = handler.next;
        }
        return listeners;
      }
      throw new ERR_INVALID_ARG_TYPE("emitter", ["EventEmitter", "EventTarget"], emitterOrTarget);
    }
    function getMaxListeners(emitterOrTarget) {
      if (typeof emitterOrTarget?.getMaxListeners === "function") {
        return _getMaxListeners(emitterOrTarget);
      } else if (typeof emitterOrTarget?.[kMaxEventTargetListeners] === "number") {
        return emitterOrTarget[kMaxEventTargetListeners];
      }
      throw new ERR_INVALID_ARG_TYPE("emitter", ["EventEmitter", "EventTarget"], emitterOrTarget);
    }
    function listenerCount(emitterOrTarget, type) {
      if (typeof emitterOrTarget.listenerCount === "function") {
        return emitterOrTarget.listenerCount(type);
      }
      const { isEventTarget, kEvents } = require_event_target();
      if (isEventTarget(emitterOrTarget)) {
        return emitterOrTarget[kEvents]?.get(type)?.size ?? 0;
      }
      throw new ERR_INVALID_ARG_TYPE("emitter", ["EventEmitter", "EventTarget"], emitterOrTarget);
    }
    async function once(emitter, name, options = kEmptyObject) {
      validateObject(options, "options");
      const { signal } = options;
      validateAbortSignal(signal, "options.signal");
      if (signal?.aborted)
        throw new AbortError(undefined, { cause: signal.reason });
      return new Promise2((resolve, reject) => {
        const errorListener = (err) => {
          emitter.removeListener(name, resolver);
          if (signal != null) {
            eventTargetAgnosticRemoveListener(signal, "abort", abortListener);
          }
          reject(err);
        };
        const resolver = (...args) => {
          if (typeof emitter.removeListener === "function") {
            emitter.removeListener("error", errorListener);
          }
          if (signal != null) {
            eventTargetAgnosticRemoveListener(signal, "abort", abortListener);
          }
          resolve(args);
        };
        kResistStopPropagation ??= require_event_target().kResistStopPropagation;
        const opts = { __proto__: null, once: true, [kResistStopPropagation]: true };
        eventTargetAgnosticAddListener(emitter, name, resolver, opts);
        if (name !== "error" && typeof emitter.once === "function") {
          emitter.once("error", errorListener);
        }
        function abortListener() {
          eventTargetAgnosticRemoveListener(emitter, name, resolver);
          eventTargetAgnosticRemoveListener(emitter, "error", errorListener);
          reject(new AbortError(undefined, { cause: signal?.reason }));
        }
        if (signal != null) {
          eventTargetAgnosticAddListener(signal, "abort", abortListener, { __proto__: null, once: true, [kResistStopPropagation]: true });
        }
      });
    }
    function createIterResult(value, done) {
      return { value, done };
    }
    function eventTargetAgnosticRemoveListener(emitter, name, listener, flags) {
      if (typeof emitter.removeListener === "function") {
        emitter.removeListener(name, listener);
      } else if (typeof emitter.removeEventListener === "function") {
        emitter.removeEventListener(name, listener, flags);
      } else {
        throw new ERR_INVALID_ARG_TYPE("emitter", "EventEmitter", emitter);
      }
    }
    function eventTargetAgnosticAddListener(emitter, name, listener, flags) {
      if (typeof emitter.on === "function") {
        if (flags?.once) {
          emitter.once(name, listener);
        } else {
          emitter.on(name, listener);
        }
      } else if (typeof emitter.addEventListener === "function") {
        emitter.addEventListener(name, listener, flags);
      } else {
        throw new ERR_INVALID_ARG_TYPE("emitter", "EventEmitter", emitter);
      }
    }
    function on(emitter, event, options = kEmptyObject) {
      validateObject(options, "options");
      const signal = options.signal;
      validateAbortSignal(signal, "options.signal");
      if (signal?.aborted)
        throw new AbortError(undefined, { cause: signal.reason });
      const highWatermark = options.highWaterMark ?? options.highWatermark ?? NumberMAX_SAFE_INTEGER;
      validateInteger(highWatermark, "options.highWaterMark", 1);
      const lowWatermark = options.lowWaterMark ?? options.lowWatermark ?? 1;
      validateInteger(lowWatermark, "options.lowWaterMark", 1);
      FixedQueue ??= require_fixed_queue();
      const unconsumedEvents = new FixedQueue;
      const unconsumedPromises = new FixedQueue;
      let paused = false;
      let error = null;
      let finished = false;
      let size = 0;
      const iterator = ObjectSetPrototypeOf({
        next() {
          if (size) {
            const value = unconsumedEvents.shift();
            size--;
            if (paused && size < lowWatermark) {
              emitter.resume();
              paused = false;
            }
            return PromiseResolve(createIterResult(value, false));
          }
          if (error) {
            const p = PromiseReject(error);
            error = null;
            return p;
          }
          if (finished)
            return closeHandler();
          return new Promise2(function(resolve, reject) {
            unconsumedPromises.push({ resolve, reject });
          });
        },
        return() {
          return closeHandler();
        },
        throw(err) {
          if (!err || !(err instanceof Error2)) {
            throw new ERR_INVALID_ARG_TYPE("EventEmitter.AsyncIterator", "Error", err);
          }
          errorHandler(err);
        },
        [SymbolAsyncIterator]() {
          return this;
        },
        [kWatermarkData]: {
          get size() {
            return size;
          },
          get low() {
            return lowWatermark;
          },
          get high() {
            return highWatermark;
          },
          get isPaused() {
            return paused;
          }
        }
      }, AsyncIteratorPrototype);
      const { addEventListener, removeAll } = listenersController();
      kFirstEventParam ??= require_symbols().kFirstEventParam;
      addEventListener(emitter, event, options[kFirstEventParam] ? eventHandler : function(...args) {
        return eventHandler(args);
      });
      if (event !== "error" && typeof emitter.on === "function") {
        addEventListener(emitter, "error", errorHandler);
      }
      const closeEvents = options?.close;
      if (closeEvents?.length) {
        for (let i = 0;i < closeEvents.length; i++) {
          addEventListener(emitter, closeEvents[i], closeHandler);
        }
      }
      const abortListenerDisposable = signal ? addAbortListener(signal, abortListener) : null;
      return iterator;
      function abortListener() {
        errorHandler(new AbortError(undefined, { cause: signal?.reason }));
      }
      function eventHandler(value) {
        if (unconsumedPromises.isEmpty()) {
          size++;
          if (!paused && size > highWatermark) {
            paused = true;
            emitter.pause();
          }
          unconsumedEvents.push(value);
        } else
          unconsumedPromises.shift().resolve(createIterResult(value, false));
      }
      function errorHandler(err) {
        if (unconsumedPromises.isEmpty())
          error = err;
        else
          unconsumedPromises.shift().reject(err);
        closeHandler();
      }
      function closeHandler() {
        abortListenerDisposable?.[SymbolDispose]();
        removeAll();
        finished = true;
        paused = false;
        const doneResult = createIterResult(undefined, true);
        while (!unconsumedPromises.isEmpty()) {
          unconsumedPromises.shift().resolve(doneResult);
        }
        return PromiseResolve(doneResult);
      }
    }
    function listenersController() {
      const listeners = [];
      return {
        addEventListener(emitter, event, handler, flags) {
          eventTargetAgnosticAddListener(emitter, event, handler, flags);
          ArrayPrototypePush(listeners, [emitter, event, handler, flags]);
        },
        removeAll() {
          while (listeners.length > 0) {
            ReflectApply(eventTargetAgnosticRemoveListener, undefined, ArrayPrototypePop(listeners));
          }
        }
      };
    }
  })(require_primordials_web(), require_internal_binding(), require_process());
});

// webstreams/bundle/shims/perf_utils.js
var require_perf_utils = __commonJS(function(exports, module) {
  module.exports = { now: () => performance.now() };
});

// node/lib/internal/event_target.js
var require_event_target = __commonJS(function(exports, module) {
  (function(primordials, internalBinding, process) {
    "use strict";
    const {
      ArrayFrom,
      ArrayPrototypeReduce,
      Boolean: Boolean2,
      Error: Error2,
      FunctionPrototypeCall,
      NumberIsInteger,
      ObjectAssign,
      ObjectDefineProperties,
      ObjectDefineProperty,
      ObjectGetOwnPropertyDescriptor,
      ReflectApply,
      SafeFinalizationRegistry,
      SafeMap,
      SafeSet,
      SafeWeakMap,
      SafeWeakRef,
      String: String2,
      Symbol: Symbol2,
      SymbolFor,
      SymbolToStringTag
    } = primordials;
    const {
      codes: {
        ERR_EVENT_RECURSION,
        ERR_INVALID_ARG_TYPE,
        ERR_INVALID_THIS,
        ERR_MISSING_ARGS
      }
    } = require_errors();
    const {
      validateAbortSignal,
      validateObject,
      validateString,
      validateThisInternalField,
      kValidateObjectAllowObjects
    } = require_validators();
    const {
      customInspectSymbol,
      kEmptyObject,
      kEnumerableProperty
    } = require_util();
    const { inspect } = require_util2();
    const webidl = require_webidl();
    const kIsEventTarget = SymbolFor("nodejs.event_target");
    const kIsNodeEventTarget = Symbol2("kIsNodeEventTarget");
    const EventEmitter = require_events();
    const {
      kMaxEventTargetListeners,
      kMaxEventTargetListenersWarned
    } = EventEmitter;
    const kEvents = Symbol2("kEvents");
    const kIsBeingDispatched = Symbol2("kIsBeingDispatched");
    const kStop = Symbol2("kStop");
    const kTarget = Symbol2("kTarget");
    const kHandlers = Symbol2("kHandlers");
    const kWeakHandler = Symbol2("kWeak");
    const kResistStopPropagation = Symbol2("kResistStopPropagation");
    const kHybridDispatch = SymbolFor("nodejs.internal.kHybridDispatch");
    const kRemoveWeakListenerHelper = Symbol2("kRemoveWeakListenerHelper");
    const kCreateEvent = Symbol2("kCreateEvent");
    const kNewListener = Symbol2("kNewListener");
    const kRemoveListener = Symbol2("kRemoveListener");
    const kIsNodeStyleListener = Symbol2("kIsNodeStyleListener");
    const kTrustEvent = Symbol2("kTrustEvent");
    const { now } = require_perf_utils();
    const kType = Symbol2("type");
    const kDetail = Symbol2("detail");
    const kInPassiveListener = Symbol2("kInPassiveListener");
    let isTrusted;
    function isEvent(value) {
      return typeof value?.[kType] === "string";
    }

    class Event {
      #cancelable = false;
      #bubbles = false;
      #composed = false;
      #defaultPrevented = false;
      #timestamp = now();
      #propagationStopped = false;
      #isTrusted = false;
      static {
        isTrusted = ObjectGetOwnPropertyDescriptor({
          get isTrusted() {
            return typeof this === "object" && this !== null && #isTrusted in this && this.#isTrusted;
          }
        }, "isTrusted").get;
      }
      constructor(type, options = undefined) {
        if (arguments.length === 0)
          throw new ERR_MISSING_ARGS("type");
        if (options != null)
          validateObject(options, "options");
        this.#bubbles = !!options?.bubbles;
        this.#cancelable = !!options?.cancelable;
        this.#composed = !!options?.composed;
        this[kType] = `${type}`;
        if (options?.[kTrustEvent]) {
          this.#isTrusted = true;
        }
        this[kTarget] = null;
        this[kIsBeingDispatched] = false;
        this[kInPassiveListener] = false;
      }
      initEvent(type, bubbles = false, cancelable = false) {
        if (arguments.length === 0)
          throw new ERR_MISSING_ARGS("type");
        if (this[kIsBeingDispatched]) {
          return;
        }
        this[kType] = `${type}`;
        this.#bubbles = !!bubbles;
        this.#cancelable = !!cancelable;
      }
      [customInspectSymbol](depth, options) {
        if (!isEvent(this))
          throw new ERR_INVALID_THIS("Event");
        const name = this.constructor.name;
        if (depth < 0)
          return name;
        const opts = ObjectAssign({}, options, {
          depth: NumberIsInteger(options.depth) ? options.depth - 1 : options.depth
        });
        return `${name} ${inspect({
          type: this[kType],
          defaultPrevented: this.#defaultPrevented,
          cancelable: this.#cancelable,
          timeStamp: this.#timestamp
        }, opts)}`;
      }
      stopImmediatePropagation() {
        if (!isEvent(this))
          throw new ERR_INVALID_THIS("Event");
        this.stopPropagation();
        this[kStop] = true;
      }
      preventDefault() {
        if (!isEvent(this))
          throw new ERR_INVALID_THIS("Event");
        if (!this.#cancelable || this[kInPassiveListener])
          return;
        this.#defaultPrevented = true;
      }
      get target() {
        if (!isEvent(this))
          throw new ERR_INVALID_THIS("Event");
        return this[kTarget];
      }
      get currentTarget() {
        if (!isEvent(this))
          throw new ERR_INVALID_THIS("Event");
        return this[kIsBeingDispatched] ? this[kTarget] : null;
      }
      get srcElement() {
        if (!isEvent(this))
          throw new ERR_INVALID_THIS("Event");
        return this[kTarget];
      }
      get type() {
        if (!isEvent(this))
          throw new ERR_INVALID_THIS("Event");
        return this[kType];
      }
      get cancelable() {
        if (!isEvent(this))
          throw new ERR_INVALID_THIS("Event");
        return this.#cancelable;
      }
      get defaultPrevented() {
        if (!isEvent(this))
          throw new ERR_INVALID_THIS("Event");
        return this.#cancelable && this.#defaultPrevented;
      }
      get timeStamp() {
        if (!isEvent(this))
          throw new ERR_INVALID_THIS("Event");
        return this.#timestamp;
      }
      composedPath() {
        if (!isEvent(this))
          throw new ERR_INVALID_THIS("Event");
        return this[kIsBeingDispatched] ? [this[kTarget]] : [];
      }
      get returnValue() {
        if (!isEvent(this))
          throw new ERR_INVALID_THIS("Event");
        return !this.#cancelable || !this.#defaultPrevented;
      }
      set returnValue(value) {
        if (!isEvent(this))
          throw new ERR_INVALID_THIS("Event");
        if (!value) {
          if (!this.#cancelable || this[kInPassiveListener])
            return;
          this.#defaultPrevented = true;
        }
      }
      get bubbles() {
        if (!isEvent(this))
          throw new ERR_INVALID_THIS("Event");
        return this.#bubbles;
      }
      get composed() {
        if (!isEvent(this))
          throw new ERR_INVALID_THIS("Event");
        return this.#composed;
      }
      get eventPhase() {
        if (!isEvent(this))
          throw new ERR_INVALID_THIS("Event");
        return this[kIsBeingDispatched] ? Event.AT_TARGET : Event.NONE;
      }
      get cancelBubble() {
        if (!isEvent(this))
          throw new ERR_INVALID_THIS("Event");
        return this.#propagationStopped;
      }
      set cancelBubble(value) {
        if (!isEvent(this))
          throw new ERR_INVALID_THIS("Event");
        if (value) {
          this.#propagationStopped = true;
        }
      }
      stopPropagation() {
        if (!isEvent(this))
          throw new ERR_INVALID_THIS("Event");
        this.#propagationStopped = true;
      }
    }
    ObjectDefineProperties(Event.prototype, {
      [SymbolToStringTag]: {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        value: "Event"
      },
      initEvent: kEnumerableProperty,
      stopImmediatePropagation: kEnumerableProperty,
      preventDefault: kEnumerableProperty,
      target: kEnumerableProperty,
      currentTarget: kEnumerableProperty,
      srcElement: kEnumerableProperty,
      type: kEnumerableProperty,
      cancelable: kEnumerableProperty,
      defaultPrevented: kEnumerableProperty,
      timeStamp: kEnumerableProperty,
      composedPath: kEnumerableProperty,
      returnValue: kEnumerableProperty,
      bubbles: kEnumerableProperty,
      composed: kEnumerableProperty,
      eventPhase: kEnumerableProperty,
      cancelBubble: kEnumerableProperty,
      stopPropagation: kEnumerableProperty,
      isTrusted: {
        __proto__: null,
        configurable: false,
        enumerable: true,
        get: isTrusted
      }
    });
    const staticProps = ["NONE", "CAPTURING_PHASE", "AT_TARGET", "BUBBLING_PHASE"];
    ObjectDefineProperties(Event, ArrayPrototypeReduce(staticProps, (result, staticProp, index = 0) => {
      result[staticProp] = {
        __proto__: null,
        writable: false,
        configurable: false,
        enumerable: true,
        value: index
      };
      return result;
    }, {}));
    function isCustomEvent(value) {
      return isEvent(value) && value?.[kDetail] !== undefined;
    }

    class CustomEvent extends Event {
      constructor(type, options = kEmptyObject) {
        if (arguments.length === 0)
          throw new ERR_MISSING_ARGS("type");
        super(type, options);
        this[kDetail] = options?.detail ?? null;
      }
      get detail() {
        if (!isCustomEvent(this))
          throw new ERR_INVALID_THIS("CustomEvent");
        return this[kDetail];
      }
    }
    ObjectDefineProperties(CustomEvent.prototype, {
      [SymbolToStringTag]: {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        value: "CustomEvent"
      },
      detail: kEnumerableProperty
    });
    let weakListenersState = null;
    let objectToWeakListenerMap = null;
    function weakListeners() {
      weakListenersState ??= new SafeFinalizationRegistry(({ eventTarget, listener, eventType }) => eventTarget.deref()?.[kRemoveWeakListenerHelper](eventType, listener));
      objectToWeakListenerMap ??= new SafeWeakMap;
      return { registry: weakListenersState, map: objectToWeakListenerMap };
    }
    const kFlagOnce = 1 << 0;
    const kFlagCapture = 1 << 1;
    const kFlagPassive = 1 << 2;
    const kFlagNodeStyle = 1 << 3;
    const kFlagWeak = 1 << 4;
    const kFlagRemoved = 1 << 5;
    const kFlagResistStopPropagation = 1 << 6;

    class Listener {
      constructor(eventTarget, eventType, previous, listener, once, capture, passive, isNodeStyleListener, weak, resistStopPropagation) {
        this.next = undefined;
        if (previous !== undefined)
          previous.next = this;
        this.previous = previous;
        this.listener = listener;
        let flags = 0;
        if (once)
          flags |= kFlagOnce;
        if (capture)
          flags |= kFlagCapture;
        if (passive)
          flags |= kFlagPassive;
        if (isNodeStyleListener)
          flags |= kFlagNodeStyle;
        if (weak)
          flags |= kFlagWeak;
        if (resistStopPropagation)
          flags |= kFlagResistStopPropagation;
        this.flags = flags;
        if (weak) {
          this.callback = new SafeWeakRef(listener);
          weakListeners().registry.register(listener, {
            __proto__: null,
            eventTarget: new SafeWeakRef(eventTarget),
            listener: this,
            eventType
          }, this);
          this.weakKeyRef = new SafeWeakRef(weak);
          let retained = weakListeners().map.get(weak);
          if (retained === undefined) {
            retained = new SafeSet;
            weakListeners().map.set(weak, retained);
          }
          retained.add(listener);
          this.listener = this.callback;
        } else if (typeof listener === "function") {
          this.callback = listener;
          this.listener = listener;
        } else {
          this.callback = async (...args) => {
            if (listener.handleEvent)
              await ReflectApply(listener.handleEvent, listener, args);
          };
          this.listener = listener;
        }
      }
      get once() {
        return Boolean2(this.flags & kFlagOnce);
      }
      get capture() {
        return Boolean2(this.flags & kFlagCapture);
      }
      get passive() {
        return Boolean2(this.flags & kFlagPassive);
      }
      get isNodeStyleListener() {
        return Boolean2(this.flags & kFlagNodeStyle);
      }
      get weak() {
        return Boolean2(this.flags & kFlagWeak);
      }
      get resistStopPropagation() {
        return Boolean2(this.flags & kFlagResistStopPropagation);
      }
      get removed() {
        return Boolean2(this.flags & kFlagRemoved);
      }
      set removed(value) {
        if (value)
          this.flags |= kFlagRemoved;
        else
          this.flags &= ~kFlagRemoved;
      }
      same(listener, capture) {
        const flags = this.flags;
        const myListener = (flags & kFlagWeak) !== 0 ? this.listener.deref() : this.listener;
        return myListener === listener && (flags & kFlagCapture) !== 0 === capture;
      }
      remove() {
        if (this.previous !== undefined)
          this.previous.next = this.next;
        if (this.next !== undefined)
          this.next.previous = this.previous;
        this.flags |= kFlagRemoved;
        if ((this.flags & kFlagWeak) !== 0) {
          weakListeners().registry.unregister(this);
          const weakKey = this.weakKeyRef?.deref();
          const listener = this.callback?.deref();
          if (weakKey !== undefined && listener !== undefined) {
            const retained = weakListeners().map.get(weakKey);
            if (retained !== undefined) {
              retained.delete(listener);
              if (retained.size === 0)
                weakListeners().map.delete(weakKey);
            }
          }
        }
      }
    }
    function initEventTarget(self) {
      self[kEvents] = undefined;
      self[kMaxEventTargetListeners] = EventEmitter.defaultMaxListeners;
      self[kMaxEventTargetListenersWarned] = false;
      self[kHandlers] = undefined;
    }
    function getEventsMap(self) {
      if (self[kEvents] === undefined)
        self[kEvents] = new SafeMap;
      return self[kEvents];
    }

    class EventTarget {
      static [kIsEventTarget] = true;
      constructor() {
        initEventTarget(this);
      }
      [kNewListener](size, type, listener, once, capture, passive, weak) {
        if (this[kMaxEventTargetListeners] > 0 && size > this[kMaxEventTargetListeners] && !this[kMaxEventTargetListenersWarned]) {
          this[kMaxEventTargetListenersWarned] = true;
          const w = new Error2("Possible EventTarget memory leak detected. " + `${size} ${type} listeners ` + `added to ${inspect(this, { depth: -1 })}. MaxListeners is ${this[kMaxEventTargetListeners]}. Use ` + "events.setMaxListeners() to increase limit");
          w.name = "MaxListenersExceededWarning";
          w.target = this;
          w.type = type;
          w.count = size;
          process.emitWarning(w);
        }
      }
      [kRemoveListener](size, type, listener, capture) {}
      addEventListener(type, listener, options = kEmptyObject) {
        if (!isEventTarget(this))
          throw new ERR_INVALID_THIS("EventTarget");
        if (arguments.length < 2)
          throw new ERR_MISSING_ARGS("type", "listener");
        let once = false;
        let capture = false;
        let passive = false;
        let isNodeStyleListener = false;
        let weak = false;
        let resistStopPropagation = false;
        if (typeof options === "boolean") {
          capture = options;
        } else if (options !== kEmptyObject && options !== null) {
          validateObject(options, "options", kValidateObjectAllowObjects);
          once = Boolean2(options.once);
          capture = Boolean2(options.capture);
          passive = Boolean2(options.passive);
          const signal = options.signal;
          weak = options[kWeakHandler];
          resistStopPropagation = options[kResistStopPropagation] ?? false;
          isNodeStyleListener = Boolean2(options[kIsNodeStyleListener]);
          if (signal !== undefined) {
            validateAbortSignal(signal, "options.signal");
            if (signal.aborted) {
              return;
            }
            const removeCapture = capture;
            signal.addEventListener("abort", () => {
              this.removeEventListener(type, listener, removeCapture);
            }, { __proto__: null, once: true, [kWeakHandler]: this, [kResistStopPropagation]: true });
          }
        }
        if (!validateEventListener(listener)) {
          const w = new Error2(`addEventListener called with ${listener}` + " which has no effect.");
          w.name = "AddEventListenerArgumentTypeWarning";
          w.target = this;
          w.type = type;
          process.emitWarning(w);
          return;
        }
        type = webidl.converters.DOMString(type);
        const eventsMap = getEventsMap(this);
        let root = eventsMap.get(type);
        if (root === undefined) {
          root = { size: 1, next: undefined, resistStopPropagation: Boolean2(resistStopPropagation) };
          new Listener(this, type, root, listener, once, capture, passive, isNodeStyleListener, weak, resistStopPropagation);
          this[kNewListener](root.size, type, listener, once, capture, passive, weak);
          eventsMap.set(type, root);
          return;
        }
        let handler = root.next;
        let previous = root;
        while (handler !== undefined && !handler.same(listener, capture)) {
          previous = handler;
          handler = handler.next;
        }
        if (handler !== undefined) {
          return;
        }
        new Listener(this, type, previous, listener, once, capture, passive, isNodeStyleListener, weak, resistStopPropagation);
        root.size++;
        root.resistStopPropagation ||= Boolean2(resistStopPropagation);
        this[kNewListener](root.size, type, listener, once, capture, passive, weak);
      }
      removeEventListener(type, listener, options = kEmptyObject) {
        if (!isEventTarget(this))
          throw new ERR_INVALID_THIS("EventTarget");
        if (arguments.length < 2)
          throw new ERR_MISSING_ARGS("type", "listener");
        if (!validateEventListener(listener))
          return;
        type = webidl.converters.DOMString(type);
        const capture = typeof options === "boolean" ? options : options?.capture === true;
        if (this[kEvents] === undefined)
          return;
        const root = this[kEvents].get(type);
        if (root === undefined || root.next === undefined)
          return;
        let handler = root.next;
        while (handler !== undefined) {
          if (handler.same(listener, capture)) {
            handler.remove();
            root.size--;
            if (root.size === 0)
              this[kEvents].delete(type);
            this[kRemoveListener](root.size, type, listener, capture);
            break;
          }
          handler = handler.next;
        }
      }
      [kRemoveWeakListenerHelper](type, listener) {
        if (this[kEvents] === undefined)
          return;
        const root = this[kEvents].get(type);
        if (root === undefined || root.next === undefined)
          return;
        const capture = listener.capture === true;
        let handler = root.next;
        while (handler !== undefined) {
          if (handler === listener) {
            handler.remove();
            root.size--;
            if (root.size === 0)
              this[kEvents].delete(type);
            this[kRemoveListener](root.size, type, undefined, capture);
            break;
          }
          handler = handler.next;
        }
      }
      dispatchEvent(event) {
        if (!isEventTarget(this))
          throw new ERR_INVALID_THIS("EventTarget");
        if (arguments.length < 1)
          throw new ERR_MISSING_ARGS("event");
        if (!(event instanceof Event))
          throw new ERR_INVALID_ARG_TYPE("event", "Event", event);
        if (event[kIsBeingDispatched])
          throw new ERR_EVENT_RECURSION(event.type);
        this[kHybridDispatch](event, event.type, event);
        return event.defaultPrevented !== true;
      }
      [kHybridDispatch](nodeValue, type, event) {
        if (event !== undefined) {
          event[kTarget] = this;
          event[kIsBeingDispatched] = true;
        }
        const root = this[kEvents]?.get(type);
        if (root === undefined || root.next === undefined) {
          if (event !== undefined)
            event[kIsBeingDispatched] = false;
          return true;
        }
        let handler = root.next;
        let next;
        while (handler !== undefined && (root.resistStopPropagation || handler.passive || event?.[kStop] !== true)) {
          next = handler.next;
          if (handler.removed || event?.[kStop] === true && !handler.resistStopPropagation) {
            handler = next;
            continue;
          }
          if (handler.once) {
            handler.remove();
            root.size--;
            const { listener, capture } = handler;
            this[kRemoveListener](root.size, type, listener, capture);
          }
          let arg;
          try {
            if (handler.isNodeStyleListener) {
              arg = nodeValue;
            } else {
              if (event === undefined) {
                event = this[kCreateEvent](nodeValue, type);
                event[kTarget] = this;
                event[kIsBeingDispatched] = true;
              }
              arg = event;
            }
            const callback = handler.weak ? handler.callback.deref() : handler.callback;
            let result;
            if (callback) {
              if (handler.passive && !handler.isNodeStyleListener) {
                arg[kInPassiveListener] = true;
              }
              result = FunctionPrototypeCall(callback, this, arg);
              if (!handler.isNodeStyleListener) {
                arg[kIsBeingDispatched] = false;
              }
            }
            if (result !== undefined && result !== null)
              addCatch(result);
          } catch (err) {
            emitUncaughtException(err);
          } finally {
            if (arg?.[kInPassiveListener])
              arg[kInPassiveListener] = false;
          }
          handler = next;
        }
        if (event !== undefined)
          event[kIsBeingDispatched] = false;
      }
      [kCreateEvent](nodeValue, type) {
        return new CustomEvent(type, { detail: nodeValue });
      }
      [customInspectSymbol](depth, options) {
        const name = this.constructor.name;
        if (depth < 0)
          return name;
        const opts = ObjectAssign({}, options, {
          depth: NumberIsInteger(options.depth) ? options.depth - 1 : options.depth
        });
        return `${name} ${inspect({}, opts)}`;
      }
    }
    ObjectDefineProperties(EventTarget.prototype, {
      addEventListener: kEnumerableProperty,
      removeEventListener: kEnumerableProperty,
      dispatchEvent: kEnumerableProperty,
      [SymbolToStringTag]: {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        value: "EventTarget"
      }
    });
    function initNodeEventTarget(self) {
      initEventTarget(self);
    }

    class NodeEventTarget extends EventTarget {
      static [kIsNodeEventTarget] = true;
      static defaultMaxListeners = 10;
      constructor() {
        super();
        initNodeEventTarget(this);
      }
      setMaxListeners(n) {
        if (!isNodeEventTarget(this))
          throw new ERR_INVALID_THIS("NodeEventTarget");
        EventEmitter.setMaxListeners(n, this);
      }
      getMaxListeners() {
        if (!isNodeEventTarget(this))
          throw new ERR_INVALID_THIS("NodeEventTarget");
        return this[kMaxEventTargetListeners];
      }
      eventNames() {
        if (!isNodeEventTarget(this))
          throw new ERR_INVALID_THIS("NodeEventTarget");
        if (this[kEvents] === undefined)
          return [];
        return ArrayFrom(this[kEvents].keys());
      }
      listenerCount(type) {
        if (!isNodeEventTarget(this))
          throw new ERR_INVALID_THIS("NodeEventTarget");
        if (this[kEvents] === undefined)
          return 0;
        const root = this[kEvents].get(String2(type));
        return root !== undefined ? root.size : 0;
      }
      off(type, listener, options) {
        if (!isNodeEventTarget(this))
          throw new ERR_INVALID_THIS("NodeEventTarget");
        this.removeEventListener(type, listener, options);
        return this;
      }
      removeListener(type, listener, options) {
        if (!isNodeEventTarget(this))
          throw new ERR_INVALID_THIS("NodeEventTarget");
        this.removeEventListener(type, listener, options);
        return this;
      }
      on(type, listener) {
        if (!isNodeEventTarget(this))
          throw new ERR_INVALID_THIS("NodeEventTarget");
        this.addEventListener(type, listener, { [kIsNodeStyleListener]: true });
        return this;
      }
      addListener(type, listener) {
        if (!isNodeEventTarget(this))
          throw new ERR_INVALID_THIS("NodeEventTarget");
        this.addEventListener(type, listener, { [kIsNodeStyleListener]: true });
        return this;
      }
      emit(type, arg) {
        if (!isNodeEventTarget(this))
          throw new ERR_INVALID_THIS("NodeEventTarget");
        validateString(type, "type");
        const hadListeners = this.listenerCount(type) > 0;
        this[kHybridDispatch](arg, type);
        return hadListeners;
      }
      once(type, listener) {
        if (!isNodeEventTarget(this))
          throw new ERR_INVALID_THIS("NodeEventTarget");
        this.addEventListener(type, listener, { once: true, [kIsNodeStyleListener]: true });
        return this;
      }
      removeAllListeners(type) {
        if (!isNodeEventTarget(this))
          throw new ERR_INVALID_THIS("NodeEventTarget");
        if (this[kEvents] === undefined)
          return this;
        if (type !== undefined)
          this[kEvents].delete(String2(type));
        else
          this[kEvents].clear();
        return this;
      }
    }
    ObjectDefineProperties(NodeEventTarget.prototype, {
      setMaxListeners: kEnumerableProperty,
      getMaxListeners: kEnumerableProperty,
      eventNames: kEnumerableProperty,
      listenerCount: kEnumerableProperty,
      off: kEnumerableProperty,
      removeListener: kEnumerableProperty,
      on: kEnumerableProperty,
      addListener: kEnumerableProperty,
      once: kEnumerableProperty,
      emit: kEnumerableProperty,
      removeAllListeners: kEnumerableProperty
    });
    function validateEventListener(listener) {
      if (typeof listener === "function" || typeof listener?.handleEvent === "function") {
        return true;
      }
      if (listener == null)
        return false;
      if (typeof listener === "object") {
        return true;
      }
      throw new ERR_INVALID_ARG_TYPE("listener", "EventListener", listener);
    }
    function isEventTarget(obj) {
      return obj?.constructor?.[kIsEventTarget];
    }
    function isNodeEventTarget(obj) {
      return obj?.constructor?.[kIsNodeEventTarget];
    }
    function addCatch(promise) {
      const then = promise.then;
      if (typeof then === "function") {
        FunctionPrototypeCall(then, promise, undefined, function(err) {
          emitUncaughtException(err);
        });
      }
    }
    function emitUncaughtException(err) {
      process.nextTick(() => {
        throw err;
      });
    }
    function makeEventHandler(handler) {
      function eventHandler(...args) {
        if (typeof eventHandler.handler !== "function") {
          return;
        }
        return ReflectApply(eventHandler.handler, this, args);
      }
      eventHandler.handler = handler;
      return eventHandler;
    }
    function defineEventHandler(emitter, name, event = name) {
      const propName = `on${name}`;
      function get() {
        validateThisInternalField(this, kHandlers, "EventTarget");
        return this[kHandlers]?.get(event)?.handler ?? null;
      }
      ObjectDefineProperty(get, "name", {
        __proto__: null,
        value: `get ${propName}`
      });
      function set(value) {
        validateThisInternalField(this, kHandlers, "EventTarget");
        if (typeof value !== "function" && (typeof value !== "object" || value === null)) {
          value = null;
        }
        if (this[kHandlers] === undefined)
          this[kHandlers] = new SafeMap;
        let wrappedHandler = this[kHandlers].get(event);
        if (wrappedHandler) {
          const eventsMap = getEventsMap(this);
          if (typeof wrappedHandler.handler === "function") {
            const root = eventsMap.get(event);
            if (root !== undefined) {
              root.size--;
              this[kRemoveListener](root.size, event, wrappedHandler.handler, false);
            }
          }
          wrappedHandler.handler = value;
          if (typeof wrappedHandler.handler === "function") {
            const root = eventsMap.get(event);
            if (root !== undefined) {
              root.size++;
              this[kNewListener](root.size, event, value, false, false, false, false);
            } else {
              this.addEventListener(event, wrappedHandler);
            }
          }
        } else {
          wrappedHandler = makeEventHandler(value);
          this.addEventListener(event, wrappedHandler);
        }
        this[kHandlers].set(event, wrappedHandler);
      }
      ObjectDefineProperty(set, "name", {
        __proto__: null,
        value: `set ${propName}`
      });
      ObjectDefineProperty(emitter, propName, {
        __proto__: null,
        get,
        set,
        configurable: true,
        enumerable: true
      });
    }
    module.exports = {
      Event,
      CustomEvent,
      EventTarget,
      NodeEventTarget,
      defineEventHandler,
      initEventTarget,
      initNodeEventTarget,
      kCreateEvent,
      kNewListener,
      kTrustEvent,
      kRemoveListener,
      kEvents,
      kIsBeingDispatched,
      kTarget,
      kWeakHandler,
      kResistStopPropagation,
      isEventTarget
    };
  })(require_primordials_web(), require_internal_binding(), require_process());
});

// webstreams/bundle/shims/timers.js
var require_timers = __commonJS(function(exports, module) {
  module.exports = {
    setTimeout: (...a) => globalThis.setTimeout(...a),
    clearTimeout: (t) => globalThis.clearTimeout(t),
    setInterval: (...a) => globalThis.setInterval(...a),
    clearInterval: (t) => globalThis.clearInterval(t),
    setImmediate: (...a) => globalThis.setImmediate(...a),
    clearImmediate() {}
  };
});

// webstreams/bundle/shims/js_transferable.js
var require_js_transferable = __commonJS(function(exports, module) {
  module.exports = {
    kClone: /* @__PURE__ */ Symbol("kClone"),
    kDeserialize: /* @__PURE__ */ Symbol("kDeserialize"),
    kTransfer: /* @__PURE__ */ Symbol("kTransfer"),
    kTransferList: /* @__PURE__ */ Symbol("kTransferList"),
    markTransferMode() {},
    structuredClone: (v) => globalThis.structuredClone ? globalThis.structuredClone(v) : v
  };
});

// stub:internal/worker/io
var require_io = __commonJS(function(exports, module) {
  module.exports = require_stub()("internal/worker/io");
});

// node/lib/internal/abort_controller.js
var require_abort_controller = __commonJS(function(exports, module) {
  (function(primordials, internalBinding, process) {
    "use strict";
    const {
      ArrayPrototypePush,
      FunctionPrototypeCall,
      ObjectAssign,
      ObjectDefineProperties,
      ObjectDefineProperty,
      ObjectFreeze,
      ObjectSetPrototypeOf,
      PromiseResolve,
      PromiseWithResolvers,
      SafeFinalizationRegistry,
      SafeSet,
      SafeWeakRef,
      Symbol: Symbol2,
      SymbolToStringTag
    } = primordials;
    const {
      defineEventHandler,
      EventTarget,
      Event,
      kEvents,
      kTrustEvent,
      kNewListener,
      kRemoveListener,
      kResistStopPropagation,
      kWeakHandler
    } = require_event_target();
    const { kMaxEventTargetListeners } = require_events();
    const {
      customInspectSymbol,
      kEnumerableProperty
    } = require_util();
    const { inspect } = require_inspect();
    const {
      codes: {
        ERR_ILLEGAL_CONSTRUCTOR,
        ERR_INVALID_ARG_TYPE,
        ERR_INVALID_THIS
      },
      isErrorStackTraceLimitWritable
    } = require_errors();
    const {
      converters,
      createInterfaceConverter,
      createSequenceConverter
    } = require_webidl();
    const {
      validateObject,
      validateUint32,
      kValidateObjectAllowObjects
    } = require_validators();
    const {
      DOMException
    } = internalBinding("messaging");
    const {
      clearTimeout,
      setTimeout
    } = require_timers();
    const assert = require_assert();
    const {
      kDeserialize,
      kTransfer,
      kTransferList,
      markTransferMode
    } = require_js_transferable();
    let _MessageChannel;
    const kDontThrowSymbol = Symbol2("kDontThrowSymbol");
    const kTrustedEventInit = ObjectFreeze({ [kTrustEvent]: true });
    const {
      [kNewListener]: eventTargetNewListener,
      [kRemoveListener]: eventTargetRemoveListener
    } = EventTarget.prototype;
    function lazyMessageChannel() {
      _MessageChannel ??= require_io().MessageChannel;
      return new _MessageChannel;
    }
    const clearTimeoutRegistry = new SafeFinalizationRegistry((holder) => {
      if (holder.timeout !== undefined) {
        clearTimeout(holder.timeout);
      }
    });
    const dependantSignalsCleanupRegistry = new SafeFinalizationRegistry(({ sourceSignals, dependantSignalRef }) => {
      for (const sourceSignalRef of sourceSignals) {
        sourceSignalRef.deref()?.[kDependantSignals]?.delete(dependantSignalRef);
      }
    });
    const gcPersistentSignals = new SafeSet;
    const sourceSignalsCleanupRegistry = new SafeFinalizationRegistry(({ sourceSignalRef, dependantSignals }) => {
      for (const composedSignalRef of dependantSignals) {
        const composedSignal = composedSignalRef.deref();
        if (composedSignal !== undefined) {
          composedSignal[kSourceSignals].delete(sourceSignalRef);
          if (composedSignal[kSourceSignals].size === 0) {
            gcPersistentSignals.delete(composedSignal);
          }
        }
      }
    });
    const kAborted = Symbol2("kAborted");
    const kReason = Symbol2("kReason");
    const kCloneData = Symbol2("kCloneData");
    const kTimeout = Symbol2("kTimeout");
    const kMakeTransferable = Symbol2("kMakeTransferable");
    const kComposite = Symbol2("kComposite");
    const kFollowing = Symbol2("kFollowing");
    const kWeakRef = Symbol2("kWeakRef");
    const kSourceSignals = Symbol2("kSourceSignals");
    const kDependantSignals = Symbol2("kDependantSignals");
    function getWeakRef(signal) {
      return signal[kWeakRef] ??= new SafeWeakRef(signal);
    }
    function customInspect(self, obj, depth, options) {
      if (depth < 0)
        return self;
      const opts = ObjectAssign({}, options, {
        depth: options.depth === null ? null : options.depth - 1
      });
      return `${self.constructor.name} ${inspect(obj, opts)}`;
    }
    function validateThisAbortSignal(obj) {
      if (obj?.[kAborted] === undefined)
        throw new ERR_INVALID_THIS("AbortSignal");
    }
    function refreshCompositeSignal(signal) {
      if (!signal[kComposite] || signal[kAborted] || !signal[kSourceSignals]?.size) {
        return;
      }
      for (const sourceSignalWeakRef of signal[kSourceSignals]) {
        const sourceSignal = sourceSignalWeakRef.deref();
        if (sourceSignal === undefined) {
          signal[kSourceSignals].delete(sourceSignalWeakRef);
          continue;
        }
        if (sourceSignal[kAborted]) {
          abortSignal(signal, sourceSignal[kReason]);
          return;
        }
      }
    }
    function followCompositeSignal(signal) {
      if (signal[kFollowing] || signal[kAborted] || !signal[kSourceSignals]?.size) {
        return;
      }
      const resultSignalWeakRef = getWeakRef(signal);
      const sourceSignals = signal[kSourceSignals];
      dependantSignalsCleanupRegistry.register(signal, {
        sourceSignals,
        dependantSignalRef: resultSignalWeakRef
      });
      for (const sourceSignalWeakRef of sourceSignals) {
        const sourceSignal = sourceSignalWeakRef.deref();
        if (sourceSignal === undefined) {
          sourceSignals.delete(sourceSignalWeakRef);
          continue;
        }
        if (sourceSignal[kAborted]) {
          abortSignal(signal, sourceSignal[kReason]);
          return;
        }
        let dependantSignals = sourceSignal[kDependantSignals];
        if (dependantSignals === undefined) {
          dependantSignals = sourceSignal[kDependantSignals] = new SafeSet;
          sourceSignalsCleanupRegistry.register(sourceSignal, {
            sourceSignalRef: sourceSignalWeakRef,
            dependantSignals
          });
        }
        dependantSignals.add(resultSignalWeakRef);
      }
      signal[kFollowing] = true;
    }
    function setWeakAbortSignalTimeout(weakRef, delay) {
      const holder = { timeout: undefined };
      holder.timeout = setTimeout(() => {
        holder.timeout = undefined;
        const signal = weakRef.deref();
        if (signal !== undefined) {
          gcPersistentSignals.delete(signal);
          abortSignal(signal, new DOMException("The operation was aborted due to timeout", "TimeoutError"));
        }
      }, delay);
      holder.timeout.unref();
      return holder;
    }
    function createDefaultAbortReason() {
      if (!isErrorStackTraceLimitWritable()) {
        return new DOMException("This operation was aborted", "AbortError");
      }
      const limit = Error.stackTraceLimit;
      Error.stackTraceLimit = 0;
      const reason = new DOMException("This operation was aborted", "AbortError");
      Error.stackTraceLimit = limit;
      return reason;
    }

    class AbortSignal extends EventTarget {
      #brand;
      static {
        converters.AbortSignal = createInterfaceConverter("AbortSignal", (value) => typeof value === "object" && value !== null && #brand in value);
      }
      constructor(dontThrowSymbol = undefined, aborted = false, reason = undefined, transferable = false, composite = false) {
        if (dontThrowSymbol !== kDontThrowSymbol) {
          throw new ERR_ILLEGAL_CONSTRUCTOR;
        }
        super();
        this[kMaxEventTargetListeners] = 0;
        this[kAborted] = aborted;
        this[kReason] = reason;
        this[kComposite] = composite;
        this[kWeakRef] = undefined;
        this[kDependantSignals] = undefined;
        if (composite) {
          this[kTimeout] = false;
          this[kFollowing] = false;
          this[kSourceSignals] = undefined;
        }
        if (transferable) {
          markTransferMode(this, false, true);
        }
      }
      get aborted() {
        validateThisAbortSignal(this);
        refreshCompositeSignal(this);
        return !!this[kAborted];
      }
      get reason() {
        validateThisAbortSignal(this);
        refreshCompositeSignal(this);
        return this[kReason];
      }
      throwIfAborted() {
        validateThisAbortSignal(this);
        refreshCompositeSignal(this);
        if (this[kAborted]) {
          throw this[kReason];
        }
      }
      [customInspectSymbol](depth, options) {
        return customInspect(this, {
          aborted: this.aborted
        }, depth, options);
      }
      static abort(reason = createDefaultAbortReason()) {
        return new AbortSignal(kDontThrowSymbol, true, reason);
      }
      static timeout(delay) {
        validateUint32(delay, "delay", false);
        const signal = new AbortSignal(kDontThrowSymbol);
        signal[kTimeout] = true;
        clearTimeoutRegistry.register(signal, setWeakAbortSignalTimeout(getWeakRef(signal), delay));
        return signal;
      }
      static any(signals) {
        const signalsArray = converters["sequence<AbortSignal>"](signals, { __proto__: null, context: "signals" });
        const resultSignal = new AbortSignal(kDontThrowSymbol, false, undefined, false, true);
        if (!signalsArray.length) {
          return resultSignal;
        }
        resultSignal[kSourceSignals] = new SafeSet;
        let hasTimeoutSignals = false;
        for (let i = 0;i < signalsArray.length; i++) {
          const signal = signalsArray[i];
          if (signal[kTimeout]) {
            hasTimeoutSignals = true;
            gcPersistentSignals.add(signal);
          }
          refreshCompositeSignal(signal);
          if (signal[kAborted]) {
            abortSignal(resultSignal, signal[kReason]);
            return resultSignal;
          }
          if (!signal[kComposite]) {
            resultSignal[kSourceSignals].add(getWeakRef(signal));
          } else if (!signal[kSourceSignals]) {
            continue;
          } else {
            for (const sourceSignalWeakRef of signal[kSourceSignals]) {
              const sourceSignal = sourceSignalWeakRef.deref();
              if (!sourceSignal) {
                continue;
              }
              assert(!sourceSignal[kComposite]);
              if (sourceSignal[kAborted]) {
                abortSignal(resultSignal, sourceSignal[kReason]);
                return resultSignal;
              }
              if (resultSignal[kSourceSignals].has(sourceSignalWeakRef)) {
                continue;
              }
              resultSignal[kSourceSignals].add(sourceSignalWeakRef);
            }
          }
        }
        if (hasTimeoutSignals && resultSignal[kSourceSignals].size > 0) {
          resultSignal[kTimeout] = true;
        }
        followCompositeSignal(resultSignal);
        return resultSignal;
      }
      [kNewListener](size, type, listener, once, capture, passive, weak) {
        FunctionPrototypeCall(eventTargetNewListener, this, size, type, listener, once, capture, passive, weak);
        if (this[kComposite] && type === "abort" && !this.aborted && size === 1) {
          followCompositeSignal(this);
        }
        const isTimeoutOrNonEmptyCompositeSignal = this[kTimeout] || this[kComposite] && this[kSourceSignals]?.size;
        if (isTimeoutOrNonEmptyCompositeSignal && type === "abort" && !this.aborted && !weak && size === 1) {
          gcPersistentSignals.add(this);
        }
      }
      [kRemoveListener](size, type, listener, capture) {
        FunctionPrototypeCall(eventTargetRemoveListener, this, size, type, listener, capture);
        const isTimeoutOrNonEmptyCompositeSignal = this[kTimeout] || this[kComposite] && this[kSourceSignals]?.size;
        if (isTimeoutOrNonEmptyCompositeSignal && type === "abort" && size === 0) {
          gcPersistentSignals.delete(this);
        }
      }
      [kTransfer]() {
        validateThisAbortSignal(this);
        const aborted = this.aborted;
        if (aborted) {
          const reason = this.reason;
          return {
            data: { aborted, reason },
            deserializeInfo: "internal/abort_controller:ClonedAbortSignal"
          };
        }
        const { port1, port2 } = this[kCloneData];
        this[kCloneData] = undefined;
        this.addEventListener("abort", () => {
          port1.postMessage(this.reason);
          port1.close();
        }, { once: true });
        return {
          data: { port: port2 },
          deserializeInfo: "internal/abort_controller:ClonedAbortSignal"
        };
      }
      [kTransferList]() {
        if (!this.aborted) {
          const { port1, port2 } = lazyMessageChannel();
          port1.unref();
          port2.unref();
          this[kCloneData] = {
            port1,
            port2
          };
          return [port2];
        }
        return [];
      }
      [kDeserialize]({ aborted, reason, port }) {
        if (aborted) {
          this[kAborted] = aborted;
          this[kReason] = reason;
          return;
        }
        port.onmessage = ({ data }) => {
          abortSignal(this, data);
          port.close();
          port.onmessage = undefined;
        };
        port.unref();
      }
    }
    converters["sequence<AbortSignal>"] = createSequenceConverter(converters.AbortSignal);
    function ClonedAbortSignal() {
      return new AbortSignal(kDontThrowSymbol, false, undefined, true);
    }
    ClonedAbortSignal.prototype[kDeserialize] = () => {};
    ObjectDefineProperties(AbortSignal.prototype, {
      aborted: kEnumerableProperty
    });
    ObjectDefineProperty(AbortSignal.prototype, SymbolToStringTag, {
      __proto__: null,
      writable: false,
      enumerable: false,
      configurable: true,
      value: "AbortSignal"
    });
    defineEventHandler(AbortSignal.prototype, "abort");
    function abortSignal(signal, reason) {
      if (signal[kAborted])
        return;
      signal[kAborted] = true;
      signal[kReason] = reason;
      let dependentSignalsToAbort;
      const dependantSignals = signal[kDependantSignals];
      if (dependantSignals !== undefined && dependantSignals.size > 0) {
        dependentSignalsToAbort = ObjectSetPrototypeOf([], null);
        dependantSignals.forEach((s) => {
          const dependentSignal = s.deref();
          if (dependentSignal && !dependentSignal[kAborted]) {
            dependentSignal[kReason] = reason;
            dependentSignal[kAborted] = true;
            ArrayPrototypePush(dependentSignalsToAbort, dependentSignal);
          }
        });
      }
      runAbort(signal);
      if (dependentSignalsToAbort !== undefined) {
        for (let i = 0;i < dependentSignalsToAbort.length; i++) {
          const dependentSignal = dependentSignalsToAbort[i];
          runAbort(dependentSignal);
          gcPersistentSignals.delete(dependentSignal);
        }
      }
      gcPersistentSignals.delete(signal);
      if (signal[kComposite] && signal[kSourceSignals]) {
        signal[kSourceSignals].forEach((sourceWeakRef) => {
          const sourceSignal = sourceWeakRef.deref();
          if (sourceSignal) {
            gcPersistentSignals.delete(sourceSignal);
          }
        });
      }
    }
    function runAbort(signal) {
      const root = signal[kEvents]?.get("abort");
      if (root === undefined || root.next === undefined) {
        return;
      }
      const event = new Event("abort", kTrustedEventInit);
      signal.dispatchEvent(event);
    }

    class AbortController {
      #signal;
      get signal() {
        this.#signal ??= new AbortSignal(kDontThrowSymbol);
        return this.#signal;
      }
      abort(reason = createDefaultAbortReason()) {
        abortSignal(this.#signal ??= new AbortSignal(kDontThrowSymbol), reason);
      }
      [customInspectSymbol](depth, options) {
        return customInspect(this, {
          signal: this.signal
        }, depth, options);
      }
      static [kMakeTransferable]() {
        const controller = new AbortController;
        controller.#signal = new AbortSignal(kDontThrowSymbol, false, undefined, true);
        return controller;
      }
    }
    function transferableAbortSignal(signal) {
      if (signal?.[kAborted] === undefined)
        throw new ERR_INVALID_ARG_TYPE("signal", "AbortSignal", signal);
      markTransferMode(signal, false, true);
      return signal;
    }
    function transferableAbortController() {
      return AbortController[kMakeTransferable]();
    }
    async function aborted(signal, resource) {
      converters.AbortSignal(signal, { __proto__: null, context: "signal" });
      validateObject(resource, "resource", kValidateObjectAllowObjects);
      if (signal.aborted)
        return PromiseResolve();
      const abortPromise = PromiseWithResolvers();
      const opts = { __proto__: null, [kWeakHandler]: resource, once: true, [kResistStopPropagation]: true };
      signal.addEventListener("abort", abortPromise.resolve, opts);
      return abortPromise.promise;
    }
    ObjectDefineProperties(AbortController.prototype, {
      signal: kEnumerableProperty,
      abort: kEnumerableProperty
    });
    ObjectDefineProperty(AbortController.prototype, SymbolToStringTag, {
      __proto__: null,
      writable: false,
      enumerable: false,
      configurable: true,
      value: "AbortController"
    });
    module.exports = {
      AbortController,
      AbortSignal,
      ClonedAbortSignal,
      abortSignal,
      aborted,
      transferableAbortSignal,
      transferableAbortController
    };
  })(require_primordials_web(), require_internal_binding(), require_process());
});

// webstreams/bundle/shims/async_context_frame.js
var require_async_context_frame = __commonJS(function(exports, module) {
  class InactiveAsyncContextFrame extends Map {
    static get enabled() {
      return false;
    }
    static current() {}
    static set(frame) {}
    static exchange(frame) {}
    static disable(store) {}
  }
  module.exports = InactiveAsyncContextFrame;
});

// webstreams/bundle/shims/async_hooks.js
var require_async_hooks2 = __commonJS(function(exports, module) {
  var no = () => false;
  module.exports = {
    enabledHooksExist: no,
    initHooksExist: no,
    afterHooksExist: no,
    destroyHooksExist: no,
    promiseResolveHooksExist: no,
    newAsyncId: () => 0,
    getDefaultTriggerAsyncId: () => 0,
    executionAsyncId: () => 0,
    triggerAsyncId: () => 0,
    emitInit() {},
    emitBefore() {},
    emitAfter() {},
    emitDestroy() {},
    defaultTriggerAsyncIdScope: (id, fn, ...args) => fn(...args),
    symbols: {
      async_id_symbol: /* @__PURE__ */ Symbol("async_id_symbol"),
      trigger_async_id_symbol: /* @__PURE__ */ Symbol("trigger_async_id_symbol"),
      owner_symbol: /* @__PURE__ */ Symbol("owner_symbol")
    }
  };
});

// node/lib/internal/streams/utils.js
var require_utils = __commonJS(function(exports, module) {
  (function(primordials, internalBinding, process) {
    "use strict";
    const {
      Symbol: Symbol2,
      SymbolAsyncIterator,
      SymbolFor,
      SymbolIterator
    } = primordials;
    const kIsDestroyed = SymbolFor("nodejs.stream.destroyed");
    const kIsErrored = SymbolFor("nodejs.stream.errored");
    const kIsReadable = SymbolFor("nodejs.stream.readable");
    const kIsWritable = SymbolFor("nodejs.stream.writable");
    const kIsDisturbed = SymbolFor("nodejs.stream.disturbed");
    const kOnConstructed = Symbol2("kOnConstructed");
    const kIsClosedPromise = SymbolFor("nodejs.webstream.isClosedPromise");
    const kControllerErrorFunction = SymbolFor("nodejs.webstream.controllerErrorFunction");
    const kState = Symbol2("kState");
    const kObjectMode = 1 << 0;
    const kErrorEmitted = 1 << 1;
    const kAutoDestroy = 1 << 2;
    const kEmitClose = 1 << 3;
    const kDestroyed = 1 << 4;
    const kClosed = 1 << 5;
    const kCloseEmitted = 1 << 6;
    const kErrored = 1 << 7;
    const kConstructed = 1 << 8;
    function isReadableNodeStream(obj, strict = false) {
      return !!(obj && typeof obj.pipe === "function" && typeof obj.on === "function" && (!strict || typeof obj.pause === "function" && typeof obj.resume === "function") && (!obj._writableState || obj._readableState?.readable !== false) && (!obj._writableState || obj._readableState));
    }
    function isWritableNodeStream(obj) {
      return !!(obj && typeof obj.write === "function" && typeof obj.on === "function" && (!obj._readableState || obj._writableState?.writable !== false));
    }
    function isDuplexNodeStream(obj) {
      return !!(obj && (typeof obj.pipe === "function" && obj._readableState) && typeof obj.on === "function" && typeof obj.write === "function");
    }
    function isNodeStream(obj) {
      return obj && (obj._readableState || obj._writableState || typeof obj.write === "function" && typeof obj.on === "function" || typeof obj.pipe === "function" && typeof obj.on === "function");
    }
    function isReadableStream(obj) {
      return !!(obj && !isNodeStream(obj) && typeof obj.pipeThrough === "function" && typeof obj.getReader === "function" && typeof obj.cancel === "function");
    }
    function isWritableStream(obj) {
      return !!(obj && !isNodeStream(obj) && typeof obj.getWriter === "function" && typeof obj.abort === "function");
    }
    function isTransformStream(obj) {
      return !!(obj && !isNodeStream(obj) && typeof obj.readable === "object" && typeof obj.writable === "object");
    }
    function isWebStream(obj) {
      return isReadableStream(obj) || isWritableStream(obj) || isTransformStream(obj);
    }
    function isIterable(obj, isAsync) {
      if (obj == null)
        return false;
      if (isAsync === true)
        return typeof obj[SymbolAsyncIterator] === "function";
      if (isAsync === false)
        return typeof obj[SymbolIterator] === "function";
      return typeof obj[SymbolAsyncIterator] === "function" || typeof obj[SymbolIterator] === "function";
    }
    function isDestroyed(stream) {
      if (!isNodeStream(stream))
        return null;
      const wState = stream._writableState;
      const rState = stream._readableState;
      const state = wState || rState;
      return !!(stream.destroyed || stream[kIsDestroyed] || state?.destroyed);
    }
    function isWritableEnded(stream) {
      if (!isWritableNodeStream(stream))
        return null;
      if (stream.writableEnded === true)
        return true;
      const wState = stream._writableState;
      if (wState?.errored)
        return false;
      if (typeof wState?.ended !== "boolean")
        return null;
      return wState.ended;
    }
    function isWritableFinished(stream, strict) {
      if (!isWritableNodeStream(stream))
        return null;
      if (stream.writableFinished === true)
        return true;
      const wState = stream._writableState;
      if (wState?.errored)
        return false;
      if (typeof wState?.finished !== "boolean")
        return null;
      return !!(wState.finished || strict === false && wState.ended === true && wState.length === 0);
    }
    function isReadableEnded(stream) {
      if (!isReadableNodeStream(stream))
        return null;
      if (stream.readableEnded === true)
        return true;
      const rState = stream._readableState;
      if (!rState || rState.errored)
        return false;
      if (typeof rState?.ended !== "boolean")
        return null;
      return rState.ended;
    }
    function isReadableFinished(stream, strict) {
      if (!isReadableNodeStream(stream))
        return null;
      const rState = stream._readableState;
      if (rState?.errored)
        return false;
      if (typeof rState?.endEmitted !== "boolean")
        return null;
      return !!(rState.endEmitted || strict === false && rState.ended === true && rState.length === 0);
    }
    function isReadable(stream) {
      if (stream && stream[kIsReadable] != null)
        return stream[kIsReadable];
      if (typeof stream?.readable !== "boolean")
        return null;
      if (isDestroyed(stream))
        return false;
      return isReadableNodeStream(stream) && stream.readable && !isReadableFinished(stream);
    }
    function isWritable(stream) {
      if (stream && stream[kIsWritable] != null)
        return stream[kIsWritable];
      if (typeof stream?.writable !== "boolean")
        return null;
      if (isDestroyed(stream))
        return false;
      return isWritableNodeStream(stream) && stream.writable && !isWritableEnded(stream);
    }
    function isFinished(stream, opts) {
      if (!isNodeStream(stream)) {
        return null;
      }
      if (isDestroyed(stream)) {
        return true;
      }
      if (opts?.readable !== false && isReadable(stream)) {
        return false;
      }
      if (opts?.writable !== false && isWritable(stream)) {
        return false;
      }
      return true;
    }
    function isWritableErrored(stream) {
      if (!isNodeStream(stream)) {
        return null;
      }
      if (stream.writableErrored) {
        return stream.writableErrored;
      }
      return stream._writableState?.errored ?? null;
    }
    function isReadableErrored(stream) {
      if (!isNodeStream(stream)) {
        return null;
      }
      if (stream.readableErrored) {
        return stream.readableErrored;
      }
      return stream._readableState?.errored ?? null;
    }
    function isClosed(stream) {
      if (!isNodeStream(stream)) {
        return null;
      }
      if (typeof stream.closed === "boolean") {
        return stream.closed;
      }
      const wState = stream._writableState;
      const rState = stream._readableState;
      if (typeof wState?.closed === "boolean" || typeof rState?.closed === "boolean") {
        return wState?.closed || rState?.closed;
      }
      if (typeof stream._closed === "boolean" && isOutgoingMessage(stream)) {
        return stream._closed;
      }
      return null;
    }
    function isOutgoingMessage(stream) {
      return typeof stream._closed === "boolean" && typeof stream._defaultKeepAlive === "boolean" && typeof stream._removedConnection === "boolean" && typeof stream._removedContLen === "boolean";
    }
    function isServerResponse(stream) {
      return typeof stream._sent100 === "boolean" && isOutgoingMessage(stream);
    }
    function isServerRequest(stream) {
      return typeof stream._consuming === "boolean" && typeof stream._dumped === "boolean" && stream.req?.upgradeOrConnect === undefined;
    }
    function willEmitClose(stream) {
      if (!isNodeStream(stream))
        return null;
      const wState = stream._writableState;
      const rState = stream._readableState;
      const state = wState || rState;
      return !state && isServerResponse(stream) || !!(state?.autoDestroy && state.emitClose && state.closed === false);
    }
    function isDisturbed(stream) {
      return !!(stream && (stream[kIsDisturbed] ?? (stream.readableDidRead || stream.readableAborted)));
    }
    function isErrored(stream) {
      return !!(stream && (stream[kIsErrored] ?? stream.readableErrored ?? stream.writableErrored ?? stream._readableState?.errorEmitted ?? stream._writableState?.errorEmitted ?? stream._readableState?.errored ?? stream._writableState?.errored));
    }
    module.exports = {
      kOnConstructed,
      isDestroyed,
      kIsDestroyed,
      isDisturbed,
      kIsDisturbed,
      isErrored,
      kIsErrored,
      isReadable,
      kIsReadable,
      kIsClosedPromise,
      kControllerErrorFunction,
      kIsWritable,
      isClosed,
      isDuplexNodeStream,
      isFinished,
      isIterable,
      isReadableNodeStream,
      isReadableStream,
      isReadableEnded,
      isReadableFinished,
      isReadableErrored,
      isNodeStream,
      isWebStream,
      isWritable,
      isWritableNodeStream,
      isWritableStream,
      isWritableEnded,
      isWritableFinished,
      isWritableErrored,
      isServerRequest,
      isServerResponse,
      willEmitClose,
      isTransformStream,
      kState,
      kObjectMode,
      kErrorEmitted,
      kAutoDestroy,
      kEmitClose,
      kDestroyed,
      kClosed,
      kCloseEmitted,
      kErrored,
      kConstructed
    };
  })(require_primordials_web(), require_internal_binding(), require_process());
});

// node/lib/internal/webstreams/writablestream.js
var require_writablestream = __commonJS(function(exports, module) {
  (function(primordials, internalBinding, process) {
    "use strict";
    const {
      FunctionPrototypeBind,
      FunctionPrototypeCall,
      ObjectDefineProperties,
      ObjectSetPrototypeOf,
      Promise: Promise2,
      PromisePrototypeThen,
      PromiseReject,
      PromiseResolve,
      PromiseWithResolvers,
      Symbol: Symbol2,
      SymbolToStringTag
    } = primordials;
    const {
      codes: {
        ERR_ILLEGAL_CONSTRUCTOR,
        ERR_INVALID_ARG_TYPE,
        ERR_INVALID_ARG_VALUE,
        ERR_INVALID_STATE,
        ERR_INVALID_THIS
      }
    } = require_errors();
    const {
      DOMException
    } = internalBinding("messaging");
    const {
      customInspectSymbol: kInspect,
      kEmptyObject,
      kEnumerableProperty,
      SideEffectFreeRegExpPrototypeSymbolReplace
    } = require_util();
    const {
      validateFunction,
      validateObject,
      kValidateObjectAllowObjects,
      kValidateObjectAllowObjectsAndNull
    } = require_validators();
    const {
      MessageChannel
    } = require_io();
    const {
      kDeserialize,
      kTransfer,
      kTransferList,
      markTransferMode
    } = require_js_transferable();
    const {
      Queue,
      createRawCallback2Params,
      customInspect,
      defaultSizeAlgorithm,
      dequeueValue,
      enqueueValueWithSize,
      extractHighWaterMark,
      extractSizeAlgorithm,
      getNonWritablePropertyDescriptor,
      isBrandCheck,
      isPromisePending,
      kDeferredStart,
      kEmptyQueue,
      kState,
      kType,
      lazyTransfer,
      nonOpCallback,
      peekQueueValue,
      promiseCall1Param,
      promiseCallNoParams,
      rejectedHandledRecord,
      resetQueue,
      resolvedRecord,
      setPromiseHandled,
      thenAlgorithmResult
    } = require_util3();
    const {
      kIsClosedPromise,
      kIsErrored,
      kIsWritable,
      kControllerErrorFunction
    } = require_utils();
    const {
      AbortController
    } = require_abort_controller();
    const {
      queueMicrotask
    } = require_task_queues();
    const assert = require_assert();
    const kAbort = Symbol2("kAbort");
    const kCloseSentinel = Symbol2("kCloseSentinel");
    const kError = Symbol2("kError");
    const kSkipThrow = Symbol2("kSkipThrow");
    const kNilRequest = ObjectSetPrototypeOf({
      promise: undefined,
      resolve: undefined,
      reject: undefined
    }, null);
    const kNilPendingAbortRequest = ObjectSetPrototypeOf({
      abort: kNilRequest,
      reason: undefined,
      wasAlreadyErroring: false
    }, null);
    let releasedError;
    function lazyWritableReleasedError() {
      if (releasedError) {
        return releasedError;
      }
      const userModuleRegExp = /^ {4}at (?:[^/\\(]+ \()(?!node:(.+):\d+:\d+\)$).*/gm;
      releasedError = new ERR_INVALID_STATE.TypeError("Writer has been released");
      releasedError.stack = SideEffectFreeRegExpPrototypeSymbolReplace(userModuleRegExp, releasedError.stack, "");
      return releasedError;
    }

    class WritableStream {
      [kType] = "WritableStream";
      constructor(sink = kEmptyObject, strategy = kEmptyObject) {
        markTransferMode(this, false, true);
        if (sink === kSkipThrow) {
          this[kState] = createWritableStreamState();
          return;
        }
        validateObject(sink, "sink", kValidateObjectAllowObjects);
        validateObject(strategy, "strategy", kValidateObjectAllowObjectsAndNull);
        const type = sink?.type;
        if (type !== undefined)
          throw new ERR_INVALID_ARG_VALUE.RangeError("type", type);
        this[kState] = createWritableStreamState();
        const size = extractSizeAlgorithm(strategy?.size);
        const highWaterMark = extractHighWaterMark(strategy?.highWaterMark, 1);
        setupWritableStreamDefaultControllerFromSink(this, sink, highWaterMark, size);
      }
      get [kIsErrored]() {
        return this[kState].state === "errored";
      }
      get [kIsWritable]() {
        return this[kState].state === "writable";
      }
      [kControllerErrorFunction](error) {
        this[kState].controller.error(error);
      }
      get [kIsClosedPromise]() {
        let cache = this[kState].closedPromise;
        if (cache === undefined) {
          switch (this[kState].state) {
            case "writable":
            case "erroring":
              cache = PromiseWithResolvers();
              break;
            case "closed":
              cache = resolvedRecord();
              break;
            default:
              cache = rejectedHandledRecord(this[kState].storedError);
          }
          this[kState].closedPromise = cache;
        }
        return cache;
      }
      get locked() {
        if (!isWritableStream(this))
          throw new ERR_INVALID_THIS("WritableStream");
        return isWritableStreamLocked(this);
      }
      abort(reason = undefined) {
        if (!isWritableStream(this))
          return PromiseReject(new ERR_INVALID_THIS("WritableStream"));
        if (isWritableStreamLocked(this)) {
          return PromiseReject(new ERR_INVALID_STATE.TypeError("WritableStream is locked"));
        }
        return writableStreamAbort(this, reason);
      }
      close() {
        if (!isWritableStream(this))
          return PromiseReject(new ERR_INVALID_THIS("WritableStream"));
        if (isWritableStreamLocked(this)) {
          return PromiseReject(new ERR_INVALID_STATE.TypeError("WritableStream is locked"));
        }
        if (writableStreamCloseQueuedOrInFlight(this)) {
          return PromiseReject(new ERR_INVALID_STATE.TypeError("Failure closing WritableStream"));
        }
        return writableStreamClose(this);
      }
      getWriter() {
        if (!isWritableStream(this))
          throw new ERR_INVALID_THIS("WritableStream");
        return new WritableStreamDefaultWriter(this);
      }
      [kInspect](depth, options) {
        return customInspect(depth, options, this[kType], {
          locked: this.locked,
          state: this[kState].state
        });
      }
      [kTransfer]() {
        if (!isWritableStream(this))
          throw new ERR_INVALID_THIS("WritableStream");
        const transfer = writableStreamTransferState(this);
        if (this.locked) {
          transfer.port1?.close();
          transfer.port1 = undefined;
          transfer.port2 = undefined;
          throw new DOMException("Cannot transfer a locked WritableStream", "DataCloneError");
        }
        const {
          readable,
          promise
        } = lazyTransfer().newCrossRealmReadableStream(this, transfer.port1);
        transfer.readable = readable;
        transfer.promise = promise;
        return {
          data: { port: transfer.port2 },
          deserializeInfo: "internal/webstreams/writablestream:TransferredWritableStream"
        };
      }
      [kTransferList]() {
        const { port1, port2 } = new MessageChannel;
        const transfer = writableStreamTransferState(this);
        transfer.port1 = port1;
        transfer.port2 = port2;
        return [port2];
      }
      [kDeserialize]({ port }) {
        const transfer = lazyTransfer();
        setupWritableStreamDefaultControllerFromSink(this, new transfer.CrossRealmTransformWritableSink(port, true), 1, defaultSizeAlgorithm);
      }
    }
    ObjectDefineProperties(WritableStream.prototype, {
      locked: kEnumerableProperty,
      abort: kEnumerableProperty,
      close: kEnumerableProperty,
      getWriter: kEnumerableProperty,
      [SymbolToStringTag]: getNonWritablePropertyDescriptor(WritableStream.name)
    });
    function TransferredWritableStream() {
      return new WritableStream(kSkipThrow);
    }
    TransferredWritableStream.prototype[kDeserialize] = () => {};

    class WritableStreamDefaultWriter {
      [kType] = "WritableStreamDefaultWriter";
      constructor(stream) {
        if (!isWritableStream(stream))
          throw new ERR_INVALID_ARG_TYPE("stream", "WritableStream", stream);
        this[kState] = {
          stream: undefined,
          close: undefined,
          ready: undefined
        };
        setupWritableStreamDefaultWriter(this, stream);
      }
      get closed() {
        if (!isWritableStreamDefaultWriter(this))
          return PromiseReject(new ERR_INVALID_THIS("WritableStreamDefaultWriter"));
        return writerClosedPromise(this).promise;
      }
      get desiredSize() {
        if (!isWritableStreamDefaultWriter(this))
          throw new ERR_INVALID_THIS("WritableStreamDefaultWriter");
        if (this[kState].stream === undefined) {
          throw new ERR_INVALID_STATE.TypeError("Writer is not bound to a WritableStream");
        }
        return writableStreamDefaultWriterGetDesiredSize(this);
      }
      get ready() {
        if (!isWritableStreamDefaultWriter(this))
          return PromiseReject(new ERR_INVALID_THIS("WritableStreamDefaultWriter"));
        return writerReadyPromise(this).promise;
      }
      abort(reason = undefined) {
        if (!isWritableStreamDefaultWriter(this))
          return PromiseReject(new ERR_INVALID_THIS("WritableStreamDefaultWriter"));
        if (this[kState].stream === undefined) {
          return PromiseReject(new ERR_INVALID_STATE.TypeError("Writer is not bound to a WritableStream"));
        }
        return writableStreamDefaultWriterAbort(this, reason);
      }
      close() {
        if (!isWritableStreamDefaultWriter(this))
          return PromiseReject(new ERR_INVALID_THIS("WritableStreamDefaultWriter"));
        const {
          stream
        } = this[kState];
        if (stream === undefined) {
          return PromiseReject(new ERR_INVALID_STATE.TypeError("Writer is not bound to a WritableStream"));
        }
        if (writableStreamCloseQueuedOrInFlight(stream)) {
          return PromiseReject(new ERR_INVALID_STATE.TypeError("Failure to close WritableStream"));
        }
        return writableStreamDefaultWriterClose(this);
      }
      releaseLock() {
        if (!isWritableStreamDefaultWriter(this))
          throw new ERR_INVALID_THIS("WritableStreamDefaultWriter");
        const {
          stream
        } = this[kState];
        if (stream === undefined)
          return;
        assert(stream[kState].writer !== undefined);
        writableStreamDefaultWriterRelease(this);
      }
      write(chunk = undefined) {
        if (!isWritableStreamDefaultWriter(this))
          return PromiseReject(new ERR_INVALID_THIS("WritableStreamDefaultWriter"));
        if (this[kState].stream === undefined) {
          return PromiseReject(new ERR_INVALID_STATE.TypeError("Writer is not bound to a WritableStream"));
        }
        return writableStreamDefaultWriterWrite(this, chunk);
      }
      [kInspect](depth, options) {
        return customInspect(depth, options, this[kType], {
          stream: this[kState].stream,
          close: writerClosedPromise(this).promise,
          ready: writerReadyPromise(this).promise,
          desiredSize: this.desiredSize
        });
      }
    }
    ObjectDefineProperties(WritableStreamDefaultWriter.prototype, {
      closed: kEnumerableProperty,
      ready: kEnumerableProperty,
      desiredSize: kEnumerableProperty,
      abort: kEnumerableProperty,
      close: kEnumerableProperty,
      releaseLock: kEnumerableProperty,
      write: kEnumerableProperty,
      [SymbolToStringTag]: getNonWritablePropertyDescriptor(WritableStreamDefaultWriter.name)
    });

    class WritableStreamDefaultController {
      [kType] = "WritableStreamDefaultController";
      [kState];
      constructor(skipThrowSymbol = undefined) {
        if (skipThrowSymbol !== kSkipThrow) {
          throw new ERR_ILLEGAL_CONSTRUCTOR;
        }
      }
      [kAbort](reason) {
        const { abortAlgorithm, underlyingSink } = this[kState];
        const result = underlyingSink === undefined ? abortAlgorithm(reason, this) : promiseCall1Param(abortAlgorithm, underlyingSink, reason);
        writableStreamDefaultControllerClearAlgorithms(this);
        return result;
      }
      [kError]() {
        resetQueue(this);
      }
      get signal() {
        if (!isWritableStreamDefaultController(this))
          throw new ERR_INVALID_THIS("WritableStreamDefaultController");
        return this[kState].abortController.signal;
      }
      error(error = undefined) {
        if (!isWritableStreamDefaultController(this))
          throw new ERR_INVALID_THIS("WritableStreamDefaultController");
        if (this[kState].stream[kState].state !== "writable")
          return;
        writableStreamDefaultControllerError(this, error);
      }
      [kInspect](depth, options) {
        return customInspect(depth, options, this[kType], {
          stream: this[kState].stream
        });
      }
    }
    ObjectDefineProperties(WritableStreamDefaultController.prototype, {
      signal: kEnumerableProperty,
      error: kEnumerableProperty,
      [SymbolToStringTag]: getNonWritablePropertyDescriptor(WritableStreamDefaultController.name)
    });
    function createWritableStream(start, write, close, abort, highWaterMark = 1, size = defaultSizeAlgorithm) {
      const stream = new WritableStream(kSkipThrow);
      setupWritableStreamDefaultController(stream, new WritableStreamDefaultController(kSkipThrow), start, write, close, abort, highWaterMark, size, undefined);
      return stream;
    }
    const isWritableStream = isBrandCheck("WritableStream");
    const isWritableStreamDefaultWriter = isBrandCheck("WritableStreamDefaultWriter");
    const isWritableStreamDefaultController = isBrandCheck("WritableStreamDefaultController");

    class WritableStreamTransferState {
      readable = undefined;
      port1 = undefined;
      port2 = undefined;
      promise = undefined;
    }
    ObjectSetPrototypeOf(WritableStreamTransferState.prototype, null);

    class WritableStreamState {
      closedPromise = undefined;
      closeRequest = kNilRequest;
      closeQueuedOrInFlight = false;
      inFlightWriteRequest = kNilRequest;
      inFlightCloseRequest = kNilRequest;
      pendingAbortRequest = kNilPendingAbortRequest;
      backpressure = false;
      controller = undefined;
      state = "writable";
      storedError = undefined;
      writeRequests = kEmptyQueue;
      writer = undefined;
      transfer = undefined;
    }
    ObjectSetPrototypeOf(WritableStreamState.prototype, null);
    function writableStreamTransferState(stream) {
      return stream[kState].transfer ??= new WritableStreamTransferState;
    }
    function createWritableStreamState() {
      return new WritableStreamState;
    }
    function isWritableStreamLocked(stream) {
      return stream[kState].writer !== undefined;
    }
    function setupWritableStreamDefaultWriter(writer, stream) {
      if (isWritableStreamLocked(stream))
        throw new ERR_INVALID_STATE.TypeError("WritableStream is locked");
      writer[kState].stream = stream;
      stream[kState].writer = writer;
    }
    function writerClosedPromise(writer) {
      let close = writer[kState].close;
      if (close === undefined) {
        const stream = writer[kState].stream;
        if (stream === undefined) {
          close = rejectedHandledRecord(lazyWritableReleasedError());
        } else {
          switch (stream[kState].state) {
            case "writable":
            case "erroring":
              close = PromiseWithResolvers();
              break;
            case "closed":
              close = resolvedRecord();
              break;
            default:
              close = rejectedHandledRecord(stream[kState].storedError);
          }
        }
        writer[kState].close = close;
      }
      return close;
    }
    function writerReadyPromise(writer) {
      let ready = writer[kState].ready;
      if (ready === undefined) {
        const stream = writer[kState].stream;
        if (stream === undefined) {
          ready = rejectedHandledRecord(lazyWritableReleasedError());
        } else {
          switch (stream[kState].state) {
            case "writable":
              ready = !writableStreamCloseQueuedOrInFlight(stream) && stream[kState].backpressure ? PromiseWithResolvers() : resolvedRecord();
              break;
            case "closed":
              ready = resolvedRecord();
              break;
            default:
              ready = rejectedHandledRecord(stream[kState].storedError);
          }
        }
        writer[kState].ready = ready;
      }
      return ready;
    }
    function writableStreamAbort(stream, reason) {
      const { controller } = stream[kState];
      let state = stream[kState].state;
      if (state === "closed" || state === "errored")
        return PromiseResolve();
      controller[kState].abortController.abort(reason);
      state = stream[kState].state;
      if (state === "closed" || state === "errored")
        return PromiseResolve();
      if (stream[kState].pendingAbortRequest.abort.promise !== undefined)
        return stream[kState].pendingAbortRequest.abort.promise;
      assert(state === "writable" || state === "erroring");
      let wasAlreadyErroring = false;
      if (state === "erroring") {
        wasAlreadyErroring = true;
        reason = undefined;
      }
      const abort = PromiseWithResolvers();
      stream[kState].pendingAbortRequest = {
        abort,
        reason,
        wasAlreadyErroring
      };
      if (!wasAlreadyErroring)
        writableStreamStartErroring(stream, reason);
      return abort.promise;
    }
    function writableStreamClose(stream) {
      const {
        state,
        writer,
        backpressure,
        controller
      } = stream[kState];
      if (state === "closed" || state === "errored") {
        return PromiseReject(new ERR_INVALID_STATE.TypeError("WritableStream is closed"));
      }
      assert(state === "writable" || state === "erroring");
      assert(!writableStreamCloseQueuedOrInFlight(stream));
      stream[kState].closeRequest = PromiseWithResolvers();
      stream[kState].closeQueuedOrInFlight = true;
      const { promise } = stream[kState].closeRequest;
      if (writer !== undefined && backpressure && state === "writable")
        writer[kState].ready?.resolve();
      writableStreamDefaultControllerClose(controller);
      return promise;
    }
    function writableStreamUpdateBackpressure(controller, streamState) {
      const controllerState = controller[kState];
      const backpressure = controllerState.highWaterMark - controllerState.queueTotalSize <= 0;
      const writer = streamState.writer;
      const changed = streamState.backpressure !== backpressure;
      streamState.backpressure = backpressure;
      if (writer !== undefined && changed) {
        if (backpressure) {
          writer[kState].ready = undefined;
        } else {
          writer[kState].ready?.resolve();
        }
      }
    }
    function writableStreamStartErroring(stream, reason) {
      assert(stream[kState].storedError === undefined);
      assert(stream[kState].state === "writable");
      const {
        controller,
        writer
      } = stream[kState];
      assert(controller !== undefined);
      stream[kState].state = "erroring";
      stream[kState].storedError = reason;
      if (writer !== undefined) {
        writableStreamDefaultWriterEnsureReadyPromiseRejected(writer, reason);
      }
      if (!writableStreamHasOperationMarkedInFlight(stream) && controller[kState].started) {
        writableStreamFinishErroring(stream);
      }
    }
    function writableStreamRejectCloseAndClosedPromiseIfNeeded(stream) {
      assert(stream[kState].state === "errored");
      if (stream[kState].closeRequest.promise !== undefined) {
        assert(stream[kState].inFlightCloseRequest.promise === undefined);
        stream[kState].closeRequest.reject(stream[kState].storedError);
        stream[kState].closeRequest = kNilRequest;
        stream[kState].closeQueuedOrInFlight = false;
      }
      const closedPromiseCache = stream[kState].closedPromise;
      if (closedPromiseCache !== undefined && isPromisePending(closedPromiseCache.promise)) {
        setPromiseHandled(closedPromiseCache.promise);
        closedPromiseCache.reject(stream[kState].storedError);
      }
      const {
        writer
      } = stream[kState];
      if (writer !== undefined) {
        const closeCache = writer[kState].close;
        if (closeCache !== undefined && isPromisePending(closeCache.promise)) {
          setPromiseHandled(closeCache.promise);
          closeCache.reject(stream[kState].storedError);
        }
      }
    }
    function writableStreamMarkFirstWriteRequestInFlight(stream) {
      assert(stream[kState].inFlightWriteRequest.promise === undefined);
      assert(stream[kState].writeRequests.length);
      const writeRequest = stream[kState].writeRequests.shift();
      stream[kState].inFlightWriteRequest = writeRequest;
    }
    function writableStreamMarkCloseRequestInFlight(stream) {
      assert(stream[kState].inFlightWriteRequest.promise === undefined);
      assert(stream[kState].closeRequest.promise !== undefined);
      stream[kState].inFlightCloseRequest = stream[kState].closeRequest;
      stream[kState].closeRequest = kNilRequest;
    }
    function writableStreamHasOperationMarkedInFlight(stream) {
      const {
        inFlightWriteRequest,
        inFlightCloseRequest
      } = stream[kState];
      if (inFlightWriteRequest.promise === undefined && inFlightCloseRequest.promise === undefined) {
        return false;
      }
      return true;
    }
    function writableStreamFinishInFlightWriteWithError(stream, error) {
      assert(stream[kState].inFlightWriteRequest.promise !== undefined);
      stream[kState].inFlightWriteRequest.reject(error);
      stream[kState].inFlightWriteRequest = kNilRequest;
      assert(stream[kState].state === "writable" || stream[kState].state === "erroring");
      writableStreamDealWithRejection(stream, error);
    }
    function writableStreamFinishInFlightWrite(stream) {
      assert(stream[kState].inFlightWriteRequest.promise !== undefined);
      stream[kState].inFlightWriteRequest.resolve();
      stream[kState].inFlightWriteRequest = kNilRequest;
    }
    function writableStreamFinishInFlightCloseWithError(stream, error) {
      assert(stream[kState].inFlightCloseRequest.promise !== undefined);
      stream[kState].inFlightCloseRequest.reject(error);
      stream[kState].inFlightCloseRequest = kNilRequest;
      stream[kState].closeQueuedOrInFlight = false;
      assert(stream[kState].state === "writable" || stream[kState].state === "erroring");
      if (stream[kState].pendingAbortRequest.abort.promise !== undefined) {
        stream[kState].pendingAbortRequest.abort.reject(error);
        stream[kState].pendingAbortRequest = kNilPendingAbortRequest;
      }
      writableStreamDealWithRejection(stream, error);
    }
    function writableStreamFinishInFlightClose(stream) {
      assert(stream[kState].inFlightCloseRequest.promise !== undefined);
      stream[kState].inFlightCloseRequest.resolve();
      stream[kState].inFlightCloseRequest = kNilRequest;
      stream[kState].closeQueuedOrInFlight = false;
      if (stream[kState].state === "erroring") {
        stream[kState].storedError = undefined;
        if (stream[kState].pendingAbortRequest.abort.promise !== undefined) {
          stream[kState].pendingAbortRequest.abort.resolve();
          stream[kState].pendingAbortRequest = kNilPendingAbortRequest;
        }
      }
      stream[kState].state = "closed";
      if (stream[kState].writer !== undefined)
        stream[kState].writer[kState].close?.resolve();
      stream[kState].closedPromise?.resolve();
      assert(stream[kState].pendingAbortRequest.abort.promise === undefined);
      assert(stream[kState].storedError === undefined);
    }
    function writableStreamFinishErroring(stream) {
      assert(stream[kState].state === "erroring");
      assert(!writableStreamHasOperationMarkedInFlight(stream));
      stream[kState].state = "errored";
      stream[kState].controller[kError]();
      const storedError = stream[kState].storedError;
      const writeRequests = stream[kState].writeRequests;
      while (writeRequests.length)
        writeRequests.shift().reject(storedError);
      if (stream[kState].pendingAbortRequest.abort.promise === undefined) {
        writableStreamRejectCloseAndClosedPromiseIfNeeded(stream);
        return;
      }
      const abortRequest = stream[kState].pendingAbortRequest;
      stream[kState].pendingAbortRequest = kNilPendingAbortRequest;
      if (abortRequest.wasAlreadyErroring) {
        abortRequest.abort.reject(storedError);
        writableStreamRejectCloseAndClosedPromiseIfNeeded(stream);
        return;
      }
      stream[kState].closedPromise ??= PromiseWithResolvers();
      const writer = stream[kState].writer;
      if (writer !== undefined)
        writer[kState].close ??= PromiseWithResolvers();
      PromisePrototypeThen(stream[kState].controller[kAbort](abortRequest.reason), () => {
        abortRequest.abort.resolve();
        writableStreamRejectCloseAndClosedPromiseIfNeeded(stream);
      }, (error) => {
        abortRequest.abort.reject(error);
        writableStreamRejectCloseAndClosedPromiseIfNeeded(stream);
      });
    }
    function writableStreamDealWithRejection(stream, error) {
      const {
        state
      } = stream[kState];
      if (state === "writable") {
        writableStreamStartErroring(stream, error);
        return;
      }
      assert(state === "erroring");
      writableStreamFinishErroring(stream);
    }
    function writableStreamCloseQueuedOrInFlight(stream) {
      return stream[kState].closeQueuedOrInFlight;
    }
    function writableStreamAddWriteRequest(stream) {
      assert(isWritableStreamLocked(stream));
      assert(stream[kState].state === "writable");
      const writeRequest = PromiseWithResolvers();
      const streamState = stream[kState];
      let writeRequests = streamState.writeRequests;
      if (writeRequests === kEmptyQueue)
        writeRequests = streamState.writeRequests = new Queue;
      writeRequests.push(writeRequest);
      return writeRequest.promise;
    }
    function writableStreamDefaultWriterWrite(writer, chunk) {
      const writerState = writer[kState];
      const stream = writerState.stream;
      assert(stream !== undefined);
      const streamState = stream[kState];
      const {
        controller
      } = streamState;
      const chunkSize = writableStreamDefaultControllerGetChunkSize(controller, chunk);
      if (stream !== writerState.stream) {
        return PromiseReject(new ERR_INVALID_STATE.TypeError("Mismatched WritableStreams"));
      }
      const {
        state
      } = streamState;
      if (state === "errored")
        return PromiseReject(streamState.storedError);
      if (streamState.closeQueuedOrInFlight || state === "closed") {
        return PromiseReject(new ERR_INVALID_STATE.TypeError("WritableStream is closed"));
      }
      if (state === "erroring")
        return PromiseReject(streamState.storedError);
      assert(state === "writable");
      const promise = writableStreamAddWriteRequest(stream);
      writableStreamDefaultControllerWrite(controller, chunk, chunkSize);
      return promise;
    }
    function writableStreamDefaultWriterIsStarted(writer) {
      const stream = writer[kState].stream;
      return stream === undefined || stream[kState].controller[kState].started;
    }
    function writableStreamDefaultWriterWriteFailure(writer) {
      const streamState = writer[kState].stream[kState];
      const { state } = streamState;
      if (state === "errored" || state === "erroring")
        return streamState.storedError;
      if (streamState.closeQueuedOrInFlight || state === "closed")
        return new ERR_INVALID_STATE.TypeError("WritableStream is closed");
    }
    function writableStreamDefaultWriterWriteWithRequest(writer, chunk, request) {
      const writerState = writer[kState];
      const stream = writerState.stream;
      assert(stream !== undefined);
      const streamState = stream[kState];
      const {
        controller
      } = streamState;
      const chunkSize = writableStreamDefaultControllerGetChunkSize(controller, chunk);
      if (stream !== writerState.stream) {
        request.failed = true;
        request.failure = new ERR_INVALID_STATE.TypeError("Mismatched WritableStreams");
        return;
      }
      const {
        state
      } = streamState;
      if (state === "errored") {
        request.failed = true;
        request.failure = streamState.storedError;
        return;
      }
      if (streamState.closeQueuedOrInFlight || state === "closed") {
        request.failed = true;
        request.failure = new ERR_INVALID_STATE.TypeError("WritableStream is closed");
        return;
      }
      if (state === "erroring") {
        request.failed = true;
        request.failure = streamState.storedError;
        return;
      }
      assert(state === "writable");
      let writeRequests = streamState.writeRequests;
      if (writeRequests === kEmptyQueue)
        writeRequests = streamState.writeRequests = new Queue;
      writeRequests.push(request);
      request.pending++;
      writableStreamDefaultControllerWrite(controller, chunk, chunkSize);
    }
    function writableStreamDefaultWriterRelease(writer) {
      const {
        stream
      } = writer[kState];
      assert(stream !== undefined);
      assert(stream[kState].writer === writer);
      const releasedStateError = lazyWritableReleasedError();
      writableStreamDefaultWriterEnsureReadyPromiseRejected(writer, releasedStateError);
      writableStreamDefaultWriterEnsureClosedPromiseRejected(writer, releasedStateError);
      stream[kState].writer = undefined;
      writer[kState].stream = undefined;
    }
    function writableStreamDefaultWriterGetDesiredSize(writer) {
      const {
        stream
      } = writer[kState];
      switch (stream[kState].state) {
        case "errored":
        case "erroring":
          return null;
        case "closed":
          return 0;
      }
      return writableStreamDefaultControllerGetDesiredSize(stream[kState].controller);
    }
    function writableStreamDefaultWriterEnsureReadyPromiseRejected(writer, error) {
      const ready = writer[kState].ready;
      if (ready !== undefined && isPromisePending(ready.promise)) {
        ready.reject(error);
        setPromiseHandled(ready.promise);
      } else {
        writer[kState].ready = undefined;
      }
    }
    function writableStreamDefaultWriterEnsureClosedPromiseRejected(writer, error) {
      const close = writer[kState].close;
      if (close !== undefined && isPromisePending(close.promise)) {
        close.reject(error);
        setPromiseHandled(close.promise);
      } else {
        writer[kState].close = undefined;
      }
    }
    function writableStreamDefaultWriterCloseWithErrorPropagation(writer) {
      const {
        stream
      } = writer[kState];
      assert(stream !== undefined);
      const {
        state
      } = stream[kState];
      if (writableStreamCloseQueuedOrInFlight(stream) || state === "closed")
        return PromiseResolve();
      if (state === "errored")
        return PromiseReject(stream[kState].storedError);
      assert(state === "writable" || state === "erroring");
      return writableStreamDefaultWriterClose(writer);
    }
    function writableStreamDefaultWriterClose(writer) {
      const {
        stream
      } = writer[kState];
      assert(stream !== undefined);
      return writableStreamClose(stream);
    }
    function writableStreamDefaultWriterAbort(writer, reason) {
      const {
        stream
      } = writer[kState];
      assert(stream !== undefined);
      return writableStreamAbort(stream, reason);
    }
    function writableStreamDefaultControllerWrite(controller, chunk, chunkSize) {
      try {
        enqueueValueWithSize(controller, chunk, chunkSize);
      } catch (error) {
        writableStreamDefaultControllerErrorIfNeeded(controller, error);
        return;
      }
      const {
        stream
      } = controller[kState];
      const streamState = stream[kState];
      if (!streamState.closeQueuedOrInFlight && streamState.state === "writable") {
        writableStreamUpdateBackpressure(controller, streamState);
      }
      writableStreamDefaultControllerAdvanceQueueIfNeeded(controller);
    }
    function writableStreamDefaultControllerProcessWrite(controller, chunk) {
      const {
        stream,
        writeAlgorithm
      } = controller[kState];
      writableStreamMarkFirstWriteRequestInFlight(stream);
      if (controller[kState].writeFulfilled === undefined) {
        controller[kState].writeFulfilled = () => {
          writableStreamFinishInFlightWrite(stream);
          const streamState = stream[kState];
          const {
            state
          } = streamState;
          assert(state === "writable" || state === "erroring");
          dequeueValue(controller);
          if (!streamState.closeQueuedOrInFlight && state === "writable") {
            writableStreamUpdateBackpressure(controller, streamState);
          }
          writableStreamDefaultControllerAdvanceQueueIfNeeded(controller);
        };
        controller[kState].writeRejected = (error) => {
          if (stream[kState].state === "writable")
            writableStreamDefaultControllerClearAlgorithms(controller);
          writableStreamFinishInFlightWriteWithError(stream, error);
        };
      }
      let result;
      try {
        result = writeAlgorithm(chunk, controller);
      } catch (error) {
        result = PromiseReject(error);
      }
      thenAlgorithmResult(result, controller[kState].writeFulfilled, controller[kState].writeRejected);
    }
    function writableStreamDefaultControllerProcessClose(controller) {
      const {
        closeAlgorithm,
        queue,
        stream,
        underlyingSink
      } = controller[kState];
      writableStreamMarkCloseRequestInFlight(stream);
      dequeueValue(controller);
      assert(!queue.length);
      const sinkClosePromise = underlyingSink === undefined ? closeAlgorithm(controller) : promiseCallNoParams(closeAlgorithm, underlyingSink);
      writableStreamDefaultControllerClearAlgorithms(controller);
      PromisePrototypeThen(sinkClosePromise, () => writableStreamFinishInFlightClose(stream), (error) => writableStreamFinishInFlightCloseWithError(stream, error));
    }
    function writableStreamDefaultControllerGetDesiredSize(controller) {
      const {
        highWaterMark,
        queueTotalSize
      } = controller[kState];
      return highWaterMark - queueTotalSize;
    }
    function writableStreamDefaultControllerGetChunkSize(controller, chunk) {
      const {
        stream,
        sizeAlgorithm
      } = controller[kState];
      if (sizeAlgorithm === undefined) {
        assert(stream[kState].state !== "writable" || stream[kState].closeQueuedOrInFlight);
        return 1;
      }
      if (sizeAlgorithm === defaultSizeAlgorithm)
        return 1;
      try {
        return FunctionPrototypeCall(sizeAlgorithm, undefined, chunk);
      } catch (error) {
        writableStreamDefaultControllerErrorIfNeeded(controller, error);
        return 1;
      }
    }
    function writableStreamDefaultControllerErrorIfNeeded(controller, error) {
      const {
        stream
      } = controller[kState];
      if (stream[kState].state === "writable")
        writableStreamDefaultControllerError(controller, error);
    }
    function writableStreamDefaultControllerError(controller, error) {
      const {
        stream
      } = controller[kState];
      assert(stream[kState].state === "writable");
      writableStreamDefaultControllerClearAlgorithms(controller);
      writableStreamStartErroring(stream, error);
    }
    function writableStreamDefaultControllerClose(controller) {
      enqueueValueWithSize(controller, kCloseSentinel, 0);
      writableStreamDefaultControllerAdvanceQueueIfNeeded(controller);
    }
    function writableStreamDefaultControllerClearAlgorithms(controller) {
      controller[kState].writeAlgorithm = undefined;
      controller[kState].closeAlgorithm = undefined;
      controller[kState].abortAlgorithm = undefined;
      controller[kState].sizeAlgorithm = undefined;
      controller[kState].underlyingSink = undefined;
    }
    function writableStreamDefaultControllerAdvanceQueueIfNeeded(controller) {
      const {
        queue,
        started,
        stream
      } = controller[kState];
      if (!started || stream[kState].inFlightWriteRequest.promise !== undefined)
        return;
      if (stream[kState].state === "erroring") {
        writableStreamFinishErroring(stream);
        return;
      }
      if (!queue.length)
        return;
      const value = peekQueueValue(controller);
      if (value === kCloseSentinel)
        writableStreamDefaultControllerProcessClose(controller);
      else
        writableStreamDefaultControllerProcessWrite(controller, value);
    }
    function setupWritableStreamDefaultControllerFromSink(stream, sink, highWaterMark, sizeAlgorithm) {
      const controller = new WritableStreamDefaultController(kSkipThrow);
      const start = sink?.start;
      const write = sink?.write;
      const close = sink?.close;
      const abort = sink?.abort;
      const startAlgorithm = start ? FunctionPrototypeBind(start, sink, controller) : nonOpCallback;
      const writeAlgorithm = write ? createRawCallback2Params("sink.write", write, sink) : nonOpCallback;
      if (close)
        validateFunction(close, "sink.close");
      if (abort)
        validateFunction(abort, "sink.abort");
      setupWritableStreamDefaultController(stream, controller, startAlgorithm, writeAlgorithm, close || nonOpCallback, abort || nonOpCallback, highWaterMark, sizeAlgorithm, sink ?? null);
    }
    function setupWritableStreamDefaultController(stream, controller, startAlgorithm, writeAlgorithm, closeAlgorithm, abortAlgorithm, highWaterMark, sizeAlgorithm, underlyingSink) {
      assert(isWritableStream(stream));
      assert(stream[kState].controller === undefined);
      controller[kState] = {
        abortAlgorithm,
        closeAlgorithm,
        highWaterMark,
        queue: kEmptyQueue,
        queueTotalSize: 0,
        abortController: new AbortController,
        sizeAlgorithm,
        started: false,
        stream,
        transformStream: undefined,
        underlyingSink,
        writeAlgorithm,
        writeFulfilled: undefined,
        writeRejected: undefined
      };
      stream[kState].controller = controller;
      writableStreamUpdateBackpressure(controller, stream[kState]);
      const startResult = startAlgorithm();
      if (startResult === kDeferredStart)
        return;
      const started = () => writableStreamDefaultControllerStarted(controller);
      if (startResult === null || typeof startResult !== "object" && typeof startResult !== "function") {
        queueMicrotask(started);
        return;
      }
      PromisePrototypeThen(new Promise2((r) => r(startResult)), started, (error) => writableStreamDefaultControllerStartFailed(controller, error));
    }
    function writableStreamDefaultControllerStarted(controller) {
      const { stream } = controller[kState];
      assert(stream[kState].state === "writable" || stream[kState].state === "erroring");
      controller[kState].started = true;
      writableStreamDefaultControllerAdvanceQueueIfNeeded(controller);
    }
    function writableStreamDefaultControllerStartFailed(controller, error) {
      const { stream } = controller[kState];
      assert(stream[kState].state === "writable" || stream[kState].state === "erroring");
      controller[kState].started = true;
      writableStreamDealWithRejection(stream, error);
    }
    module.exports = {
      WritableStream,
      WritableStreamDefaultWriter,
      WritableStreamDefaultController,
      TransferredWritableStream,
      isWritableStream,
      isWritableStreamDefaultController,
      isWritableStreamDefaultWriter,
      isWritableStreamLocked,
      setupWritableStreamDefaultWriter,
      writableStreamAbort,
      writableStreamClose,
      writableStreamUpdateBackpressure,
      writableStreamStartErroring,
      writableStreamRejectCloseAndClosedPromiseIfNeeded,
      writableStreamMarkFirstWriteRequestInFlight,
      writableStreamMarkCloseRequestInFlight,
      writableStreamHasOperationMarkedInFlight,
      writableStreamFinishInFlightWriteWithError,
      writableStreamFinishInFlightWrite,
      writableStreamFinishInFlightCloseWithError,
      writableStreamFinishInFlightClose,
      writableStreamFinishErroring,
      writableStreamDealWithRejection,
      writableStreamCloseQueuedOrInFlight,
      writableStreamAddWriteRequest,
      writableStreamDefaultWriterWrite,
      writableStreamDefaultWriterIsStarted,
      writableStreamDefaultWriterWriteFailure,
      writableStreamDefaultWriterWriteWithRequest,
      writableStreamDefaultWriterRelease,
      writableStreamDefaultWriterGetDesiredSize,
      writableStreamDefaultWriterEnsureReadyPromiseRejected,
      writableStreamDefaultWriterEnsureClosedPromiseRejected,
      writerClosedPromise,
      writerReadyPromise,
      writableStreamDefaultWriterCloseWithErrorPropagation,
      writableStreamDefaultWriterClose,
      writableStreamDefaultWriterAbort,
      writableStreamDefaultControllerWrite,
      writableStreamDefaultControllerProcessWrite,
      writableStreamDefaultControllerProcessClose,
      writableStreamDefaultControllerGetDesiredSize,
      writableStreamDefaultControllerGetChunkSize,
      writableStreamDefaultControllerErrorIfNeeded,
      writableStreamDefaultControllerError,
      writableStreamDefaultControllerClose,
      writableStreamDefaultControllerClearAlgorithms,
      writableStreamDefaultControllerAdvanceQueueIfNeeded,
      writableStreamDefaultControllerStarted,
      writableStreamDefaultControllerStartFailed,
      setupWritableStreamDefaultControllerFromSink,
      setupWritableStreamDefaultController,
      createWritableStream
    };
  })(require_primordials_web(), require_internal_binding(), require_process());
});

// node/lib/internal/webstreams/readablestream.js
var require_readablestream = __commonJS(function(exports, module) {
  (function(primordials, internalBinding, process) {
    "use strict";
    const {
      ArrayBuffer: ArrayBuffer2,
      ArrayBufferPrototypeGetByteLength,
      ArrayBufferPrototypeGetDetached,
      ArrayBufferPrototypeSlice,
      ArrayBufferPrototypeTransfer,
      ArrayPrototypePush,
      AsyncIteratorPrototype,
      DataView: DataView2,
      FunctionPrototypeBind,
      FunctionPrototypeCall,
      MathMin,
      NumberIsInteger,
      ObjectDefineProperties,
      ObjectSetPrototypeOf,
      Promise: Promise2,
      PromisePrototypeThen,
      PromiseReject,
      PromiseResolve,
      PromiseWithResolvers,
      SafePromiseAll,
      Symbol: Symbol2,
      SymbolAsyncIterator,
      SymbolDispose,
      SymbolIterator,
      SymbolToStringTag,
      TypedArrayPrototypeGetLength,
      Uint8Array: Uint8Array2
    } = primordials;
    const {
      AbortError,
      codes: {
        ERR_ARG_NOT_ITERABLE,
        ERR_ILLEGAL_CONSTRUCTOR,
        ERR_INVALID_ARG_TYPE,
        ERR_INVALID_ARG_VALUE,
        ERR_INVALID_STATE,
        ERR_INVALID_THIS,
        ERR_OUT_OF_RANGE
      }
    } = require_errors();
    const {
      DOMException
    } = internalBinding("messaging");
    const AsyncContextFrame = require_async_context_frame();
    const {
      getContinuationPreservedEmbedderData: currentContextFrame,
      setContinuationPreservedEmbedderData: setContextFrame
    } = internalBinding("async_context_frame");
    const {
      isArrayBufferView,
      isDataView,
      isSharedArrayBuffer
    } = require_types();
    const {
      customInspectSymbol: kInspect,
      kEmptyObject,
      kEnumerableProperty,
      SideEffectFreeRegExpPrototypeSymbolReplace
    } = require_util();
    const {
      validateAbortSignal,
      validateBuffer,
      validateNumber,
      validateObject,
      kValidateObjectAllowObjects,
      kValidateObjectAllowObjectsAndNull
    } = require_validators();
    const {
      MessageChannel
    } = require_io();
    const {
      kDeserialize,
      kTransfer,
      kTransferList,
      markTransferMode,
      structuredClone
    } = require_js_transferable();
    const {
      queueMicrotask
    } = require_task_queues();
    const {
      kIsDisturbed,
      kIsErrored,
      kIsReadable,
      kIsClosedPromise,
      kControllerErrorFunction
    } = require_utils();
    const {
      ArrayBufferViewGetBuffer,
      ArrayBufferViewGetByteLength,
      ArrayBufferViewGetByteOffset,
      Queue,
      canCopyArrayBuffer,
      cloneAsUint8Array,
      copyArrayBuffer,
      createPromiseCallback1Param,
      createRawCallback1Param,
      customInspect,
      defaultSizeAlgorithm,
      dequeueValue,
      enqueueValueWithSize,
      extractHighWaterMark,
      extractSizeAlgorithm,
      getNonWritablePropertyDescriptor,
      isBrandCheck,
      kDeferredStart,
      kEmptyQueue,
      kParkedAlgorithmResult,
      kPendingPromise,
      kResolvedPromise,
      kState,
      kType,
      lazyTransfer,
      materializeQueue,
      nonOpCallback,
      nonOpCancel,
      rejectedHandledRecord,
      resetQueue,
      resolvedRecord,
      setPromiseHandled,
      thenAlgorithmResult
    } = require_util3();
    const {
      WritableStreamDefaultWriter,
      isWritableStream,
      isWritableStreamLocked,
      isWritableStreamDefaultController,
      isWritableStreamDefaultWriter,
      writableStreamAbort,
      writableStreamCloseQueuedOrInFlight,
      writableStreamDefaultWriterCloseWithErrorPropagation,
      writableStreamDefaultWriterRelease,
      writableStreamDefaultWriterWriteWithRequest
    } = require_writablestream();
    init_buffer();
    const assert = require_assert();
    const kCancel = Symbol2("kCancel");
    const kClose = Symbol2("kClose");
    const kChunk = Symbol2("kChunk");
    const kError = Symbol2("kError");
    const kPull = Symbol2("kPull");
    const kRelease = Symbol2("kRelease");
    const kSkipThrow = Symbol2("kSkipThrow");
    let releasedError;
    let releasingError;
    let addAbortListener;
    const userModuleRegExp = /^ {4}at (?:[^/\\(]+ \()(?!node:(.+):\d+:\d+\)$).*/gm;
    function lazyReadableReleasedError() {
      if (releasedError) {
        return releasedError;
      }
      releasedError = new ERR_INVALID_STATE.TypeError("Reader released");
      releasedError.stack = SideEffectFreeRegExpPrototypeSymbolReplace(userModuleRegExp, releasedError.stack, "");
      return releasedError;
    }
    function lazyReadableReleasingError() {
      if (releasingError) {
        return releasingError;
      }
      releasingError = new ERR_INVALID_STATE.TypeError("Releasing reader");
      releasingError.stack = SideEffectFreeRegExpPrototypeSymbolReplace(userModuleRegExp, releasingError.stack, "");
      return releasingError;
    }

    class ReadableStream {
      [kType] = "ReadableStream";
      constructor(source = kEmptyObject, strategy = kEmptyObject) {
        markTransferMode(this, false, true);
        if (source === kSkipThrow) {
          this[kState] = createReadableStreamState();
          return;
        }
        validateObject(source, "source", kValidateObjectAllowObjects);
        validateObject(strategy, "strategy", kValidateObjectAllowObjectsAndNull);
        this[kState] = createReadableStreamState();
        const size = strategy?.size;
        const highWaterMark = strategy?.highWaterMark;
        const type = source.type;
        if (`${type}` === "bytes") {
          if (size !== undefined)
            throw new ERR_INVALID_ARG_VALUE.RangeError("strategy.size", size);
          setupReadableByteStreamControllerFromSource(this, source, extractHighWaterMark(highWaterMark, 0));
        } else {
          if (type !== undefined)
            throw new ERR_INVALID_ARG_VALUE("source.type", type);
          setupReadableStreamDefaultControllerFromSource(this, source, extractHighWaterMark(highWaterMark, 1), extractSizeAlgorithm(size));
        }
      }
      get [kIsDisturbed]() {
        return this[kState].disturbed;
      }
      get [kIsErrored]() {
        return this[kState].state === "errored";
      }
      get [kIsReadable]() {
        return this[kState].state === "readable";
      }
      [kControllerErrorFunction](error) {
        const controller = this[kState].controller;
        if (isReadableStreamDefaultController(controller))
          controller.error(error);
      }
      get [kIsClosedPromise]() {
        let cache = this[kState].closedPromise;
        if (cache === undefined) {
          switch (this[kState].state) {
            case "readable":
              cache = PromiseWithResolvers();
              break;
            case "closed":
              cache = resolvedRecord();
              break;
            default:
              cache = rejectedHandledRecord(this[kState].storedError);
          }
          this[kState].closedPromise = cache;
        }
        return cache;
      }
      get locked() {
        if (!isReadableStream(this))
          throw new ERR_INVALID_THIS("ReadableStream");
        return isReadableStreamLocked(this);
      }
      static from(iterable) {
        return readableStreamFromIterable(iterable);
      }
      cancel(reason = undefined) {
        if (!isReadableStream(this))
          return PromiseReject(new ERR_INVALID_THIS("ReadableStream"));
        if (isReadableStreamLocked(this)) {
          return PromiseReject(new ERR_INVALID_STATE.TypeError("ReadableStream is locked"));
        }
        return readableStreamCancel(this, reason);
      }
      getReader(options = kEmptyObject) {
        if (!isReadableStream(this))
          throw new ERR_INVALID_THIS("ReadableStream");
        validateObject(options, "options", kValidateObjectAllowObjectsAndNull);
        const mode = options?.mode;
        if (mode === undefined)
          return new ReadableStreamDefaultReader(this);
        if (`${mode}` !== "byob")
          throw new ERR_INVALID_ARG_VALUE("options.mode", mode);
        return new ReadableStreamBYOBReader(this);
      }
      pipeThrough(transform, options = kEmptyObject) {
        if (!isReadableStream(this))
          throw new ERR_INVALID_THIS("ReadableStream");
        const readable = transform?.readable;
        if (!isReadableStream(readable)) {
          throw new ERR_INVALID_ARG_TYPE("transform.readable", "ReadableStream", readable);
        }
        const writable = transform?.writable;
        if (!isWritableStream(writable)) {
          throw new ERR_INVALID_ARG_TYPE("transform.writable", "WritableStream", writable);
        }
        validateObject(options, "options", kValidateObjectAllowObjectsAndNull);
        const preventAbort = options?.preventAbort;
        const preventCancel = options?.preventCancel;
        const preventClose = options?.preventClose;
        const signal = options?.signal;
        if (signal !== undefined) {
          validateAbortSignal(signal, "options.signal");
        }
        if (isReadableStreamLocked(this))
          throw new ERR_INVALID_STATE.TypeError("The ReadableStream is locked");
        if (isWritableStreamLocked(writable))
          throw new ERR_INVALID_STATE.TypeError("The WritableStream is locked");
        const promise = readableStreamPipeTo(this, writable, !!preventClose, !!preventAbort, !!preventCancel, signal);
        setPromiseHandled(promise);
        return readable;
      }
      pipeTo(destination, options = kEmptyObject) {
        try {
          if (!isReadableStream(this))
            throw new ERR_INVALID_THIS("ReadableStream");
          if (!isWritableStream(destination)) {
            throw new ERR_INVALID_ARG_TYPE("transform.writable", "WritableStream", destination);
          }
          validateObject(options, "options", kValidateObjectAllowObjectsAndNull);
          const preventAbort = options?.preventAbort;
          const preventCancel = options?.preventCancel;
          const preventClose = options?.preventClose;
          const signal = options?.signal;
          if (signal !== undefined) {
            validateAbortSignal(signal, "options.signal");
          }
          if (isReadableStreamLocked(this))
            throw new ERR_INVALID_STATE.TypeError("The ReadableStream is locked");
          if (isWritableStreamLocked(destination))
            throw new ERR_INVALID_STATE.TypeError("The WritableStream is locked");
          return readableStreamPipeTo(this, destination, !!preventClose, !!preventAbort, !!preventCancel, signal);
        } catch (error) {
          return PromiseReject(error);
        }
      }
      tee() {
        if (!isReadableStream(this))
          throw new ERR_INVALID_THIS("ReadableStream");
        return readableStreamTee(this, false);
      }
      values(options = kEmptyObject) {
        if (!isReadableStream(this))
          throw new ERR_INVALID_THIS("ReadableStream");
        validateObject(options, "options", kValidateObjectAllowObjectsAndNull);
        const preventCancel = !!options?.preventCancel;
        const reader = new ReadableStreamDefaultReader(this);
        const state = new ReadableStreamAsyncIteratorReadRequest(reader, preventCancel);
        return new ReadableStreamAsyncIterator(state);
      }
      [kInspect](depth, options) {
        return customInspect(depth, options, this[kType], {
          locked: this.locked,
          state: this[kState].state,
          supportsBYOB: this[kState].controller instanceof ReadableByteStreamController
        });
      }
      [kTransfer]() {
        if (!isReadableStream(this))
          throw new ERR_INVALID_THIS("ReadableStream");
        const transfer = readableStreamTransferState(this);
        if (this.locked) {
          transfer.port1?.close();
          transfer.port1 = undefined;
          transfer.port2 = undefined;
          throw new DOMException("Cannot transfer a locked ReadableStream", "DataCloneError");
        }
        const {
          writable,
          promise
        } = lazyTransfer().newCrossRealmWritableSink(this, transfer.port1);
        transfer.writable = writable;
        transfer.promise = promise;
        return {
          data: { port: transfer.port2 },
          deserializeInfo: "internal/webstreams/readablestream:TransferredReadableStream"
        };
      }
      [kTransferList]() {
        const { port1, port2 } = new MessageChannel;
        const transfer = readableStreamTransferState(this);
        transfer.port1 = port1;
        transfer.port2 = port2;
        return [port2];
      }
      [kDeserialize]({ port }) {
        const transfer = lazyTransfer();
        setupReadableStreamDefaultControllerFromSource(this, new transfer.CrossRealmTransformReadableSource(port, true), 0, defaultSizeAlgorithm);
      }
    }
    ObjectDefineProperties(ReadableStream.prototype, {
      [SymbolAsyncIterator]: {
        __proto__: null,
        configurable: true,
        enumerable: false,
        writable: true,
        value: ReadableStream.prototype.values
      },
      locked: kEnumerableProperty,
      cancel: kEnumerableProperty,
      getReader: kEnumerableProperty,
      pipeThrough: kEnumerableProperty,
      pipeTo: kEnumerableProperty,
      tee: kEnumerableProperty,
      values: kEnumerableProperty,
      [SymbolToStringTag]: getNonWritablePropertyDescriptor(ReadableStream.name)
    });
    ObjectDefineProperties(ReadableStream, {
      from: kEnumerableProperty
    });
    function TransferredReadableStream() {
      return new ReadableStream(kSkipThrow);
    }
    TransferredReadableStream.prototype[kDeserialize] = () => {};

    class ReadableStreamBYOBRequest {
      [kType] = "ReadableStreamBYOBRequest";
      constructor(skipThrowSymbol = undefined) {
        if (skipThrowSymbol !== kSkipThrow) {
          throw new ERR_ILLEGAL_CONSTRUCTOR;
        }
      }
      get view() {
        if (!isReadableStreamBYOBRequest(this))
          throw new ERR_INVALID_THIS("ReadableStreamBYOBRequest");
        return this[kState].view;
      }
      respond(bytesWritten) {
        if (!isReadableStreamBYOBRequest(this))
          throw new ERR_INVALID_THIS("ReadableStreamBYOBRequest");
        const {
          view,
          controller
        } = this[kState];
        if (controller === undefined) {
          throw new ERR_INVALID_STATE.TypeError("This BYOB request has been invalidated");
        }
        const viewByteLength = ArrayBufferViewGetByteLength(view);
        const viewBuffer = ArrayBufferViewGetBuffer(view);
        const viewBufferByteLength = ArrayBufferPrototypeGetByteLength(viewBuffer);
        if (ArrayBufferPrototypeGetDetached(viewBuffer)) {
          throw new ERR_INVALID_STATE.TypeError("Viewed ArrayBuffer is detached");
        }
        assert(viewByteLength > 0);
        assert(viewBufferByteLength > 0);
        readableByteStreamControllerRespond(controller, bytesWritten);
      }
      respondWithNewView(view) {
        if (!isReadableStreamBYOBRequest(this))
          throw new ERR_INVALID_THIS("ReadableStreamBYOBRequest");
        const {
          controller
        } = this[kState];
        if (controller === undefined) {
          throw new ERR_INVALID_STATE.TypeError("This BYOB request has been invalidated");
        }
        validateBuffer(view, "view");
        if (ArrayBufferPrototypeGetDetached(view.buffer)) {
          throw new ERR_INVALID_STATE.TypeError("Viewed ArrayBuffer is detached");
        }
        readableByteStreamControllerRespondWithNewView(controller, view);
      }
      [kInspect](depth, options) {
        return customInspect(depth, options, this[kType], {
          view: this.view,
          controller: this[kState].controller
        });
      }
    }
    ObjectDefineProperties(ReadableStreamBYOBRequest.prototype, {
      view: kEnumerableProperty,
      respond: kEnumerableProperty,
      respondWithNewView: kEnumerableProperty,
      [SymbolToStringTag]: getNonWritablePropertyDescriptor(ReadableStreamBYOBRequest.name)
    });
    function createReadableStreamBYOBRequest(controller, view) {
      const stream = new ReadableStreamBYOBRequest(kSkipThrow);
      stream[kState] = {
        controller,
        view
      };
      return stream;
    }

    class ReadableStreamAsyncIteratorReadRequest {
      constructor(reader, preventCancel) {
        this.reader = reader;
        this.preventCancel = preventCancel;
        this.done = false;
        this.started = false;
        this.current = undefined;
        this.promise = undefined;
        this.chainedNextSteps = undefined;
      }
      [kChunk](chunk) {
        this.current = undefined;
        this.promise.resolve({ value: chunk, done: false });
      }
      [kClose]() {
        this.current = undefined;
        this.done = true;
        readableStreamReaderGenericRelease(this.reader);
        this.promise.resolve({ value: undefined, done: true });
      }
      [kError](error) {
        this.current = undefined;
        this.done = true;
        readableStreamReaderGenericRelease(this.reader);
        this.promise.reject(error);
      }
    }
    function readableStreamAsyncIteratorNextSteps(state) {
      if (state.done)
        return PromiseResolve({ value: undefined, done: true });
      const reader = state.reader;
      if (reader[kState].stream === undefined) {
        return PromiseReject(new ERR_INVALID_STATE.TypeError("The reader is not bound to a ReadableStream"));
      }
      const promise = PromiseWithResolvers();
      state.promise = promise;
      readableStreamDefaultReaderRead(reader, state);
      return promise.promise;
    }
    function readableStreamAsyncIteratorReturnSteps(state, value) {
      const iterResult = { value, done: true };
      if (state.done)
        return PromiseResolve(iterResult);
      state.done = true;
      try {
        const reader = state.reader;
        if (reader[kState].stream === undefined) {
          throw new ERR_INVALID_STATE.TypeError("The reader is not bound to a ReadableStream");
        }
        assert(!reader[kState].readRequests.length);
        if (!state.preventCancel) {
          const result = readableStreamReaderGenericCancel(reader, value);
          readableStreamReaderGenericRelease(reader);
          return PromisePrototypeThen(result, () => iterResult);
        }
        readableStreamReaderGenericRelease(reader);
        return PromiseResolve(iterResult);
      } catch (error) {
        return PromiseReject(error);
      }
    }

    class ReadableStreamAsyncIterator {
      #state;
      constructor(state) {
        this.#state = state;
      }
      next() {
        if (typeof this !== "object" || this === null || !(#state in this)) {
          return PromiseReject(new ERR_INVALID_THIS("ReadableStreamAsyncIterator"));
        }
        const state = this.#state;
        if (!state.started) {
          state.current = kResolvedPromise;
          state.started = true;
        }
        if (state.current !== undefined) {
          let steps = state.chainedNextSteps;
          if (steps === undefined) {
            steps = state.chainedNextSteps = () => readableStreamAsyncIteratorNextSteps(state);
          }
          state.current = PromisePrototypeThen(state.current, steps, steps);
          return state.current;
        }
        const stream = state.reader[kState].stream;
        if (!state.done && stream !== undefined && stream[kState].state === "readable") {
          const controller = stream[kState].controller;
          if (isReadableStreamDefaultController(controller)) {
            if (controller[kState].queue.length > 0) {
              stream[kState].disturbed = true;
              const chunk = dequeueValue(controller);
              if (controller[kState].closeRequested && !controller[kState].queue.length) {
                readableStreamDefaultControllerClearAlgorithms(controller);
                readableStreamClose(stream);
              } else if (!controller[kState].closeRequested && controller[kState].started && controller[kState].highWaterMark - controller[kState].queueTotalSize > 0) {
                readableStreamDefaultControllerPull(controller);
              }
              return PromiseResolve({ value: chunk, done: false });
            }
          } else if (controller[kState].queueTotalSize > 0) {
            stream[kState].disturbed = true;
            return PromiseResolve({
              value: readableByteStreamControllerDequeueChunk(controller),
              done: false
            });
          }
        }
        state.current = readableStreamAsyncIteratorNextSteps(state);
        return state.current;
      }
      return(value) {
        if (typeof this !== "object" || this === null || !(#state in this)) {
          return PromiseReject(new ERR_INVALID_THIS("ReadableStreamAsyncIterator"));
        }
        const state = this.#state;
        state.started = true;
        state.current = state.current !== undefined ? PromisePrototypeThen(state.current, () => readableStreamAsyncIteratorReturnSteps(state, value), () => readableStreamAsyncIteratorReturnSteps(state, value)) : readableStreamAsyncIteratorReturnSteps(state, value);
        return state.current;
      }
    }
    delete ReadableStreamAsyncIterator.prototype.constructor;
    ObjectSetPrototypeOf(ReadableStreamAsyncIterator.prototype, AsyncIteratorPrototype);
    ObjectDefineProperties(ReadableStreamAsyncIterator.prototype, {
      next: kEnumerableProperty,
      return: kEnumerableProperty,
      [SymbolToStringTag]: getNonWritablePropertyDescriptor("ReadableStream AsyncIterator")
    });

    class DefaultReadRequest {
      constructor() {
        this[kState] = PromiseWithResolvers();
      }
      [kChunk](value) {
        this[kState].resolve({ value, done: false });
      }
      [kClose]() {
        this[kState].resolve({ value: undefined, done: true });
      }
      [kError](error) {
        this[kState].reject(error);
      }
      get promise() {
        return this[kState].promise;
      }
    }

    class StepsReadRequest {
      constructor(chunkSteps, closeSteps, errorSteps) {
        this.chunkSteps = chunkSteps;
        this.closeSteps = closeSteps;
        this.errorSteps = errorSteps;
      }
      [kChunk](chunk) {
        this.chunkSteps(chunk);
      }
      [kClose](chunk) {
        this.closeSteps(chunk);
      }
      [kError](error) {
        this.errorSteps(error);
      }
    }

    class ReadIntoRequest {
      constructor() {
        this[kState] = PromiseWithResolvers();
      }
      [kChunk](value) {
        this[kState].resolve({ value, done: false });
      }
      [kClose](value) {
        this[kState].resolve({ value, done: true });
      }
      [kError](error) {
        this[kState].reject(error);
      }
      get promise() {
        return this[kState].promise;
      }
    }

    class ReadableStreamDefaultReader {
      [kType] = "ReadableStreamDefaultReader";
      constructor(stream) {
        if (!isReadableStream(stream))
          throw new ERR_INVALID_ARG_TYPE("stream", "ReadableStream", stream);
        this[kState] = {
          readRequests: undefined,
          stream: undefined,
          close: undefined
        };
        setupReadableStreamDefaultReader(this, stream);
      }
      read() {
        if (!isReadableStreamDefaultReader(this))
          return PromiseReject(new ERR_INVALID_THIS("ReadableStreamDefaultReader"));
        if (this[kState].stream === undefined) {
          return PromiseReject(new ERR_INVALID_STATE.TypeError("The reader is not attached to a stream"));
        }
        const stream = this[kState].stream;
        const controller = stream[kState].controller;
        if (stream[kState].state === "readable") {
          if (isReadableStreamDefaultController(controller)) {
            if (controller[kState].queue.length > 0) {
              stream[kState].disturbed = true;
              const chunk = dequeueValue(controller);
              if (controller[kState].closeRequested && !controller[kState].queue.length) {
                readableStreamDefaultControllerClearAlgorithms(controller);
                readableStreamClose(stream);
              } else if (!controller[kState].closeRequested && controller[kState].started && controller[kState].highWaterMark - controller[kState].queueTotalSize > 0) {
                readableStreamDefaultControllerPull(controller);
              }
              return PromiseResolve({ value: chunk, done: false });
            }
          } else if (controller[kState].queueTotalSize > 0) {
            stream[kState].disturbed = true;
            return PromiseResolve({
              value: readableByteStreamControllerDequeueChunk(controller),
              done: false
            });
          }
        }
        const readRequest = new DefaultReadRequest;
        readableStreamDefaultReaderRead(this, readRequest);
        return readRequest.promise;
      }
      releaseLock() {
        if (!isReadableStreamDefaultReader(this))
          throw new ERR_INVALID_THIS("ReadableStreamDefaultReader");
        if (this[kState].stream === undefined)
          return;
        readableStreamDefaultReaderRelease(this);
      }
      get closed() {
        if (!isReadableStreamDefaultReader(this))
          return PromiseReject(new ERR_INVALID_THIS("ReadableStreamDefaultReader"));
        return readerClosedPromise(this).promise;
      }
      cancel(reason = undefined) {
        if (!isReadableStreamDefaultReader(this))
          return PromiseReject(new ERR_INVALID_THIS("ReadableStreamDefaultReader"));
        if (this[kState].stream === undefined) {
          return PromiseReject(new ERR_INVALID_STATE.TypeError("The reader is not attached to a stream"));
        }
        return readableStreamReaderGenericCancel(this, reason);
      }
      [kInspect](depth, options) {
        return customInspect(depth, options, this[kType], {
          stream: this[kState].stream,
          readRequests: this[kState].readRequests.length,
          close: readerClosedPromise(this).promise
        });
      }
    }
    ObjectDefineProperties(ReadableStreamDefaultReader.prototype, {
      closed: kEnumerableProperty,
      read: kEnumerableProperty,
      releaseLock: kEnumerableProperty,
      cancel: kEnumerableProperty,
      [SymbolToStringTag]: getNonWritablePropertyDescriptor(ReadableStreamDefaultReader.name)
    });

    class ReadableStreamBYOBReader {
      [kType] = "ReadableStreamBYOBReader";
      constructor(stream) {
        if (!isReadableStream(stream))
          throw new ERR_INVALID_ARG_TYPE("stream", "ReadableStream", stream);
        this[kState] = {
          stream: undefined,
          readIntoRequests: undefined,
          close: undefined
        };
        setupReadableStreamBYOBReader(this, stream);
      }
      read(view, options = kEmptyObject) {
        try {
          return readableStreamBYOBReaderReadView(this, view, options);
        } catch (error) {
          return PromiseReject(error);
        }
      }
      releaseLock() {
        if (!isReadableStreamBYOBReader(this))
          throw new ERR_INVALID_THIS("ReadableStreamBYOBReader");
        if (this[kState].stream === undefined)
          return;
        readableStreamBYOBReaderRelease(this);
      }
      get closed() {
        if (!isReadableStreamBYOBReader(this))
          return PromiseReject(new ERR_INVALID_THIS("ReadableStreamBYOBReader"));
        return readerClosedPromise(this).promise;
      }
      cancel(reason = undefined) {
        if (!isReadableStreamBYOBReader(this))
          return PromiseReject(new ERR_INVALID_THIS("ReadableStreamBYOBReader"));
        if (this[kState].stream === undefined) {
          return PromiseReject(new ERR_INVALID_STATE.TypeError("The reader is not attached to a stream"));
        }
        return readableStreamReaderGenericCancel(this, reason);
      }
      [kInspect](depth, options) {
        return customInspect(depth, options, this[kType], {
          stream: this[kState].stream,
          readIntoRequests: this[kState].readIntoRequests.length,
          close: readerClosedPromise(this).promise
        });
      }
    }
    ObjectDefineProperties(ReadableStreamBYOBReader.prototype, {
      closed: kEnumerableProperty,
      read: kEnumerableProperty,
      releaseLock: kEnumerableProperty,
      cancel: kEnumerableProperty,
      [SymbolToStringTag]: getNonWritablePropertyDescriptor(ReadableStreamBYOBReader.name)
    });

    class ReadableStreamDefaultController {
      [kType] = "ReadableStreamDefaultController";
      [kState];
      constructor(skipThrowSymbol = undefined) {
        if (skipThrowSymbol !== kSkipThrow) {
          throw new ERR_ILLEGAL_CONSTRUCTOR;
        }
      }
      get desiredSize() {
        return readableStreamDefaultControllerGetDesiredSize(this);
      }
      close() {
        if (!readableStreamDefaultControllerCanCloseOrEnqueue(this))
          throw new ERR_INVALID_STATE.TypeError("Controller is already closed");
        readableStreamDefaultControllerClose(this);
      }
      enqueue(chunk = undefined) {
        if (!readableStreamDefaultControllerCanCloseOrEnqueue(this))
          throw new ERR_INVALID_STATE.TypeError("Controller is already closed");
        readableStreamDefaultControllerEnqueue(this, chunk);
      }
      error(error = undefined) {
        readableStreamDefaultControllerError(this, error);
      }
      [kCancel](reason) {
        return readableStreamDefaultControllerCancelSteps(this, reason);
      }
      [kPull](readRequest) {
        readableStreamDefaultControllerPullSteps(this, readRequest);
      }
      [kRelease]() {}
      [kInspect](depth, options) {
        return customInspect(depth, options, this[kType], {});
      }
    }
    ObjectDefineProperties(ReadableStreamDefaultController.prototype, {
      desiredSize: kEnumerableProperty,
      close: kEnumerableProperty,
      enqueue: kEnumerableProperty,
      error: kEnumerableProperty,
      [SymbolToStringTag]: getNonWritablePropertyDescriptor(ReadableStreamDefaultController.name)
    });

    class ReadableByteStreamController {
      [kType] = "ReadableByteStreamController";
      [kState];
      constructor(skipThrowSymbol = undefined) {
        if (skipThrowSymbol !== kSkipThrow) {
          throw new ERR_ILLEGAL_CONSTRUCTOR;
        }
      }
      get byobRequest() {
        if (!isReadableByteStreamController(this))
          throw new ERR_INVALID_THIS("ReadableByteStreamController");
        if (this[kState].byobRequest === null && this[kState].pendingPullIntos.length) {
          const {
            buffer,
            byteOffset,
            bytesFilled,
            byteLength
          } = this[kState].pendingPullIntos.peek();
          const view = new Uint8Array2(buffer, byteOffset + bytesFilled, byteLength - bytesFilled);
          this[kState].byobRequest = createReadableStreamBYOBRequest(this, view);
        }
        return this[kState].byobRequest;
      }
      get desiredSize() {
        if (!isReadableByteStreamController(this))
          throw new ERR_INVALID_THIS("ReadableByteStreamController");
        return readableByteStreamControllerGetDesiredSize(this);
      }
      close() {
        if (!isReadableByteStreamController(this))
          throw new ERR_INVALID_THIS("ReadableByteStreamController");
        if (this[kState].closeRequested)
          throw new ERR_INVALID_STATE.TypeError("Controller is already closed");
        if (this[kState].stream[kState].state !== "readable")
          throw new ERR_INVALID_STATE.TypeError("ReadableStream is already closed");
        readableByteStreamControllerClose(this);
      }
      enqueue(chunk) {
        if (!isReadableByteStreamController(this))
          throw new ERR_INVALID_THIS("ReadableByteStreamController");
        validateBuffer(chunk);
        const chunkByteLength = ArrayBufferViewGetByteLength(chunk);
        const chunkBuffer = ArrayBufferViewGetBuffer(chunk);
        if (isSharedArrayBuffer(chunkBuffer)) {
          throw new ERR_INVALID_ARG_VALUE("chunk", chunk, "must not be backed by a SharedArrayBuffer");
        }
        const chunkBufferByteLength = ArrayBufferPrototypeGetByteLength(chunkBuffer);
        if (chunkByteLength === 0 || chunkBufferByteLength === 0) {
          throw new ERR_INVALID_STATE.TypeError("chunk ArrayBuffer is zero-length or detached");
        }
        if (this[kState].closeRequested)
          throw new ERR_INVALID_STATE.TypeError("Controller is already closed");
        if (this[kState].stream[kState].state !== "readable")
          throw new ERR_INVALID_STATE.TypeError("ReadableStream is already closed");
        readableByteStreamControllerEnqueue(this, chunk);
      }
      error(error = undefined) {
        if (!isReadableByteStreamController(this))
          throw new ERR_INVALID_THIS("ReadableByteStreamController");
        readableByteStreamControllerError(this, error);
      }
      [kCancel](reason) {
        return readableByteStreamControllerCancelSteps(this, reason);
      }
      [kPull](readRequest) {
        readableByteStreamControllerPullSteps(this, readRequest);
      }
      [kRelease]() {
        const {
          pendingPullIntos
        } = this[kState];
        if (pendingPullIntos.length > 0) {
          const firstPendingPullInto = pendingPullIntos.peek();
          firstPendingPullInto.type = "none";
          const queue = new Queue;
          queue.push(firstPendingPullInto);
          this[kState].pendingPullIntos = queue;
        }
      }
      [kInspect](depth, options) {
        return customInspect(depth, options, this[kType], {});
      }
    }
    ObjectDefineProperties(ReadableByteStreamController.prototype, {
      byobRequest: kEnumerableProperty,
      desiredSize: kEnumerableProperty,
      close: kEnumerableProperty,
      enqueue: kEnumerableProperty,
      error: kEnumerableProperty,
      [SymbolToStringTag]: getNonWritablePropertyDescriptor(ReadableByteStreamController.name)
    });
    function createReadableStream(start, pull, cancel, highWaterMark = 1, size = defaultSizeAlgorithm) {
      const stream = new ReadableStream(kSkipThrow);
      setupReadableStreamDefaultController(stream, new ReadableStreamDefaultController(kSkipThrow), start, pull, cancel, highWaterMark, size);
      return stream;
    }
    function createReadableByteStream(start, pull, cancel) {
      const stream = new ReadableStream(kSkipThrow);
      setupReadableByteStreamController(stream, new ReadableByteStreamController(kSkipThrow), start, pull, cancel, 0, undefined);
      return stream;
    }
    const isReadableStream = isBrandCheck("ReadableStream");
    const isReadableByteStreamController = isBrandCheck("ReadableByteStreamController");
    const isReadableStreamDefaultController = isBrandCheck("ReadableStreamDefaultController");
    const isReadableStreamBYOBRequest = isBrandCheck("ReadableStreamBYOBRequest");
    const isReadableStreamDefaultReader = isBrandCheck("ReadableStreamDefaultReader");
    const isReadableStreamBYOBReader = isBrandCheck("ReadableStreamBYOBReader");

    class ReadableStreamTransferState {
      writable = undefined;
      port1 = undefined;
      port2 = undefined;
      promise = undefined;
    }
    ObjectSetPrototypeOf(ReadableStreamTransferState.prototype, null);

    class ReadableStreamState {
      closedPromise = undefined;
      disturbed = false;
      reader = undefined;
      state = "readable";
      storedError = undefined;
      controller = undefined;
      transfer = undefined;
    }
    ObjectSetPrototypeOf(ReadableStreamState.prototype, null);
    function readableStreamTransferState(stream) {
      return stream[kState].transfer ??= new ReadableStreamTransferState;
    }
    function createReadableStreamState() {
      return new ReadableStreamState;
    }
    function readableStreamFromIterable(iterable) {
      let stream;
      const iteratorGetter = iterable[SymbolAsyncIterator] ?? iterable[SymbolIterator];
      if (iteratorGetter == null || typeof iteratorGetter !== "function") {
        throw new ERR_ARG_NOT_ITERABLE(iterable);
      }
      const iterator = FunctionPrototypeCall(iteratorGetter, iterable);
      if (iterator === null || typeof iterator !== "object" && typeof iterator !== "function") {
        throw new ERR_INVALID_STATE.TypeError("The iterator method must return an object");
      }
      const nextMethod = iterator.next;
      const startAlgorithm = nonOpCallback;
      let pendingIterResult;
      function rejectPull(error) {
        readableStreamDefaultControllerError(stream[kState].controller, error);
      }
      function processIterResult(iterResult) {
        const controller = stream[kState].controller;
        if (typeof iterResult !== "object" || iterResult === null) {
          rejectPull(new ERR_INVALID_STATE.TypeError("The promise returned by the iterator.next() method must fulfill with an object"));
          return;
        }
        try {
          if (iterResult.done) {
            readableStreamDefaultControllerClose(controller);
          } else {
            const value = iterResult.value;
            if (value !== null && (typeof value === "object" || typeof value === "function")) {
              PromisePrototypeThen(PromiseResolve(value), enqueueValue, rejectPull);
              return;
            }
            readableStreamDefaultControllerEnqueue(controller, value);
          }
        } catch (error) {
          rejectPull(error);
          return;
        }
        controller[kState].pullFulfilled();
      }
      function enqueueValue(value) {
        const controller = stream[kState].controller;
        try {
          readableStreamDefaultControllerEnqueue(controller, value);
        } catch (error) {
          rejectPull(error);
          return;
        }
        controller[kState].pullFulfilled();
      }
      function processPendingIterResult() {
        const iterResult = pendingIterResult;
        pendingIterResult = undefined;
        processIterResult(iterResult);
      }
      function pullAlgorithm() {
        let nextResult;
        try {
          nextResult = FunctionPrototypeCall(nextMethod, iterator);
        } catch (error) {
          return PromiseReject(error);
        }
        if (nextResult !== null && (typeof nextResult === "object" || typeof nextResult === "function")) {
          PromisePrototypeThen(PromiseResolve(nextResult), processIterResult, rejectPull);
          return kParkedAlgorithmResult;
        }
        pendingIterResult = nextResult;
        PromisePrototypeThen(kResolvedPromise, processPendingIterResult);
        return kParkedAlgorithmResult;
      }
      async function cancelAlgorithm(reason) {
        const returnMethod = iterator.return;
        if (returnMethod === undefined) {
          return;
        }
        const iterResult = await FunctionPrototypeCall(returnMethod, iterator, reason);
        if (typeof iterResult !== "object" || iterResult === null) {
          throw new ERR_INVALID_STATE.TypeError("The promise returned by the iterator.return() method must fulfill with an object");
        }
      }
      stream = createReadableStream(startAlgorithm, pullAlgorithm, cancelAlgorithm, 0);
      return stream;
    }

    class ClosedPromiseHook {
      constructor(onResolved, onRejected) {
        this.promise = kPendingPromise;
        this.onResolved = onResolved;
        this.onRejected = onRejected;
        this.contextFrame = AsyncContextFrame.current();
      }
      resolve() {
        if (this.onResolved === undefined)
          return;
        const prior = AsyncContextFrame.exchange(this.contextFrame);
        PromisePrototypeThen(kResolvedPromise, this.onResolved);
        AsyncContextFrame.set(prior);
      }
      reject(error) {
        const onRejected = this.onRejected;
        const prior = AsyncContextFrame.exchange(this.contextFrame);
        PromisePrototypeThen(kResolvedPromise, () => onRejected(error));
        AsyncContextFrame.set(prior);
      }
    }
    function watchReaderErrored(reader, onRejected) {
      const stream = reader[kState].stream;
      if (stream[kState].state === "errored") {
        const error = stream[kState].storedError;
        PromisePrototypeThen(kResolvedPromise, () => onRejected(error));
        return;
      }
      reader[kState].close = new ClosedPromiseHook(undefined, onRejected);
    }
    function readableStreamPipeTo(source, dest, preventClose, preventAbort, preventCancel, signal) {
      let reader;
      let writer;
      let disposable;
      try {
        reader = new ReadableStreamDefaultReader(source);
        writer = new WritableStreamDefaultWriter(dest);
      } catch (error) {
        return PromiseReject(error);
      }
      source[kState].disturbed = true;
      let shuttingDown = false;
      if (signal !== undefined) {
        try {
          validateAbortSignal(signal, "options.signal");
        } catch (error) {
          return PromiseReject(error);
        }
      }
      const promise = PromiseWithResolvers();
      const writeTracker = {
        promise: null,
        pending: 0,
        failed: false,
        failure: undefined,
        stall: null,
        resolve() {
          if (--this.pending === 0 && this.stall !== null) {
            const stall = this.stall;
            this.stall = null;
            if (this.failed)
              stall.reject(this.failure);
            else
              stall.resolve();
          }
        },
        reject(error) {
          this.pending--;
          this.failed = true;
          this.failure = error;
          if (this.stall !== null) {
            const stall = this.stall;
            this.stall = null;
            stall.reject(error);
          }
        }
      };
      function finalize(rejected, error) {
        writer[kState].ready = undefined;
        writer[kState].close = undefined;
        reader[kState].close = undefined;
        writableStreamDefaultWriterRelease(writer);
        readableStreamReaderGenericRelease(reader);
        if (signal !== undefined)
          disposable?.[SymbolDispose]();
        if (rejected)
          promise.reject(error);
        else
          promise.resolve();
      }
      function waitForPendingWrites() {
        if (writeTracker.pending === 0) {
          return writeTracker.failed ? PromiseReject(writeTracker.failure) : PromiseResolve();
        }
        writeTracker.stall = PromiseWithResolvers();
        return writeTracker.stall.promise;
      }
      function shutdownWithAnAction(action, rejected, originalError) {
        if (shuttingDown)
          return;
        shuttingDown = true;
        if (dest[kState].state === "writable" && !writableStreamCloseQueuedOrInFlight(dest)) {
          PromisePrototypeThen(waitForPendingWrites(), complete, (error) => finalize(true, error));
          return;
        }
        complete();
        function complete() {
          PromisePrototypeThen(action(), () => finalize(rejected, originalError), (error) => finalize(true, error));
        }
      }
      function shutdown(rejected, error) {
        if (shuttingDown)
          return;
        shuttingDown = true;
        if (dest[kState].state === "writable" && !writableStreamCloseQueuedOrInFlight(dest)) {
          PromisePrototypeThen(waitForPendingWrites(), () => finalize(rejected, error), (error) => finalize(true, error));
          return;
        }
        finalize(rejected, error);
      }
      function abortAlgorithm() {
        let error;
        if (signal.reason instanceof AbortError) {
          error = new DOMException(signal.reason.message, "AbortError");
        } else {
          error = signal.reason;
        }
        const actions = [];
        if (!preventAbort) {
          ArrayPrototypePush(actions, () => {
            if (dest[kState].state === "writable")
              return writableStreamAbort(dest, error);
            return PromiseResolve();
          });
        }
        if (!preventCancel) {
          ArrayPrototypePush(actions, () => {
            if (source[kState].state === "readable")
              return readableStreamCancel(source, error);
            return PromiseResolve();
          });
        }
        shutdownWithAnAction(() => SafePromiseAll(actions, (action) => action()), true, error);
      }
      let pendingChunk;
      let readRequest;
      let readyHook;
      const pipeContextFrame = currentContextFrame();
      function pumpInPipeContext(prior) {
        setContextFrame(pipeContextFrame);
        try {
          pump();
        } finally {
          setContextFrame(prior);
        }
      }
      function ignoreReadyRejection() {}
      function parkOnReady() {
        readyHook ??= {
          promise: kPendingPromise,
          resolve: pump,
          reject: ignoreReadyRejection
        };
        writer[kState].ready = readyHook;
      }
      function forwardChunk() {
        const chunk = pendingChunk;
        pendingChunk = undefined;
        if (writer[kState].stream === undefined)
          return;
        writableStreamDefaultWriterWriteWithRequest(writer, chunk, writeTracker);
        pump();
      }
      function pump() {
        if (shuttingDown)
          return;
        const contextFrame = currentContextFrame();
        if (contextFrame !== pipeContextFrame) {
          pumpInPipeContext(contextFrame);
          return;
        }
        if (dest[kState].backpressure) {
          parkOnReady();
          return;
        }
        const controller = source[kState].controller;
        if (source[kState].state === "readable" && isReadableStreamDefaultController(controller) && controller[kState].queue.length > 0) {
          while (controller[kState].queue.length > 0) {
            if (shuttingDown)
              return;
            const chunk = dequeueValue(controller);
            if (controller[kState].closeRequested && !controller[kState].queue.length) {
              readableStreamDefaultControllerClearAlgorithms(controller);
              readableStreamClose(source);
            }
            writableStreamDefaultWriterWriteWithRequest(writer, chunk, writeTracker);
            if (dest[kState].backpressure) {
              break;
            } else if (dest[kState].state !== "writable" || writableStreamCloseQueuedOrInFlight(dest)) {
              break;
            }
          }
          readableStreamDefaultControllerCallPullIfNeeded(controller);
          if (source[kState].state === "closed") {
            return;
          }
          if (dest[kState].backpressure) {
            parkOnReady();
            return;
          }
          PromisePrototypeThen(kResolvedPromise, pump);
          return;
        }
        readRequest ??= new StepsReadRequest((chunk) => {
          pendingChunk = chunk;
          PromisePrototypeThen(kResolvedPromise, forwardChunk);
        }, nonOpCallback, nonOpCallback);
        readableStreamDefaultReaderRead(reader, readRequest);
      }
      if (signal !== undefined) {
        if (signal.aborted) {
          abortAlgorithm();
          return promise.promise;
        }
        addAbortListener ??= require_abort_listener().addAbortListener;
        disposable = addAbortListener(signal, abortAlgorithm);
      }
      pump();
      function onSourceErrored(error) {
        if (!preventAbort) {
          return shutdownWithAnAction(() => writableStreamAbort(dest, error), true, error);
        }
        shutdown(true, error);
      }
      function onSourceClosed() {
        if (!preventClose) {
          return shutdownWithAnAction(() => writableStreamDefaultWriterCloseWithErrorPropagation(writer));
        }
        shutdown();
      }
      function onDestErrored(error) {
        if (!preventCancel) {
          return shutdownWithAnAction(() => readableStreamCancel(source, error), true, error);
        }
        shutdown(true, error);
      }
      if (source[kState].state === "errored") {
        onSourceErrored(source[kState].storedError);
      } else if (source[kState].state !== "closed") {
        reader[kState].close = new ClosedPromiseHook(onSourceClosed, onSourceErrored);
      }
      if (dest[kState].state === "errored") {
        onDestErrored(dest[kState].storedError);
      } else {
        writer[kState].close = new ClosedPromiseHook(undefined, onDestErrored);
      }
      if (source[kState].state === "closed")
        onSourceClosed();
      if (writableStreamCloseQueuedOrInFlight(dest) || dest[kState].state === "closed") {
        const error = new ERR_INVALID_STATE.TypeError("Destination WritableStream is closed");
        if (!preventCancel) {
          shutdownWithAnAction(() => readableStreamCancel(source, error), true, error);
        } else {
          shutdown(true, error);
        }
      }
      return promise.promise;
    }
    function readableStreamTee(stream, cloneForBranch2) {
      if (isReadableByteStreamController(stream[kState].controller)) {
        return readableByteStreamTee(stream);
      }
      return readableStreamDefaultTee(stream, cloneForBranch2);
    }
    function readableStreamDefaultTee(stream, cloneForBranch2) {
      const reader = new ReadableStreamDefaultReader(stream);
      let reading = false;
      let canceled1 = false;
      let canceled2 = false;
      let reason1;
      let reason2;
      let branch1;
      let branch2;
      let cancelPromise;
      let cancelSettled = false;
      function settleCancelPromise() {
        if (cancelPromise !== undefined)
          cancelPromise.resolve();
        else
          cancelSettled = true;
      }
      function cancelPromiseRecord() {
        if (cancelPromise === undefined) {
          cancelPromise = PromiseWithResolvers();
          if (cancelSettled)
            cancelPromise.resolve();
        }
        return cancelPromise;
      }
      let pendingChunk;
      let readRequest;
      function forwardChunk() {
        reading = false;
        const value1 = pendingChunk;
        let value2 = pendingChunk;
        pendingChunk = undefined;
        if (!canceled2 && cloneForBranch2) {
          value2 = structuredClone(value2);
        }
        if (!canceled1) {
          readableStreamDefaultControllerEnqueue(branch1[kState].controller, value1);
        }
        if (!canceled2) {
          readableStreamDefaultControllerEnqueue(branch2[kState].controller, value2);
        }
      }
      function pullAlgorithm() {
        if (reading)
          return;
        reading = true;
        readRequest ??= new StepsReadRequest((value) => {
          pendingChunk = value;
          PromisePrototypeThen(kResolvedPromise, forwardChunk);
        }, () => {
          process.nextTick(() => {
            reading = false;
            if (!canceled1)
              readableStreamDefaultControllerClose(branch1[kState].controller);
            if (!canceled2)
              readableStreamDefaultControllerClose(branch2[kState].controller);
            if (!canceled1 || !canceled2)
              settleCancelPromise();
          });
        }, () => {
          reading = false;
        });
        readableStreamDefaultReaderRead(reader, readRequest);
      }
      function cancel1Algorithm(reason) {
        canceled1 = true;
        reason1 = reason;
        const record = cancelPromiseRecord();
        if (canceled2) {
          const compositeReason = [reason1, reason2];
          record.resolve(readableStreamCancel(stream, compositeReason));
        }
        return record.promise;
      }
      function cancel2Algorithm(reason) {
        canceled2 = true;
        reason2 = reason;
        const record = cancelPromiseRecord();
        if (canceled1) {
          const compositeReason = [reason1, reason2];
          record.resolve(readableStreamCancel(stream, compositeReason));
        }
        return record.promise;
      }
      branch1 = createReadableStream(nonOpCallback, pullAlgorithm, cancel1Algorithm);
      branch2 = createReadableStream(nonOpCallback, pullAlgorithm, cancel2Algorithm);
      watchReaderErrored(reader, (error) => {
        readableStreamDefaultControllerError(branch1[kState].controller, error);
        readableStreamDefaultControllerError(branch2[kState].controller, error);
        if (!canceled1 || !canceled2)
          settleCancelPromise();
      });
      return [branch1, branch2];
    }
    function readableByteStreamTee(stream) {
      assert(isReadableStream(stream));
      assert(isReadableByteStreamController(stream[kState].controller));
      let reader = new ReadableStreamDefaultReader(stream);
      let reading = false;
      let readAgainForBranch1 = false;
      let readAgainForBranch2 = false;
      let canceled1 = false;
      let canceled2 = false;
      let reason1;
      let reason2;
      let branch1;
      let branch2;
      let cancelDeferred;
      let cancelSettled = false;
      function settleCancelDeferred() {
        if (cancelDeferred !== undefined)
          cancelDeferred.resolve();
        else
          cancelSettled = true;
      }
      function cancelDeferredRecord() {
        if (cancelDeferred === undefined) {
          cancelDeferred = PromiseWithResolvers();
          if (cancelSettled)
            cancelDeferred.resolve();
        }
        return cancelDeferred;
      }
      function forwardReaderError(thisReader) {
        watchReaderErrored(thisReader, (error) => {
          if (thisReader !== reader) {
            return;
          }
          readableStreamDefaultControllerError(branch1[kState].controller, error);
          readableStreamDefaultControllerError(branch2[kState].controller, error);
          if (!canceled1 || !canceled2) {
            settleCancelDeferred();
          }
        });
      }
      let pendingChunk;
      function forwardChunk() {
        readAgainForBranch1 = false;
        readAgainForBranch2 = false;
        const chunk1 = pendingChunk;
        let chunk2 = pendingChunk;
        pendingChunk = undefined;
        if (!canceled1 && !canceled2) {
          try {
            chunk2 = cloneAsUint8Array(chunk1);
          } catch (error) {
            readableByteStreamControllerError(branch1[kState].controller, error);
            readableByteStreamControllerError(branch2[kState].controller, error);
            cancelDeferredRecord().resolve(readableStreamCancel(stream, error));
            return;
          }
        }
        if (!canceled1) {
          readableByteStreamControllerEnqueue(branch1[kState].controller, chunk1);
        }
        if (!canceled2) {
          readableByteStreamControllerEnqueue(branch2[kState].controller, chunk2);
        }
        reading = false;
        if (readAgainForBranch1) {
          pull1Algorithm();
        } else if (readAgainForBranch2) {
          pull2Algorithm();
        }
      }
      let defaultReadRequest;
      function pullWithDefaultReader() {
        if (isReadableStreamBYOBReader(reader)) {
          readableStreamBYOBReaderRelease(reader);
          reader = new ReadableStreamDefaultReader(stream);
          forwardReaderError(reader);
        }
        defaultReadRequest ??= new StepsReadRequest((chunk) => {
          pendingChunk = chunk;
          PromisePrototypeThen(kResolvedPromise, forwardChunk);
        }, () => {
          reading = false;
          if (!canceled1) {
            readableByteStreamControllerClose(branch1[kState].controller);
          }
          if (!canceled2) {
            readableByteStreamControllerClose(branch2[kState].controller);
          }
          if (branch1[kState].controller[kState].pendingPullIntos.length > 0) {
            readableByteStreamControllerRespond(branch1[kState].controller, 0);
          }
          if (branch2[kState].controller[kState].pendingPullIntos.length > 0) {
            readableByteStreamControllerRespond(branch2[kState].controller, 0);
          }
          if (!canceled1 || !canceled2) {
            settleCancelDeferred();
          }
        }, () => {
          reading = false;
        });
        readableStreamDefaultReaderRead(reader, defaultReadRequest);
      }
      function pullWithBYOBReader(view, forBranch2) {
        if (isReadableStreamDefaultReader(reader)) {
          readableStreamDefaultReaderRelease(reader);
          reader = new ReadableStreamBYOBReader(stream);
          forwardReaderError(reader);
        }
        const byobBranch = forBranch2 === true ? branch2 : branch1;
        const otherBranch = forBranch2 === false ? branch2 : branch1;
        const readIntoRequest = new StepsReadRequest((chunk) => {
          queueMicrotask(() => {
            readAgainForBranch1 = false;
            readAgainForBranch2 = false;
            const byobCanceled = forBranch2 === true ? canceled2 : canceled1;
            const otherCanceled = forBranch2 === false ? canceled2 : canceled1;
            if (!otherCanceled) {
              let clonedChunk;
              try {
                clonedChunk = cloneAsUint8Array(chunk);
              } catch (error) {
                readableByteStreamControllerError(byobBranch[kState].controller, error);
                readableByteStreamControllerError(otherBranch[kState].controller, error);
                cancelDeferredRecord().resolve(readableStreamCancel(stream, error));
                return;
              }
              if (!byobCanceled) {
                readableByteStreamControllerRespondWithNewView(byobBranch[kState].controller, chunk);
              }
              readableByteStreamControllerEnqueue(otherBranch[kState].controller, clonedChunk);
            } else if (!byobCanceled) {
              readableByteStreamControllerRespondWithNewView(byobBranch[kState].controller, chunk);
            }
            reading = false;
            if (readAgainForBranch1) {
              pull1Algorithm();
            } else if (readAgainForBranch2) {
              pull2Algorithm();
            }
          });
        }, (chunk) => {
          reading = false;
          const byobCanceled = forBranch2 === true ? canceled2 : canceled1;
          const otherCanceled = forBranch2 === false ? canceled2 : canceled1;
          if (!byobCanceled) {
            readableByteStreamControllerClose(byobBranch[kState].controller);
          }
          if (!otherCanceled) {
            readableByteStreamControllerClose(otherBranch[kState].controller);
          }
          if (chunk !== undefined) {
            if (!byobCanceled) {
              readableByteStreamControllerRespondWithNewView(byobBranch[kState].controller, chunk);
            }
            if (!otherCanceled && otherBranch[kState].controller[kState].pendingPullIntos.length > 0) {
              readableByteStreamControllerRespond(otherBranch[kState].controller, 0);
            }
          }
          if (!byobCanceled || !otherCanceled) {
            settleCancelDeferred();
          }
        }, () => {
          reading = false;
        });
        readableStreamBYOBReaderRead(reader, view, 1, readIntoRequest);
      }
      function pull1Algorithm() {
        if (reading) {
          readAgainForBranch1 = true;
          return;
        }
        reading = true;
        const byobRequest = branch1[kState].controller.byobRequest;
        if (byobRequest === null) {
          pullWithDefaultReader();
        } else {
          pullWithBYOBReader(byobRequest[kState].view, false);
        }
      }
      function pull2Algorithm() {
        if (reading) {
          readAgainForBranch2 = true;
          return;
        }
        reading = true;
        const byobRequest = branch2[kState].controller.byobRequest;
        if (byobRequest === null) {
          pullWithDefaultReader();
        } else {
          pullWithBYOBReader(byobRequest[kState].view, true);
        }
      }
      function cancel1Algorithm(reason) {
        canceled1 = true;
        reason1 = reason;
        const record = cancelDeferredRecord();
        if (canceled2) {
          record.resolve(readableStreamCancel(stream, [reason1, reason2]));
        }
        return record.promise;
      }
      function cancel2Algorithm(reason) {
        canceled2 = true;
        reason2 = reason;
        const record = cancelDeferredRecord();
        if (canceled1) {
          record.resolve(readableStreamCancel(stream, [reason1, reason2]));
        }
        return record.promise;
      }
      branch1 = createReadableByteStream(nonOpCallback, pull1Algorithm, cancel1Algorithm);
      branch2 = createReadableByteStream(nonOpCallback, pull2Algorithm, cancel2Algorithm);
      forwardReaderError(reader);
      return [branch1, branch2];
    }
    function readableByteStreamControllerConvertPullIntoDescriptor(desc) {
      const {
        buffer,
        bytesFilled,
        byteLength,
        byteOffset,
        ctor,
        elementSize
      } = desc;
      if (bytesFilled > byteLength)
        throw new ERR_INVALID_STATE.RangeError("The buffer size is invalid");
      assert(!(bytesFilled % elementSize));
      if (ctor === Buffer) {
        return Buffer.from(buffer, byteOffset, bytesFilled / elementSize);
      }
      return new ctor(buffer, byteOffset, bytesFilled / elementSize);
    }
    function isReadableStreamLocked(stream) {
      return stream[kState].reader !== undefined;
    }
    function readableStreamCancel(stream, reason) {
      stream[kState].disturbed = true;
      switch (stream[kState].state) {
        case "closed":
          return PromiseResolve();
        case "errored":
          return PromiseReject(stream[kState].storedError);
      }
      readableStreamClose(stream);
      const {
        reader
      } = stream[kState];
      if (reader !== undefined && readableStreamHasBYOBReader(stream)) {
        const readIntoRequests = reader[kState].readIntoRequests;
        while (readIntoRequests.length)
          readIntoRequests.shift()[kClose]();
      }
      return PromisePrototypeThen(stream[kState].controller[kCancel](reason), () => {});
    }
    function readableStreamClose(stream) {
      assert(stream[kState].state === "readable");
      stream[kState].state = "closed";
      stream[kState].closedPromise?.resolve();
      const {
        reader
      } = stream[kState];
      if (reader === undefined)
        return;
      reader[kState].close?.resolve();
      if (readableStreamHasDefaultReader(stream)) {
        const readRequests = reader[kState].readRequests;
        while (readRequests.length)
          readRequests.shift()[kClose]();
      }
    }
    function readableStreamError(stream, error) {
      assert(stream[kState].state === "readable");
      stream[kState].state = "errored";
      stream[kState].storedError = error;
      const closedPromiseCache = stream[kState].closedPromise;
      if (closedPromiseCache !== undefined) {
        setPromiseHandled(closedPromiseCache.promise);
        closedPromiseCache.reject(error);
      }
      const {
        reader
      } = stream[kState];
      if (reader === undefined)
        return;
      const closeCache = reader[kState].close;
      if (closeCache !== undefined) {
        setPromiseHandled(closeCache.promise);
        closeCache.reject(error);
      }
      if (readableStreamHasDefaultReader(stream)) {
        const readRequests = reader[kState].readRequests;
        while (readRequests.length)
          readRequests.shift()[kError](error);
      } else {
        assert(readableStreamHasBYOBReader(stream));
        const readIntoRequests = reader[kState].readIntoRequests;
        while (readIntoRequests.length)
          readIntoRequests.shift()[kError](error);
      }
    }
    function readableStreamHasDefaultReader(stream) {
      const {
        reader
      } = stream[kState];
      if (reader === undefined)
        return false;
      return reader[kState] !== undefined && reader[kType] === "ReadableStreamDefaultReader";
    }
    function readableStreamGetNumReadRequests(stream) {
      assert(readableStreamHasDefaultReader(stream));
      return stream[kState].reader[kState].readRequests.length;
    }
    function readableStreamHasBYOBReader(stream) {
      const {
        reader
      } = stream[kState];
      if (reader === undefined)
        return false;
      return reader[kState] !== undefined && reader[kType] === "ReadableStreamBYOBReader";
    }
    function readableStreamGetNumReadIntoRequests(stream) {
      assert(readableStreamHasBYOBReader(stream));
      return stream[kState].reader[kState].readIntoRequests.length;
    }
    function readableStreamFulfillReadRequest(stream, chunk, done) {
      assert(readableStreamHasDefaultReader(stream));
      const {
        reader
      } = stream[kState];
      assert(reader[kState].readRequests.length);
      const readRequest = reader[kState].readRequests.shift();
      if (done)
        readRequest[kClose]();
      else
        readRequest[kChunk](chunk);
    }
    function readableStreamFulfillReadIntoRequest(stream, chunk, done) {
      assert(readableStreamHasBYOBReader(stream));
      const {
        reader
      } = stream[kState];
      assert(reader[kState].readIntoRequests.length);
      const readIntoRequest = reader[kState].readIntoRequests.shift();
      if (done)
        readIntoRequest[kClose](chunk);
      else
        readIntoRequest[kChunk](chunk);
    }
    function readableStreamAddReadRequest(stream, readRequest) {
      assert(readableStreamHasDefaultReader(stream));
      assert(stream[kState].state === "readable");
      const readerState = stream[kState].reader[kState];
      let readRequests = readerState.readRequests;
      if (readRequests === kEmptyQueue)
        readRequests = readerState.readRequests = new Queue;
      readRequests.push(readRequest);
    }
    function readableStreamAddReadIntoRequest(stream, readIntoRequest) {
      assert(readableStreamHasBYOBReader(stream));
      assert(stream[kState].state !== "errored");
      const readerState = stream[kState].reader[kState];
      let readIntoRequests = readerState.readIntoRequests;
      if (readIntoRequests === kEmptyQueue)
        readIntoRequests = readerState.readIntoRequests = new Queue;
      readIntoRequests.push(readIntoRequest);
    }
    function readableStreamReaderGenericCancel(reader, reason) {
      const {
        stream
      } = reader[kState];
      assert(stream !== undefined);
      return readableStreamCancel(stream, reason);
    }
    function readableStreamReaderGenericInitialize(reader, stream) {
      reader[kState].stream = stream;
      stream[kState].reader = reader;
    }
    function readerClosedPromise(reader) {
      let close = reader[kState].close;
      if (close === undefined) {
        const stream = reader[kState].stream;
        if (stream === undefined) {
          close = {
            promise: PromiseReject(lazyReadableReleasedError()),
            resolve: undefined,
            reject: undefined
          };
          setPromiseHandled(close.promise);
        } else {
          switch (stream[kState].state) {
            case "readable":
              close = PromiseWithResolvers();
              break;
            case "closed":
              close = {
                promise: PromiseResolve(),
                resolve: undefined,
                reject: undefined
              };
              break;
            case "errored":
              close = {
                promise: PromiseReject(stream[kState].storedError),
                resolve: undefined,
                reject: undefined
              };
              setPromiseHandled(close.promise);
              break;
          }
        }
        reader[kState].close = close;
      }
      return close;
    }
    function readableStreamDefaultReaderRelease(reader) {
      readableStreamReaderGenericRelease(reader);
      readableStreamDefaultReaderErrorReadRequests(reader, lazyReadableReleasingError());
    }
    function readableStreamDefaultReaderErrorReadRequests(reader, e) {
      const readRequests = reader[kState].readRequests;
      while (readRequests.length)
        readRequests.shift()[kError](e);
    }
    function readableStreamBYOBReaderRelease(reader) {
      readableStreamReaderGenericRelease(reader);
      readableStreamBYOBReaderErrorReadIntoRequests(reader, lazyReadableReleasingError());
    }
    function readableStreamBYOBReaderErrorReadIntoRequests(reader, e) {
      const readIntoRequests = reader[kState].readIntoRequests;
      while (readIntoRequests.length)
        readIntoRequests.shift()[kError](e);
    }
    function readableStreamReaderGenericRelease(reader) {
      const {
        stream
      } = reader[kState];
      assert(stream !== undefined);
      assert(stream[kState].reader === reader);
      const closeCache = reader[kState].close;
      if (stream[kState].state === "readable") {
        if (closeCache !== undefined) {
          closeCache.reject(lazyReadableReleasedError());
          setPromiseHandled(closeCache.promise);
        }
      } else {
        reader[kState].close = undefined;
      }
      stream[kState].controller[kRelease]();
      stream[kState].reader = undefined;
      reader[kState].stream = undefined;
    }
    function readableStreamBYOBReaderReadView(reader, view, options) {
      if (!isReadableStreamBYOBReader(reader))
        throw new ERR_INVALID_THIS("ReadableStreamBYOBReader");
      validateBuffer(view, "view");
      validateObject(options, "options", kValidateObjectAllowObjectsAndNull);
      const viewByteLength = ArrayBufferViewGetByteLength(view);
      const viewBuffer = ArrayBufferViewGetBuffer(view);
      if (isSharedArrayBuffer(viewBuffer)) {
        throw new ERR_INVALID_ARG_VALUE("view", view, "must not be backed by a SharedArrayBuffer");
      }
      const viewBufferByteLength = ArrayBufferPrototypeGetByteLength(viewBuffer);
      if (viewByteLength === 0 || viewBufferByteLength === 0) {
        throw new ERR_INVALID_STATE.TypeError("View or Viewed ArrayBuffer is zero-length or detached");
      }
      const min = options?.min ?? 1;
      validateNumber(min, "options.min");
      if (!NumberIsInteger(min))
        throw new ERR_INVALID_ARG_VALUE("options.min", min, "must be an integer");
      if (min <= 0)
        throw new ERR_INVALID_ARG_VALUE("options.min", min, "must be greater than 0");
      if (!isDataView(view)) {
        if (min > TypedArrayPrototypeGetLength(view)) {
          throw new ERR_OUT_OF_RANGE("options.min", "<= view.length", min);
        }
      } else if (min > viewByteLength) {
        throw new ERR_OUT_OF_RANGE("options.min", "<= view.byteLength", min);
      }
      if (reader[kState].stream === undefined) {
        throw new ERR_INVALID_STATE.TypeError("The reader is not attached to a stream");
      }
      const readIntoRequest = new ReadIntoRequest;
      readableStreamBYOBReaderRead(reader, view, min, readIntoRequest);
      return readIntoRequest.promise;
    }
    function readableStreamBYOBReaderRead(reader, view, min, readIntoRequest) {
      const {
        stream
      } = reader[kState];
      assert(stream !== undefined);
      stream[kState].disturbed = true;
      if (stream[kState].state === "errored") {
        readIntoRequest[kError](stream[kState].storedError);
        return;
      }
      readableByteStreamControllerPullInto(stream[kState].controller, view, min, readIntoRequest);
    }
    function readableStreamDefaultReaderRead(reader, readRequest) {
      const {
        stream
      } = reader[kState];
      assert(stream !== undefined);
      stream[kState].disturbed = true;
      switch (stream[kState].state) {
        case "closed":
          readRequest[kClose]();
          break;
        case "errored":
          readRequest[kError](stream[kState].storedError);
          break;
        case "readable":
          stream[kState].controller[kPull](readRequest);
      }
    }
    function setupReadableStreamBYOBReader(reader, stream) {
      if (isReadableStreamLocked(stream))
        throw new ERR_INVALID_STATE.TypeError("ReadableStream is locked");
      const {
        controller
      } = stream[kState];
      if (!isReadableByteStreamController(controller))
        throw new ERR_INVALID_ARG_VALUE("stream", stream, "must be a byte stream");
      readableStreamReaderGenericInitialize(reader, stream);
      reader[kState].readIntoRequests = kEmptyQueue;
    }
    function setupReadableStreamDefaultReader(reader, stream) {
      if (isReadableStreamLocked(stream))
        throw new ERR_INVALID_STATE.TypeError("ReadableStream is locked");
      readableStreamReaderGenericInitialize(reader, stream);
      reader[kState].readRequests = kEmptyQueue;
    }
    function readableStreamDefaultControllerClose(controller) {
      if (!readableStreamDefaultControllerCanCloseOrEnqueue(controller))
        return;
      controller[kState].closeRequested = true;
      if (!controller[kState].queue.length) {
        readableStreamDefaultControllerClearAlgorithms(controller);
        readableStreamClose(controller[kState].stream);
      }
    }
    function readableStreamDefaultControllerEnqueue(controller, chunk) {
      const controllerState = controller[kState];
      const stream = controllerState.stream;
      if (controllerState.closeRequested || stream[kState].state !== "readable")
        return;
      const reader = stream[kState].reader;
      if (reader !== undefined && reader[kState] !== undefined && reader[kType] === "ReadableStreamDefaultReader" && reader[kState].readRequests.length) {
        readableStreamFulfillReadRequest(stream, chunk, false);
      } else if (controllerState.sizeAlgorithm === defaultSizeAlgorithm) {
        materializeQueue(controllerState).pushPair(chunk, 1);
        controllerState.queueTotalSize++;
        if (controllerState.started && controllerState.highWaterMark - controllerState.queueTotalSize > 0) {
          readableStreamDefaultControllerPull(controller);
        }
        return;
      } else {
        try {
          const chunkSize = FunctionPrototypeCall(controllerState.sizeAlgorithm, undefined, chunk);
          enqueueValueWithSize(controller, chunk, chunkSize);
        } catch (error) {
          readableStreamDefaultControllerError(controller, error);
          throw error;
        }
      }
      readableStreamDefaultControllerCallPullIfNeeded(controller);
    }
    function readableStreamDefaultControllerHasBackpressure(controller) {
      return !readableStreamDefaultControllerShouldCallPull(controller);
    }
    function readableStreamDefaultControllerCanCloseOrEnqueue(controller) {
      const {
        stream
      } = controller[kState];
      return !controller[kState].closeRequested && stream[kState].state === "readable";
    }
    function readableStreamDefaultControllerGetDesiredSize(controller) {
      const {
        stream,
        highWaterMark,
        queueTotalSize
      } = controller[kState];
      switch (stream[kState].state) {
        case "errored":
          return null;
        case "closed":
          return 0;
        default:
          return highWaterMark - queueTotalSize;
      }
    }
    function readableStreamDefaultControllerShouldCallPull(controller) {
      const controllerState = controller[kState];
      const stream = controllerState.stream;
      if (controllerState.closeRequested || stream[kState].state !== "readable" || !controllerState.started)
        return false;
      const reader = stream[kState].reader;
      if (reader !== undefined && reader[kState] !== undefined && reader[kType] === "ReadableStreamDefaultReader" && reader[kState].readRequests.length) {
        return true;
      }
      return controllerState.highWaterMark - controllerState.queueTotalSize > 0;
    }
    function readableStreamDefaultControllerCallPullIfNeeded(controller) {
      if (!readableStreamDefaultControllerShouldCallPull(controller))
        return;
      readableStreamDefaultControllerPull(controller);
    }
    function readableStreamDefaultControllerPull(controller) {
      if (controller[kState].pullAlgorithm === nonOpCallback)
        return;
      if (controller[kState].pulling) {
        controller[kState].pullAgain = true;
        return;
      }
      assert(!controller[kState].pullAgain);
      controller[kState].pulling = true;
      if (controller[kState].pullFulfilled === undefined) {
        controller[kState].pullFulfilled = () => {
          controller[kState].pulling = false;
          if (controller[kState].pullAgain) {
            controller[kState].pullAgain = false;
            readableStreamDefaultControllerCallPullIfNeeded(controller);
          }
        };
        controller[kState].pullRejected = (error) => readableStreamDefaultControllerError(controller, error);
      }
      let result;
      try {
        result = controller[kState].pullAlgorithm(controller);
      } catch (error) {
        result = PromiseReject(error);
      }
      thenAlgorithmResult(result, controller[kState].pullFulfilled, controller[kState].pullRejected);
    }
    function readableStreamDefaultControllerClearAlgorithms(controller) {
      controller[kState].pullAlgorithm = undefined;
      controller[kState].cancelAlgorithm = undefined;
      controller[kState].sizeAlgorithm = undefined;
    }
    function readableStreamDefaultControllerError(controller, error) {
      const {
        stream
      } = controller[kState];
      if (stream[kState].state === "readable") {
        resetQueue(controller);
        readableStreamDefaultControllerClearAlgorithms(controller);
        readableStreamError(stream, error);
      }
    }
    function readableStreamDefaultControllerCancelSteps(controller, reason) {
      resetQueue(controller);
      const result = controller[kState].cancelAlgorithm(reason, controller);
      readableStreamDefaultControllerClearAlgorithms(controller);
      return result;
    }
    function readableStreamDefaultControllerPullSteps(controller, readRequest) {
      const {
        stream,
        queue
      } = controller[kState];
      if (queue.length) {
        const chunk = dequeueValue(controller);
        if (controller[kState].closeRequested && !queue.length) {
          readableStreamDefaultControllerClearAlgorithms(controller);
          readableStreamClose(stream);
        } else if (!controller[kState].closeRequested && controller[kState].started && controller[kState].highWaterMark - controller[kState].queueTotalSize > 0) {
          readableStreamDefaultControllerPull(controller);
        }
        readRequest[kChunk](chunk);
        return;
      }
      readableStreamAddReadRequest(stream, readRequest);
      if (controller[kState].started)
        readableStreamDefaultControllerPull(controller);
    }
    function setupReadableStreamDefaultController(stream, controller, startAlgorithm, pullAlgorithm, cancelAlgorithm, highWaterMark, sizeAlgorithm) {
      assert(stream[kState].controller === undefined);
      controller[kState] = {
        cancelAlgorithm,
        closeRequested: false,
        highWaterMark,
        pullAgain: false,
        pullAlgorithm,
        pulling: false,
        pullFulfilled: undefined,
        pullRejected: undefined,
        queue: kEmptyQueue,
        queueTotalSize: 0,
        started: false,
        sizeAlgorithm,
        stream,
        transformStream: undefined
      };
      stream[kState].controller = controller;
      const startResult = startAlgorithm();
      if (startResult === kDeferredStart)
        return;
      const startFulfilled = startResult === null || typeof startResult !== "object" && typeof startResult !== "function";
      if (startFulfilled && pullAlgorithm === nonOpCallback) {
        controller[kState].started = true;
        return;
      }
      const started = () => readableStreamDefaultControllerStarted(controller);
      if (startFulfilled) {
        queueMicrotask(started);
        return;
      }
      PromisePrototypeThen(new Promise2((r) => r(startResult)), started, (error) => readableStreamDefaultControllerError(controller, error));
    }
    function readableStreamDefaultControllerStarted(controller) {
      controller[kState].started = true;
      assert(!controller[kState].pulling);
      assert(!controller[kState].pullAgain);
      readableStreamDefaultControllerCallPullIfNeeded(controller);
    }
    function setupReadableStreamDefaultControllerFromSource(stream, source, highWaterMark, sizeAlgorithm) {
      const controller = new ReadableStreamDefaultController(kSkipThrow);
      const start = source?.start;
      const pull = source?.pull;
      const cancel = source?.cancel;
      const startAlgorithm = start ? FunctionPrototypeBind(start, source, controller) : nonOpCallback;
      const pullAlgorithm = pull ? createRawCallback1Param("source.pull", pull, source) : nonOpCallback;
      const cancelAlgorithm = cancel ? createPromiseCallback1Param("source.cancel", cancel, source) : nonOpCancel;
      setupReadableStreamDefaultController(stream, controller, startAlgorithm, pullAlgorithm, cancelAlgorithm, highWaterMark, sizeAlgorithm);
    }
    function readableByteStreamControllerClose(controller) {
      const {
        closeRequested,
        pendingPullIntos,
        queueTotalSize,
        stream
      } = controller[kState];
      if (closeRequested || stream[kState].state !== "readable")
        return;
      if (queueTotalSize) {
        controller[kState].closeRequested = true;
        return;
      }
      if (pendingPullIntos.length) {
        const firstPendingPullInto = pendingPullIntos.peek();
        if (firstPendingPullInto.bytesFilled % firstPendingPullInto.elementSize !== 0) {
          const error = new ERR_INVALID_STATE.TypeError("Partial read");
          readableByteStreamControllerError(controller, error);
          throw error;
        }
      }
      readableByteStreamControllerClearAlgorithms(controller);
      readableStreamClose(stream);
    }
    function readableByteStreamControllerCommitPullIntoDescriptor(stream, desc) {
      assert(stream[kState].state !== "errored");
      assert(desc.type !== "none");
      let done = false;
      if (stream[kState].state === "closed") {
        assert(desc.bytesFilled % desc.elementSize === 0);
        done = true;
      }
      const filledView = readableByteStreamControllerConvertPullIntoDescriptor(desc);
      if (desc.type === "default") {
        readableStreamFulfillReadRequest(stream, filledView, done);
      } else {
        assert(desc.type === "byob");
        readableStreamFulfillReadIntoRequest(stream, filledView, done);
      }
    }
    function readableByteStreamControllerCommitPullIntoDescriptors(stream, descriptors) {
      for (let i = 0;i < descriptors.length; ++i) {
        readableByteStreamControllerCommitPullIntoDescriptor(stream, descriptors[i]);
      }
    }
    function readableByteStreamControllerInvalidateBYOBRequest(controller) {
      if (controller[kState].byobRequest === null)
        return;
      controller[kState].byobRequest[kState].controller = undefined;
      controller[kState].byobRequest[kState].view = null;
      controller[kState].byobRequest = null;
    }
    function readableByteStreamControllerClearAlgorithms(controller) {
      controller[kState].pullAlgorithm = undefined;
      controller[kState].cancelAlgorithm = undefined;
    }
    function readableByteStreamControllerClearPendingPullIntos(controller) {
      readableByteStreamControllerInvalidateBYOBRequest(controller);
      controller[kState].pendingPullIntos = kEmptyQueue;
    }
    function readableByteStreamControllerGetDesiredSize(controller) {
      const {
        stream,
        highWaterMark,
        queueTotalSize
      } = controller[kState];
      switch (stream[kState].state) {
        case "errored":
          return null;
        case "closed":
          return 0;
        default:
          return highWaterMark - queueTotalSize;
      }
    }
    function readableByteStreamControllerShouldCallPull(controller) {
      const controllerState = controller[kState];
      const stream = controllerState.stream;
      if (stream[kState].state !== "readable" || controllerState.closeRequested || !controllerState.started) {
        return false;
      }
      const reader = stream[kState].reader;
      if (reader !== undefined && reader[kState] !== undefined) {
        const type = reader[kType];
        if (type === "ReadableStreamDefaultReader") {
          if (reader[kState].readRequests.length)
            return true;
        } else if (type === "ReadableStreamBYOBReader") {
          if (reader[kState].readIntoRequests.length)
            return true;
        }
      }
      return controllerState.highWaterMark - controllerState.queueTotalSize > 0;
    }
    function readableByteStreamControllerHandleQueueDrain(controller) {
      const {
        closeRequested,
        queueTotalSize,
        stream
      } = controller[kState];
      assert(stream[kState].state === "readable");
      if (!queueTotalSize && closeRequested) {
        readableByteStreamControllerClearAlgorithms(controller);
        readableStreamClose(stream);
        return;
      }
      readableByteStreamControllerCallPullIfNeeded(controller);
    }
    function readableByteStreamControllerPullInto(controller, view, min, readIntoRequest) {
      const {
        closeRequested,
        stream,
        pendingPullIntos
      } = controller[kState];
      let elementSize = 1;
      let ctor = DataView2;
      if (isArrayBufferView(view) && !isDataView(view)) {
        elementSize = view.constructor.BYTES_PER_ELEMENT;
        ctor = view.constructor;
      }
      const minimumFill = min * elementSize;
      assert(minimumFill >= elementSize && minimumFill <= view.byteLength);
      assert(minimumFill % elementSize === 0);
      const buffer = ArrayBufferViewGetBuffer(view);
      const byteOffset = ArrayBufferViewGetByteOffset(view);
      const byteLength = ArrayBufferViewGetByteLength(view);
      const bufferByteLength = ArrayBufferPrototypeGetByteLength(buffer);
      let transferredBuffer;
      try {
        transferredBuffer = ArrayBufferPrototypeTransfer(buffer);
      } catch (error) {
        readIntoRequest[kError](error);
        return;
      }
      const desc = {
        buffer: transferredBuffer,
        bufferByteLength,
        byteOffset,
        byteLength,
        bytesFilled: 0,
        minimumFill,
        elementSize,
        ctor,
        type: "byob"
      };
      if (pendingPullIntos.length) {
        pendingPullIntos.push(desc);
        readableStreamAddReadIntoRequest(stream, readIntoRequest);
        return;
      }
      if (stream[kState].state === "closed") {
        const emptyView = new ctor(desc.buffer, byteOffset, 0);
        readIntoRequest[kClose](emptyView);
        return;
      }
      if (controller[kState].queueTotalSize) {
        if (readableByteStreamControllerFillPullIntoDescriptorFromQueue(controller, desc)) {
          const filledView = readableByteStreamControllerConvertPullIntoDescriptor(desc);
          readableByteStreamControllerHandleQueueDrain(controller);
          readIntoRequest[kChunk](filledView);
          return;
        }
        if (closeRequested) {
          const error = new ERR_INVALID_STATE.TypeError("ReadableStream closed");
          readableByteStreamControllerError(controller, error);
          readIntoRequest[kError](error);
          return;
        }
      }
      materializePendingPullIntos(controller[kState]).push(desc);
      readableStreamAddReadIntoRequest(stream, readIntoRequest);
      readableByteStreamControllerCallPullIfNeeded(controller);
    }
    function materializePendingPullIntos(state) {
      const pendingPullIntos = state.pendingPullIntos;
      if (pendingPullIntos === kEmptyQueue)
        return state.pendingPullIntos = new Queue;
      return pendingPullIntos;
    }
    function readableByteStreamControllerRespondInternal(controller, bytesWritten) {
      const {
        stream,
        pendingPullIntos
      } = controller[kState];
      const desc = pendingPullIntos.peek();
      readableByteStreamControllerInvalidateBYOBRequest(controller);
      if (stream[kState].state === "closed") {
        if (bytesWritten)
          throw new ERR_INVALID_STATE.TypeError("Controller is closed but view is not zero-length");
        readableByteStreamControllerRespondInClosedState(controller, desc);
      } else {
        assert(stream[kState].state === "readable");
        if (!bytesWritten)
          throw new ERR_INVALID_STATE.TypeError("View cannot be zero-length");
        readableByteStreamControllerRespondInReadableState(controller, bytesWritten, desc);
      }
      readableByteStreamControllerCallPullIfNeeded(controller);
    }
    function readableByteStreamControllerRespond(controller, bytesWritten) {
      const {
        pendingPullIntos,
        stream
      } = controller[kState];
      assert(pendingPullIntos.length);
      const desc = pendingPullIntos.peek();
      if (stream[kState].state === "closed") {
        if (bytesWritten !== 0)
          throw new ERR_INVALID_ARG_VALUE("bytesWritten", bytesWritten);
      } else {
        assert(stream[kState].state === "readable");
        if (!bytesWritten)
          throw new ERR_INVALID_ARG_VALUE("bytesWritten", bytesWritten);
        if (desc.bytesFilled + bytesWritten > desc.byteLength)
          throw new ERR_INVALID_ARG_VALUE.RangeError("bytesWritten", bytesWritten);
      }
      desc.buffer = ArrayBufferPrototypeTransfer(desc.buffer);
      readableByteStreamControllerRespondInternal(controller, bytesWritten);
    }
    function readableByteStreamControllerRespondInClosedState(controller, desc) {
      assert(desc.bytesFilled % desc.elementSize === 0);
      if (desc.type === "none") {
        readableByteStreamControllerShiftPendingPullInto(controller);
      }
      const {
        stream
      } = controller[kState];
      if (readableStreamHasBYOBReader(stream)) {
        const filledPullIntos = [];
        for (let i = 0;i < readableStreamGetNumReadIntoRequests(stream); ++i) {
          ArrayPrototypePush(filledPullIntos, readableByteStreamControllerShiftPendingPullInto(controller));
        }
        readableByteStreamControllerCommitPullIntoDescriptors(stream, filledPullIntos);
      }
    }
    function readableByteStreamControllerFillHeadPullIntoDescriptor(controller, size, desc) {
      const {
        pendingPullIntos,
        byobRequest
      } = controller[kState];
      assert(!pendingPullIntos.length || pendingPullIntos.peek() === desc);
      assert(byobRequest === null);
      desc.bytesFilled += size;
    }
    function readableByteStreamControllerEnqueue(controller, chunk) {
      const {
        closeRequested,
        pendingPullIntos,
        queue,
        stream
      } = controller[kState];
      const buffer = ArrayBufferViewGetBuffer(chunk);
      const byteOffset = ArrayBufferViewGetByteOffset(chunk);
      const byteLength = ArrayBufferViewGetByteLength(chunk);
      if (closeRequested || stream[kState].state !== "readable")
        return;
      const transferredBuffer = ArrayBufferPrototypeTransfer(buffer);
      if (pendingPullIntos.length) {
        const firstPendingPullInto = pendingPullIntos.peek();
        if (ArrayBufferPrototypeGetDetached(firstPendingPullInto.buffer)) {
          throw new ERR_INVALID_STATE.TypeError("Destination ArrayBuffer is detached");
        }
        if (controller[kState].byobRequest !== null) {
          readableByteStreamControllerInvalidateBYOBRequest(controller);
          firstPendingPullInto.buffer = ArrayBufferPrototypeTransfer(firstPendingPullInto.buffer);
        }
        if (firstPendingPullInto.type === "none") {
          readableByteStreamControllerEnqueueDetachedPullIntoToQueue(controller, firstPendingPullInto);
        }
      }
      const { reader } = stream[kState];
      if (reader !== undefined && reader[kState] !== undefined && reader[kType] === "ReadableStreamDefaultReader") {
        const { readRequests } = reader[kState];
        if (readRequests.length && controller[kState].queueTotalSize > 0) {
          readableByteStreamControllerProcessReadRequestsUsingQueue(controller);
        }
        if (!readRequests.length) {
          readableByteStreamControllerEnqueueChunkToQueue(controller, transferredBuffer, byteOffset, byteLength);
        } else {
          assert(!queue.length);
          if (pendingPullIntos.length) {
            assert(pendingPullIntos.peek().type === "default");
            readableByteStreamControllerShiftPendingPullInto(controller);
          }
          const transferredView = new Uint8Array2(transferredBuffer, byteOffset, byteLength);
          const readRequest = readRequests.shift();
          readRequest[kChunk](transferredView);
        }
      } else if (readableStreamHasBYOBReader(stream)) {
        readableByteStreamControllerEnqueueChunkToQueue(controller, transferredBuffer, byteOffset, byteLength);
        const filledPullIntos = readableByteStreamControllerProcessPullIntoDescriptorsUsingQueue(controller);
        readableByteStreamControllerCommitPullIntoDescriptors(stream, filledPullIntos);
      } else {
        assert(!isReadableStreamLocked(stream));
        readableByteStreamControllerEnqueueChunkToQueue(controller, transferredBuffer, byteOffset, byteLength);
      }
      readableByteStreamControllerCallPullIfNeeded(controller);
    }
    function readableByteStreamControllerEnqueueClonedChunkToQueue(controller, buffer, byteOffset, byteLength) {
      let cloneResult;
      try {
        cloneResult = ArrayBufferPrototypeSlice(buffer, byteOffset, byteOffset + byteLength);
      } catch (error) {
        readableByteStreamControllerError(controller, error);
        throw error;
      }
      readableByteStreamControllerEnqueueChunkToQueue(controller, cloneResult, 0, byteLength);
    }
    function readableByteStreamControllerEnqueueChunkToQueue(controller, buffer, byteOffset, byteLength) {
      const state = controller[kState];
      materializeQueue(state).push({
        buffer,
        byteOffset,
        byteLength
      });
      state.queueTotalSize += byteLength;
    }
    function readableByteStreamControllerEnqueueDetachedPullIntoToQueue(controller, desc) {
      const {
        buffer,
        byteOffset,
        bytesFilled,
        type
      } = desc;
      assert(type === "none");
      if (bytesFilled > 0) {
        readableByteStreamControllerEnqueueClonedChunkToQueue(controller, buffer, byteOffset, bytesFilled);
      }
      readableByteStreamControllerShiftPendingPullInto(controller);
    }
    function readableByteStreamControllerFillPullIntoDescriptorFromQueue(controller, desc) {
      const {
        buffer,
        byteLength,
        byteOffset,
        bytesFilled,
        minimumFill,
        elementSize
      } = desc;
      const maxBytesToCopy = MathMin(controller[kState].queueTotalSize, byteLength - bytesFilled);
      const maxBytesFilled = bytesFilled + maxBytesToCopy;
      const maxAlignedBytes = maxBytesFilled - maxBytesFilled % elementSize;
      let totalBytesToCopyRemaining = maxBytesToCopy;
      let ready = false;
      assert(!ArrayBufferPrototypeGetDetached(buffer));
      assert(bytesFilled < minimumFill);
      if (maxAlignedBytes >= minimumFill) {
        totalBytesToCopyRemaining = maxAlignedBytes - bytesFilled;
        ready = true;
      }
      const {
        queue
      } = controller[kState];
      while (totalBytesToCopyRemaining) {
        const headOfQueue = queue.peek();
        const bytesToCopy = MathMin(totalBytesToCopyRemaining, headOfQueue.byteLength);
        const destStart = byteOffset + desc.bytesFilled;
        assert(canCopyArrayBuffer(buffer, destStart, headOfQueue.buffer, headOfQueue.byteOffset, bytesToCopy));
        copyArrayBuffer(buffer, destStart, headOfQueue.buffer, headOfQueue.byteOffset, bytesToCopy);
        if (headOfQueue.byteLength === bytesToCopy) {
          queue.shift();
        } else {
          headOfQueue.byteOffset += bytesToCopy;
          headOfQueue.byteLength -= bytesToCopy;
        }
        controller[kState].queueTotalSize -= bytesToCopy;
        readableByteStreamControllerFillHeadPullIntoDescriptor(controller, bytesToCopy, desc);
        totalBytesToCopyRemaining -= bytesToCopy;
      }
      if (!ready) {
        assert(!controller[kState].queueTotalSize);
        assert(desc.bytesFilled > 0);
        assert(desc.bytesFilled < minimumFill);
      }
      return ready;
    }
    function readableByteStreamControllerProcessPullIntoDescriptorsUsingQueue(controller) {
      const {
        closeRequested,
        pendingPullIntos
      } = controller[kState];
      assert(!closeRequested);
      const filledPullIntos = [];
      while (pendingPullIntos.length) {
        if (!controller[kState].queueTotalSize)
          break;
        const desc = pendingPullIntos.peek();
        if (readableByteStreamControllerFillPullIntoDescriptorFromQueue(controller, desc)) {
          readableByteStreamControllerShiftPendingPullInto(controller);
          ArrayPrototypePush(filledPullIntos, desc);
        }
      }
      return filledPullIntos;
    }
    function readableByteStreamControllerRespondInReadableState(controller, bytesWritten, desc) {
      const {
        stream
      } = controller[kState];
      const {
        buffer,
        bytesFilled,
        byteLength,
        type
      } = desc;
      if (bytesFilled + bytesWritten > byteLength)
        throw new ERR_INVALID_STATE.RangeError("The buffer size is invalid");
      readableByteStreamControllerFillHeadPullIntoDescriptor(controller, bytesWritten, desc);
      if (type === "none") {
        readableByteStreamControllerEnqueueDetachedPullIntoToQueue(controller, desc);
        const filledPullIntos = readableByteStreamControllerProcessPullIntoDescriptorsUsingQueue(controller);
        readableByteStreamControllerCommitPullIntoDescriptors(stream, filledPullIntos);
        return;
      }
      if (desc.bytesFilled < desc.minimumFill)
        return;
      readableByteStreamControllerShiftPendingPullInto(controller);
      const remainderSize = desc.bytesFilled % desc.elementSize;
      if (remainderSize) {
        const end = desc.byteOffset + desc.bytesFilled;
        const start = end - remainderSize;
        const remainder = ArrayBufferPrototypeSlice(buffer, start, end);
        readableByteStreamControllerEnqueueChunkToQueue(controller, remainder, 0, ArrayBufferPrototypeGetByteLength(remainder));
      }
      desc.bytesFilled -= remainderSize;
      const filledPullIntos = readableByteStreamControllerProcessPullIntoDescriptorsUsingQueue(controller);
      readableByteStreamControllerCommitPullIntoDescriptor(stream, desc);
      readableByteStreamControllerCommitPullIntoDescriptors(stream, filledPullIntos);
    }
    function readableByteStreamControllerRespondWithNewView(controller, view) {
      const {
        stream,
        pendingPullIntos
      } = controller[kState];
      assert(pendingPullIntos.length);
      const desc = pendingPullIntos.peek();
      assert(stream[kState].state !== "errored");
      const viewByteLength = ArrayBufferViewGetByteLength(view);
      const viewByteOffset = ArrayBufferViewGetByteOffset(view);
      const viewBuffer = ArrayBufferViewGetBuffer(view);
      const viewBufferByteLength = ArrayBufferPrototypeGetByteLength(viewBuffer);
      if (stream[kState].state === "closed") {
        if (viewByteLength !== 0)
          throw new ERR_INVALID_STATE.TypeError("View is not zero-length");
      } else {
        assert(stream[kState].state === "readable");
        if (viewByteLength === 0)
          throw new ERR_INVALID_STATE.TypeError("View is zero-length");
      }
      const {
        byteOffset,
        byteLength,
        bytesFilled,
        bufferByteLength
      } = desc;
      if (byteOffset + bytesFilled !== viewByteOffset)
        throw new ERR_INVALID_ARG_VALUE.RangeError("view", view);
      if (bytesFilled + viewByteLength > byteLength)
        throw new ERR_INVALID_ARG_VALUE.RangeError("view", view);
      if (bufferByteLength !== viewBufferByteLength)
        throw new ERR_INVALID_ARG_VALUE.RangeError("view", view);
      desc.buffer = ArrayBufferPrototypeTransfer(viewBuffer);
      readableByteStreamControllerRespondInternal(controller, viewByteLength);
    }
    function readableByteStreamControllerShiftPendingPullInto(controller) {
      assert(controller[kState].byobRequest === null);
      return controller[kState].pendingPullIntos.shift();
    }
    function readableByteStreamControllerCallPullIfNeeded(controller) {
      if (!readableByteStreamControllerShouldCallPull(controller))
        return;
      if (controller[kState].pullAlgorithm === nonOpCallback)
        return;
      if (controller[kState].pulling) {
        controller[kState].pullAgain = true;
        return;
      }
      assert(!controller[kState].pullAgain);
      controller[kState].pulling = true;
      if (controller[kState].pullFulfilled === undefined) {
        controller[kState].pullFulfilled = () => {
          controller[kState].pulling = false;
          if (controller[kState].pullAgain) {
            controller[kState].pullAgain = false;
            readableByteStreamControllerCallPullIfNeeded(controller);
          }
        };
        controller[kState].pullRejected = (error) => readableByteStreamControllerError(controller, error);
      }
      let result;
      try {
        result = controller[kState].pullAlgorithm(controller);
      } catch (error) {
        result = PromiseReject(error);
      }
      thenAlgorithmResult(result, controller[kState].pullFulfilled, controller[kState].pullRejected);
    }
    function readableByteStreamControllerError(controller, error) {
      const {
        stream
      } = controller[kState];
      if (stream[kState].state !== "readable")
        return;
      readableByteStreamControllerClearPendingPullIntos(controller);
      resetQueue(controller);
      readableByteStreamControllerClearAlgorithms(controller);
      readableStreamError(stream, error);
    }
    function readableByteStreamControllerCancelSteps(controller, reason) {
      readableByteStreamControllerClearPendingPullIntos(controller);
      resetQueue(controller);
      const result = controller[kState].cancelAlgorithm(reason);
      readableByteStreamControllerClearAlgorithms(controller);
      return result;
    }
    function readableByteStreamControllerDequeueChunk(controller) {
      assert(controller[kState].queueTotalSize > 0);
      const {
        buffer,
        byteOffset,
        byteLength
      } = controller[kState].queue.shift();
      controller[kState].queueTotalSize -= byteLength;
      readableByteStreamControllerHandleQueueDrain(controller);
      return new Uint8Array2(buffer, byteOffset, byteLength);
    }
    function readableByteStreamControllerFillReadRequestFromQueue(controller, readRequest) {
      readRequest[kChunk](readableByteStreamControllerDequeueChunk(controller));
    }
    function readableByteStreamControllerProcessReadRequestsUsingQueue(controller) {
      const {
        stream,
        queueTotalSize
      } = controller[kState];
      const { reader } = stream[kState];
      assert(isReadableStreamDefaultReader(reader));
      while (reader[kState].readRequests.length > 0) {
        if (queueTotalSize === 0) {
          return;
        }
        readableByteStreamControllerFillReadRequestFromQueue(controller, reader[kState].readRequests.shift());
      }
    }
    function readableByteStreamControllerPullSteps(controller, readRequest) {
      const {
        queueTotalSize,
        stream
      } = controller[kState];
      assert(readableStreamHasDefaultReader(stream));
      if (queueTotalSize) {
        assert(!readableStreamGetNumReadRequests(stream));
        readableByteStreamControllerFillReadRequestFromQueue(controller, readRequest);
        return;
      }
      const {
        autoAllocateChunkSize
      } = controller[kState];
      if (autoAllocateChunkSize !== undefined) {
        try {
          const buffer = new ArrayBuffer2(autoAllocateChunkSize);
          materializePendingPullIntos(controller[kState]).push({
            buffer,
            bufferByteLength: autoAllocateChunkSize,
            byteOffset: 0,
            byteLength: autoAllocateChunkSize,
            bytesFilled: 0,
            minimumFill: 1,
            elementSize: 1,
            ctor: Uint8Array2,
            type: "default"
          });
        } catch (error) {
          readRequest[kError](error);
          return;
        }
      }
      readableStreamAddReadRequest(stream, readRequest);
      readableByteStreamControllerCallPullIfNeeded(controller);
    }
    function setupReadableByteStreamController(stream, controller, startAlgorithm, pullAlgorithm, cancelAlgorithm, highWaterMark, autoAllocateChunkSize) {
      assert(stream[kState].controller === undefined);
      if (autoAllocateChunkSize !== undefined) {
        assert(NumberIsInteger(autoAllocateChunkSize));
        assert(autoAllocateChunkSize > 0);
      }
      controller[kState] = {
        byobRequest: null,
        closeRequested: false,
        pullAgain: false,
        pulling: false,
        pullFulfilled: undefined,
        pullRejected: undefined,
        started: false,
        stream,
        queue: kEmptyQueue,
        queueTotalSize: 0,
        highWaterMark,
        pullAlgorithm,
        cancelAlgorithm,
        autoAllocateChunkSize,
        pendingPullIntos: kEmptyQueue
      };
      stream[kState].controller = controller;
      const startResult = startAlgorithm();
      const startFulfilled = startResult === null || typeof startResult !== "object" && typeof startResult !== "function";
      if (startFulfilled && pullAlgorithm === nonOpCallback) {
        controller[kState].started = true;
        return;
      }
      const started = () => {
        controller[kState].started = true;
        assert(!controller[kState].pulling);
        assert(!controller[kState].pullAgain);
        readableByteStreamControllerCallPullIfNeeded(controller);
      };
      if (startFulfilled) {
        queueMicrotask(started);
        return;
      }
      PromisePrototypeThen(new Promise2((r) => r(startResult)), started, (error) => readableByteStreamControllerError(controller, error));
    }
    function setupReadableByteStreamControllerFromSource(stream, source, highWaterMark) {
      const controller = new ReadableByteStreamController(kSkipThrow);
      const start = source?.start;
      const pull = source?.pull;
      const cancel = source?.cancel;
      const autoAllocateChunkSize = source?.autoAllocateChunkSize;
      const startAlgorithm = start ? FunctionPrototypeBind(start, source, controller) : nonOpCallback;
      const pullAlgorithm = pull ? createRawCallback1Param("source.pull", pull, source) : nonOpCallback;
      const cancelAlgorithm = cancel ? createPromiseCallback1Param("source.cancel", cancel, source) : nonOpCancel;
      if (autoAllocateChunkSize === 0) {
        throw new ERR_INVALID_ARG_VALUE("source.autoAllocateChunkSize", autoAllocateChunkSize);
      }
      setupReadableByteStreamController(stream, controller, startAlgorithm, pullAlgorithm, cancelAlgorithm, highWaterMark, autoAllocateChunkSize);
    }
    module.exports = {
      ReadableStream,
      ReadableStreamDefaultReader,
      ReadableStreamBYOBReader,
      ReadableStreamBYOBRequest,
      ReadableByteStreamController,
      ReadableStreamDefaultController,
      TransferredReadableStream,
      isReadableStream,
      isReadableByteStreamController,
      isReadableStreamBYOBRequest,
      isReadableStreamDefaultReader,
      isReadableStreamBYOBReader,
      isWritableStreamDefaultWriter,
      isWritableStreamDefaultController,
      readableStreamPipeTo,
      readableStreamTee,
      readableByteStreamControllerConvertPullIntoDescriptor,
      isReadableStreamLocked,
      readableStreamCancel,
      readableStreamClose,
      readableStreamError,
      readableStreamHasDefaultReader,
      readableStreamGetNumReadRequests,
      readableStreamHasBYOBReader,
      readableStreamGetNumReadIntoRequests,
      readableStreamFulfillReadRequest,
      readableStreamFulfillReadIntoRequest,
      readableStreamAddReadRequest,
      readableStreamAddReadIntoRequest,
      readableStreamReaderGenericCancel,
      readableStreamReaderGenericInitialize,
      readableStreamReaderGenericRelease,
      readableStreamBYOBReaderRead,
      readableStreamDefaultReaderRead,
      kChunk,
      kClose,
      kError,
      setupReadableStreamBYOBReader,
      setupReadableStreamDefaultReader,
      readableStreamDefaultControllerClose,
      readableStreamDefaultControllerEnqueue,
      readableStreamDefaultControllerHasBackpressure,
      readableStreamDefaultControllerCanCloseOrEnqueue,
      readableStreamDefaultControllerGetDesiredSize,
      readableStreamDefaultControllerShouldCallPull,
      readableStreamDefaultControllerCallPullIfNeeded,
      readableStreamDefaultControllerClearAlgorithms,
      readableStreamDefaultControllerError,
      readableStreamDefaultControllerCancelSteps,
      readableStreamDefaultControllerPullSteps,
      readableStreamDefaultControllerStarted,
      setupReadableStreamDefaultController,
      setupReadableStreamDefaultControllerFromSource,
      readableByteStreamControllerClose,
      readableByteStreamControllerCommitPullIntoDescriptor,
      readableByteStreamControllerInvalidateBYOBRequest,
      readableByteStreamControllerClearAlgorithms,
      readableByteStreamControllerClearPendingPullIntos,
      readableByteStreamControllerGetDesiredSize,
      readableByteStreamControllerShouldCallPull,
      readableByteStreamControllerHandleQueueDrain,
      readableByteStreamControllerPullInto,
      readableByteStreamControllerRespondInternal,
      readableByteStreamControllerRespond,
      readableByteStreamControllerRespondInClosedState,
      readableByteStreamControllerFillHeadPullIntoDescriptor,
      readableByteStreamControllerEnqueue,
      readableByteStreamControllerEnqueueChunkToQueue,
      readableByteStreamControllerFillPullIntoDescriptorFromQueue,
      readableByteStreamControllerProcessPullIntoDescriptorsUsingQueue,
      readableByteStreamControllerRespondInReadableState,
      readableByteStreamControllerRespondWithNewView,
      readableByteStreamControllerShiftPendingPullInto,
      readableByteStreamControllerCallPullIfNeeded,
      readableByteStreamControllerError,
      readableByteStreamControllerCancelSteps,
      readableByteStreamControllerPullSteps,
      setupReadableByteStreamController,
      setupReadableByteStreamControllerFromSource,
      createReadableStream,
      createReadableByteStream
    };
  })(require_primordials_web(), require_internal_binding(), require_process());
});

// node/lib/internal/webstreams/transfer.js
var require_transfer = __commonJS(function(exports, module) {
  (function(primordials, internalBinding, process) {
    "use strict";
    const {
      PromiseResolve,
      PromiseWithResolvers
    } = primordials;
    const {
      kState,
      setPromiseHandled
    } = require_util3();
    const {
      DOMException
    } = internalBinding("messaging");
    const {
      ReadableStream,
      readableStreamDefaultControllerEnqueue,
      readableStreamDefaultControllerClose,
      readableStreamDefaultControllerError,
      readableStreamPipeTo
    } = require_readablestream();
    const {
      WritableStream,
      writableStreamDefaultControllerErrorIfNeeded
    } = require_writablestream();
    const assert = require_assert();

    class CrossRealmTransformReadableSource {
      constructor(port, unref) {
        this[kState] = {
          port,
          controller: undefined,
          unref
        };
        port.onmessage = ({ data }) => {
          const {
            controller
          } = this[kState];
          const {
            type,
            value
          } = data;
          switch (type) {
            case "chunk":
              readableStreamDefaultControllerEnqueue(controller, value);
              break;
            case "close":
              readableStreamDefaultControllerClose(controller);
              port.close();
              break;
            case "error":
              readableStreamDefaultControllerError(controller, value);
              port.close();
              break;
          }
        };
        port.onmessageerror = () => {
          const error = new DOMException("Internal transferred ReadableStream error", "DataCloneError");
          port.postMessage({ type: "error", value: error });
          readableStreamDefaultControllerError(this[kState].controller, error);
          port.close();
        };
        port.unref();
      }
      start(controller) {
        this[kState].controller = controller;
      }
      async pull() {
        if (this[kState].unref) {
          this[kState].unref = false;
          this[kState].port.ref();
        }
        this[kState].port.postMessage({ type: "pull" });
      }
      async cancel(reason) {
        try {
          this[kState].port.postMessage({ type: "error", value: reason });
        } catch (error) {
          this[kState].port.postMessage({ type: "error", value: error });
          throw error;
        } finally {
          this[kState].port.close();
        }
      }
    }

    class CrossRealmTransformWritableSink {
      constructor(port, unref) {
        this[kState] = {
          port,
          controller: undefined,
          backpressurePromise: PromiseWithResolvers(),
          unref
        };
        port.onmessage = ({ data }) => {
          assert(typeof data === "object");
          const {
            type,
            value
          } = { ...data };
          assert(typeof type === "string");
          switch (type) {
            case "pull":
              if (this[kState].backpressurePromise !== undefined)
                this[kState].backpressurePromise.resolve();
              this[kState].backpressurePromise = undefined;
              break;
            case "error":
              writableStreamDefaultControllerErrorIfNeeded(this[kState].controller, value);
              if (this[kState].backpressurePromise !== undefined)
                this[kState].backpressurePromise.resolve();
              this[kState].backpressurePromise = undefined;
              break;
          }
        };
        port.onmessageerror = () => {
          const error = new DOMException("Internal transferred ReadableStream error", "DataCloneError");
          port.postMessage({ type: "error", value: error });
          writableStreamDefaultControllerErrorIfNeeded(this[kState].controller, error);
          port.close();
        };
        port.unref();
      }
      start(controller) {
        this[kState].controller = controller;
      }
      async write(chunk) {
        if (this[kState].unref) {
          this[kState].unref = false;
          this[kState].port.ref();
        }
        if (this[kState].backpressurePromise === undefined) {
          this[kState].backpressurePromise = {
            promise: PromiseResolve(),
            resolve: undefined,
            reject: undefined
          };
        }
        await this[kState].backpressurePromise.promise;
        this[kState].backpressurePromise = PromiseWithResolvers();
        try {
          this[kState].port.postMessage({ type: "chunk", value: chunk });
        } catch (error) {
          this[kState].port.postMessage({ type: "error", value: error });
          this[kState].port.close();
          throw error;
        }
      }
      close() {
        this[kState].port.postMessage({ type: "close" });
        this[kState].port.close();
      }
      abort(reason) {
        try {
          this[kState].port.postMessage({ type: "error", value: reason });
        } catch (error) {
          this[kState].port.postMessage({ type: "error", value: error });
          throw error;
        } finally {
          this[kState].port.close();
        }
      }
    }
    function newCrossRealmReadableStream(writable, port) {
      const readable = new ReadableStream(new CrossRealmTransformReadableSource(port, false));
      const promise = readableStreamPipeTo(readable, writable, false, false, false);
      setPromiseHandled(promise);
      return {
        readable,
        promise
      };
    }
    function newCrossRealmWritableSink(readable, port) {
      const writable = new WritableStream(new CrossRealmTransformWritableSink(port, false));
      const promise = readableStreamPipeTo(readable, writable, false, false, false);
      setPromiseHandled(promise);
      return {
        writable,
        promise
      };
    }
    module.exports = {
      newCrossRealmReadableStream,
      newCrossRealmWritableSink,
      CrossRealmTransformWritableSink,
      CrossRealmTransformReadableSource
    };
  })(require_primordials_web(), require_internal_binding(), require_process());
});

// node/lib/internal/webstreams/util.js
var require_util3 = __commonJS(function(exports, module) {
  (function(primordials, internalBinding, process) {
    "use strict";
    const {
      Array: Array2,
      ArrayBufferPrototypeGetByteLength,
      ArrayBufferPrototypeGetDetached,
      ArrayBufferPrototypeSlice,
      DataViewPrototypeGetBuffer,
      DataViewPrototypeGetByteLength,
      DataViewPrototypeGetByteOffset,
      FunctionPrototypeCall,
      MathMax,
      NumberIsNaN,
      ObjectFreeze,
      Promise: Promise2,
      PromisePrototypeThen,
      PromiseReject,
      PromiseResolve,
      Symbol: Symbol2,
      TypedArrayPrototypeGetBuffer,
      TypedArrayPrototypeGetByteLength,
      TypedArrayPrototypeGetByteOffset,
      Uint8Array: Uint8Array2
    } = primordials;
    const {
      codes: {
        ERR_INVALID_ARG_VALUE
      }
    } = require_errors();
    const {
      copyArrayBuffer
    } = internalBinding("buffer");
    const {
      inspect
    } = require_util2();
    const {
      constants: {
        kPending
      },
      getPromiseDetails
    } = internalBinding("util");
    const assert = require_assert();
    const {
      isDataView
    } = require_types();
    const {
      validateFunction
    } = require_validators();
    const kState = Symbol2("kState");
    const kType = Symbol2("kType");
    const getNonWritablePropertyDescriptor = (value) => {
      return {
        __proto__: null,
        configurable: true,
        value
      };
    };
    function extractHighWaterMark(value, defaultHWM) {
      if (value === undefined)
        return defaultHWM;
      const coercedValue = +value;
      if (NumberIsNaN(coercedValue) || coercedValue < 0)
        throw new ERR_INVALID_ARG_VALUE.RangeError("strategy.highWaterMark", value);
      return coercedValue;
    }
    const defaultSizeAlgorithm = () => 1;
    function extractSizeAlgorithm(size) {
      if (size === undefined)
        return defaultSizeAlgorithm;
      validateFunction(size, "strategy.size");
      return size;
    }
    function customInspect(depth, options, name, data) {
      if (depth < 0)
        return this;
      const opts = {
        ...options,
        depth: options.depth == null ? null : options.depth - 1
      };
      return `${name} ${inspect(data, opts)}`;
    }
    function ArrayBufferViewGetBuffer(view) {
      return isDataView(view) ? DataViewPrototypeGetBuffer(view) : TypedArrayPrototypeGetBuffer(view);
    }
    function ArrayBufferViewGetByteLength(view) {
      return isDataView(view) ? DataViewPrototypeGetByteLength(view) : TypedArrayPrototypeGetByteLength(view);
    }
    function ArrayBufferViewGetByteOffset(view) {
      return isDataView(view) ? DataViewPrototypeGetByteOffset(view) : TypedArrayPrototypeGetByteOffset(view);
    }
    function cloneAsUint8Array(view) {
      const buffer = ArrayBufferViewGetBuffer(view);
      const byteOffset = ArrayBufferViewGetByteOffset(view);
      const byteLength = ArrayBufferViewGetByteLength(view);
      return new Uint8Array2(ArrayBufferPrototypeSlice(buffer, byteOffset, byteOffset + byteLength));
    }
    function canCopyArrayBuffer(toBuffer, toIndex, fromBuffer, fromIndex, count) {
      return toBuffer !== fromBuffer && !ArrayBufferPrototypeGetDetached(toBuffer) && !ArrayBufferPrototypeGetDetached(fromBuffer) && toIndex + count <= ArrayBufferPrototypeGetByteLength(toBuffer) && fromIndex + count <= ArrayBufferPrototypeGetByteLength(fromBuffer);
    }
    function isBrandCheck(brand) {
      return (value) => {
        return value != null && value[kState] !== undefined && value[kType] === brand;
      };
    }

    class Queue {
      constructor(listLength = 8) {
        this.head = 0;
        this.tail = 0;
        this.length = 0;
        this.capacityMask = listLength - 1;
        this.list = new Array2(listLength);
        this.dequeuedSize = 0;
      }
      push(entry) {
        if (this.length === this.list.length)
          this.grow();
        const tail = this.tail;
        this.list[tail] = entry;
        this.tail = tail + 1 & this.capacityMask;
        this.length++;
      }
      shift() {
        const head = this.head;
        const list = this.list;
        const entry = list[head];
        list[head] = undefined;
        this.head = head + 1 & this.capacityMask;
        if (--this.length === 0)
          this.rewind();
        return entry;
      }
      peek() {
        return this.list[this.head];
      }
      pushPair(value, size) {
        if (this.length * 2 === this.list.length)
          this.grow();
        const tail = this.tail;
        const list = this.list;
        list[tail] = value;
        list[tail + 1] = size;
        this.tail = tail + 2 & this.capacityMask;
        this.length++;
      }
      shiftPair() {
        const head = this.head;
        const list = this.list;
        const value = list[head];
        this.dequeuedSize = list[head + 1];
        list[head] = undefined;
        list[head + 1] = undefined;
        this.head = head + 2 & this.capacityMask;
        if (--this.length === 0)
          this.rewind();
        return value;
      }
      peekPairValue() {
        return this.list[this.head];
      }
      grow() {
        const list = this.list;
        const capacity = list.length;
        const head = this.head;
        if (head !== 0) {
          const relinearized = new Array2(capacity * 2);
          let n = 0;
          for (let i = head;i < capacity; i++)
            relinearized[n++] = list[i];
          for (let i = 0;i < head; i++)
            relinearized[n++] = list[i];
          this.list = relinearized;
          this.head = 0;
        } else {
          list.length = capacity * 2;
        }
        this.tail = capacity;
        this.capacityMask = capacity * 2 - 1;
      }
      rewind() {
        this.head = 0;
        this.tail = 0;
        if (this.list.length > 1024) {
          this.list.length = 8;
          this.capacityMask = 7;
        }
      }
    }
    const kEmptyQueue = ObjectFreeze(new Queue(0));
    function materializeQueue(state) {
      const queue = state.queue;
      if (queue === kEmptyQueue)
        return state.queue = new Queue;
      return queue;
    }
    function dequeueValue(controller) {
      const state = controller[kState];
      const queue = state.queue;
      assert(queue.length);
      const value = queue.shiftPair();
      state.queueTotalSize = MathMax(0, state.queueTotalSize - queue.dequeuedSize);
      return value;
    }
    function resetQueue(controller) {
      const state = controller[kState];
      state.queue = kEmptyQueue;
      state.queueTotalSize = 0;
    }
    function peekQueueValue(controller) {
      const state = controller[kState];
      assert(state.queue.length);
      return state.queue.peekPairValue();
    }
    function enqueueValueWithSize(controller, value, size) {
      const state = controller[kState];
      const coercedSize = +size;
      if (NumberIsNaN(coercedSize) || coercedSize < 0 || coercedSize === Infinity) {
        throw new ERR_INVALID_ARG_VALUE.RangeError("size", size);
      }
      materializeQueue(state).pushPair(value, coercedSize);
      state.queueTotalSize += coercedSize;
    }
    function createRawCallback1Param(name, fn, thisArg) {
      validateFunction(fn, name);
      return (arg) => FunctionPrototypeCall(fn, thisArg, arg);
    }
    function createRawCallback2Params(name, fn, thisArg) {
      validateFunction(fn, name);
      return (arg1, arg2) => FunctionPrototypeCall(fn, thisArg, arg1, arg2);
    }
    function createPromiseCallback1Param(name, fn, thisArg) {
      validateFunction(fn, name);
      return async (arg) => FunctionPrototypeCall(fn, thisArg, arg);
    }
    function promiseCall1Param(fn, thisArg, arg) {
      let result;
      try {
        result = FunctionPrototypeCall(fn, thisArg, arg);
      } catch (error) {
        return PromiseReject(error);
      }
      return promiseResolvedWith(result);
    }
    function promiseCallNoParams(fn, thisArg) {
      let result;
      try {
        result = FunctionPrototypeCall(fn, thisArg);
      } catch (error) {
        return PromiseReject(error);
      }
      return promiseResolvedWith(result);
    }
    function promiseResolvedWith(value) {
      if (value === null || typeof value !== "object" && typeof value !== "function") {
        return PromiseResolve(value);
      }
      return new Promise2((resolve) => resolve(value));
    }
    const kResolvedPromise = PromiseResolve();
    const kParkedAlgorithmResult = Symbol2("kParkedAlgorithmResult");
    const kDeferredStart = Symbol2("kDeferredStart");
    function deferredStartAlgorithm() {
      return kDeferredStart;
    }
    function thenAlgorithmResult(result, onFulfilled, onRejected) {
      if (result === kParkedAlgorithmResult)
        return;
      if (result === null || typeof result !== "object" && typeof result !== "function") {
        PromisePrototypeThen(kResolvedPromise, onFulfilled);
      } else {
        PromisePrototypeThen(PromiseResolve(result), onFulfilled, onRejected);
      }
    }
    function isPromisePending(promise) {
      if (promise === undefined)
        return false;
      const details = getPromiseDetails(promise);
      return details?.[0] === kPending;
    }
    function resolvedRecord() {
      return {
        promise: PromiseResolve(),
        resolve: undefined,
        reject: undefined
      };
    }
    function rejectedHandledRecord(error) {
      const record = {
        promise: PromiseReject(error),
        resolve: undefined,
        reject: undefined
      };
      setPromiseHandled(record.promise);
      return record;
    }
    const kPendingPromise = new Promise2(() => {});
    function setPromiseHandled(promise) {
      if (promise === kPendingPromise)
        return;
      PromisePrototypeThen(promise, undefined, () => {});
    }
    function nonOpCallback() {}
    async function nonOpCancel() {}
    let transfer;
    function lazyTransfer() {
      if (transfer === undefined)
        transfer = require_transfer();
      return transfer;
    }
    module.exports = {
      ArrayBufferViewGetBuffer,
      ArrayBufferViewGetByteLength,
      ArrayBufferViewGetByteOffset,
      Queue,
      canCopyArrayBuffer,
      cloneAsUint8Array,
      copyArrayBuffer,
      createPromiseCallback1Param,
      createRawCallback1Param,
      createRawCallback2Params,
      customInspect,
      defaultSizeAlgorithm,
      deferredStartAlgorithm,
      dequeueValue,
      enqueueValueWithSize,
      extractHighWaterMark,
      extractSizeAlgorithm,
      getNonWritablePropertyDescriptor,
      isBrandCheck,
      isPromisePending,
      kDeferredStart,
      kEmptyQueue,
      kParkedAlgorithmResult,
      kPendingPromise,
      kResolvedPromise,
      kState,
      kType,
      lazyTransfer,
      materializeQueue,
      nonOpCallback,
      nonOpCancel,
      peekQueueValue,
      promiseCall1Param,
      promiseCallNoParams,
      rejectedHandledRecord,
      resetQueue,
      resolvedRecord,
      setPromiseHandled,
      thenAlgorithmResult
    };
  })(require_primordials_web(), require_internal_binding(), require_process());
});

// node/lib/internal/webstreams/transformstream.js
var require_transformstream = __commonJS(function(exports, module) {
  (function(primordials, internalBinding, process) {
    "use strict";
    const {
      FunctionPrototypeCall,
      ObjectDefineProperties,
      ObjectSetPrototypeOf,
      Promise: Promise2,
      PromisePrototypeThen,
      PromiseReject,
      PromiseResolve,
      PromiseWithResolvers,
      Symbol: Symbol2,
      SymbolToStringTag
    } = primordials;
    const {
      codes: {
        ERR_ILLEGAL_CONSTRUCTOR,
        ERR_INVALID_ARG_VALUE,
        ERR_INVALID_STATE,
        ERR_INVALID_THIS
      }
    } = require_errors();
    const {
      DOMException
    } = internalBinding("messaging");
    const AsyncContextFrame = require_async_context_frame();
    const { enabledHooksExist } = require_async_hooks2();
    const {
      customInspectSymbol: kInspect,
      kEmptyObject,
      kEnumerableProperty
    } = require_util();
    const {
      validateFunction,
      validateObject,
      kValidateObjectAllowObjects,
      kValidateObjectAllowObjectsAndNull
    } = require_validators();
    const {
      kDeserialize,
      kTransfer,
      kTransferList,
      markTransferMode
    } = require_js_transferable();
    const {
      createRawCallback2Params,
      customInspect,
      deferredStartAlgorithm,
      extractHighWaterMark,
      extractSizeAlgorithm,
      getNonWritablePropertyDescriptor,
      isBrandCheck,
      kParkedAlgorithmResult,
      kResolvedPromise,
      kState,
      kType,
      nonOpCallback,
      promiseCall1Param
    } = require_util3();
    const {
      createReadableStream,
      readableStreamDefaultControllerCanCloseOrEnqueue,
      readableStreamDefaultControllerClose,
      readableStreamDefaultControllerEnqueue,
      readableStreamDefaultControllerError,
      readableStreamDefaultControllerGetDesiredSize,
      readableStreamDefaultControllerHasBackpressure,
      readableStreamDefaultControllerStarted
    } = require_readablestream();
    const {
      createWritableStream,
      writableStreamDefaultControllerErrorIfNeeded,
      writableStreamDefaultControllerStarted,
      writableStreamDefaultControllerStartFailed
    } = require_writablestream();
    const assert = require_assert();
    const kSkipThrow = Symbol2("kSkipThrow");

    class TransformStream {
      [kType] = "TransformStream";
      constructor(transformer = kEmptyObject, writableStrategy = kEmptyObject, readableStrategy = kEmptyObject) {
        markTransferMode(this, false, true);
        validateObject(transformer, "transformer", kValidateObjectAllowObjects);
        validateObject(writableStrategy, "writableStrategy", kValidateObjectAllowObjectsAndNull);
        validateObject(readableStrategy, "readableStrategy", kValidateObjectAllowObjectsAndNull);
        const readableType = transformer?.readableType;
        const writableType = transformer?.writableType;
        const start = transformer?.start;
        if (readableType !== undefined) {
          throw new ERR_INVALID_ARG_VALUE.RangeError("transformer.readableType", readableType);
        }
        if (writableType !== undefined) {
          throw new ERR_INVALID_ARG_VALUE.RangeError("transformer.writableType", writableType);
        }
        const readableHighWaterMark = readableStrategy?.highWaterMark;
        const readableSize = readableStrategy?.size;
        const writableHighWaterMark = writableStrategy?.highWaterMark;
        const writableSize = writableStrategy?.size;
        const actualReadableHighWaterMark = extractHighWaterMark(readableHighWaterMark, 0);
        const actualReadableSize = extractSizeAlgorithm(readableSize);
        const actualWritableHighWaterMark = extractHighWaterMark(writableHighWaterMark, 1);
        const actualWritableSize = extractSizeAlgorithm(writableSize);
        initializeTransformStream(this, actualWritableHighWaterMark, actualWritableSize, actualReadableHighWaterMark, actualReadableSize);
        setupTransformStreamDefaultControllerFromTransformer(this, transformer);
        transformStreamStart(this, start === undefined ? undefined : FunctionPrototypeCall(start, transformer, this[kState].controller));
      }
      get readable() {
        if (!isTransformStream(this))
          throw new ERR_INVALID_THIS("TransformStream");
        return this[kState].readable;
      }
      get writable() {
        if (!isTransformStream(this))
          throw new ERR_INVALID_THIS("TransformStream");
        return this[kState].writable;
      }
      [kInspect](depth, options) {
        return customInspect(depth, options, this[kType], {
          readable: this.readable,
          writable: this.writable,
          backpressure: this[kState].backpressure
        });
      }
      [kTransfer]() {
        if (!isTransformStream(this))
          throw new ERR_INVALID_THIS("TransformStream");
        const {
          readable,
          writable
        } = this[kState];
        if (readable.locked) {
          throw new DOMException("Cannot transfer a locked ReadableStream", "DataCloneError");
        }
        if (writable.locked) {
          throw new DOMException("Cannot transfer a locked WritableStream", "DataCloneError");
        }
        return {
          data: {
            readable,
            writable
          },
          deserializeInfo: "internal/webstreams/transformstream:TransferredTransformStream"
        };
      }
      [kTransferList]() {
        return [this[kState].readable, this[kState].writable];
      }
      [kDeserialize]({ readable, writable }) {
        this[kState].readable = readable;
        this[kState].writable = writable;
      }
    }
    ObjectDefineProperties(TransformStream.prototype, {
      readable: kEnumerableProperty,
      writable: kEnumerableProperty,
      [SymbolToStringTag]: getNonWritablePropertyDescriptor(TransformStream.name)
    });

    class TransformStreamState {
      readable = undefined;
      writable = undefined;
      controller = undefined;
      backpressure = undefined;
      pullPending = false;
      pendingWriteParked = false;
      pendingWriteChunk = undefined;
      pendingWriteContextFrame = undefined;
      pendingWriteResolve = undefined;
      writeContinuation = undefined;
    }
    ObjectSetPrototypeOf(TransformStreamState.prototype, null);

    class TransformStreamControllerState {
      stream = undefined;
      transformer = undefined;
      transformAlgorithm = undefined;
      flushAlgorithm = undefined;
      cancelAlgorithm = undefined;
      performTransformRejected = undefined;
      finishPromise = undefined;
    }
    ObjectSetPrototypeOf(TransformStreamControllerState.prototype, null);
    function InternalTransferredTransformStream() {
      ObjectSetPrototypeOf(this, TransformStream.prototype);
      markTransferMode(this, false, true);
      this[kType] = "TransformStream";
      this[kState] = new TransformStreamState;
    }
    ObjectSetPrototypeOf(InternalTransferredTransformStream.prototype, TransformStream.prototype);
    ObjectSetPrototypeOf(InternalTransferredTransformStream, TransformStream);
    function TransferredTransformStream() {
      const stream = new InternalTransferredTransformStream;
      stream.constructor = TransformStream;
      return stream;
    }
    TransferredTransformStream.prototype[kDeserialize] = () => {};

    class TransformStreamDefaultController {
      [kType] = "TransformStreamDefaultController";
      [kState];
      constructor(skipThrowSymbol = undefined) {
        if (skipThrowSymbol !== kSkipThrow) {
          throw new ERR_ILLEGAL_CONSTRUCTOR;
        }
      }
      get desiredSize() {
        if (!isTransformStreamDefaultController(this))
          throw new ERR_INVALID_THIS("TransformStreamDefaultController");
        const {
          stream
        } = this[kState];
        const {
          readable
        } = stream[kState];
        const {
          controller: readableController
        } = readable[kState];
        return readableStreamDefaultControllerGetDesiredSize(readableController);
      }
      enqueue(chunk = undefined) {
        if (!isTransformStreamDefaultController(this))
          throw new ERR_INVALID_THIS("TransformStreamDefaultController");
        transformStreamDefaultControllerEnqueue(this, chunk);
      }
      error(reason = undefined) {
        if (!isTransformStreamDefaultController(this))
          throw new ERR_INVALID_THIS("TransformStreamDefaultController");
        transformStreamDefaultControllerError(this, reason);
      }
      terminate() {
        if (!isTransformStreamDefaultController(this))
          throw new ERR_INVALID_THIS("TransformStreamDefaultController");
        transformStreamDefaultControllerTerminate(this);
      }
      [kInspect](depth, options) {
        return customInspect(depth, options, this[kType], {
          stream: this[kState].stream
        });
      }
    }
    ObjectDefineProperties(TransformStreamDefaultController.prototype, {
      desiredSize: kEnumerableProperty,
      enqueue: kEnumerableProperty,
      error: kEnumerableProperty,
      terminate: kEnumerableProperty,
      [SymbolToStringTag]: getNonWritablePropertyDescriptor(TransformStreamDefaultController.name)
    });
    const isTransformStream = isBrandCheck("TransformStream");
    const isTransformStreamDefaultController = isBrandCheck("TransformStreamDefaultController");
    function defaultTransformAlgorithm(chunk, controller) {
      transformStreamDefaultControllerEnqueue(controller, chunk);
    }
    function initializeTransformStream(stream, writableHighWaterMark, writableSizeAlgorithm, readableHighWaterMark, readableSizeAlgorithm) {
      const writable = createWritableStream(deferredStartAlgorithm, transformStreamDefaultSinkWriteAlgorithm, transformStreamDefaultSinkCloseAlgorithm, transformStreamDefaultSinkAbortAlgorithm, writableHighWaterMark, writableSizeAlgorithm);
      writable[kState].controller[kState].transformStream = stream;
      const readable = createReadableStream(deferredStartAlgorithm, transformStreamDefaultSourcePullAlgorithm, transformStreamDefaultSourceCancelAlgorithm, readableHighWaterMark, readableSizeAlgorithm);
      readable[kState].controller[kState].transformStream = stream;
      const state = new TransformStreamState;
      state.readable = readable;
      state.writable = writable;
      stream[kState] = state;
      transformStreamSetBackpressure(stream, true);
    }
    function transformStreamStart(stream, startResult) {
      const state = stream[kState];
      const started = () => {
        writableStreamDefaultControllerStarted(state.writable[kState].controller);
        readableStreamDefaultControllerStarted(state.readable[kState].controller);
      };
      if (startResult === null || typeof startResult !== "object" && typeof startResult !== "function") {
        PromisePrototypeThen(PromisePrototypeThen(PromisePrototypeThen(kResolvedPromise, undefined, undefined), undefined, undefined), started);
        return;
      }
      const startPromise = new Promise2((resolve) => resolve(startResult));
      PromisePrototypeThen(PromisePrototypeThen(startPromise, undefined, undefined), started, (error) => {
        writableStreamDefaultControllerStartFailed(state.writable[kState].controller, error);
        readableStreamDefaultControllerError(state.readable[kState].controller, error);
      });
    }
    function transformStreamError(stream, error) {
      const {
        readable
      } = stream[kState];
      const {
        controller
      } = readable[kState];
      readableStreamDefaultControllerError(controller, error);
      transformStreamErrorWritableAndUnblockWrite(stream, error);
    }
    function transformStreamErrorWritableAndUnblockWrite(stream, error) {
      const {
        controller,
        writable
      } = stream[kState];
      transformStreamDefaultControllerClearAlgorithms(controller);
      writableStreamDefaultControllerErrorIfNeeded(writable[kState].controller, error);
      transformStreamUnblockWrite(stream);
    }
    function transformStreamUnblockWrite(stream) {
      if (stream[kState].backpressure)
        transformStreamSetBackpressure(stream, false);
    }
    function transformStreamSetBackpressure(stream, backpressure) {
      const state = stream[kState];
      assert(state.backpressure !== backpressure);
      state.backpressure = backpressure;
      if (backpressure) {
        if (state.pullPending) {
          state.pullPending = false;
          PromisePrototypeThen(kResolvedPromise, state.readable[kState].controller[kState].pullFulfilled);
        }
      } else if (state.pendingWriteParked) {
        const resolve = state.pendingWriteResolve;
        if (resolve !== undefined) {
          state.pendingWriteResolve = undefined;
          resolve();
        } else {
          PromisePrototypeThen(kResolvedPromise, state.writeContinuation);
        }
      }
    }
    function setupTransformStreamDefaultController(stream, controller, transformAlgorithm, flushAlgorithm, cancelAlgorithm, transformer) {
      assert(isTransformStream(stream));
      assert(stream[kState].controller === undefined);
      const controllerState = new TransformStreamControllerState;
      controllerState.stream = stream;
      controllerState.transformer = transformer;
      controllerState.transformAlgorithm = transformAlgorithm;
      controllerState.flushAlgorithm = flushAlgorithm;
      controllerState.cancelAlgorithm = cancelAlgorithm;
      controller[kState] = controllerState;
      stream[kState].controller = controller;
    }
    function setupTransformStreamDefaultControllerFromTransformer(stream, transformer) {
      const controller = new TransformStreamDefaultController(kSkipThrow);
      const transform = transformer?.transform;
      const flush = transformer?.flush;
      const cancel = transformer?.cancel;
      const transformAlgorithm = transform ? createRawCallback2Params("transformer.transform", transform, transformer) : defaultTransformAlgorithm;
      if (flush)
        validateFunction(flush, "transformer.flush");
      if (cancel)
        validateFunction(cancel, "transformer.cancel");
      setupTransformStreamDefaultController(stream, controller, transformAlgorithm, flush || nonOpCallback, cancel || nonOpCallback, transformer);
    }
    function transformStreamDefaultControllerClearAlgorithms(controller) {
      controller[kState].transformAlgorithm = undefined;
      controller[kState].flushAlgorithm = undefined;
      controller[kState].cancelAlgorithm = undefined;
      controller[kState].transformer = undefined;
    }
    function transformStreamDefaultControllerEnqueue(controller, chunk) {
      const {
        stream
      } = controller[kState];
      const {
        readable
      } = stream[kState];
      const {
        controller: readableController
      } = readable[kState];
      if (!readableStreamDefaultControllerCanCloseOrEnqueue(readableController))
        throw new ERR_INVALID_STATE.TypeError("Unable to enqueue");
      try {
        readableStreamDefaultControllerEnqueue(readableController, chunk);
      } catch (error) {
        transformStreamErrorWritableAndUnblockWrite(stream, error);
        throw readable[kState].storedError;
      }
      const backpressure = readableStreamDefaultControllerHasBackpressure(readableController);
      if (backpressure !== stream[kState].backpressure) {
        assert(backpressure);
        transformStreamSetBackpressure(stream, true);
      }
    }
    function transformStreamDefaultControllerError(controller, error) {
      transformStreamError(controller[kState].stream, error);
    }
    function transformStreamDefaultControllerPerformTransform(controller, chunk) {
      const controllerState = controller[kState];
      const transformAlgorithm = controllerState.transformAlgorithm;
      if (transformAlgorithm === undefined) {
        return kResolvedPromise;
      }
      let result;
      try {
        result = transformAlgorithm(chunk, controller);
      } catch (error) {
        result = PromiseReject(error);
      }
      if (result === null || typeof result !== "object" && typeof result !== "function") {
        result = kResolvedPromise;
      } else {
        result = PromiseResolve(result);
      }
      controllerState.performTransformRejected ??= (error) => {
        transformStreamError(controller[kState].stream, error);
        throw error;
      };
      return PromisePrototypeThen(result, undefined, controllerState.performTransformRejected);
    }
    function transformStreamDefaultControllerTerminate(controller) {
      const {
        stream
      } = controller[kState];
      const {
        readable
      } = stream[kState];
      assert(readable !== undefined);
      const {
        controller: readableController
      } = readable[kState];
      readableStreamDefaultControllerClose(readableController);
      transformStreamErrorWritableAndUnblockWrite(stream, new ERR_INVALID_STATE.TypeError("TransformStream has been terminated"));
    }
    function transformStreamDefaultSinkWriteAlgorithm(chunk, writableController) {
      const stream = writableController[kState].transformStream;
      const state = stream[kState];
      const {
        writable,
        controller
      } = state;
      assert(writable[kState].state === "writable");
      if (state.backpressure) {
        assert(!state.pendingWriteParked);
        state.pendingWriteParked = true;
        state.pendingWriteChunk = chunk;
        state.pendingWriteContextFrame = AsyncContextFrame.current();
        state.writeContinuation ??= () => {
          const pendingChunk = state.pendingWriteChunk;
          const prior = AsyncContextFrame.exchange(state.pendingWriteContextFrame);
          state.pendingWriteParked = false;
          state.pendingWriteChunk = undefined;
          state.pendingWriteContextFrame = undefined;
          try {
            const writableState = state.writable[kState];
            const writableControllerState = writableState.controller[kState];
            if (writableState.state === "erroring") {
              const error = writableState.storedError;
              PromisePrototypeThen(kResolvedPromise, () => writableControllerState.writeRejected(error));
              return;
            }
            assert(writableState.state === "writable");
            PromisePrototypeThen(transformStreamDefaultControllerPerformTransform(controller, pendingChunk), writableControllerState.writeFulfilled, writableControllerState.writeRejected);
          } finally {
            AsyncContextFrame.set(prior);
          }
        };
        if (enabledHooksExist()) {
          const { promise, resolve } = PromiseWithResolvers();
          state.pendingWriteResolve = resolve;
          PromisePrototypeThen(promise, state.writeContinuation);
        }
        return kParkedAlgorithmResult;
      }
      return transformStreamDefaultControllerPerformTransform(controller, chunk);
    }
    async function transformStreamDefaultSinkAbortAlgorithm(reason, writableController) {
      const stream = writableController[kState].transformStream;
      const {
        controller,
        readable
      } = stream[kState];
      if (controller[kState].finishPromise !== undefined) {
        return controller[kState].finishPromise;
      }
      const { promise, resolve, reject } = PromiseWithResolvers();
      controller[kState].finishPromise = promise;
      const cancelPromise = promiseCall1Param(controller[kState].cancelAlgorithm, controller[kState].transformer, reason);
      transformStreamDefaultControllerClearAlgorithms(controller);
      PromisePrototypeThen(cancelPromise, () => {
        if (readable[kState].state === "errored")
          reject(readable[kState].storedError);
        else {
          readableStreamDefaultControllerError(readable[kState].controller, reason);
          resolve();
        }
      }, (error) => {
        readableStreamDefaultControllerError(readable[kState].controller, error);
        reject(error);
      });
      return controller[kState].finishPromise;
    }
    function transformStreamDefaultSinkCloseAlgorithm(writableController) {
      const stream = writableController[kState].transformStream;
      const {
        readable,
        controller
      } = stream[kState];
      if (controller[kState].finishPromise !== undefined) {
        return controller[kState].finishPromise;
      }
      const { promise, resolve, reject } = PromiseWithResolvers();
      controller[kState].finishPromise = promise;
      const flushPromise = promiseCall1Param(controller[kState].flushAlgorithm, controller[kState].transformer, controller);
      transformStreamDefaultControllerClearAlgorithms(controller);
      PromisePrototypeThen(flushPromise, () => {
        if (readable[kState].state === "errored")
          reject(readable[kState].storedError);
        else {
          readableStreamDefaultControllerClose(readable[kState].controller);
          resolve();
        }
      }, (error) => {
        readableStreamDefaultControllerError(readable[kState].controller, error);
        reject(error);
      });
      return controller[kState].finishPromise;
    }
    function transformStreamDefaultSourcePullAlgorithm(readableController) {
      const stream = readableController[kState].transformStream;
      const state = stream[kState];
      assert(state.backpressure);
      transformStreamSetBackpressure(stream, false);
      state.pullPending = true;
      return kParkedAlgorithmResult;
    }
    function transformStreamDefaultSourceCancelAlgorithm(reason, readableController) {
      const stream = readableController[kState].transformStream;
      const {
        controller,
        writable
      } = stream[kState];
      if (controller[kState].finishPromise !== undefined) {
        return controller[kState].finishPromise;
      }
      const { promise, resolve, reject } = PromiseWithResolvers();
      controller[kState].finishPromise = promise;
      const cancelPromise = promiseCall1Param(controller[kState].cancelAlgorithm, controller[kState].transformer, reason);
      transformStreamDefaultControllerClearAlgorithms(controller);
      PromisePrototypeThen(cancelPromise, () => {
        if (writable[kState].state === "errored")
          reject(writable[kState].storedError);
        else {
          writableStreamDefaultControllerErrorIfNeeded(writable[kState].controller, reason);
          transformStreamUnblockWrite(stream);
          resolve();
        }
      }, (error) => {
        writableStreamDefaultControllerErrorIfNeeded(writable[kState].controller, error);
        transformStreamUnblockWrite(stream);
        reject(error);
      });
      return controller[kState].finishPromise;
    }
    module.exports = {
      TransformStream,
      TransformStreamDefaultController,
      TransferredTransformStream,
      isTransformStream,
      isTransformStreamDefaultController
    };
  })(require_primordials_web(), require_internal_binding(), require_process());
});

// node/lib/internal/webstreams/queuingstrategies.js
var require_queuingstrategies = __commonJS(function(exports, module) {
  (function(primordials, internalBinding, process) {
    "use strict";
    const {
      ObjectDefineProperties,
      ObjectDefineProperty,
      SymbolToStringTag
    } = primordials;
    const {
      codes: {
        ERR_MISSING_OPTION
      }
    } = require_errors();
    const {
      customInspectSymbol: kInspect,
      kEnumerableProperty
    } = require_util();
    const {
      customInspect,
      getNonWritablePropertyDescriptor
    } = require_util3();
    const {
      validateObject
    } = require_validators();
    const nameDescriptor = { __proto__: null, value: "size" };
    const byteSizeFunction = ObjectDefineProperty((chunk) => chunk.byteLength, "name", nameDescriptor);
    const countSizeFunction = ObjectDefineProperty(() => 1, "name", nameDescriptor);

    class ByteLengthQueuingStrategy {
      #state;
      #byteSizeFunction = byteSizeFunction;
      constructor(init) {
        validateObject(init, "init");
        if (init.highWaterMark === undefined)
          throw new ERR_MISSING_OPTION("init.highWaterMark");
        this.#state = {
          highWaterMark: +init.highWaterMark
        };
      }
      get highWaterMark() {
        return this.#state.highWaterMark;
      }
      get size() {
        return this.#byteSizeFunction;
      }
      [kInspect](depth, options) {
        return customInspect(depth, options, "ByteLengthQueuingStrategy", {
          highWaterMark: this.highWaterMark
        });
      }
    }
    ObjectDefineProperties(ByteLengthQueuingStrategy.prototype, {
      highWaterMark: kEnumerableProperty,
      size: kEnumerableProperty,
      [SymbolToStringTag]: getNonWritablePropertyDescriptor(ByteLengthQueuingStrategy.name)
    });

    class CountQueuingStrategy {
      #state;
      #countSizeFunction = countSizeFunction;
      constructor(init) {
        validateObject(init, "init");
        if (init.highWaterMark === undefined)
          throw new ERR_MISSING_OPTION("init.highWaterMark");
        this.#state = {
          highWaterMark: +init.highWaterMark
        };
      }
      get highWaterMark() {
        return this.#state.highWaterMark;
      }
      get size() {
        return this.#countSizeFunction;
      }
      [kInspect](depth, options) {
        return customInspect(depth, options, "CountQueuingStrategy", {
          highWaterMark: this.highWaterMark
        });
      }
    }
    ObjectDefineProperties(CountQueuingStrategy.prototype, {
      highWaterMark: kEnumerableProperty,
      size: kEnumerableProperty,
      [SymbolToStringTag]: getNonWritablePropertyDescriptor(CountQueuingStrategy.name)
    });
    module.exports = {
      ByteLengthQueuingStrategy,
      CountQueuingStrategy
    };
  })(require_primordials_web(), require_internal_binding(), require_process());
});

// webstreams/bundle/shims/encoding.js
var require_encoding = __commonJS(function(exports, module) {
  module.exports = {
    TextEncoder: globalThis.TextEncoder,
    TextDecoder: globalThis.TextDecoder
  };
});

// node/lib/internal/webstreams/encoding.js
var require_encoding2 = __commonJS(function(exports, module) {
  (function(primordials, internalBinding, process) {
    "use strict";
    const {
      ObjectDefineProperties,
      String: String2,
      StringPrototypeCharCodeAt,
      StringPrototypeSlice,
      Uint8Array: Uint8Array2
    } = primordials;
    const {
      TextDecoder: TextDecoder2,
      TextEncoder: TextEncoder2
    } = require_encoding();
    const {
      TransformStream
    } = require_transformstream();
    const { customInspect } = require_util3();
    const {
      codes: {
        ERR_INVALID_ARG_TYPE,
        ERR_INVALID_THIS
      }
    } = require_errors();
    const {
      customInspectSymbol: kInspect,
      kEmptyObject,
      kEnumerableProperty
    } = require_util();
    const kDecodeStreamingOptions = { __proto__: null, stream: true };

    class TextEncoderStream {
      #pendingHighSurrogate = null;
      #handle;
      #transform;
      constructor() {
        this.#handle = new TextEncoder2;
        this.#transform = new TransformStream({
          transform: (chunk, controller) => {
            chunk = String2(chunk);
            if (chunk.length === 0)
              return;
            if (this.#pendingHighSurrogate !== null) {
              chunk = this.#pendingHighSurrogate + chunk;
              this.#pendingHighSurrogate = null;
            }
            const lastCodeUnit = StringPrototypeCharCodeAt(chunk, chunk.length - 1);
            if (55296 <= lastCodeUnit && lastCodeUnit <= 56319) {
              this.#pendingHighSurrogate = StringPrototypeSlice(chunk, -1);
              chunk = StringPrototypeSlice(chunk, 0, -1);
              if (chunk.length === 0)
                return;
            }
            controller.enqueue(this.#handle.encode(chunk));
          },
          flush: (controller) => {
            if (this.#pendingHighSurrogate !== null) {
              controller.enqueue(new Uint8Array2([239, 191, 189]));
            }
          }
        });
      }
      get encoding() {
        return this.#handle.encoding;
      }
      get readable() {
        return this.#transform.readable;
      }
      get writable() {
        return this.#transform.writable;
      }
      [kInspect](depth, options) {
        if (this == null)
          throw new ERR_INVALID_THIS("TextEncoderStream");
        return customInspect(depth, options, "TextEncoderStream", {
          encoding: this.#handle.encoding,
          readable: this.#transform.readable,
          writable: this.#transform.writable
        });
      }
    }

    class TextDecoderStream {
      #handle;
      #transform;
      constructor(encoding = "utf-8", options = kEmptyObject) {
        this.#handle = new TextDecoder2(encoding, options);
        this.#transform = new TransformStream({
          transform: (chunk, controller) => {
            if (chunk === undefined) {
              throw new ERR_INVALID_ARG_TYPE("chunk", "string", chunk);
            }
            const value = this.#handle.decode(chunk, kDecodeStreamingOptions);
            if (value)
              controller.enqueue(value);
          },
          flush: (controller) => {
            const value = this.#handle.decode();
            if (value)
              controller.enqueue(value);
            controller.terminate();
          }
        });
      }
      get encoding() {
        return this.#handle.encoding;
      }
      get fatal() {
        return this.#handle.fatal;
      }
      get ignoreBOM() {
        return this.#handle.ignoreBOM;
      }
      get readable() {
        return this.#transform.readable;
      }
      get writable() {
        return this.#transform.writable;
      }
      [kInspect](depth, options) {
        if (this == null)
          throw new ERR_INVALID_THIS("TextDecoderStream");
        return customInspect(depth, options, "TextDecoderStream", {
          encoding: this.#handle.encoding,
          fatal: this.#handle.fatal,
          ignoreBOM: this.#handle.ignoreBOM,
          readable: this.#transform.readable,
          writable: this.#transform.writable
        });
      }
    }
    ObjectDefineProperties(TextEncoderStream.prototype, {
      encoding: kEnumerableProperty,
      readable: kEnumerableProperty,
      writable: kEnumerableProperty
    });
    ObjectDefineProperties(TextDecoderStream.prototype, {
      encoding: kEnumerableProperty,
      fatal: kEnumerableProperty,
      ignoreBOM: kEnumerableProperty,
      readable: kEnumerableProperty,
      writable: kEnumerableProperty
    });
    module.exports = {
      TextEncoderStream,
      TextDecoderStream
    };
  })(require_primordials_web(), require_internal_binding(), require_process());
});

// webstreams/bundle/shims/web_compression.js
var require_web_compression = __commonJS(function(exports, module) {
  var fail = (name) => class {
    constructor() {
      throw new Error(`lo webstreams: ${name} is not available (no zlib)`);
    }
  };
  module.exports = { CompressionStream: fail("CompressionStream"), DecompressionStream: fail("DecompressionStream") };
});

// node/lib/stream/web.js
var require_web = __commonJS(function(exports, module) {
  (function(primordials, internalBinding, process) {
    "use strict";
    const {
      TransformStream,
      TransformStreamDefaultController
    } = require_transformstream();
    const {
      WritableStream,
      WritableStreamDefaultController,
      WritableStreamDefaultWriter
    } = require_writablestream();
    const {
      ReadableStream,
      ReadableStreamDefaultReader,
      ReadableStreamBYOBReader,
      ReadableStreamBYOBRequest,
      ReadableByteStreamController,
      ReadableStreamDefaultController,
      isReadableStream,
      readableStreamTee
    } = require_readablestream();
    const {
      codes: {
        ERR_INVALID_ARG_TYPE
      }
    } = require_errors();
    const {
      validateBoolean
    } = require_validators();
    const {
      ByteLengthQueuingStrategy,
      CountQueuingStrategy
    } = require_queuingstrategies();
    const {
      TextEncoderStream,
      TextDecoderStream
    } = require_encoding2();
    const {
      CompressionStream,
      DecompressionStream
    } = require_web_compression();
    function ReadableStreamTee(stream, cloneForBranch2 = false) {
      if (!isReadableStream(stream)) {
        throw new ERR_INVALID_ARG_TYPE("stream", "ReadableStream", stream);
      }
      validateBoolean(cloneForBranch2, "cloneForBranch2");
      return readableStreamTee(stream, cloneForBranch2);
    }
    module.exports = {
      ReadableStream,
      ReadableStreamTee,
      ReadableStreamDefaultReader,
      ReadableStreamBYOBReader,
      ReadableStreamBYOBRequest,
      ReadableByteStreamController,
      ReadableStreamDefaultController,
      TransformStream,
      TransformStreamDefaultController,
      WritableStream,
      WritableStreamDefaultWriter,
      WritableStreamDefaultController,
      ByteLengthQueuingStrategy,
      CountQueuingStrategy,
      TextEncoderStream,
      TextDecoderStream,
      CompressionStream,
      DecompressionStream
    };
  })(require_primordials_web(), require_internal_binding(), require_process());
});

// webstreams/bundle/shims/web_entry.js
var require_web_entry = __commonJS(function(exports, module) {
  var { AbortController, AbortSignal } = require_abort_controller();
  var { DOMException } = require_domexception();
  module.exports = { ...require_web(), AbortController, AbortSignal, DOMException };
});
export default require_web_entry();
