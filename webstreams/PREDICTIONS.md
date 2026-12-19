# Web Streams: predictions

Each prediction is written down before the run that tests it, and its result is recorded here afterwards.

## P1. JavaScript beats native where user callbacks sit on the per-chunk path, even on bun's engine

- **Hypothesis:** bun's native pipeTo is slow because every chunk crosses between C++ and JavaScript (the user's
  `pull()`/`write()` callbacks) and runs promise plumbing in C++ (a profile of bun's pipeTo showed ~40% promise and
  microtask machinery in C++ and ~17% C++↔JS crossings).
- **Prediction:** bun running Node's JavaScript implementation (`bun26`) beats bun's native implementation on pipeTo,
  and still trails V8 running that same JavaScript (`node26`, `lo`). Native stays ahead where little crosses into
  JavaScript: the plain read loop, tee.
- **Status:** first test on 2026-12-19 (development VM, machine in use): consistent with the prediction (bun26 pipeTo
  HWM 1 ~2x bun native, below node26). Caveat: stated while that run was already going (no results seen), not
  committed beforehand. To be repeated on a quiet machine.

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
- **Status:** a first 10,000-chunk Docker run (same mimalloc 2.2.7 for lo and node26) narrowed the allocating-rows
  gap from ~1.6x to ~1.3x; the stream-machinery rows were ~1.1x. Too short to settle; the `+bm` run is the test.
