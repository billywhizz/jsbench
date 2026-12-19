// vm for Node's lib files on lo: only internal/util's getInternalGlobal(), runInNewContext('this'), which Node uses for
// the SideEffectFree* RegExp helpers (error messages, e.g. a web stream writer's release error). There is no second
// realm on lo, so it is this realm's global: the one side effect Node avoids is updating the legacy RegExp.$1 statics.
// Any other use throws.
module.exports = {
  runInNewContext (code) {
    if (code === 'this') return globalThis
    throw new Error('jsbench webstreams: vm.runInNewContext is not available')
  }
}
