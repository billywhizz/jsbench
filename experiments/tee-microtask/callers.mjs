// who calls a hot function: reads `perf script -F comm,tid,ip,sym` (with call graphs) on stdin and, for every sample
// whose top frame matches <pattern>, counts the first frame below it that doesn't match (the caller), and the two
// frames below that (a short chain).
//   perf script -i perf.data -F comm,tid,ip,sym | node callers.mjs '<regex>' [title]
// Percentages: of the matching samples, and of all samples in the profile.
import { createInterface } from 'node:readline'
const [pattern, title] = process.argv.slice(2)
if (!pattern) { console.error('usage: perf script ... | node callers.mjs <regex> [title]'); process.exit(1) }
const re = new RegExp(pattern)
const callers = new Map(), chains = new Map()
let total = 0, matched = 0, frames = []
const clean = f => f.replace(/^\s*[0-9a-f]+\s+/, '').replace(/\+0x[0-9a-f]+$/, '').replace(/\s+\(.*\)$/, '').slice(0, 110)
function flush () {
  if (!frames.length) return
  total++
  if (re.test(frames[0])) {
    matched++
    const i = frames.findIndex(f => !re.test(f))
    const caller = i < 0 ? '(no caller in the stack)' : frames[i]
    callers.set(caller, (callers.get(caller) || 0) + 1)
    if (i >= 0) {
      const chain = frames.slice(i, i + 3).join('  <-  ')
      chains.set(chain, (chains.get(chain) || 0) + 1)
    }
  }
  frames = []
}
const rl = createInterface({ input: process.stdin })
rl.on('line', line => {
  if (line.startsWith('\t') || /^\s+[0-9a-f]+\s/.test(line)) frames.push(clean(line))
  else flush() // a header line or a blank line ends the previous sample
})
rl.on('close', () => {
  flush()
  const pct = (n, of) => (100 * n / of).toFixed(1).padStart(5) + '%'
  console.log(`${title || pattern}: ${matched} of ${total} samples (${pct(matched, total)})`)
  console.log('  immediate callers (% of these samples, % of all):')
  for (const [c, n] of [...callers].sort((a, b) => b[1] - a[1]).slice(0, 15)) console.log(`    ${pct(n, matched)} ${pct(n, total)}  ${c}`)
  console.log('  caller chains (caller <- its caller <- ...):')
  for (const [c, n] of [...chains].sort((a, b) => b[1] - a[1]).slice(0, 10)) console.log(`    ${pct(n, matched)}  ${c}`)
})
