# Experiment: tee's chunk-steps microtask without a promise

A temporary experiment: delete this directory, `runtimes/webstreams-qm.config.js`, the two `webstreams-qm` lines in
`docker/Dockerfile` and the `.gitignore` entry when it's done.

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

`run.sh` runs `lo`, `lo qm`, `bun` (JIT) and `bun-aot` interleaved on `tee + drain both` only. It writes
`results/<host>-<arch>/<date>-<time>-tee-microtask/` (`env.txt`, `run.log`, `summary.txt`). The summary gives medians
and per-pass ratios. Compare ratios within a pass: a machine's speed can drift over a run.

## Results

- **2026-12-19, x86-64** (an Intel Xeon @ 1.60GHz VM, outside Docker, 200,000 chunks, 5 passes; `lo qm` here ran
  unbuilt on the same lo binary as an unbuilt `lo orig`): the patch was **slower in every pass**, 0.84-0.95x,
  median 0.93x. On V8, the promise reaction is the cheaper way to queue a microtask; the call into C++ costs more.
  lo was 1.09x bun-aot at the median on this machine.
- arm64 (Apple M3 Max): not run yet.
