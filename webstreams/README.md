# Web Streams

How much does the runtime cost per chunk when data flows through WHATWG streams (`ReadableStream`, `WritableStream`,
`TransformStream`)? And does it matter whether the stream implementation is JavaScript running in the engine or native
code in the runtime?

node and bun make a natural experiment. node implements Web Streams in JavaScript (`lib/internal/webstreams/`); bun
implements them natively in C++. lo runs Node's JavaScript implementation too, bundled unchanged. And node and bun can
both run that same bundle, so one implementation can be measured on three runtimes and two engines.

## Scenarios

`scenarios.js`, the same file on every runtime, after bun's own `bench/snippets/webstreams-throughput.mjs`, standard
APIs only. 64 KiB chunks, 100,000 per pass by default; each scenario's median of 5 rounds, after an untimed warm-up
that also checks the byte count.

| scenario | what it exercises |
|---|---|
| read() loop | `reader.read()` in a loop: one promise per chunk |
| for await | async iteration over the stream |
| pipeTo, writable HWM 1 / 16 | `pipeTo` into a `WritableStream`, with the writable's high-water mark at 1 or 16 chunks |
| pipeThrough identity | through an identity `TransformStream`, then a read loop |
| tee + drain both | `tee()`, both branches read |
| bytes: default reader | a byte stream (`type: 'bytes'`, `autoAllocateChunkSize`): a new 64 KiB buffer per chunk |
| bytes: BYOB reader | a byte stream read into the caller's buffer |
| Response 32M | `new Response(stream).arrayBuffer()` over 512 chunks (fetch, not Web Streams: node and bun only) |
| fresh: read() / pipeTo / pipeThrough | as above, with a newly allocated and filled chunk per enqueue |

"Shared" rows enqueue the same chunk every time, so they measure the stream machinery and the runtime under it; the
"fresh" rows add real allocation per chunk.

## Configurations

| label | runtime | Web Streams implementation |
|---|---|---|
| `lo` | lo (`runtimes/webstreams.config.js`: lo's event loop, V8, mimalloc linked in) | Node 26's JavaScript (`lib/webstreams.js`) |
| `node`, `node+mi` | node 26, on its own allocator / with mimalloc preloaded | node's own (Node 26's JavaScript) |
| `node26` | node+mi | Node 26's JavaScript, from `lib/webstreams.js` (a control: lo's shims vs node's internals) |
| `bun`, `bun-aot`, `bun-ts` | bun 1.5, JIT / `--compile --aot` / AOT from typed TypeScript (`bench.ts`) | bun's native C++ |
| `bun26` | bun | Node 26's JavaScript, from `lib/webstreams.js` |
| `lo+bm`, `n26+bm` | lo and node with bun's allocator (`bun_malloc`) linked in / preloaded | Node 26's JavaScript, from `lib/webstreams.js` |

With `bun26`, the `+bm` configurations run the same JavaScript on the same allocator on all three runtimes, which
takes allocator differences out of the runtime comparison. It isn't a realistic setup (nobody ships node on bun's
allocator), but it isolates the runtime and engine. bun 1.5 has no mimalloc: its allocator is `bun_malloc`, its own in
Rust (`src/malloc` in oven-sh/bun), which `allocators/bun_malloc/` builds as a C library from bun's unchanged
sources.

## Results so far

No published runs yet. The notes below come from development runs (a VM that was in use at the time, and a short
Docker run on a laptop), which aren't committed: treat them as the shape to test on a quiet machine, not as findings.
Results will go in `results/` with their environment records.

- **JavaScript beats native wherever the user's callbacks are on the per-chunk path.** On pipeTo and for await, Node's
  JavaScript on bun's own engine (`bun26`) is ~1.7x bun's native implementation, and on V8 (`node26`) ~2.2x. This
  was prediction P1 ([PREDICTIONS.md](PREDICTIONS.md)). A profile of bun's native pipeTo showed why: ~40% promise and
  microtask machinery in C++, ~17% crossings between C++ and JavaScript; a JavaScript implementation keeps the whole
  chunk path, user callbacks included, in JIT-compiled code.
- **Native wins where the engine can stay native.** bun's native read loop, tee and BYOB reads are ~1.6x Node's
  JavaScript on the same engine; per CPU core, bun's native read loop is the most efficient of all configurations.
- **The same JavaScript on V8 runs about the same on lo and node (1.0x) on the stream machinery,** and ~1.6x faster on
  lo where every chunk allocates. The second is most likely the allocation path rather than lo's runtime layer
  (prediction P2, not yet tested). An earlier, non-interleaved comparison suggested a general 1.05-1.4x lead for lo;
  this run didn't support that.
- **lo's shims cost node nothing:** node running the bundle matches node's own Web Streams (BYOB ~10% slower, not
  yet explained).
- **Memory goes the other way:** bun uses the least by far; lo uses ~3x bun's RSS on the allocating rows and node+mi
  ~8x (V8 frees ArrayBuffer memory only after a GC, and mimalloc keeps freed pages). Throughput is the key metric here,
  but the RSS rows stay in every table.
