// internal/webstreams/compression for the webstreams bundle: CompressionStream and DecompressionStream need zlib, which lo
// doesn't provide to Node's code, and Node's file loads adapters.js and with it all of node:stream. Constructing one
// throws.
const fail = name => class {
  constructor () { throw new Error(`lo webstreams: ${name} is not available (no zlib)`) }
}
module.exports = { CompressionStream: fail('CompressionStream'), DecompressionStream: fail('DecompressionStream') }
