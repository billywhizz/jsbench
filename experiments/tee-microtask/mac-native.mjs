// Native macOS run of the Web Streams experiment (no Docker, no VM), with lo built against a locally built V8 16.0,
// with and without the use-counter patch (repos/v8 patches/16.0-use-counter-skip-without-callback.patch), against
// bun and bun AOT. One command:
//
//   node experiments/tee-microtask/mac-native.mjs [--v8 <just-js/v8 checkout>] [--lo <lo checkout>]
//     [--mimalloc build|<libmimalloc.dylib>] [chunks rounds passes]
//     defaults: --v8 ../v8 --lo ../lo (next to this jsbench checkout), no mimalloc, 1000000 5 5
//   --mimalloc adds lo+mi and node+mi node26: lo and node26 with mimalloc inserted (DYLD_INSERT_LIBRARIES), against
//     the same binaries on macOS's malloc. "build" clones mimalloc MIMALLOC_REF (default v2.2.7, the Docker image's)
//     into .build/native/ and builds the dylib with upstream's macOS override settings (CMakeLists.txt with MI_OVERRIDE,
//     MI_OSX_ZONE, MI_OSX_INTERPOSE: static.c, which then includes the zone override); or pass a dylib (e.g.
//     Homebrew's: $(brew --prefix mimalloc)/lib/libmimalloc.dylib, a different version). run.sh checks it loads.
//
// Uses, from the v8 checkout: build/libv8_monolith.{base,patched}.a and build/include.{base,patched}/ (build-mac-local.js
// --save-lib); if they are missing it builds them first with that checkout's `tools/use-counter-mac.js --builds-only`.
// Also needs: Xcode, make, rsync, node, bun 1.5.0 on PATH.
//
// Steps:
//   1. for base and patched: copy the lo checkout (no .git, no v8/, no build outputs) to .build/native/lo-<label>/,
//      put that V8's monolith and headers in its v8/, `make lo`; then build jsbench's lo runtime against it
//      (scripts/build-runtime.sh webstreams) as bin/lo-webstreams-v8<label>
//   2. bun compile webstreams/bench.mjs natively as bin/bench-bun-aot-native (skipped if bun can't)
//   3. experiments/tee-microtask/run.sh with CONFIGS "lo lo-v8p node26 node26-t1 bun bun-m1 bun-aot": lo = V8 without the
//      patch, lo v8p = with it, node26 = node running the same bundle (system allocator, label "node node26"), node26-t1 =
//      the same with one V8 worker thread, bun-m1 = bun with one GC marker (PREDICTIONS P5), all scenarios, interleaved; results in results/<host>-native-arm64/<date>-<time>-tee-microtask/
// Notes: lo here has no mimalloc (macOS's malloc), unlike the Docker image, so lo-vs-bun on the allocating rows isn't
// comparable with the Docker results; lo vs lo v8p is. lo's Makefile says V8 15.9 but this links 16.0, whose headers
// it compiles against (checked: lo.cc, main.cc, core, system with lo's patched 16.0 headers, 2026-12-22).
// The whole output is also written to .build/native/mac-native.log.
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, writeFileSync, rmSync, renameSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'

const ROOT = resolve(new URL('../..', import.meta.url).pathname)
const WORK = join(ROOT, '.build', 'native')
mkdirSync(WORK, { recursive: true })

// log everything (re-run once under tee, exit status passed through)
if (!process.env.MAC_NATIVE_LOGGING) {
  const log = join(WORK, 'mac-native.log')
  console.log(`logging to ${log}`)
  const res = spawnSync('/bin/bash', ['-c', 'set -o pipefail; node "$0" "$@" 2>&1 | tee "$LOG"',
    new URL(import.meta.url).pathname, ...process.argv.slice(2)],
  { cwd: ROOT, stdio: 'inherit', env: { ...process.env, MAC_NATIVE_LOGGING: '1', LOG: log } })
  process.exit(res.status ?? 1)
}

