// summary of an experiments/tee-microtask/run.sh log, per scenario: each configuration's median rate over the passes
// (min - max), and per-pass ratios of each lo variant against lo, and of lo against bun (passes are interleaved, so a
// ratio within one pass is robust to drift across passes).
//   node experiments/tee-microtask/summary.mjs <run.log>
import { readFileSync } from 'node:fs'
const passes = [] // passes[i][scenario][label] = rate
let unit = {}
for (const line of readFileSync(process.argv[2], 'utf8').split('\n')) {
  if (line.startsWith('--- pass')) { passes.push({}); continue }
  // label column (13 characters), scenario name, rate, unit
  const m = line.match(/^(.{13})(.+?)\s{2,}(\d+) (chunks\/s|MiB\/s)/)
  if (!m || !passes.length) continue
  const label = m[1].trim(), scen = m[2].trim()
  ;(passes.at(-1)[scen] ??= {})[label] = Number(m[3])
  unit[scen] = m[4]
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
    if (v.length) console.log(`  ${l.padEnd(10)} ${String(median(v)).padStart(9)}   (${Math.min(...v)} - ${Math.max(...v)})`)
  }
  const pairs = [...variants.map(v => [v, 'lo']), ['lo', 'bun'], ['lo', 'bun-aot']]
  for (const [a, b] of pairs) {
    const r = passes.filter(p => p[s]?.[a] && p[s]?.[b]).map(p => p[s][a] / p[s][b])
    if (!r.length) continue
    console.log(`  ${(a + ' / ' + b).padEnd(18)} ${r.map(x => x.toFixed(3)).join(' ')}   (${median(r).toFixed(3)})`)
    if (b === 'lo') overview.push([s, a, median(r), Math.min(...r), Math.max(...r)])
  }
}
if (overview.length) {
  console.log('\nlo variants against lo, all scenarios: median of per-pass ratios (min - max)')
  for (const [s, a, m, lo, hi] of overview) console.log(`  ${a.padEnd(10)} ${s.padEnd(36)} ${m.toFixed(3)}  (${lo.toFixed(3)} - ${hi.toFixed(3)})`)
}
