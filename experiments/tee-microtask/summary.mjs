// summary of an experiments/tee-microtask/run.sh log: chunks/s per pass, median (min - max), and per-pass ratios
// (passes are interleaved, so a ratio within one pass is robust to drift across passes).
//   node experiments/tee-microtask/summary.mjs <run.log>
import { readFileSync } from 'node:fs'
const passes = []
for (const line of readFileSync(process.argv[2], 'utf8').split('\n')) {
  if (line.startsWith('--- pass')) { passes.push({}); continue }
  const m = line.match(/^(.{13})tee \+ drain both +(\d+) chunks\/s/) // the label column is 13 characters wide
  if (m && passes.length) passes.at(-1)[m[1].trim()] = Number(m[2])
}
const labels = ['lo', 'lo qm', 'lo qm-v8', 'bun', 'bun-aot']
const median = a => { const s = [...a].sort((x, y) => x - y); return s[(s.length - 1) >> 1] }
console.log(`tee + drain both, chunks/s over ${passes.length} passes`)
for (const l of labels) {
  const v = passes.map(p => p[l]).filter(Boolean)
  if (v.length) console.log(`  ${l.padEnd(8)} median ${String(median(v)).padStart(9)}   (${Math.min(...v)} - ${Math.max(...v)})`)
}
console.log('per-pass ratios (median)')
for (const [a, b, what] of [['lo qm', 'lo', 'the patch, lo.nextTick'], ['lo qm-v8', 'lo', 'the patch, V8 builtin'], ['lo', 'bun', 'lo vs bun JIT'], ['lo', 'bun-aot', 'lo vs bun-aot'],
  ['lo qm-v8', 'bun-aot', 'lo qm-v8 vs bun-aot']]) {
  const r = passes.filter(p => p[a] && p[b]).map(p => p[a] / p[b])
  if (r.length) console.log(`  ${(a + ' / ' + b).padEnd(18)} ${r.map(x => x.toFixed(3)).join(' ')}   (${median(r).toFixed(3)})   ${what}`)
}
