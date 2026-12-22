// webstreams/scenarios.js as typed TypeScript, for bun's AOT compiler (bun compile uses checked TypeScript types:
// fixed-offset loads and direct calls; plain .js gets inferred, untrusted types). Same scenarios, chunk size and output
// as scenarios.js; bun only. A separate copy on purpose: keep it in step with scenarios.js.
//   bun compile --outfile=bin/bench-bun-aot-ts webstreams/bench.ts
//   bin/bench-bun-aot-ts [chunks] [rounds] [scenario filter]      (label bun-ts; BENCH_LABEL overrides)
import { measure } from '../common/measure.js'

const argv: string[] = process.argv.slice(2)
const CHUNKS: number = Number(argv[0]) || 10000
const ROUNDS: number = Number(argv[1]) || 5
const FILTER: RegExp | null = argv[2] ? new RegExp(argv[2]) : null
const CHUNK: number = 64 * 1024
const MATERIALISE_CHUNKS: number = Math.min(CHUNKS, 512) // whole-stream consumers: at most 32 MiB per call
const chunk: Uint8Array = new Uint8Array(CHUNK).fill(120)
const engine: string = process.env.BENCH_LABEL || 'bun-ts'

type ReadResult = Awaited<ReturnType<ReadableStreamDefaultReader<Uint8Array>['read']>>
type ByobResult = Awaited<ReturnType<ReadableStreamBYOBReader['read']>>

class Counter {
  n: number = 0
}

function shared_source (chunks: number = CHUNKS): ReadableStream<Uint8Array> {
  let i: number = 0
  return new ReadableStream<Uint8Array>({
    pull (c: ReadableStreamDefaultController<Uint8Array>): void {
      if (i++ < chunks) c.enqueue(chunk)
      else c.close()
    }
  })
}

function fresh_source (): ReadableStream<Uint8Array> {
  let i: number = 0
  return new ReadableStream<Uint8Array>({
    pull (c: ReadableStreamDefaultController<Uint8Array>): void {
      if (i++ < CHUNKS) c.enqueue(new Uint8Array(CHUNK).fill(i & 0xff))
      else c.close()
    }
  })
}

function byte_source (): ReadableStream<Uint8Array> {
  let i: number = 0
  return new ReadableStream({
    type: 'bytes',
    autoAllocateChunkSize: CHUNK,
    pull (c: ReadableByteStreamController): void {
      const req: ReadableStreamBYOBRequest | null = c.byobRequest
      if (i++ < CHUNKS) {
        if (req !== null && req.view !== null) req.respond(req.view.byteLength)
      } else {
        c.close()
        if (req !== null) req.respond(0)
      }
    }
  })
}

async function drain (rs: ReadableStream<Uint8Array>): Promise<number> {
  const r: ReadableStreamDefaultReader<Uint8Array> = rs.getReader()
  let n: number = 0
  while (true) {
    const result: ReadResult = await r.read()
    if (result.done) return n
    n += result.value.byteLength
  }
}

function sink (counter: Counter, strategy?: QueuingStrategy<Uint8Array>): WritableStream<Uint8Array> {
  return new WritableStream<Uint8Array>({
    write (c: Uint8Array): void { counter.n += c.byteLength }
  }, strategy)
}

type Scenario = { kind: 'shared' | 'fresh', fn: () => Promise<number>, chunks: number }

