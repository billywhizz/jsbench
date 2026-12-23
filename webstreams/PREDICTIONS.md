# Web Streams: predictions

Each prediction is written down before the run that tests it, and its result is recorded here afterwards.

## P1. JavaScript beats native where user callbacks sit on the per-chunk path, even on bun's engine

- **Hypothesis:** bun's native pipeTo is slow because every chunk crosses between C++ and JavaScript (the user's
  `pull()`/`write()` callbacks) and runs promise plumbing in C++ (a profile of bun's pipeTo showed ~40% promise and
  microtask machinery in C++ and ~17% C++↔JS crossings).
- **Prediction:** bun running Node's JavaScript implementation (`bun26`) beats bun's native implementation on pipeTo,
  and still trails V8 running that same JavaScript (`node26`, `lo`). Native stays ahead where little crosses into
  JavaScript: the plain read loop, tee.
- **Status: holds for pipeTo on two quiet machines (2026-12-19); its broader form fails on arm64.**
  - First test: a development VM that was in use, consistent with the prediction. Caveat: stated while that run was
    already going (no results seen), not committed beforehand.
  - Quiet-machine runs (`results/inspiron-x86_64/2026-12-19-085603`, `results/Mac.lan-aarch64/2026-12-19-085556`,
    write-up in [../results/README.md](../results/README.md)): bun26 / bun native is 2.07x / 1.96x on pipeTo HWM 1
    (x86 / arm64). pipeTo HWM 16 is 1.60x / 1.50x, for await 1.69x / 1.59x, pipeThrough 1.33x / 1.18x.
  - Native leads where predicted: read loop 0.85x / 0.94x, tee 0.76x / 0.72x. It also leads the byte streams
    (0.44-0.56x) and the fresh rows (0.75-0.89x).
  - "Trails V8 on the same JavaScript": true for pipeTo on both machines (bun26 / node26 0.77x on x86, 0.88-0.91x on
    arm64). Not true in general on arm64: there bun26 beats node26 on for await (1.32x), the read loop (1.25x), tee
    (1.13x) and pipeThrough (1.05x). On the Mac it is the fastest configuration of all on for await.
  - On x86, bun26 trails node26 on every row.

## P2. lo's lead over node on the same JavaScript comes from the ArrayBuffer allocation path

- **Hypothesis:** on the allocating scenarios (byte-stream default reader, fresh buffers) lo is ~1.5x node running the
  same bundle, while the stream-machinery rows are about even. The difference is how ArrayBuffer memory is allocated
  (lo links mimalloc; node had Alpine's hardened mimalloc preloaded; node's ArrayBuffer allocator; V8 versions), not
  lo's event loop or microtask queue.
