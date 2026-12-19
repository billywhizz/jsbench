// internal/perf/utils for Node's lib files on lo: now() (Event's timeStamp, from AbortController.abort()) is the
// runtime's performance.now()
module.exports = { now: () => performance.now() }
