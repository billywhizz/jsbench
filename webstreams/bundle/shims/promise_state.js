// promise state for getPromiseDetails (internalBinding('util'), C++ in Node: v8::Promise::State()). JavaScript can't
// read a promise's state synchronously, so this tracks only what the shims can see: promises created by
// primordials_web.js's PromiseResolve() (no argument) and PromiseReject(). Node's webstreams use getPromiseDetails
// (isPromisePending) on their error/release paths, where a settled { promise, resolve: undefined, reject: undefined }
// record (resolvedRecord/rejectedHandledRecord) must not be rejected. A PromiseWithResolvers record that was resolved
// later still reads as pending, so its reject() is called and does nothing (webstreams/README.md, known gaps).
const settled = new WeakSet()
module.exports = {
  settled,
  // [state, result] as Node's binding returns it: kPending 0, kFulfilled 1
  getPromiseDetails: p => settled.has(p) ? [1, undefined] : [0, undefined]
}
