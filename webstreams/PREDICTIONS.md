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

## Observations without a prediction (from the 2026-12-19 runs; candidates for future predictions)

- bun's AOT executables (`bun-aot`, `bun-ts`) beat bun's JIT on the allocating rows: 1.05-1.26x on x86, 1.22-1.80x on
  arm64. They're even on the shared rows. bun's native byte streams spend 11-16% of CPU in the kernel, against 1-6%
  for `bun-aot`. That may be the compiled executable's runtime setup, not AOT code generation. Not explained.
- On arm64, JavaScriptCore beats V8 on Node's JavaScript implementation on several non-allocating rows (P1 status).
  On x86 it doesn't.
