// node and bun driver for webstreams/scenarios.js: the runtime's own Web Streams globals, or with
// WEBSTREAMS_IMPL=node the bundle of Node 26's Web Streams that lo runs (webstreams/lib/webstreams.js; no Response
// scenario then, since Response isn't part of Web Streams).
//
//   node --expose-gc webstreams/bench.mjs [chunks] [rounds] [scenario filter]
//   bun webstreams/bench.mjs [chunks] [rounds] [scenario filter]
//   WEBSTREAMS_IMPL=node node --expose-gc webstreams/bench.mjs ...      (label "node node26")
//   bun compile --outfile=bin/bench-bun-aot webstreams/bench.mjs
//   BENCH_LABEL=bun-aot bin/bench-bun-aot [chunks] [rounds] [scenario filter]
//
// BENCH_LABEL sets the first column. Static imports, so bun compile (= bun build --compile --aot) bundles them: an
// AOT executable contains only static imports (the WEBSTREAMS_IMPL=node bundle is a dynamic import and isn't in it).
import { measure } from '../common/measure.js'
import { run } from './scenarios.js'

const argv = process.argv.slice(2)
const impl = process.env.WEBSTREAMS_IMPL === 'node' ? 'node26' : ''
const engine = typeof Bun !== 'undefined' ? 'bun' : 'node'
const name = process.env.BENCH_LABEL || (impl ? `${engine} ${impl}` : engine)

let web = globalThis
if (impl) {
  const bundle = (await import('./lib/webstreams.js')).default
  web = { ...bundle, Response: undefined }
}

function gc () {
  if (globalThis.Bun) Bun.gc(true)
  else if (typeof globalThis.gc === 'function') globalThis.gc()
}

await run(web, name, measure, {
  chunks: Number(argv[0]) || 10000,
  rounds: Number(argv[1]) || 5,
  filter: argv[2] ? new RegExp(argv[2]) : null,
  gc
})
