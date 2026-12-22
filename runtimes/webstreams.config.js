// the lo-webstreams runtime: lo's event loop with Node 26's Web Streams and the scenarios embedded, full V8 (TurboFan,
// fast calls), --expose-gc for the GC between scenarios, mimalloc linked in when LO_MIMALLOC_PATH names an object.
// Built from the repo root against a lo checkout: scripts/build-runtime.sh webstreams (lo takes a lib from the current
// directory when it exists there, else from LO_HOME), which moves the binary to bin/.
const bindings = ['core', 'system', { epoll: ['linux'] }, { kevents: ['mac'] }, { mach: ['mac'] }] // mach: memory on macOS (common/lo_mem.js)
const libs = ['lib/loop.js', 'lib/timer.js', 'lib/proc.js', 'common/measure.js', 'common/lo_mem.js', 'webstreams/scenarios.js', 'webstreams/lib/webstreams.js']
const embeds = []
const target = 'lo-webstreams'
const index = 'runtimes/webstreams.js'
const opt = '-fno-pic -O3 -ffunction-sections -fdata-sections -std=c++20 -c -fno-omit-frame-pointer -fno-rtti -fvisibility=hidden -fno-exceptions'
const v8_opts = {
  v8_cleanup: 0, v8_threads: 2, on_exit: 0,
  v8flags: '--stack-trace-limit=10 --use-strict --turbo-fast-api-calls --no-freeze-flags-after-init --expose-gc'
}
let link_type = '-static-libstdc++ -static-libgcc'
if (lo.core.os === 'linux') link_type += ' -fuse-ld=lld -Wl,--gc-sections -Wl,--icf=all -no-pie -Wl,--dynamic-list=runtime/lo.dynlist'
if (lo.core.os === 'mac') link_type = '-static-libstdc++ -w -framework CoreFoundation'
const link_args = ['-s', '-O3', '-fno-exceptions']
// mimalloc as the process allocator (an object built with MI_MALLOC_OVERRIDE; the Dockerfile builds one)
const MIMALLOC_PATH = lo.getenv('LO_MIMALLOC_PATH')
if (MIMALLOC_PATH) link_args.push(MIMALLOC_PATH)
// extra link arguments, space separated: e.g. on macOS arm64 with V8 16.0, the compiler-rt archive of the clang that
// built V8, whose SME2 code needs __arm_tpidr2_save (experiments/tee-microtask/mac-native.mjs sets this)
const EXTRA_LINK = lo.getenv('LO_EXTRA_LINK_ARGS')
if (EXTRA_LINK) link_args.push(...EXTRA_LINK.split(' ').filter(Boolean))
const v8 = 'full'
export default { bindings, libs, embeds, target, index, opt, v8_opts, link_type, link_args, v8 }
