# Experiment: tee's chunk-steps microtask without a promise

A temporary experiment. When it's done, delete:
- this directory
- `runtimes/webstreams-qm.config.js` and `runtimes/webstreams-prof.config.js`
- in `docker/Dockerfile`: the `patch.sh` line, and `webstreams-qm webstreams-prof` from `RUNTIMES` with its comment
- the `.gitignore` entry

## Question

On the Web Streams benchmark, `tee + drain both` is where lo (Node 26's JavaScript Web Streams on V8) is furthest
behind bun's native implementation on arm64: 61% of bun's throughput on an Apple M3 Max, against about 90% on x86
([../../results/README.md](../../results/README.md)).

The spec's tee requires a microtask between reading a chunk and enqueueing it into both branches (ReadableStreamDefaultTee,
chunk steps: "queue a microtask"). The two implementations queue it differently:

| | how | cost per chunk |
|---|---|---|
| Node's JavaScript | `PromisePrototypeThen(kResolvedPromise, forwardChunk)` | a reaction on a resolved promise, plus a result promise nobody uses |
| bun's C++ (`JSReadRequest.cpp`, `queueReactionJob`) | a task struct pushed straight onto JSC's microtask queue | no promise |

Does queueing that microtask without a promise close part of the gap?

## The change

`patch.sh` writes `webstreams-qm.js`: the bundle with that one line, in `readableStreamDefaultTee` only, changed to
`queueMicrotask(forwardChunk)`. lo has no global `queueMicrotask`, so the bundle's `task_queues` shim maps it to
`lo.nextTick`, which is V8's `EnqueueMicrotask`. That queues the function with no promise, but it's a call from
JavaScript into C++ on every chunk. `runtimes/webstreams-qm.config.js` builds it as `bin/lo-webstreams-qm`, identical to
`lo-webstreams` apart from the bundle.

This isn't a benchmark configuration: it changes Node's code.

`lo qm-v8` runs the same binary with `--enable-queue-microtask`. That flag is an experimental V8 15.9 feature that
installs a native global `queueMicrotask`, which the bundle's shim then uses instead of `lo.nextTick`. Its builtin
(`GlobalQueueMicrotask`, `src/builtins/builtins-microtask-queue-gen.cc`) allocates the `CallableTask` in generated code
and calls the `EnqueueMicrotask` builtin. So it has no C++ call, and no result promise as `.then()` has. It's the
cheapest way to queue a microtask from JavaScript in this V8.

### Background: V8's microtask enqueue (checked 2026-12-20, V8 at `repos/lo/v8`, 15.9.128.52)

- The `EnqueueMicrotask` builtin's fast path is `#if 0`'d out in 15.9. That fast path skips the queue lookup by
  caching the (NativeContext, MicrotaskQueue) pair. It was disabled deliberately (bug 508092629): under sandbox memory
  corruption, the cached raw queue pointer could outlive its queue.
  - Re-enabled upstream in `6372457afc` (2026-11-30): `MicrotaskQueue` is now a cppgc object, and the cache is cleared
    at every GC.
  - Not in branch-heads/15.9 or 16.0. It's in 16.1.
  - While it's off, every enqueue looks the queue up through the native context, whichever route queued the task.
- `baf5a9efa3` (2026-12-03) removes `--enable-queue-microtask` and exposes the builtin as
  `v8::Intrinsic::kGlobalQueueMicrotask`, which an embedder installs on its own global template. Also only in 16.1.

## Running it

In the Docker image, which builds `lo-webstreams-qm` along with the other runtimes:

```sh
docker build -f docker/Dockerfile -t jsbench .
docker run --rm --privileged --memory=4g --cpuset-cpus=2,3 -e HOST_NAME=$(hostname) \
  -v "$PWD/results:/jsbench/results" --entrypoint experiments/tee-microtask/run.sh jsbench 200000 5 5
```

On macOS, use `--cpuset-cpus` with CPUs the VM has (see the top-level README).

Without Docker, from the repo root:

```sh
experiments/tee-microtask/patch.sh
LO_HOME=/path/to/lo LO_MIMALLOC_PATH=/path/to/mimalloc.o scripts/build-runtime.sh webstreams webstreams-qm
bun compile --outfile=bin/bench-bun-aot webstreams/bench.mjs
experiments/tee-microtask/run.sh 200000 5 5
```