let v8Repo = resolve(ROOT, '..', 'v8')
let loRepo = resolve(ROOT, '..', 'lo')
let mimalloc = null // null, 'build' or a dylib path
const positional = []
{
  const argv = process.argv.slice(2)
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--v8' && argv[i + 1]) v8Repo = resolve(argv[++i])
    else if (argv[i] === '--lo' && argv[i + 1]) loRepo = resolve(argv[++i])
    else if (argv[i] === '--mimalloc' && argv[i + 1]) { mimalloc = argv[++i]; if (mimalloc !== 'build') mimalloc = resolve(mimalloc) }
    else if (argv[i].startsWith('--')) { console.error(`unknown option ${argv[i]}`); process.exit(2) }
    else positional.push(argv[i])
  }
}
const [chunks = '1000000', rounds = '5', passes = '5'] = positional

function run (cmd, args, opts = {}) {
  console.log(`\n$ ${cmd} ${args.join(' ')}${opts.cwd ? `  (in ${opts.cwd})` : ''}`)
  const r = spawnSync(cmd, args, { stdio: 'inherit', ...opts })
  if (r.status !== 0) {
    const why = r.error ? r.error.message : r.signal ? `killed by ${r.signal}` : `exit ${r.status}`
    console.error(`\nfailed: ${cmd} ${args.join(' ')} (${why})`)
    process.exit(r.status || 1)
  }
}
// captured output: raise spawnSync's 1 MB default (past it the child is killed), e.g. for nm on an archive
const out = (cmd, args) => (spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).stdout || '').trim()

// --- checks ---
if (process.platform !== 'darwin') { console.error('this is the macOS native run: run it on macOS'); process.exit(1) }
if (!existsSync(join(loRepo, 'Makefile')) || !existsSync(join(loRepo, 'lo.cc'))) {
  console.error(`no lo checkout at ${loRepo}: pass --lo <path>`); process.exit(1)
}
const v8Missing = () => ['base', 'patched'].flatMap(label =>
  [join(v8Repo, 'build', `libv8_monolith.${label}.a`), join(v8Repo, 'build', `include.${label}`, 'v8.h')])
  .filter(p => !existsSync(p))
if (v8Missing().length) {
  // build them: both V8 builds, no tests (the v8 checkout's tools/use-counter-mac.js --builds-only, ~10 min on an M3 Max)
  const tool = join(v8Repo, 'tools', 'use-counter-mac.js')
  if (!existsSync(tool)) { console.error(`no ${tool}: pass --v8 <just-js/v8 checkout>`); process.exit(1) }
  console.log(`\n===== V8 monoliths missing in ${v8Repo}/build: building them (use-counter-mac.js --builds-only)`)
  run('node', [tool, '--builds-only'], { cwd: v8Repo, env: { ...process.env, USE_COUNTER_LOGGING: '1' } })
  if (v8Missing().length) { console.error(`still missing after the build:\n  ${v8Missing().join('\n  ')}`); process.exit(1) }
}
const bunRevision = out('bun', ['--revision'])
if (mimalloc && mimalloc !== 'build' && !existsSync(mimalloc)) { console.error(`--mimalloc: no file ${mimalloc}`); process.exit(1) }
if (!bunRevision) { console.error('bun not found on PATH (bun 1.5.0 expected)'); process.exit(1) }
console.log(`v8: ${v8Repo}\nlo: ${loRepo}\nbun: ${bunRevision}${bunRevision.startsWith('1.5.0+9749a871a') ? '' : '  (NOT the 1.5.0 release the Docker runs used)'}`)

// the hardware's architecture, not this node's: process.arch says x64 for a node running under Rosetta
const macArch = out('sysctl', ['-n', 'hw.optional.arm64']) === '1' ? 'arm64' : 'x64'
console.log(`architecture: ${macArch}${process.arch !== macArch ? ` (this node is ${process.arch}: Rosetta?)` : ''}`)

