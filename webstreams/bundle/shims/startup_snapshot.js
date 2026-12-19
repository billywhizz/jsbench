// internal/v8/startup_snapshot: never building a snapshot at run time
const no = () => false
module.exports = {
  namespace: { isBuildingSnapshot: no, addSerializeCallback () {}, addDeserializeCallback () {}, setDeserializeMainFunction () {} },
  isBuildingSnapshot: no,
  addAfterUserSerializeCallback () {},
  runDeserializeCallbacks () {},
  throwIfBuildingSnapshot () {}
}
