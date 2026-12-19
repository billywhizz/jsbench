// writer.releaseLock() with ready/closed promises already settled (webstreams/README.md "Promise state")
//   node webstreams/test/ready.mjs [webstreams/lib/webstreams.js]   (no path: the runtime's own Web Streams)
const path = process.argv[2] || (globalThis.lo && lo.args[2])
const web = path ? (await import(path.startsWith('/') ? path : `${process.cwd()}/${path}`)).default : globalThis
const out = []
// 1: ready resolved at once (resolvedRecord), then release
{ const w = new web.WritableStream().getWriter(); await w.ready
  try { w.releaseLock(); await w.ready.then(() => out.push('1 ready resolved'), e => out.push(`1 ready rejected ${e.name}`)) } catch (e) { out.push(`1 throws ${e.message}`) } }
// 2: ready pending (backpressure, PromiseWithResolvers) resolved later, then release
{ let release; const w = new web.WritableStream({ write () { return new Promise(r => { release = r }) } }, { highWaterMark: 1 }).getWriter()
  const tick = () => new Promise(r => setTimeout(r, 5)); w.write(1); w.write(2); const ready = w.ready; await tick(); release(); await tick(); release(); await ready; out.push('2 ready resolved before release')
  try { w.releaseLock(); await w.ready.then(() => out.push('2 ready resolved'), e => out.push(`2 ready rejected ${e.name}`)) } catch (e) { out.push(`2 throws ${e.message}`) } }
// 3: closed resolved (close), then release
{ const w = new web.WritableStream().getWriter(); w.closed.catch(() => {}); await w.close()
  try { w.releaseLock(); await w.closed.then(() => out.push('3 closed resolved'), e => out.push(`3 closed rejected ${e.name}`)) } catch (e) { out.push(`3 throws ${e.message}`) } }
console.log(out.join(' | '))
