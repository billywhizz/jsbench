// internal/encoding for the webstreams bundle (TextEncoderStream, TextDecoderStream): the runtime's global TextEncoder and
// TextDecoder (lo's own on lo). Node's internal/encoding needs its ICU and string bindings.
module.exports = {
  TextEncoder: globalThis.TextEncoder,
  TextDecoder: globalThis.TextDecoder
}
