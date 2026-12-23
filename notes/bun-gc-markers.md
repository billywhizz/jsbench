# bun on a many-core Mac: tiny collections fan out to every GC marker

Found in the [Web Streams benchmark](../webstreams/README.md) on an Apple M3 Max (16 cores, macOS 26.6), bun
1.5.0, December 2026. Everything here is measured unless marked as an inference. Result directories are under
[`results/Mac-native-arm64/`](../results/Mac-native-arm64/).

## Key points

1. **On a 16-core Mac, bun's JIT build spends most of its time on the rows that allocate waking garbage-collection
   threads.** On a byte stream with a BYOB reader it used 133% user and 154% kernel CPU, made 4.3 million
   involuntary context switches in 14 s, and ran at 0.42 M chunks/s.
2. **One setting fixes it: `BUN_JSC_numberOfGCMarkers=1`.** The same run then uses 97% user and 3% kernel, makes 202
   context switches and runs at 1.73 M chunks/s: **4.1x faster**. On reading fresh 64 KiB buffers it's 1.75x
   faster. Every marker added makes it slower.
3. **Why:** the run does ~97,000 young-generation (eden) collections in 6 million chunks, one per ~61 chunks. Very
   little survives each, so marking is a fraction of a millisecond of work, and handing it to 7 helper threads and
   waiting for them costs more than doing it on one. bun starts eden collections early (`largeHeapSize` 8 MiB),
   and JavaScriptCore sizes the marker pool by core count.
4. **bun's AOT executables (`bun compile`) aren't affected,** for reasons not established.
5. **node (V8) has a milder form.** V8 sizes its parallel young-generation work by the amount of work, so it doesn't
   collapse the way bun does, but one V8 worker thread instead of node's default 4 still makes it 1.12-1.17x faster
   on the rows that allocate fresh buffers.

## The symptom

In the first native macOS run (no VM), bun JIT was far behind its own AOT build on every row that allocates a
buffer per chunk, and used two to three cores to do it (`2026-12-22-040420-tee-microtask`, medians of 5 passes):

| row | bun JIT | CPU (user / kernel) | bun-aot | CPU |
|---|---|---|---|---|
| bytes: default reader | 354,508 chunks/s | 128 / 120% | 812,876 chunks/s | 86 / 14% |
| bytes: BYOB reader | 402,364 chunks/s | 134 / 145% | 1,218,205 chunks/s | 79 / 21% |
| read() loop, fresh | 25,835 MiB/s | 117 / 70% | 47,949 MiB/s | 94 / 7% |

The same bun in Docker on the same Mac had 7-16% kernel time on these rows. On the rows that reuse one buffer
(no allocation per chunk) bun JIT was normal: 4-6% kernel, about one core.

## Finding the cause

**1. Not memory** (`2026-12-23-022201-bun-kernel`, `/usr/bin/time -l`, bytes: BYOB). bun reports a very small
footprint on macOS (7-15 MiB), so the first guess was that it returns memory eagerly and faults it back. Page
counts rule that out; context switches don't:

| | bun JIT | bun-aot |
|---|---|---|
| page reclaims / page faults | 2,644 / 54 | 2,316 / 45 |
| involuntary context switches | **4,233,510** | 2,630 |
| user + sys CPU (wall time) | 18.9 + 22.0 s (14.3 s) | 3.6 + 1.1 s (4.7 s) |

**2. Helper threads** (same directory, `sample`, 3 s of the BYOB row):
- bun JIT has 7 threads named `JSC Helper Thread`; bun-aot has none (it has one `Heap Helper Thread`).
- Each of the 7 is in its work loop in ~58% of samples. There it spins and yields (`syscall_thread_switch`), wakes
  the others (`__psynch_cvsignal`) and waits (`__psynch_cvwait`, `__ulock_wait2`): all kernel calls.
- The main thread is in `__psynch_cvwait` in 24% of samples and `__psynch_cvsignal` in 21%, so about half its time
  goes to handing work to the helpers or waiting for them. On bun-aot it's close to zero.
- bun's binary is stripped, so its own frames have no names. That these threads are GC markers was an inference
  from the pattern, confirmed by step 3.

**3. The marker count** (`2026-12-23-023420-bun-gc-markers`, one run per setting):

| | BYOB chunks/s | user / kernel | context switches | read() loop fresh MiB/s | user / kernel | context switches |
|---|---|---|---|---|---|---|
| bun JIT, default | 420,819 | 133 / 154% | 4,266,479 | 27,693 | 116 / 74% | 2,001,924 |
| bun JIT, 4 markers | 787,399 | 103 / 66% | 1,496,702 | 37,357 | 100 / 24% | 723,300 |
| bun JIT, 2 markers | 1,153,717 | 86 / 24% | 422,351 | 42,435 | 96 / 7% | 217,290 |
| **bun JIT, 1 marker** | **1,728,558** | 97 / 3% | 202 | **48,442** | 99 / 1% | 217 |
| bun-aot, default | 1,241,185 | 77 / 24% | 2,604 | 51,276 | 92 / 8% | 1,318 |
| bun-aot, 1 marker | 1,273,387 | 76 / 24% | 7 | 51,324 | 92 / 8% | 162 |

