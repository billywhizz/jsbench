# AOT and JIT for JavaScript: where each pays off

A discussion prompted by bun 1.5's ahead-of-time compiler (`bun compile`, `bun build --compile --aot`) in the
[Web Streams benchmark](../webstreams/README.md). The first section is measured here. The rest is background and
argument, and says so; the last section proposes the measurement that would test AOT where it should win.

## Key points

1. **Types can't vouch for values passed in from native code.** An AOT compiler can't prove the shape of an object a
   native caller passes in or native code returns, so it falls back to run-time lookups where a JIT specializes on
   what it actually sees. Type annotations don't change that. In the Web Streams benchmark, bun's JIT beats its own
   AOT build by 12-15% on the read loop for this reason.
2. **Native code calling JavaScript is the expensive direction.** JavaScript calling native code is cheap with fast
   calls, a few nanoseconds, so per-call cost is rarely a reason to avoid native code. But pushing a loop down into
   native code ("batching") only works while the native side never calls back into JavaScript. Once it calls user
   code per item, every item pays for entering the VM, and the JIT can't inline across it. bun's native `pipeTo`
   spends ~17% of its time on these crossings, and lo, running Node's JavaScript implementation, beats it ~2x.
   Keep the loop in JavaScript and call native code as leaves.
3. **AOT's genuine strengths are startup, memory, and platforms that don't allow a JIT** (iOS and similar locked-down
   environments, where the alternative is an interpreter). Steady-state throughput isn't one of them: a JIT running
   long enough to optimize wins on dynamic code. Compute-heavy paths are better served by native code or
   WebAssembly called as leaves.

## What the Web Streams benchmark measured

**AOT only compiles the JavaScript around bun's streams.** bun's Web Streams are C++ inside the runtime in both the
JIT build and the AOT executable. What AOT compiles is the benchmark's harness: the `drain()` read loop and the
source's `pull()` callback. So this benchmark gives AOT little to work on, and what it does compile works on objects
that come from native code.

**On the read loop, bun's JIT is 12-15% faster than its AOT build** (M chunks/s, best of each run's rounds):

| run | bun (JIT) | bun-aot |
|---|---|---|
| Mac, M3 Max, Docker, 2026-12-20 | 10.82 10.63 10.30 10.52 10.50 | 9.41 9.17 9.44 9.45 9.25 |
| Mac, M3 Max, Docker, 2026-12-22 | 10.66 10.63 10.52 10.43 10.46 | 9.36 9.23 9.07 8.14 9.40 |
| x86 laptop, i5-8250U, Docker, 2026-12-19 | 3.67 3.66 3.67 | 3.15 3.21 3.24 |

The AOT build is steady across runs. An earlier Mac run (2026-12-19) showed the two level, but bun's JIT numbers in
that run were unusually noisy and low (8.70-9.44). Raw logs: `results/Mac.lan-aarch64/`, `results/inspiron-x86_64/`.

**Why: types can't vouch for values passed in from native code.** Per chunk, the harness:
- destructures `{ done, value }` from a result object bun's C++ `read()` creates
- reads `value.byteLength` from a chunk that comes back through C++
- calls `c.enqueue(chunk)` on a controller object created in C++

bun's AOT docs say that for JavaScript the compiler follows objects from creation to use, but where it can't prove a
shape it looks properties up at run time, which "can run slower than under the JIT". Objects created in native code
are the case it can't prove. JavaScriptCore's JIT sees the shapes that actually occur and compiles those accesses to
a few instructions. The size fits: about 12 ns per chunk on the Mac, against the ~10-12 ns the harness takes under the
JIT in our profiles.

**Typed TypeScript doesn't help** (`bun-ts`, the same harness as typed TypeScript, matches `bun-aot`). The hot values
come from native code, and `bun build --explain` already lists `pull()` as a slow path because bun's native code calls
it.

**Where AOT does win here, the reason looks different.** On the byte streams and fresh-buffer rows, the AOT build is
1.05-1.26x faster on x86 and 1.22-1.80x faster on arm64. There, bun's JIT build spends 11-17% of its CPU in the kernel,
against 1-6% for AOT. That points at the executable's runtime setup rather than generated code. Candidates are a
different allocator or GC configuration, or AOT keeping short-lived objects off the heap: its docs mention objects
living on the stack. Not explained yet.

**bun-aot against lo compares stream implementations, not compilers.** It's bun's C++ streams against Node's
JavaScript streams on V8. The AOT-against-JIT comparison is bun-aot against bun.

## Where whole-program AOT earns its place

Background, not measured here.

- **Startup and memory.** CLIs, serverless functions and other short-lived processes don't run long enough to reach
  a JIT's optimizing tiers: they pay for warm-up and never get it back. AOT code is fast from the first call and
  carries no bytecode, profiling data or JIT code. This is the case usually made for GraalVM's native-image on Java:
  much faster startup and less memory, generally at lower peak throughput than the JIT for long-running services.
