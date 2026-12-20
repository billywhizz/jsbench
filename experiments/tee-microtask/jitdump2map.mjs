// convert a JITDump file (as written by JavaScriptCore with BUN_JSC_useJITDump=1) into a perf map:
//   node jitdump2map.mjs <jit-*.dump> <pid>        writes /tmp/perf-<pid>.map
// perf names samples in anonymous executable memory from /tmp/perf-<pid>.map. `perf inject --jit` would be the usual
// route, but it only accepts a dump named jit-<pid>.dump, and JSC names it jit-<tid>-<pid>.dump, so perf skips it.
// JITDump format: tools/perf/Documentation/jitdump-specification.txt in the Linux tree. Header (40 bytes): magic,
// version, header size, elf_mach, pad, pid (u32 each), timestamp, flags (u64). Then records: id (u32), total size (u32),
// timestamp (u64), and for JIT_CODE_LOAD (id 0): pid, tid (u32), vma, code_addr, code_size, code_index (u64), a
// NUL-terminated name, then the code bytes. Other records are skipped by their size. Code that moves (JIT_CODE_MOVE,
// id 1) or is freed and its address reused shows up under the last name loaded there.
import { readFileSync, writeFileSync } from 'node:fs'
const [file, pid] = process.argv.slice(2)
if (!file || !pid) { console.error('usage: node jitdump2map.mjs <jit-*.dump> <pid>'); process.exit(1) }
const buf = readFileSync(file)
const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength)
const magic = dv.getUint32(0, true)
if (magic !== 0x4A695444) throw new Error(`${file}: not a little-endian JITDump file (magic 0x${magic.toString(16)})`)
let off = dv.getUint32(8, true) // header size
const lines = []
let loads = 0, moves = 0
while (off + 16 <= buf.length) {
  const id = dv.getUint32(off, true)
  const size = dv.getUint32(off + 4, true)
  if (size < 16 || off + size > buf.length) break // a truncated last record (process still writing, or killed)
  if (id === 0) {
    const codeAddr = dv.getBigUint64(off + 32, true)
    const codeSize = dv.getBigUint64(off + 40, true)
    const nameStart = off + 56
    const nameEnd = buf.indexOf(0, nameStart)
    const name = buf.toString('utf8', nameStart, nameEnd).replace(/\s+/g, '_')
    lines.push(`${codeAddr.toString(16)} ${codeSize.toString(16)} ${name}`)
    loads++
  } else if (id === 1) moves++
  off += size
}
writeFileSync(`/tmp/perf-${pid}.map`, lines.join('\n') + '\n')
console.log(`jitdump2map: ${loads} functions from ${file} -> /tmp/perf-${pid}.map${moves ? ` (${moves} code moves ignored)` : ''}`)