- **Prediction:** with lo and node on the same mimalloc build (the Docker image's `node+mi`), the allocating rows'
  gap shrinks substantially; the stream-machinery rows stay about even.
- **Sharper test (added 2026-12-19, before any run of it):** `lo+bm` vs `n26+bm`, the same JavaScript on the same
  allocator (bun's `bun_malloc`). If P2 is right, their allocating rows are within ~10% of each other, and so are
  their stream-machinery rows. If lo still leads the allocating rows by ~1.3x or more, the allocator isn't the
  explanation and the next suspects are V8's ArrayBuffer allocation path and the V8 versions (15.9 vs 14.6).
- **Status: refuted (2026-12-19, quiet-machine runs on x86 and arm64; [../results/README.md](../results/README.md)).**
  - A first 10,000-chunk Docker run (same mimalloc 2.2.7 for lo and node26) had narrowed the allocating-rows gap from
    ~1.6x to ~1.3x. Too short to settle.
  - The sharp test: `lo+bm` / `n26+bm` on the allocating rows is 1.29-1.44x (fresh) and 1.43x (bytes: default) on
    x86, and 1.34-1.38x and 1.57x on arm64. That's well outside "within ~10%", and the same on both architectures.
  - The stream-machinery rows are about even (0.92-1.14x), as predicted.
  - The allocator barely changes either runtime's throughput (lo / lo+bm 0.95-1.05x; node26 / n26+bm 0.92-1.08x);
    it changes RSS (lo+bm about half of lo's).
  - So the gap isn't the allocator. Per the fallback above, the suspects are V8's ArrayBuffer allocation path and the
    V8 versions. A new lead from the same runs is P3.

## P3. node's extra cost on the allocating rows is GC work driven by ArrayBuffer allocation

Written 2026-12-19, after the runs that refuted P2 and before any run that tests P3.

- **Observation that motivates it:** on the allocating rows (bytes: default reader, fresh rows) node26 and n26+bm use
  143-161% CPU, and lo and lo+bm 104-108%, with either allocator, on x86 and arm64. On the stream-machinery rows both
  use ~105-115%. So node does about half a core of extra work, off the main thread, exactly where every chunk
  allocates an ArrayBuffer. In throughput the gap is ~1.35x; per core it's ~2x.
- **Hypothesis:** the extra work is garbage collection. node runs more GC cycles, or longer ones, per chunk than lo
  on the same JavaScript, because of how ArrayBuffer backing stores are accounted as external memory and swept. The
  candidates are node's `ArrayBuffer::Allocator`, external-memory accounting that triggers GC sooner, and V8 14.6
  (node) vs 15.9 (lo). The main thread pays part of that cost too (marking steps, safepoints), which is the
  throughput gap.
- **Prediction:**
  1. With `--trace-gc` on `pipeTo, fresh` (same chunk count), node26 runs substantially more GC cycles per chunk
     than lo, or spends substantially more time in GC per chunk: at least 1.3x either way.
  2. With background GC threads off on both (`--single-threaded-gc`), the throughput gap on the allocating rows
     widens toward the per-core gap (~2x). The stream-machinery rows stay about even.
- **If it fails:** if GC counts and times per chunk are similar, or single-threaded GC leaves the gap at ~1.35x, GC
  isn't the cause. The next suspects are node's ArrayBuffer allocation path itself (profile the main thread on both)
  and the V8 version (lo built on V8 14.6, if feasible).
- **Status:** not tested.

## P4. On macOS, mimalloc puts lo further ahead on the byte stream and level with bun-aot on the fresh rows

Written 2026-12-22, after the first native macOS run (`results/Mac-native-arm64/2026-12-22-040420-tee-microtask/`)
and before any run with mimalloc on macOS. The prediction is the user's; the counter-expectation is Claude's.

- **Observation that motivates it:** natively, lo and node26 run on macOS's malloc; bun has its own allocator built
  in. On the allocating rows lo spends a lot of time in the kernel: bytes: default reader 20% sys, the fresh rows
  26-30%. Its shared rows have 0-1%, and in Docker with mimalloc the same rows had 1-2%. Per core (rate / (usr +
  sys)), lo scores 100 on bytes: default and 86-92 against bun-aot on the three fresh rows.
- **Hypothesis:** that kernel time is macOS's allocator returning and re-faulting memory, and mimalloc (which keeps
  freed memory for reuse) removes it.
- **Test:** `mac-native.mjs --mimalloc build`: `lo+mi` and `node+mi node26` are the same binaries as `lo` and
  `node node26` with mimalloc 2.2.7 inserted by `DYLD_INSERT_LIBRARIES`, interleaved in the same run.
- **Prediction (the user):**
  1. bytes: default reader: lo+mi pulls further ahead. lo+mi / lo ≥ 1.05 per core, throughput not lower, and lo+mi
     still the best configuration on that row.
  2. The three fresh rows: lo+mi level with bun-aot, lo+mi / bun-aot ≥ 0.97 per core and in throughput on each row.
- **Counter-expectation (Claude):** 1 holds. 2 holds only partly. On the fresh rows lo's total CPU per chunk was about
  the same in Docker with mimalloc as natively (~105% vs ~108%), so the time may move rather than go away: every
  fresh chunk needs zeroed memory, which the kernel provides on first touch with macOS's malloc and `calloc` provides
  in user space with mimalloc. Expected: lo+mi's sys% on those rows below 5%, but lo+mi / bun-aot still under 0.95
  per core on at least two of the three rows.
- **Also recorded:** node+mi node26 / node node26, sys% and RSS for every configuration on the allocating rows.
- **Validity check:** run.sh starts each binary once with `MIMALLOC_VERBOSE=1` and leaves out a configuration where
  mimalloc doesn't load. If `node+mi node26` is missing from the run, node's signature blocked the insert, and only
  part 1 and 2 for lo are tested.
- **Status: part 1 refuted, part 2 holds in throughput but not per core (2026-12-22,
  `results/Mac-native-arm64/2026-12-22-190636-tee-microtask/`, 1,000,000 chunks, 5 passes).**
  - mimalloc loaded into both lo and node: on every allocating row their sys time fell to 1-4% (from 18-30%), and
    the RSS pattern changed (lo+mi bytes rows 127 MiB, lo 26 MiB).
  - **1, bytes: default reader: refuted.** lo+mi / lo 0.746 (0.733-0.785, every pass), node+mi / node 0.806.
    Kernel time is gone (19% → 1%) but user time grows by more: 703 → 959 ns per chunk. lo+mi is no longer the
    best on that row (lo is); still 1.25x bun-aot. Docker's lo (mimalloc, 0.99 M/s) matched lo+mi (1.04 M/s), so
    macOS's malloc is simply faster on this row. Why is not explained; a guess is how each zeroes 64 KiB
    `calloc`s (kernel zero pages vs `memset` of reused memory), though the fresh rows allocate the same way
    and gain. Test: a profile of lo and lo+mi on that row.
  - **2, fresh rows:** lo+mi / lo 1.059-1.071 (every pass above 1). lo+mi / bun-aot, median of per-pass ratios:
    read() loop 0.974, pipeTo 1.049, pipeThrough 0.984: **≥ 0.97 on all three in throughput.** Per core (rate /
    (usr + sys) in each pass, median of per-pass ratios): 0.928, 0.999, 0.937: **below 0.97 on two of three.** lo+mi
    uses 105% CPU on these rows and bun-aot 100%, so per core is the throughput ratio divided by 1.05.
  - **Counter-expectation:** sys below 5% held (1%), and so did "under 0.95 per core on at least two rows" (0.928,
    0.937). But the time didn't only move: total CPU per chunk fell ~7% (lo 107-108% → lo+mi 104%).
  - Net effect over all 11 rows: none. Scores (total, best = 100): throughput lo 100, lo+mi 99; per core lo 100,
    lo+mi 100. The fresh-row gains and the bytes-default loss cancel out.

## P5. Fewer GC threads: bun gains a lot on the allocating rows, node only gains per core

Written 2026-12-23, after the GC-marker diagnosis (`results/Mac-native-arm64/2026-12-23-023420-bun-gc-markers/`)
and before any full run with `bun-m1` and `node26-t1`. The question is the user's; the predictions are Claude's.

- **Background:** with JSC's default (7 marker helpers on a 16-core M3 Max), bun JIT runs ~97,000 tiny eden
  collections per 6 M chunks on BYOB, and waking the helpers costs more than the marking: one marker made BYOB 4.1x
  faster and read() loop fresh 1.75x. V8 sizes a scavenge by work instead: at most one task per MB of young
  generation and per platform worker (node's default 4, lo's config 2), and workers join only while there's work
  (`src/heap/scavenger.cc` `NumberOfScavengeTasks`, `ScavengerJobTask::GetMaxConcurrency`). node's 18-29% kernel
  time on the allocating rows fell to 3-4% under mimalloc, so it was the allocator, not GC handoffs.
- **Test:** a full native run with `bun-m1` (`BUN_JSC_numberOfGCMarkers=1`) and `node26-t1` (`--v8-pool-size=1`)
  next to bun and node26.
- **Predictions:**
  1. bun m1 / bun: 0.95-1.05 on the six shared rows; ≥ 1.5 on bytes: default, BYOB and the three fresh rows.
  2. bun m1's per-core total score (`score.mjs`) above bun-aot's.
  3. node t1 / node26: 0.95-1.05 in throughput on every row: V8 doesn't fan out to idle helpers, so there's
     nothing for one worker to save.
  4. But node t1 uses less CPU on the allocating rows (node26: 180-235% on bytes: default and the fresh rows), so
     its per-core scores there rise by ≥ 20%. That would also support P3: node's extra CPU is background GC work
     that isn't on the main thread's critical path.
- **If 3 fails low** (node t1 slower), node's background threads do work the main thread would otherwise wait for.
  **If 4 fails** (CPU unchanged), the extra CPU isn't on V8's worker threads.
- **Status: 1, 2 and 4 hold; 3 fails on the high side (2026-12-23,
  `results/Mac-native-arm64/2026-12-23-025133-tee-microtask/`, 1,000,000 chunks, 5 passes, medians of per-pass
  ratios).**
  1. bun m1 / bun: shared rows 1.013-1.034; bytes: default 2.485, BYOB 3.241, fresh rows 1.592-1.721. Holds.
  2. Per-core totals (`score.mjs`, best pass / median pass): bun m1 942 / 942, bun-aot 900 / 908. Holds. bun m1 is
     level with lo at the top per core (lo 943 / 921, lo+mi 943 / 931), where bun was last (598 / 600).
  3. node t1 / node26: 0.954-1.039 on the shared and byte rows, but **1.119-1.170 on the fresh rows** (every pass
     ≥ 1.100). One V8 worker makes node faster there, not the same: node's default 4 workers cost it 11-15% of
     throughput. Fails high. Why is open: V8 sizes parallel scavenging by work, so the candidates are concurrent
     marking or other background GC work competing with the main thread (cache, memory bandwidth) rather than
     idle fan-out. node t1 also reports more memory on the fresh rows (412-533 MiB against 356-401).
  4. node t1's per-core scores (best pass): bytes: default 39 → 52, fresh rows 33-38 → 56-75. Holds (+33% to
     +103%).
  - Next: node with `--single-threaded-gc` (no background GC at all) against `--v8-pool-size=1`, and lo with one V8
    worker thread (`v8_threads: 1`, a runtime build).

## Observations without a prediction (from the 2026-12-19 runs; candidates for future predictions)

- bun's AOT executables (`bun-aot`, `bun-ts`) beat bun's JIT on the allocating rows: 1.05-1.26x on x86, 1.22-1.80x on
  arm64. They're even on the shared rows. bun's native byte streams spend 11-16% of CPU in the kernel, against 1-6%
  for `bun-aot`. That may be the compiled executable's runtime setup, not AOT code generation. Not explained.
- On arm64, JavaScriptCore beats V8 on Node's JavaScript implementation on several non-allocating rows (P1 status).
  On x86 it doesn't.
