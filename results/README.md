# Results

Each run lives in `<host>-<arch>/<date>-<time>/`:

- `run.log`: the raw output
- `env.txt`: the machine, kernel, CPU settings, versions and container limits
- `score.txt`: the tables `scripts/score.mjs` generates from `run.log`

Relative scores (best = 100) only compare configurations within one run. Across machines, compare ratios. The
configurations and scenarios are described in [../webstreams/README.md](../webstreams/README.md), and the predictions
these runs test are in [../webstreams/PREDICTIONS.md](../webstreams/PREDICTIONS.md).

## Web Streams, 2026-12-19: first quiet-machine runs

| | `inspiron-x86_64/2026-12-19-085603` | `Mac.lan-aarch64/2026-12-19-085556` |
|---|---|---|
| machine | Dell laptop, Intel Core i5-8250U (4 cores / 8 threads), 32 GB | Apple M3 Max, Docker in a colima Linux VM |
| kernel | Linux 6.8.0-138 (Ubuntu 22.04 host) | Linux 6.8.0-117 (colima VM) |
| container | Docker, 2 CPUs (cpuset), `--memory=4g`, `--privileged` | same |
| priority | nice -20, seccomp off | same |
| run | `scripts/run.sh 200000 5 3` | `scripts/run.sh 500000 5 3` |
| CPU settings | governor `powersave`, turbo on, SMT on | not visible from the VM |

Versions on both: node v26.15.1 (V8 14.6.202.34-node.59), bun 1.5.0+9749a871a, lo 0.0.42-pre. mimalloc 2.2.7 is linked
into lo and preloaded into `node+mi`/`node26`. `bun_malloc` comes from bun 086e1593d.

The procedure: all 10 configurations run interleaved, in 3 passes. Each pass reports the median of 5 timed rounds,
after an untimed warm-up that checks the byte count. All scenarios completed on both machines, with no errors and no
skipped configurations.

**What the runs don't meet yet** (from [../METHODOLOGY.md](../METHODOLOGY.md)):
- inspiron ran on the `powersave` governor with turbo and SMT on. These are recorded, not controlled.
- The Mac numbers come from a Linux VM, so the host's frequency and power state aren't visible.
- The two machines used different chunk counts, so absolute numbers aren't comparable across them (ratios are).
- `score.txt` reports the best of 3 passes without a range. The spread is given below.
- The ratio tables in this file were computed from `run.log` (best pass per configuration) and copied in;
  `score.mjs` doesn't print them yet.

### Noise

On inspiron most rows' 3 passes are within 8% of each other (min to max). The exceptions:
- `node+mi` Response 32M: 33%, so its value isn't usable
- `bun26` byte streams and fresh read loop: 12-17%
- a few rows of lo, `n26+bm` and `node26`: 8-13%

The Mac run is noisier:
- lo: 8-13% on its shared rows
- bun native: 11-22% on for await, pipeTo, pipeThrough and tee
- node: 8-11% on several rows

Treat differences under ~10% on the Mac as unresolved.

### Findings

**1. Prediction P1 holds on both machines: JavaScript beats native where user callbacks sit on the per-chunk path.**
`bun26` is bun's own engine running Node 26's JavaScript implementation. Here it is against bun's native C++
implementation:

| scenario | bun26 / bun, x86 | bun26 / bun, arm64 |
|---|---|---|
| pipeTo, HWM 1 | 2.07x | 1.96x |
| pipeTo, HWM 16 | 1.60x | 1.50x |
| for await | 1.69x | 1.59x |
| pipeThrough | 1.33x | 1.18x |
| read() loop | 0.85x | 0.94x |
| tee + drain both | 0.76x | 0.72x |
| bytes: default / BYOB | 0.56x / 0.44x | 0.53x / 0.49x |
| fresh rows | 0.79-0.89x | 0.75-0.86x |

Native still leads where little crosses into JavaScript: the read loop, tee, byte streams, and the allocating rows.
The JavaScript implementation leads wherever the user's `pull()`/`write()` callbacks run per chunk.

P1 also predicted that bun26 trails V8 running the same JavaScript. On pipeTo it does on both machines (bun26 /
node26: 0.77x on x86, 0.88-0.91x on arm64). The broader version fails on arm64: there, JavaScriptCore (JSC, bun's
engine) beats V8 on the same JavaScript on several non-allocating rows:

| bun26 / node26 | for await | read() loop | tee | pipeThrough |
|---|---|---|---|---|
| arm64 | 1.32x | 1.25x | 1.13x | 1.05x |
| x86 | 0.94x | 0.83x | 0.83x | 0.82x |

bun26's for await is the fastest configuration of all on the Mac (14.6 M chunks/s).

**2. Prediction P2 is refuted: the allocator doesn't explain lo's lead on the allocating rows.** P2's sharp test
compares `lo+bm` with `n26+bm`: the same JavaScript on the same allocator (`bun_malloc`). It predicted they would be
within ~10% on the allocating rows. They aren't:

