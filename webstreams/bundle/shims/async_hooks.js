// internal/async_hooks: no async hooks on lo, so every "do hooks exist" check is false (Node's no-hooks fast path)
const no = () => false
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
  emitInit () {},
  emitBefore () {},
  emitAfter () {},
  emitDestroy () {},
  defaultTriggerAsyncIdScope: (id, fn, ...args) => fn(...args),
  symbols: { async_id_symbol: Symbol('async_id_symbol'), trigger_async_id_symbol: Symbol('trigger_async_id_symbol'),
    owner_symbol: Symbol('owner_symbol') }
}
