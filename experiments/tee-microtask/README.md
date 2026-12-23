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

**`lo pwr` (added 2026-12-20)** tests the use-counter cost found in the profiles.
- **The change:** `patch.sh` also writes `webstreams-pwr.js`, the original bundle with one line added in the
  `primordials_web` shim. It overrides the `PromiseWithResolvers` primordial with a JavaScript version: `new Promise`
  with an executor that captures `resolve`/`reject`.
- **Why:** V8's `Promise.withResolvers` builtin calls `Runtime_IncrementUseCounter` in C++ on every call. Node's
  `DefaultReadRequest` calls it for each `read()` that waits, so every scenario pays it, not only tee.
- **The trade:** the JavaScript version avoids that call, but allocates an executor closure.
- **Runtime:** `bin/lo-webstreams-qm` embeds both variant bundles. `WEBSTREAMS_VARIANT=pwr` selects this one, and
  `qm` (the default) the tee microtask patch.
- **Checked:** `test/smoke.mjs` gives identical output on the original and the pwr bundle.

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

`run.sh` runs the configurations in `CONFIGS` interleaved (default `lo lo-pwr node26 bun bun-aot`; also `lo-qm`,
`lo-qm-v8`, `lo-v8p`, and on macOS `lo-mi`, `node26-mi`). `node26` is node running the same bundle as lo: `node+mi node26` with mimalloc preloaded on
Linux (the Docker image), `node node26` on the system allocator elsewhere (macOS native). `lo-mi` and `node26-mi`
(macOS only) insert `MIMALLOC_DYLIB` with `DYLD_INSERT_LIBRARIES` (labels `lo+mi`, `node+mi node26`); run.sh first
checks with `MIMALLOC_VERBOSE=1` that mimalloc loads, and leaves out a configuration where it doesn't.
on the scenarios matching `SCENARIO` (a regex, default all; `-e SCENARIO=tee` for tee only). The summary gives each
scenario's medians, the per-pass ratios of each lo variant against lo and of lo against bun, and an overview of the
variants against lo across all scenarios. It writes
`results/<host>-<arch>/<date>-<time>-tee-microtask/` (`env.txt`, `run.log`, `summary.txt`). The summary gives medians
and per-pass ratios. Compare ratios within a pass: a machine's speed can drift over a run.

## Native macOS run (no Docker)

`mac-native.mjs` runs the same comparison directly on macOS. lo is built twice against a locally built V8 16.0,
without and with the use-counter patch (`repos/v8 patches/16.0-use-counter-skip-without-callback.patch`), and
compared with bun and bun AOT:

```sh
node experiments/tee-microtask/mac-native.mjs        # expects ../v8 (just-js/v8) and ../lo checkouts; --v8/--lo to override
node experiments/tee-microtask/mac-native.mjs --mimalloc build   # adds lo+mi and node+mi node26 (PREDICTIONS P4)
```

- **V8:** if the v8 checkout has no saved monoliths yet, the script builds them first with that checkout's
  `tools/use-counter-mac.js --builds-only`.
- **lo:** it copies the lo checkout (no `.git`, `v8/` or build outputs) to `.build/native/lo-{base,patched}`, puts
  that V8's monolith and patched headers in `v8/`, and runs `make lo`. Then `scripts/build-runtime.sh webstreams`
  builds `bin/lo-webstreams-v8{base,patched}`.
