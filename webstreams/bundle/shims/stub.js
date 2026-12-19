// a Node module lo doesn't provide: every member (at any depth) is a stub that throws when called, so destructuring
// at load time works and only real use fails, naming the module and member path
function make (path) {
  const fail = function () { throw new Error(`jsbench webstreams: ${path} is not available`) }
  return new Proxy(fail, {
    get (target, key) {
      if (key === '__esModule' || key === 'then' || typeof key === 'symbol') return undefined
      if (key === 'prototype') return {}
      return make(`${path}.${key}`)
    },
    construct () { throw new Error(`jsbench webstreams: new ${path} is not available`) }
  })
}
module.exports = make