`run.sh` runs `lo`, `lo qm`, `lo qm-v8`, `bun` (JIT) and `bun-aot` interleaved on `tee + drain both` only. It writes
`results/<host>-<arch>/<date>-<time>-tee-microtask/` (`env.txt`, `run.log`, `summary.txt`). The summary gives medians
and per-pass ratios. Compare ratios within a pass: a machine's speed can drift over a run.

## Profiling

`profile.sh` profiles `tee + drain both` with perf (cpu-clock, frame-pointer call graphs), one process at a time:

| profile | binary | why |
|---|---|---|
| `lo` | `bin/lo-webstreams-prof` (`runtimes/webstreams-prof.config.js`): unstripped, `--perf-basic-prof` | V8 writes `/tmp/perf-<pid>.map`, so JIT code and builtins have names |
| `bun` | `bun-profile`, bun's symbol-carrying build of the same release | bun's native C++ tee |
| `bun26` | `bun-profile` running lo's bundle | JavaScriptCore on the identical JavaScript |

- **How bun's JIT code gets names:** JavaScriptCore writes a JITDump (`BUN_JSC_useJITDump=1`). `perf inject --jit`
  ignores it, because JSC names the file `jit-<tid>-<pid>.dump` and perf accepts only `jit-<pid>.dump`. So
  `jitdump2map.mjs` converts it into `/tmp/perf-<pid>.map`.
- **Where reports are made:** inside the container, while the maps exist.
- **Speed check:** `timing.txt` runs each profile build once without perf, next to the release binary, to show how
  closely it matches.

```sh
docker build -f docker/Dockerfile -t jsbench .                                  # builds bin/lo-webstreams-prof too
docker build -f experiments/tee-microtask/Dockerfile.profile -t jsbench-profile .   # + perf + bun-profile
docker run --rm --privileged --memory=4g --cpuset-cpus=2,3 -e HOST_NAME=$(hostname) \
  -v "$PWD/results:/jsbench/results" jsbench-profile 200000 3
```

Output: `results/<host>-<arch>/<date>-<time>-tee-profile/`, containing:
- `env.txt` and `timing.txt`
- per profile, `<name>.log` and three reports: `-threads.txt` (samples per thread and binary), `-self.txt` (top
  functions by self time) and `-children.txt` (including callees)

`KEEP=1` (`-e KEEP=1`) also keeps the perf data and maps under `work/`; they're large.

## Results

- **2026-12-19, x86-64** (an Intel Xeon @ 1.60GHz VM, outside Docker, 200,000 chunks, 5 passes; `lo qm` here ran
  unbuilt on the same lo binary as an unbuilt `lo orig`): the patch was **slower in every pass**, 0.84-0.95x,
  median 0.93x. On V8, the promise reaction is the cheaper way to queue a microtask; the call into C++ costs more.
  lo was 1.09x bun-aot at the median on this machine.
- **2026-12-19, arm64** (Apple M3 Max, Docker in colima, `--cpuset-cpus=2,3`, 200,000 chunks, 5 passes;
  `results/Mac.lan-aarch64/2026-12-19-173717-tee-microtask/`): the patch was **slower in every pass again**,
  0.89-0.97x, median 0.92x.
  - lo is 0.71x bun JIT and 0.71x bun-aot (median of per-pass ratios). Per source chunk that's ~345 ns against ~245 ns.
  - bun JIT ≈ bun-aot, as expected: the tee itself is native code in both.
  - Passes were tight: lo 2.82-3.01 M/s, bun 4.05-4.12 M/s.
  - This run put lo at 71% of bun. The full 10-configuration run on the same machine had it at 61% (500,000 chunks,
    lo 2.30 M/s, bun-ts 3.79 M/s). Not explained: chunk count, or what runs before lo in the full run's interleaving.
- **Conclusion:** on both architectures, queueing tee's microtask without a promise makes Node's JavaScript tee
  slower on V8, not faster. The throwaway promise isn't where the gap to bun comes from. The gap is about 100 ns per
  chunk on arm64. Next: a CPU profile of lo against bun on this scenario on arm64.
