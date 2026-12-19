// string_decoder for Node's lib files (copied from lo's lib/readable-stream/string_decoder.js), used after setEncoding():
// keeps a UTF-8 sequence split across chunks until it is complete; latin1/ascii/hex have no split state.
import { decode } from './buffer.js'

// bytes at the end of u8 that start an incomplete UTF-8 sequence (0-3)
function incomplete (u8) {
  const n = u8.length
  for (let back = 1; back <= 3 && back <= n; back++) {
    const b = u8[n - back]
    if ((b & 0xc0) === 0x80) continue // continuation byte: keep looking for the lead
    const need = b >= 0xf0 ? 4 : b >= 0xe0 ? 3 : b >= 0xc0 ? 2 : 1
    return need > back ? back : 0
  }
  return 0
}

class StringDecoder {
  constructor (encoding) {
    // null/undefined mean utf8, as in Node (setEncoding(null))
    this.encoding = encoding == null ? 'utf8' : String(encoding).toLowerCase().replace('utf-8', 'utf8')
    this.rest = null
  }

  write (u8) {
    if (typeof u8 === 'string') return u8
    if (this.encoding !== 'utf8') return decode(u8, this.encoding)
    if (this.rest) {
      const joined = new Uint8Array(this.rest.length + u8.length)
      joined.set(this.rest)
      joined.set(u8, this.rest.length)
      u8 = joined
      this.rest = null
    }
    const tail = incomplete(u8)
    if (tail) {
      this.rest = u8.slice(u8.length - tail)
      return decode(u8, 'utf8', 0, u8.length - tail)
    }
    return decode(u8, 'utf8')
  }

  end (u8) {
    let s = u8 && u8.length ? this.write(u8) : ''
    if (this.rest) {
      s += decode(this.rest, 'utf8') // incomplete sequence: replacement character, as Node does
      this.rest = null
    }
    return s
  }
}

export { StringDecoder }
export default { StringDecoder }
