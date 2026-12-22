// Web Streams scenarios, one copy for every runtime: lo runs them through runtimes/webstreams.js (its embedded entry),
// node and bun through webstreams/bench.mjs. Standard APIs only; each scenario checks its byte count.
//
// After bun's own bench/snippets/webstreams-throughput.mjs (oven-sh/bun), changed for a fair cross-runtime run:
// - no bun-only APIs (readMany, direct streams, readableStreamTo*): that file stops on node at readMany
// - 10,000 chunks per pass by default instead of 512 (512 chunks is ~0.25 ms per pass at 2M chunks/s)
// - the median of several rounds instead of best-of-5
// - a full GC between scenarios on every runtime (node: --expose-gc; lo: the runtime sets it), not just bun
// - scenarios that materialise the whole stream (Response(stream).arrayBuffer()) are capped at 512 chunks, 32 MiB, as
//   in bun's file: at 10,000 chunks one call builds a 640 MiB buffer. Every scenario's peak memory must stay bounded.
//   Response is fetch, not Web Streams: it runs only where web.Response exists (node's and bun's globals).
//
// "shared" scenarios enqueue the same 64 KiB Uint8Array every time: per-chunk machinery cost only, reported in chunks/s
// and ns per chunk. "fresh" scenarios allocate and fill a new chunk per enqueue (what a socket or file source
// produces), so their MiB/s includes real memory work. Output: one line per scenario with the median rate, CPU
// (usr/sys, % of one core over the timed rounds) and RSS (common/measure.js); scripts/score.mjs reads these lines.

const CHUNK = 64 * 1024

function median (a) {
  const s = a.slice().sort((x, y) => x - y)
  return s[s.length >> 1]
}

// web: { ReadableStream, WritableStream, TransformStream, CountQueuingStrategy, Response? } (the runtime's globals,
// or webstreams/lib/webstreams.js); name: the first column of the output; measure: common/measure.js; gc: a full GC
export async function run (web, name, measure, { chunks = 10000, rounds = 5, filter = null, gc = () => {} } = {}) {
  const { ReadableStream, WritableStream, TransformStream, CountQueuingStrategy, Response } = web
  const CHUNKS = chunks
  const MATERIALISE_CHUNKS = Math.min(CHUNKS, 512) // whole-stream consumers: at most 32 MiB per call
  const chunk = new Uint8Array(CHUNK).fill(120)

  const shared_source = (n = CHUNKS) => {
    let i = 0
    return new ReadableStream({
      pull (c) {
        if (i++ < n) c.enqueue(chunk)
        else c.close()
      }
    })
  }
  const fresh_source = () => {
    let i = 0
    return new ReadableStream({
      pull (c) {
        if (i++ < CHUNKS) c.enqueue(new Uint8Array(CHUNK).fill(i & 0xff))
        else c.close()
      }
    })
  }
  // a byte stream: the source fills the reader's buffer (byobRequest) instead of enqueueing its own
  const byte_source = () => {
    let i = 0
    return new ReadableStream({
      type: 'bytes',
      autoAllocateChunkSize: CHUNK,
      pull (c) {
        if (i++ < CHUNKS) {
          c.byobRequest.respond(c.byobRequest.view.byteLength)
        } else {
          c.close()
          c.byobRequest?.respond(0)
        }
      }
    })
  }

  async function drain (rs) {
    const r = rs.getReader()
    let n = 0
    while (true) {
      const { done, value } = await r.read()
      if (done) return n
      n += value.byteLength
    }
  }

  function sink (counter, strategy) {
    return new WritableStream({ write (c) { counter.n += c.byteLength } }, strategy)
  }

  const scenarios = {
    'read() loop': ['shared', () => drain(shared_source())],
    'for await': ['shared', async () => {
      let n = 0
      for await (const c of shared_source()) n += c.byteLength
      return n
    }],
    'pipeTo (writable HWM 1)': ['shared', async () => {
      const counter = { n: 0 }
      await shared_source().pipeTo(sink(counter))
      return counter.n
    }],
    'pipeTo (writable HWM 16)': ['shared', async () => {
      const counter = { n: 0 }
      await shared_source().pipeTo(sink(counter, new CountQueuingStrategy({ highWaterMark: 16 })))
      return counter.n
    }],
    'pipeThrough identity': ['shared', () => drain(shared_source().pipeThrough(new TransformStream()))],
    'tee + drain both': ['shared', async () => {
      const [a, b] = shared_source().tee()
      const [x] = await Promise.all([drain(a), drain(b)])
      return x
    }],
    'bytes: default reader': ['shared', () => drain(byte_source())],
    'bytes: BYOB reader': ['shared', async () => {
      const r = byte_source().getReader({ mode: 'byob' })
      let n = 0
      let view = new Uint8Array(CHUNK)
      while (true) {
        const { done, value } = await r.read(view)
        if (done) return n
        n += value.byteLength
        view = new Uint8Array(value.buffer)
      }
    }],
    // materialises the whole stream into one buffer: capped at MATERIALISE_CHUNKS (32 MiB), reported in MiB/s
    'Response(stream).arrayBuffer() 32M': ['fresh', async () =>
      (await new Response(shared_source(MATERIALISE_CHUNKS)).arrayBuffer()).byteLength, MATERIALISE_CHUNKS],
    'read() loop, fresh': ['fresh', () => drain(fresh_source())],
    'pipeTo, fresh': ['fresh', async () => {
      const counter = { n: 0 }
      await fresh_source().pipeTo(sink(counter))
      return counter.n
    }],
    'pipeThrough identity, fresh': ['fresh', () => drain(fresh_source().pipeThrough(new TransformStream()))]
  }
  // disabled for now (2026-12-22): only node and bun have it, so it can't be compared with lo; true turns it back on
  // (also RESPONSE_ENABLED in bench.ts)
  const RESPONSE_ENABLED = false
  if (!RESPONSE_ENABLED || typeof Response !== 'function') delete scenarios['Response(stream).arrayBuffer() 32M']

  for (const [label, [kind, fn, n = CHUNKS]] of Object.entries(scenarios)) {
    if (filter && !filter.test(label)) continue
    gc()
    const bytes = CHUNK * n
    const got = await fn() // warmup, and the byte count check
    if (got !== bytes) throw new Error(`${label}: ${got} bytes, want ${bytes}`)
    const times = []
    const m = measure.start()
    for (let r = 0; r < rounds; r++) {
      const t0 = performance.now()
      await fn()
      times.push(performance.now() - t0)
    }
    const { rss, usr, sys } = m.end()
    const ms = median(times)
    const rate = n / (ms / 1000)
    const ns = (ms * 1e6) / n
    const mbs = bytes / (1024 * 1024) / (ms / 1000)
    const speed = kind === 'shared'
      ? `${String(Math.round(rate)).padStart(9)} chunks/s ${ns.toFixed(0).padStart(6)} ns`
      : `${String(Math.round(mbs)).padStart(9)} MiB/s   ${ns.toFixed(0).padStart(6)} ns`
    console.log(`${name.padEnd(12)} ${label.padEnd(32)} ${speed} usr ${String(usr).padStart(3)}% ` +
      `sys ${String(sys).padStart(3)}% rss ${(rss / (1024 * 1024)).toFixed(1).padStart(6)} MiB`)
  }
}
