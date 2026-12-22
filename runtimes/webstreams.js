// entry of the lo-webstreams runtime (runtimes/webstreams.config.js): webstreams/scenarios.js on Node 26's Web Streams
// (webstreams/lib/webstreams.js), CPU and RSS from common/measure.js. All three are embedded in the binary.
//
//   bin/lo-webstreams [chunks] [rounds] [scenario filter]                 (BENCH_LABEL sets the first column)
//   lo runtimes/webstreams.js [chunks] [rounds] [scenario filter]       (unbuilt, from the repo root)
const args = lo.args.slice(1)
if (args[0] && args[0].endsWith('webstreams.js')) args.shift() // run unbuilt: lo runtimes/webstreams.js ...
const [chunks, rounds, filter] = args
Promise.all([
  import('webstreams/lib/webstreams.js'), import('webstreams/scenarios.js'), import('common/measure.js'),
  import('common/lo_mem.js'), import('lib/proc.js') // memory off Linux (common/measure.js use_rss): macOS footprint, else lo's mem()
]).then(([web, scenarios, m, lm, proc]) => m.use_rss(lm.footprint || proc.mem) || scenarios.run(web.default, lo.getenv('BENCH_LABEL') || 'lo', m.measure, {
  chunks: Number(chunks) || 10000,
  rounds: Number(rounds) || 5,
  filter: filter ? new RegExp(filter) : null,
  gc: typeof globalThis.gc === 'function' ? globalThis.gc : () => {}
})).catch(err => { console.error(err.stack); lo.exit(1) })
