// per-category breakdown of a profile.sh results directory: each <name>-self.txt row goes into a category by pattern,
// shares are converted to ns per chunk with the throughput the profiled run itself printed (<name>.log).
//   node experiments/tee-microtask/breakdown.mjs <results/...-tee-profile>
// The self reports hold every thread; background threads (V8 workers, JSC HelperThread) are counted under
// "compiler / GC (background)" by symbol, which is approximate: perf's -threads.txt has the exact per-thread split.
// The ns figures assume the samples are mostly the steady-state loop; warm-up, compilation and startup are included.
import { readFileSync, existsSync } from 'node:fs'
const dir = process.argv[2]
if (!dir) { console.error('usage: node breakdown.mjs <results/...-tee-profile>'); process.exit(1) }

// first matching rule wins; patterns run against "<dso> <symbol>"
const rules = [
  ['harness JS (drain loop, pull)', /scenarios\.js|JSC-(FTL|DFG|Baseline):_(drain|pull)#/],
  ['stream JS (Node\'s bundle)', /\[JIT\]|JS:|JSC-(FTL|DFG|Baseline|LLInt)/],
  ['write barrier', /RecordWrite/],
  ['async function await/resume', /AsyncFunction|ResumeGenerator|asyncFunction|JSAsyncFunctionGenerator/],
  ['promise + microtask machinery', /Promise|Microtask|QueuedTask|isDefinitelyNonThenable|createIteratorResultObject|JSFunctionWithFields|promiseFirstResolving|JSRegExpStringIterator::setString/],
  ['calls, C++ <-> JS crossings', /Builtins_Call|vmEntryTo|executeCall|JSC::call\(|llint_call_javascript|invokeCallback|LazyProperty/],
  ['bun native stream code', /Bun::WebStreams|WebCore::/],
  ['use counters (C++ runtime call)', /UseCounter|CountUsage|CEntry/],
  ['atomics', /__aarch64_(cas|ldadd|swp)/],
  ['compiler / GC (background)', /compiler::|turboshaft|JSC::DFG|JSC::B3|JSC::Air|Liftoff|wasm::|Scanner|Lexer|Parser|interpreter::|Bytecode|SlotVisitor|visitChildren|Marking|Sweep|Scavenge|Heap/],
  ['kernel, libc', /kernel\.kallsyms|ld-musl|\[vdso\]|memset|memcpy|mi_malloc/],
]

const perChunk = name => {
  const log = `${dir}/${name}.log`
  if (!existsSync(log)) return null
  const m = readFileSync(log, 'utf8').match(/(\d+) chunks\/s/)
  return m ? 1e9 / Number(m[1]) : null
}

for (const name of ['lo', 'bun', 'bun26']) {
  const f = `${dir}/${name}-self.txt`
  if (!existsSync(f)) continue
  const ns = perChunk(name)
  const cat = new Map(rules.map(([c]) => [c, 0]))
  let other = 0, total = 0
  const others = []
  for (const line of readFileSync(f, 'utf8').split('\n')) {
    const m = line.match(/^\s+([\d.]+)%\s+(.*)$/)
    if (!m) continue
    const pct = Number(m[1]), rest = m[2]
    total += pct
    const rule = rules.find(([, re]) => re.test(rest))
    if (rule) cat.set(rule[0], cat.get(rule[0]) + pct)
    else { other += pct; others.push(`${pct.toFixed(2)}% ${rest.trim().slice(0, 90)}`) }
  }
  console.log(`\n${name}: ${ns ? ns.toFixed(0) + ' ns per chunk under perf' : 'no throughput in log'}; the top 100 rows cover ${total.toFixed(1)}% of samples`)
  for (const [c, pct] of [...cat, ['other (top 100 only)', other]].sort((a, b) => b[1] - a[1])) {
    if (pct < 0.05) continue
    console.log(`  ${c.padEnd(34)} ${pct.toFixed(1).padStart(5)}%${ns ? `  ${(pct / 100 * ns).toFixed(0).padStart(4)} ns` : ''}`)
  }
  if (process.env.SHOW_OTHER) for (const o of others) console.log('      ' + o)
}
