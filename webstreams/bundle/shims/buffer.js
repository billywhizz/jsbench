// buffer for Node's lib files (copied from lo's lib/readable-stream/buffer.js): a minimal Buffer, chunks are plain
// Uint8Arrays. Buffer is not a
// class: `x instanceof Buffer` is `x instanceof Uint8Array`, so readable-stream never wraps a Uint8Array chunk (its
// _uint8ArrayToBuffer path), and the Uint8Array global is left alone. Only what readable-stream itself calls:
// from/alloc/allocUnsafe/isBuffer/isEncoding/byteLength/concat, encodings utf8, latin1/binary, ascii, hex.
// Not Node's Buffer: chunks have no toString(encoding)/read*/write*, and slice() copies (Buffer's is a view).

const encoder = new TextEncoder()
const decoder = new TextDecoder()

const encodings = new Set(['utf8', 'utf-8', 'latin1', 'binary', 'ascii', 'hex'])

function normalize (encoding = 'utf8') {
  const e = String(encoding).toLowerCase()
  if (!encodings.has(e)) throw new TypeError(`Unknown encoding: ${encoding}`)
  if (e === 'utf-8') return 'utf8'
  if (e === 'binary') return 'latin1'
  return e
}

function encode (str, encoding) {
  const e = normalize(encoding)
  if (e === 'utf8') return encoder.encode(str)
  if (e === 'hex') {
    const u8 = new Uint8Array(str.length >> 1)
    for (let i = 0; i < u8.length; i++) u8[i] = parseInt(str.substr(i * 2, 2), 16)
    return u8
  }
  const u8 = new Uint8Array(str.length)
  const mask = e === 'ascii' ? 0x7f : 0xff
  for (let i = 0; i < str.length; i++) u8[i] = str.charCodeAt(i) & mask
  return u8
}

function decode (u8, encoding, start = 0, end = u8.length) {
  const e = normalize(encoding)
  const view = (start === 0 && end === u8.length) ? u8 : u8.subarray(start, end)
  if (e === 'utf8') return decoder.decode(view)
  let s = ''
  if (e === 'hex') {
    for (let i = 0; i < view.length; i++) s += view[i].toString(16).padStart(2, '0')
    return s
  }
  const mask = e === 'ascii' ? 0x7f : 0xff
  for (let i = 0; i < view.length; i++) s += String.fromCharCode(view[i] & mask)
  return s
}

function from (value, encodingOrOffset, length) {
  if (typeof value === 'string') return encode(value, encodingOrOffset)
  if (value instanceof ArrayBuffer || (typeof SharedArrayBuffer !== 'undefined' && value instanceof SharedArrayBuffer)) {
    return new Uint8Array(value, encodingOrOffset || 0, length === undefined ? value.byteLength - (encodingOrOffset || 0) : length)
  }
  if (ArrayBuffer.isView(value)) return new Uint8Array(value.buffer.slice(value.byteOffset, value.byteOffset + value.byteLength))
  return Uint8Array.from(value)
}

function concat (list, total) {
  if (total === undefined) total = list.reduce((n, b) => n + b.length, 0)
  const out = new Uint8Array(total)
  let off = 0
  for (const b of list) {
    if (off + b.length > total) {
      out.set(b.subarray(0, total - off), off)
      break
    }
    out.set(b, off)
    off += b.length
  }
  return out
}

function Buffer () {
  throw new TypeError('lib/readable-stream Buffer is not constructible: use Buffer.from/alloc')
}
Object.defineProperty(Buffer, Symbol.hasInstance, { value: v => v instanceof Uint8Array })
// Node's stream code (lib/node-stream) builds views with new Buffer[Symbol.species](buffer, offset, length), Node's
// FastBuffer (a Uint8Array subclass): plain Uint8Array here
Object.defineProperty(Buffer, Symbol.species, { value: Uint8Array })
Buffer.from = from
Buffer.alloc = (n, fill) => fill === undefined ? new Uint8Array(n) : new Uint8Array(n).fill(fill)
Buffer.allocUnsafe = n => new Uint8Array(n)
Buffer.isBuffer = v => v instanceof Uint8Array
Buffer.isEncoding = e => typeof e === 'string' && encodings.has(e.toLowerCase())
Buffer.byteLength = (v, encoding) => typeof v === 'string' ? encode(v, encoding).length : v.byteLength
Buffer.concat = concat
Buffer.decode = decode // used by string_decoder.js

export { Buffer, decode }
export default { Buffer }
