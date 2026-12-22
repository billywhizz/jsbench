// the lo-webstreams-qm runtime (experiments/tee-microtask): runtimes/webstreams.config.js with the patched bundle
// variants (experiments/tee-microtask/patch.sh: qm and pwr, chosen at run time by WEBSTREAMS_VARIANT). Everything
// else, mimalloc included, is the same as lo-webstreams. Build: experiments/tee-microtask/patch.sh, then
// scripts/build-runtime.sh webstreams-qm.
const bindings = ['core', 'system', { epoll: ['linux'] }, { kevents: ['mac'] }, { mach: ['mac'] }] // mach: RSS on macOS (common/measure.js)
const libs = ['lib/loop.js', 'lib/timer.js', 'lib/proc.js', 'common/measure.js', 'common/lo_mem.js', 'webstreams/scenarios.js', 'experiments/tee-microtask/webstreams-qm.js', 'experiments/tee-microtask/webstreams-pwr.js']
const embeds = []
const target = 'lo-webstreams-qm'
const index = 'experiments/tee-microtask/entry.js'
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
const v8 = 'full'
export default { bindings, libs, embeds, target, index, opt, v8_opts, link_type, link_args, v8 }