With one marker, bun JIT beats bun-aot on BYOB (1.39x) and nearly matches it on fresh buffers (0.94x).

**4. The collections** (`BUN_JSC_logGC=1`, BYOB, warmup + 5 rounds = 6 M chunks): 97,146 eden and 414 full
collections, the same count with either marker setting. Under logging, a collection averaged 0.44 ms with the
default markers and 0.15 ms with one. Logging slows the whole run, so these are relative, not absolute.

## Why it happens

- **Frequent collections:** every chunk allocates a 64 KiB buffer. bun sets `largeHeapSize` to 8 MiB, with the
  comment that JSC's allocation-budgeted pacing is "the primary eden driver; engage it sooner"
  (`src/jsc/bindings/ZigGlobalObject.cpp`, `JSCInitialize`). Here that means an eden collection every ~4 MB.
- **A small live set:** the stream holds a chunk or two at a time, so each collection marks very little.
- **A big marker pool:** JavaScriptCore's default marker count follows the number of cores. On the 16-core M3 Max
  bun ran 7 helper threads, and all of them take part in the collections (from the samples).
- **So each collection pays a fixed fan-out cost** (waking 7 threads, spinning, waiting for the last one) that's
  larger than the marking itself, about 97,000 times per run.

This should hit any workload that allocates quickly with little surviving data (streaming, request handling with
short-lived buffers) on a machine with many cores. That's an inference: only this benchmark on this Mac was
measured.

## How V8 compares (from source, then measured)

V8's young-generation collector sizes its parallelism by work (`src/heap/scavenger.cc`, V8 15.x as in lo's tree;
node 26 uses V8 14.6, not checked):
- `NumberOfScavengeTasks` allows at most one task per MB of young generation, capped at 8 and at the platform's
  worker threads + 1 (node's default pool is 4 workers; lo's runtime config uses 2).
- `ScavengerJobTask::GetMaxConcurrency` lets workers join only while there's work: it follows the remaining memory
  chunks and the sizes of the work lists.

node's kernel time on these rows (18-29%) fell to 3-4% when mimalloc replaced macOS's malloc, so it came from the
allocator, not from GC handoffs.

**But node pays a smaller version of the cost.** In a full run (`2026-12-23-025133-tee-microtask`, 5 passes,
PREDICTIONS P5), node limited to one V8 worker thread (`--v8-pool-size=1`, against the default 4) was:
- 1.12-1.17x faster on the three fresh rows (every pass ≥ 1.10), with CPU down from ~205% to 124-141%
- unchanged on the other rows (0.95-1.04)
- larger in memory on the fresh rows (412-533 MiB against 356-401)

So V8's work-based sizing avoids bun's collapse (bun: 1.6-3.2x), but background GC threads still cost node
11-15% of throughput here. Which work is responsible isn't established; idle fan-out is unlikely given the sizing
above, so the candidates are concurrent marking or other background GC work competing with the main thread.

**Totals with the fewer-thread variants** (`score.mjs`, 11 rows, best pass): per core, bun JIT with one marker
scores 942, level with lo (943) and above bun-aot (900), against 598 with the default; node with one worker scores
828, against 725.

## Not explained yet

- **Why bun-aot doesn't fan out.** It runs with JSC's default marker count, but `sample` shows no helper pool, and its
  context switches barely change with one marker. A compiled executable rejects `BUN_JSC_logGC`, so its collection
  count can't be compared.
- **Why bun in Docker was much less affected** (7-16% kernel time). Probably the colima VM exposes fewer CPUs, so
  JSC creates fewer markers: 2-4 markers natively give 0.79-1.15 M/s on BYOB, close to Docker's 0.56 M/s. The VM's
  CPU count wasn't recorded.
- **Whether Linux on a many-core machine is affected the same way.** Not tested.

## For bun

- **Workaround:** `BUN_JSC_numberOfGCMarkers=1` (or 2) for allocation-heavy streaming on many-core machines.
- **Possible fixes, for bun's maintainers to judge:** scale the number of markers that join a collection by the work
  available (as V8 does), skip parallel marking for small eden collections, or start eden collections less often
  (`largeHeapSize`) when each one finds little live data.

## Reproduce

On macOS, from a jsbench checkout with bun 1.5.0 on the PATH and `bin/bench-bun-aot-native` built
(`experiments/tee-microtask/mac-native.mjs`, or `bun compile --outfile=bin/bench-bun-aot-native webstreams/bench.mjs`):

```sh
/usr/bin/time -l bun webstreams/bench.mjs 1000000 5 'bytes: BYOB'
/usr/bin/time -l env BUN_JSC_numberOfGCMarkers=1 bun webstreams/bench.mjs 1000000 5 'bytes: BYOB'
env BUN_JSC_logGC=1 bun webstreams/bench.mjs 1000000 5 'bytes: BYOB' 2>&1 | grep -c 'START M .* => EdenCollection'
```

The output line gives chunks/s and CPU (user/sys % of one core); `time -l` adds the context switches.