- **Places where a JIT isn't allowed.** Platforms that forbid writable-and-executable memory (iOS), locked-down
  server or embedded settings, or anywhere a JIT counts as extra attack surface. There the choice is AOT or an
  interpreter, not AOT or a JIT. This is a large part of the case Meta makes for Static Hermes on React Native.
- **Predictability.** No warm-up, no deoptimization cliffs, no compile pauses. That can matter for tail latency,
  though a well-warmed JIT service usually does fine.
- **Single-binary distribution.** Shipping one executable. This is mostly packaging: a runtime with a JIT can be
  bundled into a single file too.

## Where it doesn't

- **Peak throughput on dynamic code.** A JIT specializes on what actually happens at run time: the shapes, types and
  call targets it observes. Whole-program AOT has to compile for what might happen. The benchmark above is a small,
  concrete case: values that cross from native code can't be typed ahead of time, so the JIT wins.
- **Hot compute kernels already have escape hatches.** A native library, FFI, WebAssembly, or in lo, tcc/FFI from
  JavaScript: these give near-C speed for exactly the paths that need it, while the rest of the program stays in
  JavaScript that is easy to change and maintain, and is JIT-compiled.
- **Whole-program cost.** AOT compiles everything, cold code included, to get at the few paths that matter.
- **Typed code overlaps with what a JIT already does.** On monomorphic, well-typed code a JIT's speculation already
  produces fixed-offset loads and inlined calls. AOT's gains over it show up mainly where the JIT can't help: startup,
  memory, platforms without a JIT.

## What the escape hatches don't solve

FFI and native libraries have costs of their own, and these are where in-language AOT has a real, if modest, case:
- **Two languages and toolchains.** The native side brings back C's memory-safety problems, a second build, and
  native dependencies to distribute for every platform.
- **Structured data has to be marshalled** between JavaScript objects and native layouts. Raw buffers cross for free;
  object graphs don't.

In-language AOT avoids both for people who want to stay in TypeScript and can't, or won't, take a native dependency.

**The per-call cost of crossing the boundary is not a strong argument.** With fast calls, as in lo, a crossing costs
a few nanoseconds. If that matters, the native function is doing too little work per call to be compute-heavy, and
the fix is a coarser API (a buffer or a batch per call), not giving up on native code. The cost only matters where the
fast path isn't available: in lo when fast-call conditions aren't met (a slow call measured ~135 ns against ~15 ns),
or with heavier native-addon and FFI layers in other runtimes. That argues for good FFI, not for AOT.

**The direction of the crossing is what matters.** JavaScript calling native code is cheap with fast calls: the JIT
emits a direct call to a C function with typed arguments. Native code calling JavaScript isn't. It has to enter the
VM (entry frame, handles, the generic call path, exception checks on return), and the JIT can't inline across it.
Batching, pushing a whole loop into native code, works only while the native side never needs JavaScript. As soon as
the batched loop calls user code per item (a callback, a transform, a stream's `pull` or `write`), the expensive
direction runs per item. The Web Streams results show it:
- **bun's native `pipeTo`** spent ~17% of its time crossing between C++ and JavaScript on x86
  (`Interpreter::executeCall`, `vmEntryToJavaScript`), calling the user's callbacks from C++. lo running Node's
  JavaScript implementation beats it 1.9-2.3x on pipeTo with writable HWM 1 (M3 Max, per-pass range).
- **In the M3 Max profile** of tee, bun's crossings cost ~38 ns per chunk. Node's JavaScript implementation on V8
  keeps the loop and the callbacks in JIT-compiled code, where they can be inlined.

So the useful division is a loop in JavaScript calling native code only as leaves, not native code driving the loop
and calling back into JavaScript. That's lo's design, and one of the claims this repository tests.

## The direction: a JIT by default, targeted ahead-of-time work

The ideal this points to is a JIT for most code, with ahead-of-time work only where it pays. That's roughly where
things are heading:
- **V8** cuts startup with heap snapshots, code caching and Sparkplug, its fast non-optimizing compiler, while
  keeping its optimizing JIT tiers for steady state.
- **lo** keeps the event loop and most code in JIT-compiled JavaScript, with direct access to native code (bindings,
  fast calls, tcc/FFI) for the paths that need it. Native code is called as leaves, so control rarely has to cross
  back from C into JavaScript.
- **Java** converged the same way. The JIT stays the default for long-running services; native-image covers
  startup-sensitive cases; and class-data sharing (CDS) and Project Leyden bring AOT-style startup gains to the JIT
  runtime.

This fits the claims this repository tests (see the [README](../README.md)): JIT compilation and garbage collection
as the default, because they adapt to the workload at run time, plus cheap, direct access to native code where it
pays.

## Next: measure AOT where it should win

The Web Streams benchmark measures steady-state throughput, AOT's weakest case. A fair picture needs the other side
too:
- **Cold start:** time from process start to the first and the hundredth chunk, and for short total runs, where the
  JIT never reaches its optimizing tiers.
- **Memory:** resident memory for a small program run briefly, where AOT carries no bytecode, profiling data or JIT
  code.

If AOT wins those clearly, the write-up should say so as plainly as it reports the steady-state results.
