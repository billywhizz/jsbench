// the lo-webstreams-bm runtime: runtimes/webstreams.config.js with bun's allocator (bun_malloc, bun 1.5's own, in
// Rust) linked in instead of mimalloc, so lo, node (preloaded) and bun can all run on one allocator. Same entry and
// libs. LO_BUN_MALLOC_PATH is bin/libbun_malloc.a (scripts/build-bun-malloc.sh) as an absolute path, which
// scripts/build-runtime.sh supplies (lo links from LO_HOME).
//   scripts/build-bun-malloc.sh && scripts/build-runtime.sh webstreams-bm
const bindings = ['core', 'system', { epoll: ['linux'] }, { kevents: ['mac'] }, { mach: ['mac'] }] // mach: RSS on macOS (common/measure.js)
const libs = ['lib/loop.js', 'lib/timer.js', 'lib/proc.js', 'common/measure.js', 'common/lo_mem.js', 'webstreams/scenarios.js', 'webstreams/lib/webstreams.js']
const embeds = []
const target = 'lo-webstreams-bm'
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
const BUN_MALLOC_PATH = lo.getenv('LO_BUN_MALLOC_PATH')
if (!BUN_MALLOC_PATH) throw new Error('LO_BUN_MALLOC_PATH: build with scripts/build-runtime.sh webstreams-bm')
link_args.push(BUN_MALLOC_PATH)
const v8 = 'full'
export default { bindings, libs, embeds, target, index, opt, v8_opts, link_type, link_args, v8 }
