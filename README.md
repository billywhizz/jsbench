# jsbench

Reproducible benchmarks of JavaScript runtime and engine overhead: lo, node and bun running the same scenarios, with
write-ups that say what each result supports and what it doesn't.

This is not a competition. The benchmarks are experiments that test claims about how JavaScript runtimes should be
built, including the author's own, embedded in the design of [lo](https://github.com/just-js/lo):

- **Exposing low-level primitives and moving the event loop into JavaScript pays off**, especially with a JIT as
  capable as V8: the hot path can stay in compiled JavaScript instead of crossing into native code and back.
- **JIT compilation and garbage collection are worth their costs** because they adapt to the workload at run time,
  which statically compiled code can't do, or can only approximate.

Each write-up reports where the data supports these claims, where it pushes back (memory, warm-up, fragile fast
paths), and what hasn't been measured yet. Every result comes with the machine it ran on and a way to rerun it.

## Benchmarks

| benchmark | what it measures | write-up |
|---|---|---|
| Web Streams | `ReadableStream`/`WritableStream`/`TransformStream` per-chunk overhead: read loops, async iteration, pipeTo, pipeThrough, tee, byte streams, allocation-heavy sources. Node's JavaScript implementation (on V8 and on bun's engine) vs bun's native C++ one | [webstreams/README.md](webstreams/README.md) |

More to come from the same work: node:stream in memory and over unix sockets, UDP ping-pong, allocators.

## Notes

| note | what |
|---|---|
| [AOT and JIT for JavaScript](notes/aot-and-jit.md) | where each pays off: what the Web Streams benchmark measured about bun's AOT compiler (types can't vouch for values passed in from native code), where whole-program AOT earns its place, and the cold-start test that would show its side |
| [bun on a many-core Mac: GC markers](notes/bun-gc-markers.md) | bun's JIT build on a 16-core M3 Max: ~97,000 tiny eden collections per run each fan out to 7 marker threads; `BUN_JSC_numberOfGCMarkers=1` makes allocating stream rows up to 4.1x faster |

## Running it

With Docker (builds lo from source, plus node and bun; see [docker/Dockerfile](docker/Dockerfile)):

```sh
docker build -f docker/Dockerfile -t jsbench .
docker run --rm --privileged --memory=4g --cpuset-cpus=2,3 -e HOST_NAME=$(hostname) \
  -v "$PWD/results:/jsbench/results" jsbench 100000 5 3
```

On macOS (Docker Desktop: a Linux VM, arm64 on Apple silicon), build natively (no `--platform linux/amd64`: that
would run under emulation), give the VM more memory than `--memory`, and pass the chip, which the VM can't see:
`-e HOST_CPU="$(sysctl -n machdep.cpu.brand_string)"`. `--cpuset-cpus` must name CPUs the VM has (`docker info`
shows the count): colima defaults to 2 (`--cpuset-cpus=0,1`); give the VM at least 3-4 CPUs if you can, so V8's GC and
compiler threads don't share the two benchmark cores.

`--privileged` lets the benchmark processes run at raised priority (`nice -n -20` needs `CAP_SYS_NICE`) and turns off
Docker's seccomp filter, which checks every system call. The narrower equivalent is
`--cap-add=SYS_NICE --security-opt seccomp=unconfined`. Without either, it still runs, at normal priority; `env.txt`
records the priority and the seccomp state.

Without Docker, with node and bun installed, and a lo checkout to build the lo runtime from:

```sh
# the lo runtime (bin/lo-webstreams)
LO_HOME=/path/to/lo LO_MIMALLOC_PATH=/path/to/mimalloc.o scripts/build-runtime.sh webstreams
# optional: bun's allocator as a C library (bin/libbun_malloc.{a,so}, needs rustup) and lo built on it (lo+bm)
scripts/build-bun-malloc.sh
LO_HOME=/path/to/lo scripts/build-runtime.sh webstreams-bm
# the bun AOT executables (bun-aot, bun-ts): bun compile = bun build --compile --aot, experimental, ~80 MB each
bun compile --outfile=bin/bench-bun-aot webstreams/bench.mjs
bun compile --outfile=bin/bench-bun-aot-ts webstreams/bench.ts
# run everything
MIMALLOC_SO=/path/to/libmimalloc.so scripts/run.sh 100000 5 3
```

`scripts/run.sh` skips any configuration whose binary is missing, so the AOT builds are optional.

`scripts/run.sh` runs every configuration interleaved (missing ones are skipped and noted), then writes
`results/<host>-<arch>/<date>-<time>/` with `env.txt` (machine, kernel, CPU tuning, versions), `run.log` and
`score.txt`. `node scripts/score.mjs [run.log]` prints the tables again (default: the newest run).

Before a run that's meant to be published, see the quiet-machine checklist in [METHODOLOGY.md](METHODOLOGY.md).

## Layout

| path | what |
|---|---|
| `common/measure.js` | CPU (getrusage, µs) and RSS around a timed section, the same way on lo, node and bun |
| `bin/` | built binaries (gitignored): lo runtimes, bun AOT executables, bun's allocator as a C library |
| `allocators/bun_malloc/` | a wrapper crate that builds bun 1.5's allocator (`bun_malloc`, Rust) as a C library, so lo and node can run on it (`scripts/build-bun-malloc.sh`) |
| `notes/` | discussions that span benchmarks, separating what was measured from background and argument |
| `webstreams/` | scenarios, node/bun driver, the bundle of Node 26's Web Streams that lo runs, its bundler and shims, tests, write-up |
| `runtimes/` | lo runtime configs and entries (`<name>.config.js`, `<name>.js`): a custom runtime is one more pair here |
| `scripts/` | `run.sh`, `score.mjs`, `env.sh`, `build-runtime.sh`, `limit.sh` (cgroup memory limit outside containers) |
| `docker/` | the multi-stage image |
| `results/` | committed runs: raw logs, environment records, scores |

## Status

Early. The Docker image builds and runs on Linux x86-64 and on macOS arm64 (colima).

The first quiet-machine Web Streams runs (2026-12-19, an x86-64 laptop and an Apple M3 Max) are in
[results/](results/README.md). Their outcomes:
- One prediction held: JavaScript beats native code on per-chunk callbacks, on both engines.
- One was refuted: the allocator doesn't explain lo's lead over node on allocating workloads.
- A new prediction, about GC, is waiting to be tested ([webstreams/PREDICTIONS.md](webstreams/PREDICTIONS.md)).

Next:
- that GC test
- median and range across passes in the generated tables
- a rerun on a tuned Linux host (performance governor, SMT off)
- WSL2, and rented bare metal (x86 and arm64)