| lo+bm / n26+bm | x86 | arm64 |
|---|---|---|
| fresh: read() / pipeTo / pipeThrough | 1.29x / 1.33x / 1.44x | 1.38x / 1.34x / 1.36x |
| bytes: default reader | 1.43x | 1.57x |
| bytes: BYOB (reuses the caller's buffer) | 1.03x | 1.06x |
| shared rows | 0.97-1.14x | 0.92-1.11x |

The stream-machinery (shared) rows are about even, as P2 predicted. lo leads for await by 1.11-1.14x on both. The
gap on the allocating rows is the same on both architectures. An earlier 10,000-chunk development run suggested the
allocator mattered on x86 but not on arm64; that doesn't reproduce.

The allocator barely moves throughput on either runtime:

| ratio | x86 | arm64 |
|---|---|---|
| lo (mimalloc) / lo+bm | 0.99-1.03x | 0.95-1.05x |
| node26 (mimalloc) / n26+bm | 0.96-1.06x | 0.92-1.08x |

It does move memory: lo+bm uses about half lo's RSS (bytes: default 103-105 MiB vs 200-202 MiB; pipeTo, fresh 134-140
MiB vs 229-237 MiB).

**3. The new lead: node spends about half a core more on the allocating rows.** Median CPU over the timed rounds
(usr+sys, as a % of one core):

| configuration | pipeTo HWM 1 (shared), x86 / arm64 | bytes: default, x86 / arm64 | pipeTo, fresh, x86 / arm64 |
|---|---|---|---|
| lo | 115 / 106 | 105 / 108 | 104 / 105 |
| lo+bm | 112 / 105 | 106 / 107 | 105 / 105 |
| node26 | 115 / 108 | 155 / 155 | 148 / 143 |
| n26+bm | 115 / 108 | 151 / 161 | 150 / 148 |
| node+mi (node's own streams) | 114 / 108 | 160 / 163 | 155 / 149 |
| bun | 100 / 100 | 109 / 94 | 105 / 99 |

On the shared rows lo and node use the same CPU. On the allocating rows node adds ~45-55% of a core, on both
machines and with either allocator. So the per-core gap there is ~2x (the per-core table in `score.txt`), against
~1.35x in throughput. The extra work runs off the main thread, which points at the V8 side: GC (Node's garbage
collection threads) and ArrayBuffer handling. Candidates:
- node's `ArrayBuffer::Allocator`
- external-memory accounting that triggers more GC
- the engine versions (V8 14.6 in node, 15.9 in lo)

None of this is measured yet. Prediction P3 states the test.

**4. The bundle is a faithful stand-in for node's own Web Streams.** node26 (the bundle on node) against node+mi
(node's built-in implementation, same allocator) is 0.91-1.09x on every row on both machines. lo's shims and the
bundling don't change node's performance on this code. That supports reading lo vs node26 as runtime against runtime.

**5. node on musl's malloc is a poor baseline.** Plain `node` (Alpine, musl malloc) reaches 8-15% of the best on the
allocating rows; with mimalloc preloaded, it's ~70%. Most node deployments use glibc builds. The `node` column is
realistic only for node on Alpine.

**6. bun's AOT executables beat its JIT on the allocating rows.** Neither machine measured this before.
- Shared rows: `bun-aot` / `bun` is 0.84-1.06x, consistent with "AOT no faster than the JIT on JavaScript loops".
- Allocating rows: it's 1.05-1.26x on x86 and 1.22-1.80x on arm64 (byte streams 1.74x / 1.80x).
- bun's native byte streams also spend 11-16% of CPU in the kernel, against 1-6% for `bun-aot`. The difference may
  come from the runtime setup of the compiled executable (allocator or GC settings) rather than from AOT code
  generation. Unexplained.

**7. Memory (secondary).**
- bun uses the least memory: `bun-ts` 46 MiB on the allocating rows on arm64, 40 MiB on x86.
- lo with mimalloc uses 200-237 MiB there, lo+bm 103-140 MiB, node+mi up to 577 MiB.
- RSS isn't what these benchmarks measure. PLAN 153 in lo (ArrayBuffer memory from a scoped allocator) is expected
  to address lo's number.

**8. Where lo is weakest.**
- tee + drain both on arm64: 61% of bun native's throughput (lo runs at 1.00x lo+bm and 0.96x node26 there: the
  so the cost comes from Node's JavaScript implementation on V8, not from lo's runtime).
- the read loop on arm64: 81%, against bun native.
- On x86, lo's weakest row is 89-90% of the best.

### Next

- P3: GC traces and single-threaded GC on lo vs node26 for the allocating rows ([PREDICTIONS.md](../webstreams/PREDICTIONS.md)).
- `score.mjs`: print the median and range across passes, and the ratio tables above, so this file doesn't need
  hand-copied numbers.
- The x86 rerun with the `performance` governor, turbo recorded or off, and SMT off.
- Decide whether plain musl `node` stays in the tables.
- Profile bun vs bun-aot on the byte streams (finding 6) and lo's tee on arm64.
