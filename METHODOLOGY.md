# Methodology

The aim is useful, verifiable claims about runtime overhead. The rules below apply to everything published here;
the early runs don't meet all of them yet, and each write-up says which ones they miss.

## 1. Predictions first

A hypothesis comes with a prediction that can fail, committed (in the benchmark's `PREDICTIONS.md`) before the run that
tests it, so the history shows the order. A failed prediction is reported as such, in the main text.

## 2. One variable at a time

Comparisons are built to isolate one cause:

| axis | how |
|---|---|
| runtime layer, same JavaScript | lo, node and bun all running the same bundled implementation (e.g. Node 26's Web Streams) |
| implementation, same runtime | bun's native Web Streams vs bun running Node's JavaScript ones |
| allocator | node on musl's malloc, on the mimalloc build lo links, and on Alpine's hardened mimalloc; lo and node on bun's own allocator (`bun_malloc`), so all three runtimes share one |
| compilation | bun's JIT vs `bun compile` (= `bun build --compile --aot`), typed TypeScript vs JavaScript |

## 3. Mechanism, not just numbers

A difference needs evidence for why: CPU profiles, GC traces (`--trace-gc`), deopt traces, hardware counters
(`perf stat`) where the machine allows. An explanation without that evidence is labelled a hypothesis, together with
the measurement that would settle it.

## 4. Statistics

- Configurations run interleaved, several passes; each scenario reports the median of its rounds.
- Tables show the best pass (peak) or the median, and say which; ranges or confidence intervals in the write-ups.
- Warm-up runs first and isn't timed; short runs understate JIT runtimes, so chunk counts are chosen for steady state.
- Numbers below the instrument's resolution aren't reported. CPU comes from getrusage (microseconds), measured over all
  timed rounds of a scenario.
- Disturbed passes (other load on the machine) are kept in the log and marked, not silently dropped.

## 5. Generated from raw data

`scripts/run.sh` saves the raw log and the environment record (`scripts/env.sh`) of every run, and the tables are
generated from those files by `scripts/score.mjs`, never copied by hand. Relative scores (best = 100) only compare
configurations within one run; across machines, compare ratios (e.g. "JavaScript vs native on pipeTo").

## 6. Fairness and correctness, published

Every asymmetry between configurations is removed or stated with its size: allocators, engine versions (V8 builds
differ between lo and node), shims that do less than Node's C++ (each benchmark lists them), different event-loop
semantics. Every scenario checks its result (byte counts), and implementations come with their test status.

## 7. Scoped claims

A claim names what it was measured on: architecture, OS, versions, workload. Results that go against the hypotheses
(memory, warm-up) are in the main text, and replication is invited: run it and send the results directory.

## Quiet-machine checklist

For runs meant for publication:

- nothing else running (no builds, browsers, IDEs, indexers); a laptop plugged in and cool
- Linux: `performance` CPU governor; turbo either off or recorded (`env.txt` records both); SMT off
  (`/sys/devices/system/cpu/smt/control`) on dedicated machines
- the benchmark pinned to fixed cores (`docker run --cpuset-cpus`, or `CPUS=` for `scripts/run.sh`), ideally cores
  reserved with `isolcpus`/`nohz_full`
- a memory limit per run (`docker run --memory`, or `scripts/limit.sh` outside containers)
- in Docker: `--privileged` (or `--cap-add=SYS_NICE --security-opt seccomp=unconfined`), so the processes run at
  raised priority without a seccomp filter; check `nice` and `seccomp` in `env.txt`
- at least 3 interleaved passes; check `env.txt` afterwards
- on macOS, Docker runs in a Linux VM, which can't see the host's frequency or power state. The first M3 Max run
  varied up to 13-22% between passes on some rows, against mostly under 8% on a Linux host. Use more passes there
  (5 or more), and treat small differences as unresolved
