// internal/worker/js_transferable: lo has no worker message ports; the symbols exist so classes that define
// transfer hooks (AbortSignal) load, and markTransferMode does nothing
module.exports = {
  kClone: Symbol('kClone'),
  kDeserialize: Symbol('kDeserialize'),
  kTransfer: Symbol('kTransfer'),
  kTransferList: Symbol('kTransferList'),
  markTransferMode () {},
  structuredClone: v => globalThis.structuredClone ? globalThis.structuredClone(v) : v
}
