// internal/async_context_frame: lo has no AsyncLocalStorage, so there is never a current frame (Node's own
// InactiveAsyncContextFrame behaves the same way)
class InactiveAsyncContextFrame extends Map {
  static get enabled () { return false }
  static current () {}
  static set (frame) {}
  static exchange (frame) {}
  static disable (store) {}
}
module.exports = InactiveAsyncContextFrame
