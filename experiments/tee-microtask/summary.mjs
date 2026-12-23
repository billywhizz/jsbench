// summary of an experiments/tee-microtask/run.sh log, per scenario: each configuration's median rate over the passes
// (min - max), and per-pass ratios of each lo variant against lo, and of lo against bun (passes are interleaved, so a
// ratio within one pass is robust to drift across passes).
//   node experiments/tee-microtask/summary.mjs <run.log>
import { readFileSync } from 'node:fs'
// every label run.sh (and the harness) prints, longest first, so "lo pwr" isn't read as "lo" and "node+mi node26"
// (which overflows the 13-character label column) isn't cut short
const LABELS = ['node+mi node26 t1', 'node node26 t1', 'node+mi node26', 'node+bm node26', 'node node26', 'bun node26', 'lo qm-v8', 'lo pwr', 'lo v8p',
  'lo qm', 'lo+bm', 'lo+mi', 'bun-aot', 'bun-ts', 'bun m1', 'node+mi', 'node+bm', 'node', 'bun', 'lo']
const passes = [] // passes[i][scenario][label] = rate
const unit = {}
for (const line of readFileSync(process.argv[2], 'utf8').split('\n')) {
  if (line.startsWith('--- pass')) { passes.push({}); continue }
  const label = LABELS.find(l => line.startsWith(l + ' '))
  if (!label || !passes.length) continue
  const m = line.slice(label.length).match(/^\s+(.+?)\s{2,}(\d+) (chunks\/s|MiB\/s)/)
  if (!m) continue
  ;(passes.at(-1)[m[1].trim()] ??= {})[label] = Number(m[2])
  unit[m[1].trim()] = m[3]
}
const median = a => { const s = [...a].sort((x, y) => x - y); return s[(s.length - 1) >> 1] }
const scenarios = [...new Set(passes.flatMap(p => Object.keys(p)))]
const labels = [...new Set(passes.flatMap(p => Object.values(p).flatMap(o => Object.keys(o))))]
const variants = labels.filter(l => l.startsWith('lo ') && l !== 'lo')
console.log(`${passes.length} passes; medians (min - max); per-pass ratios with their median in brackets`)
const overview = []
for (const s of scenarios) {
  console.log(`\n${s} (${unit[s]})`)
  for (const l of labels) {
    const v = passes.map(p => p[s]?.[l]).filter(Boolean)
    if (v.length) console.log(`  ${l.padEnd(15)} ${String(median(v)).padStart(9)}   (${Math.min(...v)} - ${Math.max(...v)})`)
  }
  // allocator pairs on the macOS native run: each runtime on mimalloc against itself on the system malloc
  const pairs = [...variants.map(v => [v, 'lo']), ['lo+mi', 'lo'], ['node+mi node26', 'node node26'],
    ['bun m1', 'bun'], ['bun m1', 'bun-aot'], ['node node26 t1', 'node node26'], ['node+mi node26 t1', 'node+mi node26'], ['lo', 'bun m1'], ['lo+mi', 'bun-aot'],
    ['lo', 'node+mi node26'], ['lo', 'node node26'], ['lo', 'bun'], ['lo', 'bun-aot']]
  for (const [a, b] of pairs) {
    const r = passes.filter(p => p[s]?.[a] && p[s]?.[b]).map(p => p[s][a] / p[s][b])
    if (!r.length) continue
    console.log(`  ${(a + ' / ' + b).padEnd(24)} ${r.map(x => x.toFixed(3)).join(' ')}   (${median(r).toFixed(3)})`)
    if (b === 'lo' || (a === 'node+mi node26' && b === 'node node26') || (a === 'bun m1' && b === 'bun') ||
      (a.endsWith(' t1') && b === a.slice(0, -3))) overview.push([s, a, median(r), Math.min(...r), Math.max(...r)])
  }
}
if (overview.length) {
  console.log('\nvariants against their base (lo; node node26 for node+mi node26; bun for bun m1; node26 for its t1), all scenarios: median of per-pass ratios (min - max)')
  for (const [s, a, m, lo, hi] of overview) console.log(`  ${a.padEnd(15)} ${s.padEnd(36)} ${m.toFixed(3)}  (${lo.toFixed(3)} - ${hi.toFixed(3)})`)
}