- **bun:** `bun compile` builds `bin/bench-bun-aot-native`.
- **mimalloc (`--mimalloc build|<dylib>`):** `build` clones mimalloc v2.2.7 (`MIMALLOC_REF`), the Docker image's
  version, into `.build/native/` and builds `libmimalloc.dylib` from `src/static.c` with upstream's macOS override
  settings (`MI_MALLOC_OVERRIDE`, `MI_OSX_ZONE=1`, `MI_OSX_INTERPOSE=1`). A path uses that dylib instead (e.g.
  Homebrew's, a different version). It adds `lo-mi` and `node26-mi` to the run.
- **The benchmark:** `run.sh` with `CONFIGS="lo lo-v8p node26 node26-t1 bun bun-m1 bun-aot"` (lo = V8 without the patch,
  lo v8p = with it; `node26-t1` = node with `--v8-pool-size=1`, `bun-m1` = bun with `BUN_JSC_numberOfGCMarkers=1`,
  PREDICTIONS P5; `--mimalloc` adds `lo-mi` and `node26-mi`).
  Results go to `results/<host>-native-arm64/<date>-<time>-tee-microtask/`, the log to
  `.build/native/mac-native.log`.
- **Caveats:**
  - lo has no mimalloc here (macOS's malloc) unless `--mimalloc` adds `lo+mi`, so lo vs bun on the allocating rows
    isn't comparable with the Docker runs; lo vs lo v8p is.
  - The Response scenario is disabled for now (`RESPONSE_ENABLED` in `webstreams/scenarios.js` and `bench.ts`).
  - lo's Makefile pins V8 15.9, but it compiles against 16.0 (`lo.cc`, `main.cc`, `core` and `system` were checked
    against the 16.0 headers with lo's own header patch applied, 2026-12-22). `kevents` (macOS only) wasn't checked.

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
- `lo-callers.txt`: who calls V8's write-barrier slow path (`RecordWrite*`) and the use-counter runtime call, from the
  call graphs (`callers.mjs`)
- `lo-gc.txt`: a `--trace-gc` run of `lo-webstreams`, with counts, pause totals, and its first and last lines

`breakdown.mjs <dir>` turns a results directory into ns per chunk by category. perf runs with `--no-buildid-cache`;
otherwise it copies each profiled binary into `~/.debug`, ~355 MB for `bun-profile`.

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
- **2026-12-20, arm64, with `lo qm-v8`** (`results/Mac.lan-aarch64/2026-12-20-025555-tee-microtask/`):
  - `lo qm` / `lo` 0.943 (0.92-0.98); `lo qm-v8` / `lo` 0.984 (0.95-1.00).
  - V8's native `queueMicrotask` recovers the `lo.nextTick` loss but is no faster than Node's promise route. The hop
    costs about the same however it's queued.
  - lo / bun 0.70.
- **2026-12-20, arm64 profile** (`results/Mac.lan-aarch64/2026-12-20-025956-tee-profile/`; first look, from the top 15
  of each report):
  - The profile builds match the release ones: bun-profile 4.10 vs bun 4.19 M/s, lo-prof 2.90 vs lo 2.83 M/s.
  - bun26 (Node's JavaScript on JSC) 3.08 M/s ≈ 325 ns per chunk, against lo's ≈ 350 ns. So about 25 ns of the
    ~100 ns gap is the engine on identical code; the rest is bun's native implementation.
  - lo, ns per chunk from the top 15:
    - Node's stream JavaScript ~98
    - the `drain()` async loop ~48
    - V8's promise builtins ~55
    - GC write-barrier slow path (`RecordWrite*`) ~18. Hypothesis: the long-lived stream objects are promoted to the
      old generation, so storing each chunk's new promises and read requests into them takes the barrier's slow path.
  - bun26: JSC's JIT-compiled stream code ~93 ns; its C++ promise and microtask machinery ~58 ns, comparable to V8's
    builtins.
  - **Full breakdown** (`node experiments/tee-microtask/breakdown.mjs <dir>`; ns per chunk under perf; the top 100
    rows cover 92% of lo's samples, 99% of bun's, 80% of bun26's; ~2,000 samples per profile, so roughly ±5 ns):

    | category | lo (357) | bun26 (325) | bun (249) |
    |---|---|---|---|
    | JIT-compiled JavaScript (stream code + harness; inlining blurs the split) | 168 | 122 | 12 |
    | bun's native stream code (C++) | – | – | 68 |
    | promise + microtask machinery | 82 | 90 | 94 |
    | async function await/resume | 22 | 10 | 13 |
    | GC write barrier, slow path | 19 | – | – |
    | calls / C++↔JS crossings | 13 | 3 | 35 |
    | V8 use counter (`Promise.withResolvers`) | 7 | – | – |
    | atomics | – | – | 8 |

    - Promise and microtask cost is about equal on all three (~100-107 ns including async await): not the gap.
    - The gap is the stream logic: C++ 68 ns, against Node's JavaScript at 122 ns on JSC and 168 ns on V8.
    - Same JavaScript, lo against bun26: JSC's FTL code is ~46 ns faster on arm64 (V8 led on x86). V8 also pays for
      the write-barrier slow path, use counters and call builtins, none of which JSC has.
    - **V8 use counters:** Torque's `@incrementUseCounter` emits an unconditional `CallRuntime(kIncrementUseCounter)`
      at the start of the builtin (`torque/implementation-visitor.cc`), even with no embedder callback registered.
      - `PromiseWithResolvers` has it since `38137c9616` (2024-11-15). Node's `DefaultReadRequest` constructor calls
        `PromiseWithResolvers()`, so each `read()` that waits pays one; tee pays at least two per chunk.
      - About 40 builtins carry it: `Promise.try`, `Promise.any`, iterator helpers, Set methods, `toSorted`, ...
    - `JSC::JSRegExpStringIterator::setString` in bun's profiles is most likely an identical-code-folding alias (a
      tiny setter merged with another function). It's counted under promise machinery.
- **2026-12-20, x86-64 profile** (this sandbox: Xeon @ 1.60GHz VM, 2,000,000 chunks, 3 rounds, cores 2-3;
  `results/fire-x86_64/2026-12-20-031804-tee-profile/`; ~30,000 samples per profile):
  - The profile builds match the release ones. lo 925, bun 946, bun26 1210 ns per chunk under perf: lo ≈ bun on x86.
  - ns per chunk (`breakdown.mjs`):

    | category | lo | bun26 | bun |
    |---|---|---|---|
    | JIT JavaScript (stream + harness) | 415 | 440 | 31 |
    | bun native stream code | – | – | 359 |
    | promise + microtask machinery | 311 | 493 | 310 |
    | async await/resume | 34 | 67 | 63 |
    | calls / crossings | 48 | 32 | 133 |
    | write barrier, slow path | 43 | – | – |
    | use counter | 17 | – | – |

  - **Across architectures:** on x86, V8 and JSC run Node's JavaScript at about the same speed, but JSC's C++
    promise machinery costs 1.6x V8's builtins. On arm64 the promise machinery is about equal and JSC's FTL code is
    faster.
  - **Write-barrier callers** (`lo-callers.txt`, 1,429 samples, 4.7%):
    - `ResumeGeneratorTrampoline` 39%: our harness's async `drain()` resuming after each `await` (stores into the
      long-lived generator object)
    - `readableStreamDefaultReaderRead` 33%: storing the read request into the stream's long-lived state
    - `drain` 25%
    - So roughly half of it comes from the benchmark's own async loop, not from Node's stream code.
  - **Use-counter callers:** 87% via `Builtins_PromiseWithResolvers` from `read()` (inlined into `drain`).
  - **GC** (`lo-gc.txt`): 2,796 scavenges taking 183 ms in total (~23 ns per chunk), and 1 mark-compact.
  - **The microtask queue on x86:** `EnqueueMicrotask` + `RunMicrotasks` = 18.4% ≈ 170 ns per chunk, against 22 ns
    on the M3 Max.
    - `perf annotate` of `Builtins_EnqueueMicrotask`: samples sit after a chain of dependent loads. That chain goes
      context → native context → queue handle → sandbox pointer-table entry (20%) → `MicrotaskQueue` fields (~36%),
      then the ring-buffer store (16%).
    - This is the lookup the disabled `(NativeContext, MicrotaskQueue)` cache would skip (bug 508092629, back in
      16.1).
    - It's expensive on this VM and cheap on the M3. Not measured on a bare-metal x86 machine.
    - Testing the 16.1 cache would need a V8 build with `6372457afc` backported.
  - Tried and dropped: a bigger young generation, to test the write-barrier hypothesis.
    - With 256 MB semi-spaces there are 2 scavenges instead of 280, but throughput falls ~30% and system time rises
      to 15%: page faults and cache misses on a huge, untouched young generation.
    - It changes more than one variable, so the caller analysis is the evidence used instead.
- **2026-12-20, arm64, 2,000,000 chunks** (`results/Mac.lan-aarch64/2026-12-20-032937-tee-profile/`, ~11,000
  samples per profile; this replaces the 200,000-chunk figures above):

  | category (ns per chunk) | lo (342) | bun26 (336) | bun (249) |
  |---|---|---|---|
  | JIT JavaScript (stream + harness) | 176 | 158 | 10 |
  | bun native stream code | – | – | 69 |
  | promise + microtask machinery | 83 | 123 | 99 |
  | async await/resume | 20 | 13 | 13 |
  | calls / crossings | 22 | 4 | 38 |
  | write barrier, slow path | 17 | – | – |
  | use counter | 11 | – | – |

  - **lo ≈ bun26 on identical JavaScript (342 vs 336).** The 200,000-chunk run's ~25 ns engine gap was warm-up and
    sampling noise.
    - V8's promise machinery is cheaper (103 vs 136 ns with await), and TurboFan's code is slightly slower than
      FTL's (+18 ns).
    - V8 pays ~50 ns JSC doesn't: call builtins +18, write-barrier slow path 17, use counter 11.
  - **bun native's ~93 ns lead is the stream logic in C++:** 69 ns, against 158-176 ns of JIT-compiled JavaScript.
    It pays more in crossings (38 ns); promise cost is about the same.
  - **Write-barrier callers:** ~60% are async-function machinery (`ResumeGeneratorTrampoline` 29%, `drain` 27%,
    `RunMicrotasks` 12%, `AsyncFunctionAwaitResolveClosure` 5%), and ~26% the stream code (`read`,
    `readableStreamDefaultReaderRead`). It's the cost of `await` in a long-lived async function under V8's
    generational GC, so any `for await` consumer pays it.
  - **Use counter:** 3.1% (11 ns per chunk); 87% via `PromiseWithResolvers`, two-thirds of it from `read()`.
  - **GC:** 2,792 scavenges in 8M chunks, 31 ms in total (~4 ns per chunk; 23 on the x86 VM). The `--trace-gc` run's
    own throughput is lowered by the trace output.
  - **Profile builds:** bun-profile ≈ bun. lo-prof ran ~10% slower than lo (perf map logging?), so lo's absolute
    figures under perf are slightly pessimistic.
  - **Next, no V8 build needed:** replace the bundle's `PromiseWithResolvers` primordial with a JavaScript
    `new Promise` executor on lo, to measure the use-counter call against the closure allocations.
- **2026-12-20, arm64, `lo pwr` on all scenarios** (`results/Mac.lan-aarch64/2026-12-20-160042-tee-microtask/`,
  1,000,000 chunks, 5 rounds, 5 passes). `lo pwr` / `lo`, median of per-pass ratios:
  - tee +9.0% (1.040-1.116, every pass) and read() loop +6.1% (1.000-1.085): the scenarios where `read()` waits on
    each chunk, and so creates a `DefaultReadRequest` → `PromiseWithResolvers()`.
  - pipeTo, pipeThrough, for await and the fresh rows: 0.99-1.02 (noise). `pipeTo` reads through internal read
    requests.
  - bytes: default reader 0.972 and BYOB 0.960 (every pass below 1): the JavaScript version loses there. Not
    explained.
  - **Why tee gains more than the use-counter share (~3%), a hypothesis:** the primordial is a bound builtin
    (`Promise.withResolvers.bind(Promise)`), which TurboFan can't inline. A plain function with
    `new Promise(executor)` can be inlined at each call site. A profile of `lo pwr` would show it.
  - **So:** replacing the primordial isn't a win everywhere. Dropping V8's unconditional use-counter call (PLAN 188)
    is the clean fix.
  - **Side finding, a hypothesis:** in this all-scenario run lo's tee is 0.58x bun, against 0.70x in the tee-only
    runs (the full benchmark run had 0.61x).
    - bun's tee drops ~5% between the two kinds of run, lo's ~22%.
    - Likely cause: each configuration runs every scenario in one process, so Node's shared stream functions have
      polymorphic type feedback by the time tee runs, and TurboFan's code is slower. bun's C++ doesn't depend on
      that.
    - The test: tee alone against tee after the other scenarios, in one process.
- **2026-12-22, arm64, `lo pwr` repeated** (`results/Mac.lan-aarch64/2026-12-22-024149-tee-microtask/`, same
  settings; lo on its released V8, not the use-counter patch). `lo pwr` / `lo`:
  - tee 1.097 (1.002-1.249) and read() loop 1.084 (1.044-1.097): the gains replicate.
  - pipeThrough 1.065 and for await 1.044, positive but their ranges cross 1.0.
  - bytes default 1.000 and BYOB 0.982 (0.958-1.072): the first run's byte-stream loss doesn't clearly replicate.
  - **Drift across passes, an open question:** lo slows from pass to pass while bun doesn't, although each pass is
    a fresh process.
    - read() loop: lo 7.61 → 6.73 M/s (−12%), lo pwr −8%, bun 10.66 → 10.46 (−2%). tee: lo 2.30 → 2.11, bun flat.
    - Per-pass ratios between lo variants are unaffected, but lo/bun drifts (read loop 0.71 in pass 1, 0.64 in
      pass 5).
    - Candidates: thermal throttling (lo keeps a second core busy with V8's background threads), or the colima VM.
    - The test: lo alone, many runs in a row. Check before publishing Mac lo-vs-bun numbers.
- **2026-12-22, arm64 native macOS, no Docker** (`results/Mac-native-arm64/2026-12-22-040420-tee-microtask/`,
  `mac-native.mjs`, 1,000,000 chunks, 5 rounds, 5 passes; `lo` = V8 16.0, `lo v8p` = 16.0 + the use-counter patch,
  both on macOS malloc; node 26.1, bun 1.5.0):
  - **No drift natively.** Passes are within ~2% for every configuration (lo read loop 8.05, 7.97, 7.99, 7.91,
    8.01 M/s; tee 2.42-2.51). So the pass-to-pass slowdown in the Docker runs comes from Docker/colima, not lo.
  - **The use-counter patch, `lo v8p` / `lo`:** tee 1.021 (0.993-1.026), read() loop 1.014 (1.003-1.050). All the
    other scenarios are 0.99-1.01 (noise). That fits the profile's estimate (11 ns of ~340 ns per chunk on tee, ~3%).
    The microbenchmark gains (`Promise.withResolvers` -21%) are per call, and the streams make few such calls per
    chunk.
  - **lo ≈ node26 on the same JavaScript:** tee 1.05x, read() loop 1.06x, for await 1.08x, pipeTo 0.89-0.94x,
    BYOB 0.92x. The two V8 embedders trade places by scenario.
  - **lo against bun, native** (median of per-pass ratios; Docker 2026-12-22 run in brackets):
    - tee 0.50 (0.57), read() loop 0.62 (0.66): further behind bun natively than in Docker. bun runs 29% faster on
      tee natively than in Docker (4.98 vs 3.85 M/s), lo 16% faster (2.47 vs 2.14).
    - for await 1.11, pipeTo 1.20-1.73, bytes default 3.8, BYOB 5.5, fresh rows 1.52-1.67: lo ahead.
    - pipeThrough identity 0.88: bun ahead.
    - **bun-aot is faster than bun JIT on the fresh rows natively** (read loop fresh 47.9 vs 25.8 GiB/s) and beats lo
      there (lo / bun-aot 0.88-0.96). On the byte rows bun-aot is 2-3x bun JIT but still behind lo (0.55-0.61x).
  - **bun JIT's kernel time on macOS:** sys 120-145% on the byte rows and ~70% on the fresh rows, against 14-21% and
    7% for bun-aot. In Docker on the same machine bun's byte rows had 12% sys. So it's macOS-specific and
    JIT-build-specific. Not explained. A hypothesis: bun's allocator returns memory to the OS eagerly on macOS (it
    would fit the low RSS below), so the kernel spends time on page faults and decommits. The test: `/usr/bin/time -l`
    (page faults, max RSS) on one byte-stream scenario for bun and bun-aot.
  - **RSS (first run with lo's macOS RSS):**
    - lo: 39-53 MiB on the stream rows, 263-375 MiB on the fresh rows.
    - node26: 68-142 and 366-403 MiB.
    - bun: 7.6-15 MiB, bun-aot 5-21 MiB; 58-77 MiB on read() loop fresh.
    - **The runtimes report different counters on macOS, so these aren't comparable.** bun's
      `process.memoryUsage().rss` is `task_info(TASK_VM_INFO).phys_footprint` on macOS (bun source,
      `src/jsc/bindings/BunProcess.cpp` `getRSS`; Activity Monitor's number), as is libuv's
      `uv_resident_set_memory` from 1.53.0 (`darwin: report physical footprint as rss`). lo's `lib/proc.js` `mem()`
      is `TASK_BASIC_INFO` `resident_size`.
      - The footprint leaves out clean file-backed pages such as the executable's code, and counts compressed memory.
        bun's binary is large, so in Docker on Linux, where RSS includes the code pages, the same bun reported
        40-46 MiB.
      - node26's counter depends on its bundled libuv (`node -p process.versions.uv`: footprint if ≥ 1.53.0).
      - Not huge pages: macOS on arm64 has no superpages for user memory, and on Linux transparent huge pages are
        counted in RSS (only hugetlbfs pages aren't).
      - **Fixed after this run:** lo now reports the footprint on macOS too (`common/lo_mem.js`, `TASK_VM_INFO`
        through lo's mach binding), so from the next native run lo and bun use the same counter. lo's figures in this
        run are `resident_size`.
    - lo's bytes default reader: 50 MiB here, 205 MiB in Docker (mimalloc there, macOS malloc here).
- **2026-12-22, arm64 native macOS with mimalloc** (`results/Mac-native-arm64/2026-12-22-190636-tee-microtask/`,
  `mac-native.mjs --mimalloc build`, mimalloc 2.2.7 by `DYLD_INSERT_LIBRARIES`; PREDICTIONS P4):
  - mimalloc loaded: lo+mi and node+mi have 1-4% sys on the allocating rows, against 18-30% without it.
  - **lo+mi / lo:** fresh rows 1.059-1.071, bytes: default reader **0.746**, everything else 0.98-1.02. node+mi /
    node: fresh 1.058-1.109, bytes default 0.806.
  - lo+mi / bun-aot on the fresh rows: 0.974, 1.049, 0.984 in throughput; per core 0.928, 0.999, 0.937 (medians of per-pass ratios; lo+mi uses 105% CPU there, bun-aot 100%).
  - Overall no change: total scores lo 100, lo+mi 99 (throughput) and 100/100 (per core).
  - **Memory, now the same counter for lo and bun (physical footprint):** lo 15-27 MiB on the stream rows
    (resident_size had said 39-53), 226-285 MiB on the fresh rows; lo+mi 127 MiB on the byte rows, 180-205 on the
    fresh rows; bun 8-15, bun-aot 5-21 MiB. node26 reports 69-403 MiB; whether that is the footprint depends on its
    libuv version (not checked yet).
  - Use-counter patch, repeated: lo v8p / lo within noise again (bytes default best pass 100 vs 97).
- **2026-12-23, bun JIT's kernel time on macOS** (`results/Mac-native-arm64/2026-12-23-022201-bun-kernel/`, from
  `scratch/run.sh`: `/usr/bin/time -l` and `sample`, bytes: BYOB and read() loop fresh, bun vs bun-aot):
  - **Not memory:** page reclaims are about the same (bun 2,644, bun-aot 2,316 on BYOB), page faults 54 vs 45.
    The guess that bun returns memory to macOS and faults it back is wrong.
  - **Thread handoffs:** 4,233,510 involuntary context switches for bun on BYOB, against 2,630 for bun-aot
    (read() loop fresh: 2,000,154 vs 1,384). BYOB: 18.9 s user + 22.0 s sys in 14.3 s, against 3.6 + 1.1 s in 4.7 s.
  - **Who:** bun JIT runs 7 `JSC Helper Thread`s, bun-aot none (it has one `Heap Helper Thread`). Each helper
    is in its work loop in ~58% of samples, where it spins and yields (`syscall_thread_switch`), wakes the
    others (`__psynch_cvsignal`) and waits (`__psynch_cvwait`, `__ulock_wait2`).
  - **The main thread** is in `__psynch_cvwait` in 24% of samples and `__psynch_cvsignal` in 21%: about half
    its time handing work to the helpers or waiting for them, against ~0% on bun-aot.
  - **What the helpers are, an inference:** the pattern (a pool that sleeps, then short bursts in which all
    threads wake together, only on the rows that allocate a 64 KiB buffer per chunk) fits JSC's parallel GC marking.
    bun's binary is stripped, so the stacks have no names. bun sets `largeHeapSize` to 8 MiB so that eden
    collections start sooner (`ZigGlobalObject.cpp` `JSCInitialize`, bun source in
    `repos/ts-sema/work/bun`), which would mean many small collections, each paying the wake-up of 7 helpers.
  - **Not explained:** why bun-aot has no helper pool (it may collect less often, or start the helpers lazily),
    and why the same bun JIT in Docker had 7-16% sys (perhaps fewer CPUs visible in the VM, so fewer markers).
  - **The test:** `BUN_JSC_numberOfGCMarkers=1` (a single marker, no helpers) on bun JIT, the same rows. If the
    sys time and context switches disappear and throughput rises, it's the parallel-marking handoff.
    `BUN_JSC_logGC=1` would count the collections (bun JIT only: a compiled executable exits on BUN_JSC_
    options outside its allowed list, and `logGC` isn't on it; `numberOfGCMarkers` is).
- **2026-12-23, confirmed: JSC's parallel GC marking** (`results/Mac-native-arm64/2026-12-23-023420-bun-gc-markers/`,
  `BUN_JSC_numberOfGCMarkers`, 1,000,000 chunks, one run each; the M3 Max has 16 cores, and JSC's default ran 7
  helper threads):

  | | BYOB chunks/s | usr / sys | context switches | read() loop fresh MiB/s | usr / sys | context switches |
  |---|---|---|---|---|---|---|
  | bun, default markers | 420,819 | 133 / 154% | 4,266,479 | 27,693 | 116 / 74% | 2,001,924 |
  | bun, 4 markers | 787,399 | 103 / 66% | 1,496,702 | 37,357 | 100 / 24% | 723,300 |
  | bun, 2 markers | 1,153,717 | 86 / 24% | 422,351 | 42,435 | 96 / 7% | 217,290 |
  | **bun, 1 marker** | **1,728,558** | 97 / 3% | 202 | **48,442** | 99 / 1% | 217 |
  | bun-aot, default | 1,241,185 | 77 / 24% | 2,604 | 51,276 | 92 / 8% | 1,318 |
  | bun-aot, 1 marker | 1,273,387 | 76 / 24% | 7 | 51,324 | 92 / 8% | 162 |

  - One marker makes bun JIT **4.1x faster on BYOB** and 1.75x on read() loop fresh. It's then faster than bun-aot
    on BYOB (1.39x) and close on fresh (0.94x). Each extra marker costs more.
  - **The collections** (`BUN_JSC_logGC=1`, BYOB, warmup + 5 rounds = 6 M chunks): 97,146 eden + 414 full, one
    per ~61 chunks (~4 MB of 64 KiB buffers), with either marker setting. Under logging a cycle averaged 0.44 ms
    with the default markers and 0.15 ms with one. The live set is tiny, so each eden collection is ~0.1 ms of work,
    and waking 7 helpers and waiting for them costs more than the work: that's the 4 M context switches and the
    kernel time (`__psynch_cvsignal`/`cvwait`, spinning with `syscall_thread_switch`).
  - bun sets `largeHeapSize` to 8 MiB "to engage eden sooner" (`ZigGlobalObject.cpp`), which makes collections
    this frequent; JSC sizes the marker pool by core count. Together they hurt most on a many-core machine with an
    allocating, small-live-set workload.
  - **bun-aot isn't affected:** the marker setting barely changes it (2,604 → 7 context switches, same
    throughput). Not explained why its default run doesn't fan out to helpers; `logGC` can't run on a compiled
    executable.
  - **Docker, probably:** fewer CPUs in the VM, so fewer markers. 2-4 markers natively give 0.79-1.15 M/s on BYOB,
    around Docker's 0.56 M/s. Not checked (the VM's CPU count isn't in env.txt).
  - **For the benchmark:** the bun row stays bun as shipped, since that's what users run. This is a finding about
    bun's defaults on many-core macOS, worth reporting to bun with these numbers.
- **2026-12-23, full native run with fewer GC threads** (`results/Mac-native-arm64/2026-12-23-025133-tee-microtask/`,
  9 configurations, 1,000,000 chunks, 5 passes; PREDICTIONS P5): `bun m1` = `BUN_JSC_numberOfGCMarkers=1`,
  `n26-t1` = node with `--v8-pool-size=1`.
  - bun m1 / bun: shared rows 1.01-1.03, bytes: default 2.49, BYOB 3.24, fresh rows 1.59-1.72.
  - node t1 / node26: shared and byte rows 0.95-1.04, **fresh rows 1.12-1.17**; CPU on the allocating rows down
    (fresh ~205% → 124-141% in pass 1). More memory on the fresh rows (412-533 MiB against 356-401).
  - Totals (`score.mjs`, 11 rows):

    | | lo | lo+mi | lo v8p | node26 | n26-sys | n26-t1 | bun | bun m1 | bun-aot |
    |---|---|---|---|---|---|---|---|---|---|
    | throughput, best pass | 965 | 946 | 967 | 869 | 878 | 909 | 712 | 912 | 874 |
    | throughput, median | 938 | 932 | 936 | 875 | 871 | 898 | 717 | 912 | 878 |
    | per core, best pass | 943 | 943 | 947 | 728 | 725 | 828 | 598 | 942 | 900 |
    | per core, median | 921 | 931 | 920 | 726 | 717 | 823 | 600 | 942 | 908 |

  - With one GC marker, bun JIT goes from last to level with lo per core, and ahead of bun-aot everywhere but the
    fresh rows. node gains 100 points per core with one worker thread.
- **Conclusion:** on both architectures, queueing tee's microtask without a promise makes Node's JavaScript tee
  slower on V8, not faster. The throwaway promise isn't where the gap to bun comes from. The gap is about 100 ns per
  chunk on arm64. Next: a CPU profile of lo against bun on this scenario on arm64.
