// entry of the lo-webstreams-qm runtime (runtimes/webstreams-qm.config.js): runtimes/webstreams.js with a patched
// bundle from patch.sh in place of webstreams/lib/webstreams.js, chosen by WEBSTREAMS_VARIANT: qm (default, tee's
// microtask via queueMicrotask) or pwr (a JavaScript PromiseWithResolvers primordial). Both are embedded.
//   [WEBSTREAMS_VARIANT=pwr] bin/lo-webstreams-qm [chunks] [rounds] [scenario filter]   (BENCH_LABEL: first column)
const args = lo.args.slice(1)
if (args[0] && args[0].endsWith('entry.js')) args.shift() // run unbuilt: lo experiments/tee-microtask/entry.js ...
const [chunks, rounds, filter] = args
const variant = lo.getenv('WEBSTREAMS_VARIANT') || 'qm'
if (variant !== 'qm' && variant !== 'pwr') throw new Error(`WEBSTREAMS_VARIANT: qm or pwr, not ${variant}`)
Promise.all([
  import(`experiments/tee-microtask/webstreams-${variant}.js`), import('webstreams/scenarios.js'), import('common/measure.js'),
  import('common/lo_mem.js'), import('lib/proc.js') // memory off Linux (common/measure.js use_rss): macOS footprint, else lo's mem()
]).then(([web, scenarios, m, lm, proc]) => m.use_rss(lm.footprint || proc.mem) || scenarios.run(web.default, lo.getenv('BENCH_LABEL') || `lo ${variant}`, m.measure, {
  chunks: Number(chunks) || 10000,
  rounds: Number(rounds) || 5,
  filter: filter ? new RegExp(filter) : null,
  gc: typeof globalThis.gc === 'function' ? globalThis.gc : () => {}
})).catch(err => { console.error(err.stack); lo.exit(1) })
