// score a scripts/run.sh log: a description, a summary computed from the log, then three tables, each configuration as a percentage of the best in each row
// (best = 100), in ANSI colour (best bright green, 90-99 green, 50-89 yellow, under 50 bright red):
//   1. peak throughput: each configuration's best pass (--median: the median pass), plus RSS (lower is better: 100 =
//      least memory; per configuration the lowest pass of each scenario, then the median over the group of rows)
//   2. peak throughput per CPU core: each pass's rate / ((usr + sys) / 100), best pass (--median: the median pass). CPU is measured over all
//      timed rounds of a scenario (getrusage, common/measure.js; logs from lo's old lib/bench.js used 10 ms ticks).
//   3. consistency: each configuration's lowest score in tables 1 and 2, and where
//
//   node scripts/score.mjs [run.log] [--median]      (default: the newest results/*/*/run.log)
//
// --median scores each configuration by its median pass instead of its best, in tables 1 and 2: one unusually fast
// pass then doesn't set the 100. Each configuration's median is taken on its own, so a score is the ratio of two
// medians, not the median of per-pass ratios that experiments/tee-microtask/summary.mjs prints.
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const args = process.argv.slice(2)
const median_mode = args.includes('--median')
function newest_log () {
  const root = new URL('../results/', import.meta.url).pathname
  const logs = []
  for (const host of existsSync(root) ? readdirSync(root) : []) {
    for (const run of readdirSync(join(root, host))) {
      const file = join(root, host, run, 'run.log')
      if (existsSync(file)) logs.push([run, file])
    }
  }
  logs.sort((a, b) => a[0] < b[0] ? -1 : 1)
  if (!logs.length) throw new Error('no results/*/*/run.log: pass a log')
  return logs[logs.length - 1][1]
}
const log = args.find(a => !a.startsWith('--')) || newest_log()

// [name in the log, column label]
// every configuration scripts/run.sh knows; the tables show only those present in the log
let CFGS = [
  ['lo', 'lo'], ['lo+bm', 'lo+bm'], ['lo+mi', 'lo+mi'], ['lo pwr', 'lo pwr'], ['lo v8p', 'lo v8p'],
  ['node', 'node'], ['node+mi', 'node+mi'], ['node+bm', 'node+bm'],
  ['node+mi node26', 'node26'], ['node node26', 'n26-sys'], ['node+mi node26 t1', 'node26-t1'], ['node node26 t1', 'n26-t1'], ['node+bm node26', 'n26+bm'],
  ['bun', 'bun'], ['bun m1', 'bun m1'], ['bun-aot', 'bun-aot'], ['bun-ts', 'bun-ts'], ['bun node26', 'bun26']
]
const SCEN = [
  ['read() loop', 'read() loop'],
  ['for await', 'for await'],
  ['pipeTo (writable HWM 1)', 'pipeTo, HWM 1'],
  ['pipeTo (writable HWM 16)', 'pipeTo, HWM 16'],
  ['pipeThrough identity', 'pipeThrough'],
  ['tee + drain both', 'tee + drain both'],
  ['bytes: default reader', 'bytes: default'],
  ['bytes: BYOB reader', 'bytes: BYOB'],
  ['Response(stream).arrayBuffer() 32M', 'Response 32M'],
  ['read() loop, fresh', 'fresh: read()'],
  ['pipeTo, fresh', 'fresh: pipeTo'],
  ['pipeThrough identity, fresh', 'fresh: pipeThrough']
]
const RSS_GROUPS = [
  ['RSS: shared rows', SCEN.slice(0, 6).map(s => s[0])],
  ['RSS: bytes, fresh', [6, 7, 9, 10, 11].map(i => SCEN[i][0])]
]

