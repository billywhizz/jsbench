// entry of the lo-webstreams-qm runtime (runtimes/webstreams-qm.config.js): runtimes/webstreams.js with the patched
// bundle (experiments/tee-microtask/webstreams-qm.js, from patch.sh) in place of webstreams/lib/webstreams.js.
//   bin/lo-webstreams-qm [chunks] [rounds] [scenario filter]             (BENCH_LABEL sets the first column)
const args = lo.args.slice(1)
if (args[0] && args[0].endsWith('entry.js')) args.shift() // run unbuilt: lo experiments/tee-microtask/entry.js ...
const [chunks, rounds, filter] = args
Promise.all([
  import('experiments/tee-microtask/webstreams-qm.js'), import('webstreams/scenarios.js'), import('common/measure.js')
]).then(([web, scenarios, m]) => scenarios.run(web.default, lo.getenv('BENCH_LABEL') || 'lo qm', m.measure, {
  chunks: Number(chunks) || 10000,
  rounds: Number(rounds) || 5,
  filter: filter ? new RegExp(filter) : null,
  gc: typeof globalThis.gc === 'function' ? globalThis.gc : () => {}
})).catch(err => { console.error(err.stack); lo.exit(1) })