const scenarios: Array<[string, Scenario]> = [
  ['read() loop', { kind: 'shared', chunks: CHUNKS, fn: (): Promise<number> => drain(shared_source()) }],
  ['for await', {
    kind: 'shared',
    chunks: CHUNKS,
    fn: async (): Promise<number> => {
      let n: number = 0
      for await (const c of shared_source()) n += c.byteLength
      return n
    }
  }],
  ['pipeTo (writable HWM 1)', {
    kind: 'shared',
    chunks: CHUNKS,
    fn: async (): Promise<number> => {
      const counter: Counter = new Counter()
      await shared_source().pipeTo(sink(counter))
      return counter.n
    }
  }],
  ['pipeTo (writable HWM 16)', {
    kind: 'shared',
    chunks: CHUNKS,
    fn: async (): Promise<number> => {
      const counter: Counter = new Counter()
      await shared_source().pipeTo(sink(counter, new CountQueuingStrategy({ highWaterMark: 16 })))
      return counter.n
    }
  }],
  ['pipeThrough identity', {
    kind: 'shared',
    chunks: CHUNKS,
    fn: (): Promise<number> => drain(shared_source().pipeThrough(new TransformStream<Uint8Array, Uint8Array>()))
  }],
  ['tee + drain both', {
    kind: 'shared',
    chunks: CHUNKS,
    fn: async (): Promise<number> => {
      const [a, b] = shared_source().tee()
      const [x] = await Promise.all([drain(a), drain(b)])
      return x
    }
  }],
  ['bytes: default reader', { kind: 'shared', chunks: CHUNKS, fn: (): Promise<number> => drain(byte_source()) }],
  ['bytes: BYOB reader', {
    kind: 'shared',
    chunks: CHUNKS,
    fn: async (): Promise<number> => {
      const r: ReadableStreamBYOBReader = byte_source().getReader({ mode: 'byob' })
      let n: number = 0
      // a BYOB read needs a view over a plain (non-shared) ArrayBuffer: Uint8Array<ArrayBuffer>
      let view: Uint8Array<ArrayBuffer> = new Uint8Array(CHUNK)
      while (true) {
        const result: ByobResult = await r.read(view)
        if (result.done) return n
        n += result.value.byteLength
        view = new Uint8Array(result.value.buffer)
      }
    }
  }],
  ['Response(stream).arrayBuffer() 32M', {
    kind: 'fresh',
    chunks: MATERIALISE_CHUNKS,
    fn: async (): Promise<number> => (await new Response(shared_source(MATERIALISE_CHUNKS)).arrayBuffer()).byteLength
  }],
  ['read() loop, fresh', { kind: 'fresh', chunks: CHUNKS, fn: (): Promise<number> => drain(fresh_source()) }],
  ['pipeTo, fresh', {
    kind: 'fresh',
    chunks: CHUNKS,
    fn: async (): Promise<number> => {
      const counter: Counter = new Counter()
      await fresh_source().pipeTo(sink(counter))
      return counter.n
    }
  }],
  ['pipeThrough identity, fresh', {
    kind: 'fresh',
    chunks: CHUNKS,
    fn: (): Promise<number> => drain(fresh_source().pipeThrough(new TransformStream<Uint8Array, Uint8Array>()))
  }]
]

function median (a: number[]): number {
  const s: number[] = a.slice().sort((x: number, y: number) => x - y)
  return s[s.length >> 1]
}

// the Response scenario is disabled for now (2026-12-22), as in scenarios.js (RESPONSE_ENABLED there too)
const RESPONSE_ENABLED: boolean = false
for (const [name, scenario] of scenarios) {
  if (FILTER !== null && !FILTER.test(name)) continue
  if (!RESPONSE_ENABLED && name.startsWith('Response')) continue
  Bun.gc(true)
  const bytes: number = CHUNK * scenario.chunks
  const got: number = await scenario.fn() // warmup, and the byte count check
  if (got !== bytes) throw new Error(`${name}: ${got} bytes, want ${bytes}`)
  const times: number[] = []
  const m = measure.start()
  for (let r: number = 0; r < ROUNDS; r++) {
    const t0: number = performance.now()
    await scenario.fn()
    times.push(performance.now() - t0)
  }
  const { rss, usr, sys } = m.end()
  const ms: number = median(times)
  const rate: number = scenario.chunks / (ms / 1000)
  const ns: number = (ms * 1e6) / scenario.chunks
  const mbs: number = bytes / (1024 * 1024) / (ms / 1000)
  const speed: string = scenario.kind === 'shared'
    ? `${String(Math.round(rate)).padStart(9)} chunks/s ${ns.toFixed(0).padStart(6)} ns`
    : `${String(Math.round(mbs)).padStart(9)} MiB/s   ${ns.toFixed(0).padStart(6)} ns`
  console.log(`${engine.padEnd(12)} ${name.padEnd(32)} ${speed} usr ${String(usr).padStart(3)}% ` +
    `sys ${String(sys).padStart(3)}% rss ${(rss / (1024 * 1024)).toFixed(1).padStart(6)} MiB`)
}