// runs[scenario][config] = [{ rate, cores, rss } per pass]; longest names first so "node+mi node26" isn't "node"
const runs = {}
const by_len = (a, b) => b.length - a.length
const cfg_names = CFGS.map(c => c[0]).sort(by_len)
const scen_names = SCEN.map(s => s[0]).sort(by_len)
let passes = 0
for (const line of readFileSync(log, 'utf8').split('\n')) {
  if (line.startsWith('--- pass')) passes++
  const cfg = cfg_names.find(c => line.startsWith(c + ' '))
  if (!cfg) continue
  const rest = line.slice(cfg.length).trim()
  const sc = scen_names.find(s => rest.startsWith(s + ' '))
  if (!sc) continue
  const m = rest.slice(sc.length).match(/^\s+(\d+)\s+(?:chunks|MiB)\/s.*usr\s+(\d+)% sys\s+(\d+)%.*rss\s+([\d.]+) MiB/)
  if (!m) continue
  ;((runs[sc] ??= {})[cfg] ??= []).push({
    rate: Number(m[1]), cores: (Number(m[2]) + Number(m[3])) / 100, rss: Number(m[4])
  })
}

// everything after the summary is buffered, so the summary (computed from the same numbers) can print first
const body = []
const emit = (line = '') => body.push(line)
// only the configurations that have results in this log
const present = new Set(Object.values(runs).flatMap(r => Object.keys(r)))
CFGS = CFGS.filter(([c]) => present.has(c))

// no benchmark lines (every configuration failed or was skipped): say so, with the log's other lines, instead of
// printing empty tables
if (!Object.keys(runs).length) {
  const other = readFileSync(log, 'utf8').split('\n').filter(l => l && !l.startsWith('--- pass')).slice(0, 12)
  console.error(`no benchmark results in ${log}; its first lines:`)
  for (const l of other) console.error(`  ${l}`)
  process.exit(1)
}

const median = a => { const s = [...a].sort((x, y) => x - y); return s[s.length >> 1] }

const RESET = '\x1b[0m'
const BOLD = '\x1b[1m'
const DIM = '\x1b[2m'
const TITLE = '\x1b[1;36m'
const RULE = '\x1b[36m'
// the winner's name in the best column, by runtime family (clear of the score colours)
const FAMILY = { lo: '\x1b[1;95m', node: '\x1b[1;94m', bun: '\x1b[1;38;5;214m' }
const family_colour = label => label.startsWith('lo') ? FAMILY.lo : label.startsWith('bun') ? FAMILY.bun : FAMILY.node
function colour (score, is_best) {
  if (is_best) return '\x1b[1;92m'
  if (score >= 90) return '\x1b[32m'
  if (score >= 50) return '\x1b[33m'
  return '\x1b[91m'
}

const NAME_W = Math.max(...SCEN.map(s => s[1].length), ...RSS_GROUPS.map(g => g[0].length)) + 1
const COL_W = Math.max(...CFGS.map(c => c[1].length)) + 1
const WIDTH = NAME_W + COL_W * CFGS.length + 3 + 18

function title (text, sub) {
  emit(`${RULE}${'━'.repeat(WIDTH)}${RESET}`)
  emit(`${TITLE}${text}${RESET}`)
  if (sub) emit(`${DIM}${sub}${RESET}`)
  emit(`${RULE}${'─'.repeat(WIDTH)}${RESET}`)
}
const header = () => emit(BOLD + ''.padEnd(NAME_W) + CFGS.map(c => c[1].padStart(COL_W)).join('') + '   best' + RESET)

const is_bytes = sc => sc.includes('fresh') || sc.startsWith('Response')
const UNIT = '\x1b[33m'
const unit = u => `${UNIT}${u}${RESET}`
const fmt_rate = (v, sc) => is_bytes(sc)
  ? `${Math.round(v).toLocaleString('en')} ${unit('MiB/s')}`
  : v >= 1e6 ? `${(v / 1e6).toFixed(2)} ${unit('M/s')}` : `${Math.round(v / 1e3)} ${unit('k/s')}`

// one row: values per config (null = not run), returns the scores per config (null = not run)
function row (label, values, higher_better, best_text) {
  const present = values.filter(v => v !== null)
  if (!present.length) return null
  const best = higher_better ? Math.max(...present) : Math.min(...present)
  const scores = values.map(v => v === null ? null : Math.round(higher_better ? v / best * 100 : best / v * 100))
  const cells = values.map((v, i) => v === null
    ? DIM + 'n/a'.padStart(COL_W) + RESET
    : colour(scores[i], v === best) + String(scores[i]).padStart(COL_W) + RESET)
  const winner = CFGS[values.indexOf(best)][1]
  emit(`${label.padEnd(NAME_W)}${cells.join('')}   ${family_colour(winner)}${winner}${RESET} ${best_text(best)}`)
  return scores
}

