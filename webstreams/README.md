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

## Results

The first quiet-machine runs, from 2026-12-19, are on an x86-64 laptop (Intel i5-8250U, 200,000 chunks) and an Apple
M3 Max (arm64, Docker in a colima VM, 500,000 chunks). Both ran in Docker with 2 CPUs, 3 interleaved passes. Raw
logs, environment records, generated tables, the noise per row and every ratio quoted here are in
[../results/README.md](../results/README.md). The predictions are in [PREDICTIONS.md](PREDICTIONS.md).

- **JavaScript beats native wherever the user's callbacks are on the per-chunk path (P1 holds).** Here bun runs
  Node's JavaScript (`bun26`) against its own native implementation, x86 / arm64:
  - pipeTo HWM 1: 2.07x / 1.96x
  - for await: 1.69x / 1.59x
  - pipeThrough: 1.33x / 1.18x

  A profile of bun's native pipeTo showed why. ~40% of it is promise and microtask machinery in C++, and ~17% is
  crossings between C++ and JavaScript. A JavaScript implementation keeps the whole chunk path, user callbacks
  included, in JIT-compiled code.
- **Native wins where the engine can stay native.** bun's native code beats Node's JavaScript on the same engine:
  read loop 1.2x / 1.1x, tee 1.3x / 1.4x, byte streams 1.8-2.3x, fresh buffers 1.1-1.3x. Per CPU core, bun's native
  read loop is the most efficient of all configurations on both machines.
- **The engine matters differently per architecture.** On x86, V8 runs Node's JavaScript faster than JavaScriptCore
  on every row. On arm64, JavaScriptCore is faster on for await (1.32x), the read loop (1.25x) and tee (1.13x).
  `bun26` has the fastest for await of all configurations on the Mac. On pipeTo, V8 leads on both machines.
- **Same JavaScript on V8: lo and node are even on the stream machinery, and lo is 1.2-1.6x faster where every chunk
  allocates.** That's the result on both machines, and also with both runtimes on the same allocator (bun's
  `bun_malloc`). P2 predicted that the allocator explained the gap, and it was refuted: switching allocators moves
  each runtime's throughput by under ~8%. What the runs do show is that node uses ~145-160% CPU on the allocating rows
  against lo's ~105%, so per core the gap is ~2x. That points at garbage collection and ArrayBuffer handling on the
  V8 side, which is prediction P3 and not yet tested. lo also leads for await by 1.1-1.2x, not yet explained.
- **lo's shims cost node nothing:** node running the bundle is within 0.91-1.09x of node's own Web Streams on every
  row. BYOB is 7-10% slower, not yet explained.
- **Memory goes the other way:**
  - bun uses the least: 40-46 MiB on the allocating rows (`bun-ts`).
  - lo with mimalloc uses ~200-240 MiB there, about half that on `bun_malloc`. node+mi uses up to ~580 MiB.
  - V8 frees ArrayBuffer memory only after a GC, and mimalloc keeps freed pages.

  Throughput is the key metric here, but the RSS rows stay in every table.
- **bun AOT compiles only the JavaScript around bun's streams,** which are C++ in the runtime in both builds, so
  this benchmark gives AOT little to work on. It's slower than bun's JIT on the read loop and faster on the allocating
  rows:
  - **The read loop:** the JIT is 12-15% faster (Mac, three runs since 2026-12-20; x86 laptop). The harness
    destructures `{ done, value }` from a result object created in C++, reads `byteLength` from a chunk that comes
    back through C++, and calls `enqueue` on a controller created in C++. **Types can't vouch for values passed in
    from native code:** the AOT compiler can't prove those objects' shapes, so it looks the properties up at run
    time. bun's AOT docs warn that untyped code "can run slower than under the JIT". JSC's JIT sees the real shapes
    as the code runs and compiles them to a few instructions.
  - **Typed TypeScript makes no difference** (`bun-ts` matches `bun-aot`), for the same reason: the hot values come
    from native code.
  - **Byte streams and fresh buffers:** AOT is 1.05-1.26x faster on x86 and 1.22-1.80x on arm64. bun's JIT build
    spends 11-16% of its CPU in the kernel on the byte streams, against 1-6% for AOT, which points at the
    executable's runtime setup (allocator, GC, or AOT keeping short-lived objects off the heap) rather than code
    generation. Not explained yet.
  - **AOT against lo** compares two stream implementations (bun's C++ against Node's JavaScript on V8), not AOT
    against JIT. AOT against JIT is bun-aot against bun.
- **node on musl's malloc** (Alpine's default) reaches 8-15% of the best on the allocating rows, against ~70% with
  mimalloc. It isn't representative of node on glibc.

Caveats:
- The x86 laptop ran on the `powersave` governor with turbo and SMT on.
- The Mac's numbers come from a VM and vary more between passes: up to 13% for lo and 22% for bun native on some rows.
- One run per machine so far.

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

- P3: is node's extra ~half core on the allocating rows garbage collection, and does it explain lo's 1.2-1.6x lead
  there? (`--trace-gc` and `--single-threaded-gc` on lo and node26; [PREDICTIONS.md](PREDICTIONS.md))
- for await is the one stream-machinery row where lo leads node on the same code (1.1-1.2x): why?
- Why is bun running Node's JavaScript so slow on byte streams? On BYOB it runs at 0.44-0.49x bun native and
  0.13-0.15x node26. A guess: per-chunk `ArrayBuffer.prototype.transfer` on JSC.
- Why is the bundle 7-10% slower than node's own Web Streams on BYOB? Maybe the JavaScript `copyArrayBuffer`.
- Why does bun's AOT executable beat its JIT on the allocating rows, and why does the JIT build spend 11-16% of its
  CPU in the kernel there?
- Why does JavaScriptCore beat V8 on Node's JavaScript on arm64 (for await, read loop, tee) but not on x86?
