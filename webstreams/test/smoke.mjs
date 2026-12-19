// smoke test of the webstreams bundle (webstreams/lib/webstreams.js): pipes, BYOB, tee, error and abort paths. The same
// output is expected on node, bun and lo; on lo, the early rejections are lo reporting a rejection before its handler is
// attached (Node's code attaches it later in the same turn), collected here instead of exiting.
//   node webstreams/test/smoke.mjs   bun webstreams/test/smoke.mjs   lo webstreams/test/smoke.mjs   (from the repo root)
const early = []
if (globalThis.lo) globalThis.onUnhandledRejection = e => early.push(e && e.message)
// lo has no import.meta.url: run it from the repo root
const web = (await import(globalThis.lo ? 'webstreams/lib/webstreams.js' : '../lib/webstreams.js')).default
const { ReadableStream, WritableStream, TransformStream, CountQueuingStrategy } = web
let i = 0
const rs = new ReadableStream({ pull (c) { if (i++ < 5) c.enqueue(new Uint8Array(4)); else c.close() } })
let n = 0
await rs.pipeThrough(new TransformStream()).pipeTo(new WritableStream({ write (c) { n += c.byteLength } }, new CountQueuingStrategy({ highWaterMark: 1 })))
const out = [`pipe ${n}`]
// byob
let j = 0
const bs = new ReadableStream({ type: 'bytes', autoAllocateChunkSize: 8, pull (c) { if (j++ < 3) c.byobRequest.respond(8); else { c.close(); c.byobRequest?.respond(0) } } })
const r = bs.getReader({ mode: 'byob' })
let m = 0; let view = new Uint8Array(8)
while (true) { const { done, value } = await r.read(view); if (done) break; m += value.byteLength; view = new Uint8Array(value.buffer) }
out.push(`byob ${m}`)
const [a, b] = new ReadableStream({ start (c) { c.enqueue(1); c.enqueue(2); c.close() } }).tee()
const got = []
for await (const x of a) got.push(x)
for await (const x of b) got.push(x)
out.push(`tee ${got.join(',')}`)
// error path: writer release after error, abort
const ws = new WritableStream({ write () { throw new Error('boom') } })
const w = ws.getWriter()
await w.write(1).catch(e => out.push(`write err ${e.message}`))
w.releaseLock()
await w.closed.catch(e => out.push(`closed after release: ${e.name}`))
const ac = new web.AbortController()
const p = new ReadableStream({ pull () {} }).pipeTo(new WritableStream(), { signal: ac.signal })
ac.abort()
await p.catch(e => out.push(`abort ${e.name}`))
const te = new web.TextEncoderStream()
out.push(`TextEncoderStream ${typeof te.readable}`)
out.push(`early rejections (lo): ${early.join(",") || "none"}`)
const msg = out.join(" | ")
globalThis.lo ? console.log(msg) : console.log(msg)