// picked[table][scenario] = value per config (null = not run)
const picked = {}
// scores[table][config] = [{ score, scenario }]
const lowest = { throughput: {}, per_core: {} }
function score_table (key, value_of) {
  const rows = [] // per scenario shown: { scores (rounded, as printed), ratios (value / best, unrounded) } per config
  for (const [sc, label] of SCEN) {
    const values = CFGS.map(([c]) => {
      const r = runs[sc]?.[c]
      if (!r) return null
      const v = r.map(value_of).filter(x => x !== null)
      if (!v.length) return null
      return median_mode ? median(v) : Math.max(...v)
    })
    ;(picked[key] ??= {})[sc] = values
    const scores = row(label, values, true, v => fmt_rate(v, sc))
    if (!scores) continue
    const best = Math.max(...values.filter(v => v !== null))
    rows.push({ scores, ratios: values.map(v => v === null ? null : v / best) })
    scores.forEach((s, i) => { if (s !== null) (lowest[key][CFGS[i][0]] ??= []).push({ score: s, scenario: label }) })
  }
  totals(rows)
}

// per config, over the scenarios every config in the table ran (so they compare: a scenario only some runtimes have,
// like Response on an older log, is left out): the total of the printed scores, and the geometric mean of the
// unrounded ratios to each row's best, as a percentage. The geometric mean is the usual average for ratios: a 2x win
// and a 2x loss cancel, and no single row's scale dominates.
function totals (rows) {
  const common = rows.filter(r => r.scores.every(s => s !== null))
  if (!common.length) return
  const sums = CFGS.map((_, i) => common.reduce((a, r) => a + r.scores[i], 0))
  const skipped = rows.length - common.length
  emit(DIM + ''.padEnd(NAME_W) + '─'.repeat(COL_W * CFGS.length) + RESET)
  emit(`total`.padEnd(NAME_W) + sums.map(s => BOLD + String(s).padStart(COL_W) + RESET).join('') +
    `   ${DIM}${common.length} scenarios${skipped ? ` (${skipped} not run by every configuration left out)` : ''}${RESET}`)
  const geo = CFGS.map((_, i) => Math.exp(common.reduce((a, r) => a + Math.log(r.ratios[i]), 0) / common.length) * 100)
  const top = Math.max(...geo)
  emit(`geomean`.padEnd(NAME_W) + geo.map(g => colour(Math.round(g), g === top) + g.toFixed(1).padStart(COL_W) + RESET).join('') +
    `   ${DIM}geometric mean of % of best${RESET}`)
}

const pick = median_mode ? 'median' : 'best'
const legend = 'node: musl malloc · +mi: mimalloc preloaded · +bm: bun\'s allocator (bun_malloc), linked or preloaded\n' +
  'node26, n26+bm, bun26: node+mi, node+bm and bun running lo\'s bundle of Node 26\'s Web Streams\n' +
  'n26-sys: node running that bundle on the system allocator (macOS native runs; there lo is on it too, lo+mi and\n' +
  'node26 have mimalloc inserted with DYLD_INSERT_LIBRARIES) · lo pwr, lo v8p: ' +
  'experiments/tee-microtask variants · bun m1: one GC marker (BUN_JSC_numberOfGCMarkers=1) · ' +
  'n26-t1, node26-t1: one V8 worker thread (--v8-pool-size=1)'

title(`Web Streams: ${median_mode ? 'median' : 'peak'} throughput, % of the fastest in each scenario`,
  `${pick} of ${passes} passes; chunks/s (64 KiB chunks) or MiB/s; RSS rows: lower is better, 100 = least memory`)
header()
score_table('throughput', r => r.rate)
const rss_values = {}
for (const [label, scs] of RSS_GROUPS) {
  const values = CFGS.map(([c]) => scs.every(s => runs[s]?.[c]) ? median(scs.map(s => Math.min(...runs[s][c].map(r => r.rss)))) : null)
  rss_values[label] = values
  row(label, values, false, v => `${v} ${unit('MiB')}`)
}

emit()
title(`Web Streams: ${median_mode ? 'median' : 'peak'} throughput per CPU core, % of the most efficient in each scenario`,
  `${pick} of ${passes} passes; rate / (usr + sys) in cores; CPU from getrusage over the timed rounds`)
