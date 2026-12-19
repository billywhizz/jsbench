// defineLazyProperties for Node's lib files on lo (Node 26 has it in C++, internalBinding('util')). A property is a
// getter that loads its module on first use, then becomes a plain value; a setter overwrites it. id is a module id
// (the value is that module's export named key) or an object of key -> module id (the value is the module itself).
// A bundle can't require() by a run-time string, so the lazily loaded modules are listed here.
// jsbench bundles only Node's Web Streams, which load nothing lazily through this; lo's lib/node-stream lists the
// node:stream modules here (listing them makes the bundler include them)
const modules = {}

function load (id) {
  const fn = modules[id]
  if (!fn) throw new Error(`jsbench webstreams: lazy module ${id} is not bundled`)
  return fn()
}

module.exports = function defineLazyProperties (target, id, keys, enumerable = true) {
  for (const key of keys) {
    let value
    let loaded = false
    Object.defineProperty(target, key, {
      __proto__: null,
      enumerable,
      configurable: true,
      get () {
        if (!loaded) {
          value = typeof id === 'string' ? load(id)[key] : load(id[key])
          loaded = true
        }
        return value
      },
      set (v) {
        Object.defineProperty(this, key, { __proto__: null, value: v, writable: true, enumerable, configurable: true })
      }
    })
  }
}