// V8 16.0 on arm64 compiles an SME2 path (Uint8ArrayToHexFastWithSME2, src/objects/simd.cc) whose prologue calls
// __arm_tpidr2_save, a compiler-rt routine. V8's own links get it from Chromium's clang; Xcode's compiler-rt lacks it
// (undefined ___arm_tpidr2_save linking lo, 2026-12-22). So link the compiler-rt archive of the clang that built V8.
// candidates: Chromium's clang in the v8 checkout, then Homebrew's LLVM (brew install llvm); the first archive that
// defines the symbol wins
const candidates = []
for (const lib of [join(v8Repo, 'v8', 'third_party', 'llvm-build', 'Release+Asserts', 'lib', 'clang'),
  '/opt/homebrew/opt/llvm/lib/clang', '/usr/local/opt/llvm/lib/clang']) {
  if (!existsSync(lib)) continue
  for (const version of readdirSync(lib)) {
    const p = join(lib, version, 'lib', 'darwin', 'libclang_rt.osx.a')
    if (existsSync(p)) candidates.push(p)
  }
}
const clangRt = candidates.find(p => out('nm', ['-g', p]).includes('___arm_tpidr2_save'))
if (!clangRt) {
  console.error('no compiler-rt archive defining ___arm_tpidr2_save (needed to link V8 16.0 on arm64).\n' +
    (candidates.length ? `checked: ${candidates.join(', ')}\n` : '') +
    `Looked in Chromium's clang (${join(v8Repo, 'v8', 'third_party', 'llvm-build')}) and Homebrew's LLVM; ` +
    'installing it (brew install llvm) provides one.')
  process.exit(1)
}
console.log(`compiler-rt for V8's SME2 code: ${clangRt}`)
// lo's Makefile adds -L/opt/homebrew/lib on arm64; a LIB_DIRS on the command line replaces it, so repeat it
const libDirs = `${macArch === 'arm64' ? '-L/opt/homebrew/lib ' : ''}${clangRt}`

// --- 1. lo against each V8, then the jsbench runtime ---
const t0 = Date.now()
for (const label of ['base', 'patched']) {
  console.log(`\n===== lo against V8 16.0 ${label === 'base' ? 'without' : 'with'} the use-counter patch`)
  const dest = join(WORK, `lo-${label}`)
  run('rsync', ['-a', '--delete', '--exclude', '/.git', '--exclude', '/v8', '--exclude', '/lo',
    '--exclude', '*.o', '--exclude', '*.a', '--exclude', '*.so', '--exclude', '*.dylib', `${loRepo}/`, `${dest}/`])
  run('rm', ['-rf', join(dest, 'v8')])
  mkdirSync(join(dest, 'v8'), { recursive: true })
  run('cp', ['-R', join(v8Repo, 'build', `include.${label}`), join(dest, 'v8', 'include')])
  run('cp', [join(v8Repo, 'build', `libv8_monolith.${label}.a`), join(dest, 'v8', 'libv8_monolith.a')])
  // lo's Makefile downloads V8 unless these stamps exist
  writeFileSync(join(dest, 'v8', '.stamp'), '')
  writeFileSync(join(dest, 'v8', 'include', '.stamp'), '')
  const env = { ...process.env }
  delete env.MUSL
  run('make', ['-C', dest, 'clean'], { env })
  // lo's Makefile defaults to ARCH=x64 (no detection): pass this Mac's (macArch), or an Apple silicon build compiles
  // x86_64 objects and fails to link against the arm64 V8 library. lib/build.js, for the runtime below, follows the lo
  // binary's arch.
  run('make', ['-C', dest, `ARCH=${macArch}`, `LIB_DIRS=${libDirs}`, 'lo'], { env })
  run(join(dest, 'lo'), ['--version'])
  // jsbench's runtime: lo build copies binding sources/objects into ./lib; clear them so nothing is reused across builds
  for (const b of ['core', 'system', 'kevents', 'epoll']) rmSync(join(ROOT, 'lib', b), { recursive: true, force: true })
  run('sh', ['scripts/build-runtime.sh', 'webstreams'], { cwd: ROOT, env: { ...env, LO_HOME: dest, LO_EXTRA_LINK_ARGS: clangRt } })
  renameSync(join(ROOT, 'bin', 'lo-webstreams'), join(ROOT, 'bin', `lo-webstreams-v8${label}`))
  console.log(`built: bin/lo-webstreams-v8${label}`)
}

