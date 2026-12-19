// internal/buffer: Node's FastBuffer, the Buffer subclass stream code builds views with: Buffer[Symbol.species] of
// whichever Buffer the bundle uses (Uint8Array for the minimal Buffer)
const { Buffer } = require('lo-shim:buffer.js')
module.exports = { FastBuffer: Buffer[Symbol.species] || Uint8Array }
