// the lo-webstreams-prof runtime (experiments/tee-microtask, for perf): runtimes/webstreams.config.js not stripped
// (no -s: lo's and V8's C++ keep their symbols) and with --perf-basic-prof (V8 writes /tmp/perf-<pid>.map, so perf
// can name JIT code and builtins; it implies V8's --log, sent to one file in /tmp). Same entry, bundle and mimalloc
// as lo-webstreams. Not for timing runs: the perf map costs a little. Build: scripts/build-runtime.sh webstreams-prof.
const bindings = ['core', 'system', { epoll: ['linux'] }, { kevents: ['mac'] }, { mach: ['mac'] }] // mach: RSS on macOS (common/measure.js)
const libs = ['lib/loop.js', 'lib/timer.js', 'lib/proc.js', 'common/measure.js', 'common/lo_mem.js', 'webstreams/scenarios.js', 'webstreams/lib/webstreams.js']
const embeds = []
const target = 'lo-webstreams-prof'
const index = 'runtimes/webstreams.js'
const opt = '-fno-pic -O3 -ffunction-sections -fdata-sections -std=c++20 -c -fno-omit-frame-pointer -fno-rtti -fvisibility=hidden -fno-exceptions'
const v8_opts = {
  v8_cleanup: 0, v8_threads: 2, on_exit: 0,
  v8flags: '--stack-trace-limit=10 --use-strict --turbo-fast-api-calls --no-freeze-flags-after-init --expose-gc --perf-basic-prof --logfile=/tmp/lo-webstreams-prof-v8.log --no-logfile-per-isolate'
}
let link_type = '-static-libstdc++ -static-libgcc'
if (lo.core.os === 'linux') link_type += ' -fuse-ld=lld -Wl,--gc-sections -Wl,--icf=all -no-pie -Wl,--dynamic-list=runtime/lo.dynlist'
if (lo.core.os === 'mac') link_type = '-static-libstdc++ -w -framework CoreFoundation'
const link_args = ['-O3', '-fno-exceptions']
// mimalloc as the process allocator (an object built with MI_MALLOC_OVERRIDE; the Dockerfile builds one)
const MIMALLOC_PATH = lo.getenv('LO_MIMALLOC_PATH')
if (MIMALLOC_PATH) link_args.push(MIMALLOC_PATH)
const v8 = 'full'
export default { bindings, libs, embeds, target, index, opt, v8_opts, link_type, link_args, v8 }