header()
score_table('per_core', r => r.cores > 0 ? r.rate / r.cores : null)

emit()
title('Web Streams: consistency, each configuration\'s weakest scenario',
  'the lowest score in each table above: higher means no scenario where the runtime falls behind')
// the throughput scores end where the lo column ends in the tables above (NAME_W + COL_W); each cell is a 3-wide
// score, a space and the scenario, and the headers are right-aligned to their scores like the column headers above
const LABEL_W = NAME_W + COL_W - 3
const CELL_W = 4 + NAME_W
emit(BOLD + 'throughput'.padStart(NAME_W + COL_W) + 'per core'.padStart(CELL_W) + RESET)
const worst = list => list.reduce((a, b) => b.score < a.score ? b : a)
for (const [c, label] of CFGS) {
  const cells = ['throughput', 'per_core'].map(k => {
    const l = lowest[k][c]
    if (!l) return DIM + 'n/a'.padStart(3) + RESET + ''.padEnd(CELL_W - 3)
    const w = worst(l)
    return colour(w.score, false) + String(w.score).padStart(3) + RESET + ' ' + w.scenario.padEnd(NAME_W)
  })
  emit(label.padEnd(LABEL_W) + cells.join(''))
}

emit()
for (const line of legend.split('\n')) emit(`${DIM}${line}${RESET}`)
emit(`best column: ${FAMILY.lo}lo${RESET}  ${FAMILY.node}node${RESET}  ${FAMILY.bun}bun${RESET}`)
emit(`\x1b[1;92mbest${RESET}  \x1b[32m90-99${RESET}  \x1b[33m50-89${RESET}  \x1b[91m<50${RESET}`)

// ---- description and summary, printed first ----
const W = WIDTH
const idx = name => CFGS.findIndex(c => c[0] === name)
const lbl = name => { const i = idx(name); const l = i >= 0 ? CFGS[i][1] : name; return `${family_colour(l)}${l}${RESET}` }
const geo = a => Math.exp(a.reduce((x, y) => x + Math.log(y), 0) / a.length)
const x = r => `${BOLD}${r.toFixed(r < 10 ? 1 : 0)}x${RESET}`
const SHARED = SCEN.slice(0, 6).map(s => s[0])
const ALLOC = [6, 9, 10, 11].map(i => SCEN[i][0]) // bytes: default (a new buffer per chunk) and the fresh rows