// --- 2. bun AOT, natively ---
// bun-m1 and node26-t1: bun with one GC marker, node with one V8 worker thread (run.sh); no build needed
let configs = 'lo lo-v8p node26 node26-t1 bun bun-m1 bun-aot'
console.log('\n===== bun AOT (native)')
const aot = spawnSync('bun', ['compile', '--outfile=bin/bench-bun-aot-native', 'webstreams/bench.mjs'], { cwd: ROOT, stdio: 'inherit' })
if (aot.status !== 0) { console.log('bun compile failed: running without bun-aot'); configs = 'lo lo-v8p node26 node26-t1 bun bun-m1' }
console.log(`builds took ${((Date.now() - t0) / 60000).toFixed(1)} min`)

// --- 2b. mimalloc for lo+mi and node+mi node26 ---
let mimallocDylib = ''
if (mimalloc === 'build') {
  const ref = process.env.MIMALLOC_REF || 'v2.2.7'
  const src = join(WORK, `mimalloc-${ref}`)
  console.log(`\n===== mimalloc ${ref} (dylib, malloc override with zone + interpose)`)
  if (!existsSync(join(src, 'src', 'static.c'))) {
    rmSync(src, { recursive: true, force: true })
    run('git', ['clone', '--depth', '1', '--branch', ref, 'https://github.com/microsoft/mimalloc', src])
  }
  // upstream's macOS settings (CMakeLists.txt): MI_MALLOC_OVERRIDE, MI_OSX_ZONE=1, MI_OSX_INTERPOSE=1,
  // -fno-builtin-malloc, -ftls-model=initial-exec; -O3 -DNDEBUG as in the Docker image's build
  run('clang', ['-O3', '-DNDEBUG', '-DMI_MALLOC_OVERRIDE', '-DMI_OSX_ZONE=1', '-DMI_OSX_INTERPOSE=1',
    '-fno-builtin-malloc', '-ftls-model=initial-exec', '-Iinclude', '-dynamiclib',
    '-install_name', '@rpath/libmimalloc.dylib', 'src/static.c', '-o', 'libmimalloc.dylib'], { cwd: src })
  mimallocDylib = join(src, 'libmimalloc.dylib')
} else if (mimalloc) {
  mimallocDylib = mimalloc
}
if (mimallocDylib) {
  // lo+mi next to lo, node+mi node26 next to node26
  configs = configs.replace('lo lo-v8p', 'lo lo-mi lo-v8p').replace('node26 ', 'node26 node26-mi ')
  console.log(`mimalloc: ${mimallocDylib}`)
}

// --- 3. the benchmark ---
console.log(`\n===== benchmark: ${configs}; ${chunks} chunks, ${rounds} rounds, ${passes} passes`)
const host = out('hostname', ['-s']) || 'mac'
run('sh', ['experiments/tee-microtask/run.sh', chunks, rounds, passes], {
  cwd: ROOT,
  env: {
    ...process.env, CONFIGS: configs, HOST_NAME: `${host}-native`,
    LO_BIN: 'bin/lo-webstreams-v8base', LO_V8P_BIN: 'bin/lo-webstreams-v8patched', AOT: 'bin/bench-bun-aot-native',
    MIMALLOC_DYLIB: mimallocDylib
  }
})