- **bun AOT** is no faster than bun's JIT on the JavaScript loops, and faster on the byte streams and fresh buffers;
  typed TypeScript makes no difference.

## The bundle: Node's Web Streams outside Node

`lib/webstreams.js` is Node v26.14.0's `lib/stream/web.js` and `lib/internal/webstreams/*`, unchanged, with the 22 Node
files they reach, bundled by `bundle/bundle.mjs` (bun) into one ES module. Each Node file is wrapped in a function that
receives the free variables Node's loader passes: `primordials` (Node's own `per_context/primordials.js`),
`internalBinding` (a JavaScript shim) and `process` (a shim). Node's MIT licence: `lib/NOTICE.md`.

```sh
git clone --depth 1 --filter=blob:none --sparse --branch v26.14.0 https://github.com/nodejs/node.git node
git -C node sparse-checkout set lib
bun webstreams/bundle/bundle.mjs node/lib v26.14.0
```

Besides `stream/web`'s exports, the bundle exports Node's own `AbortController`, `AbortSignal` and `DOMException`:
lo has no global `AbortController`, and `pipeTo(dest, { signal })` accepts only this bundle's `AbortSignal`.

What isn't Node's (`bundle/shims/`):

| shim | in Node | here |
|---|---|---|
| `internalBinding('buffer').copyArrayBuffer` | C++ memcpy | `Uint8Array.prototype.set` |
| `internalBinding('async_context_frame')` | V8 continuation-preserved embedder data (AsyncLocalStorage) | never set: no AsyncLocalStorage |
| `internalBinding('util').getPromiseDetails` | `v8::Promise::State()` | approximate, see below |
| `internal/encoding` | ICU-backed TextEncoder/TextDecoder | the runtime's globals |
| `util` | Node's util | `inspect` is Node's `internal/util/inspect`; the rest throws |
| `internal/webstreams/compression` | zlib | `CompressionStream`/`DecompressionStream` throw (no zlib) |
| `vm` | contexts | only `runInNewContext('this')` (Node's SideEffectFree RegExp helpers): this realm's global |
| `internal/perf/utils` | performance timing | `now()` = `performance.now()` (Event timestamps) |
| `buffer`, `string_decoder` | Node's Buffer | minimal: chunks are plain Uint8Arrays |
| `process`, task queues | Node's tick queue | `nextTick` is a queue drained in one microtask; `queueMicrotask` is the engine's |
| async hooks, options, debuglog, snapshots, transfer | Node's bootstrap | inert (no hooks, default options) |

Everything else the code reaches is a stub that throws "jsbench webstreams: <module>.<member> is not available" when
called, so a gap names itself.

### Promise state

Node's Web Streams call `isPromisePending()` on their error and release paths, which asks V8 for a promise's state.
JavaScript can't read that synchronously. The shim tracks what it can: `PromiseResolve()` with no argument and
`PromiseReject()` (in `primordials_web.js`) add their promises to a set of settled ones, which covers Node's
already-settled `{ promise, resolve: undefined, reject: undefined }` records. Without it,
`await writer.ready; writer.releaseLock()` throws. **Known gap:** a promise that was pending and resolved later still
reads as pending, so after `releaseLock()` an already-resolved `writer.ready` or `writer.closed` stays resolved instead
of being replaced by a rejected one (`test/ready.mjs`: node and bun reject it). Tracking those exactly would mean
wrapping a resolver allocated per chunk in pipeTo. The benchmark doesn't reach this path.

### Known gaps

- On lo, a stream that errors can exit the process with "Unhandled Rejection": lo reports a rejection as soon as it
  has no handler, while Node's code attaches the handler later in the same turn (node only reports after the microtask
  queue drains). The benchmark has no error paths; `test/smoke.mjs` collects these instead of exiting.
- No compression streams, no stream transfer (`postMessage`), no `Readable.toWeb`/`fromWeb` (those need node:stream).
- `structuredClone` (tee with `cloneForBranch2`) is the identity on lo.

## Tests

- `test/smoke.mjs`: pipes, BYOB, tee, a write error then `releaseLock()`, an aborted pipeTo, `TextEncoderStream`. The
  same output on node, bun and lo.
- `test/ready.mjs`: the promise-state cases above, against the runtime's own Web Streams or a given bundle.
- Every scenario checks its byte count before it is timed.
- Not yet run: Node's own Web Streams tests (`test/parallel/test-whatwg-*stream*`) and the WPT streams suite against
  the bundle.

## Open questions

- P2: with the same mimalloc build in lo and node, does the allocating-rows gap close?
- Why is bun running Node's JavaScript so slow on byte streams (BYOB 75-87k vs bun native 181-230k and V8 640-850k)?
  Per-chunk `ArrayBuffer.prototype.transfer` on JSC is a guess.
- Why is the bundle ~10% slower than node's own Web Streams on BYOB (the JavaScript `copyArrayBuffer`?)
- for await is the one stream-machinery row where lo leads node on the same code (~1.1-1.25x): why?