// ratio a/b per scenario where both ran, for a table
function ratios (key, a, b, scs) {
  const out = []
  for (const sc of scs) {
    const v = picked[key]?.[sc]
    if (!v) continue
    const va = v[idx(a)]
    const vb = v[idx(b)]
    if (va && vb) out.push(va / vb)
  }
  return out
}
function wins (key) {
  const count = {}
  for (const values of Object.values(picked[key] || {})) {
    const best = Math.max(...values.filter(v => v !== null))
    values.forEach((v, i) => { if (v !== null && Math.round(v / best * 100) === 100) count[CFGS[i][1]] = (count[CFGS[i][1]] || 0) + 1 })
  }
  return Object.entries(count).sort((p, q) => q[1] - p[1]).map(([l, n]) => `${family_colour(l)}${l}${RESET} ${n}`).join(', ')
}
// word wrap to the table width, measuring without ANSI codes; continuation lines get `indent`
const visible = t => t.replace(/\x1b\[[0-9;]*m/g, '').length
function wrap (text, first = '', indent = '') {
  const lines = []
  let line = first
  let empty = true // nothing but the prefix on this line yet
  for (const word of text.split(' ')) {
    if (!empty && visible(line) + 1 + visible(word) > W) {
      lines.push(line)
      line = indent + word
    } else {
      line += (empty && !first ? '' : ' ') + word
    }
    empty = false
  }
  lines.push(line)
  for (const l of lines) console.log(l)
}
const bullet = text => wrap(text, `  ${RULE}•${RESET}`, '    ')

console.log(`${RULE}${'━'.repeat(W)}${RESET}`)
console.log(`${TITLE}Web Streams: runtime and engine overhead in lo, node and bun${RESET}`)
console.log(`${RULE}${'─'.repeat(W)}${RESET}`)
wrap('The same standard-API scenarios (webstreams/scenarios.js, after bun\'s webstreams-throughput benchmark) on ' +
  'every runtime, 64 KiB chunks: reads, async iteration, pipeTo / pipeThrough, tee, byte streams with default and ' +
  'BYOB readers. "Shared" rows enqueue one buffer over and over (stream machinery only); "fresh" rows allocate a new ' +
  'one per chunk. lo and node run Node 26\'s JavaScript implementation (lo: bundled as webstreams/lib/webstreams.js; ' +
  'node26/bun26: node and bun running that bundle); bun runs its native C++ one. Throughput is the key metric ' +
  '(runtime overhead); RSS is secondary.')
console.log()
console.log(`${BOLD}Summary${RESET} ${DIM}(computed from this log)${RESET}`)
bullet(`best (or tied) in each scenario, throughput: ${wins('throughput')}`)
bullet(`best (or tied) per CPU core: ${wins('per_core')}`)
const js_vs_native = ratios('throughput', 'bun node26', 'bun', ['pipeTo (writable HWM 1)', 'pipeTo (writable HWM 16)', 'for await'])
const v8_vs_native = ratios('throughput', 'node+mi node26', 'bun', ['pipeTo (writable HWM 1)', 'pipeTo (writable HWM 16)', 'for await'])
if (js_vs_native.length) {
  bullet(`JavaScript vs native on per-chunk callbacks (pipeTo, for await): Node's JS on bun's own engine is ` +
    `${x(geo(js_vs_native))} bun's native code` +
    (v8_vs_native.length ? `; on V8 (${lbl('node+mi node26')}) ${x(geo(v8_vs_native))}` : ''))
}
const native_lead = ratios('throughput', 'bun', 'bun node26', ['read() loop', 'tee + drain both', 'bytes: BYOB reader'])
if (native_lead.length) {
  bullet(`where the engine can stay native (read loop, tee, BYOB) ${lbl('bun')}'s native code is ` +
    `${x(geo(native_lead))} Node's JS on the same engine`)
}
const same_shared = ratios('throughput', 'lo', 'node+mi node26', SHARED)
const same_alloc = ratios('throughput', 'lo', 'node+mi node26', ALLOC)
if (same_shared.length && same_alloc.length) {
  bullet(`same JS on V8, ${lbl('lo')} vs ${lbl('node+mi node26')}: ${x(geo(same_shared))} on the stream machinery ` +
    `(shared rows), ${x(geo(same_alloc))} where every chunk allocates`)
}
const bm_trio = ['lo+bm', 'node+bm node26', 'bun node26'].every(c => idx(c) >= 0)
if (bm_trio) {
  const lo_n = ratios('throughput', 'lo+bm', 'node+bm node26', SHARED.concat(ALLOC))
  const lo_b = ratios('throughput', 'lo+bm', 'bun node26', SHARED.concat(ALLOC))
  bullet(`same JS and the same allocator (bun_malloc) on all three: ${lbl('lo+bm')} is ${x(geo(lo_n))} ` +
    `${lbl('node+bm node26')} and ${x(geo(lo_b))} ${lbl('bun node26')} (all shared and allocating rows)`)
}
const weakest = CFGS.map(([c, l]) => [l, lowest.per_core[c] ? Math.min(...lowest.per_core[c].map(e => e.score)) : null])
  .filter(e => e[1] !== null).sort((p, q) => q[1] - p[1])
bullet(`weakest scenario per core (higher = more consistent): ` +
  weakest.map(([l, sc]) => `${family_colour(l)}${l}${RESET} ${colour(sc, false)}${sc}${RESET}`).join(', '))
const mem = rss_values['RSS: bytes, fresh']
if (mem && mem.some(v => v !== null)) {
  const present = mem.filter(v => v !== null)
  const others = ['lo', 'lo+bm', 'node+mi'].filter(c => idx(c) >= 0 && mem[idx(c)] !== null)
    .map(c => `${lbl(c)} ${mem[idx(c)]} MiB`).join(', ')
  bullet(`least memory: ${lbl(CFGS[mem.indexOf(Math.min(...present))][0])} (${Math.min(...present)} MiB on the ` +
    `allocating rows${others ? `; ${others}` : ''})`)
}
console.log()
for (const line of body) console.log(line)
