#!/bin/sh
# writes two variants of webstreams/lib/webstreams.js (both gitignored), each with one change:
#   webstreams-pwr.js  the primordial PromiseWithResolvers as JavaScript (new Promise with an executor) instead of V8's
#                      Promise.withResolvers builtin, which calls into C++ on every call to bump a use counter
#                      (Torque @incrementUseCounter). Overridden in the primordials_web shim, next to PromiseResolve/Reject.
#   webstreams-qm.js   see below.
# webstreams-qm.js: one change, in
# readableStreamDefaultTee's chunk steps (the spec's "queue a microtask"):
#   PromisePrototypeThen(kResolvedPromise, forwardChunk)  ->  queueMicrotask(forwardChunk)
# The byte-stream tee (readableByteStreamTee) and everything else stay as they are. On lo the bundle's task_queues shim
# maps queueMicrotask to lo.nextTick (V8 EnqueueMicrotask). sh + sed, not node: the Docker lo-build stage has no node.
set -e
cd "$(dirname "$0")/../.."
src=webstreams/lib/webstreams.js
out=experiments/tee-microtask/webstreams-qm.js
sed '/function readableStreamDefaultTee(/,/function readableByteStreamTee(/ s/PromisePrototypeThen(kResolvedPromise, forwardChunk);/queueMicrotask(forwardChunk);/' "$src" > "$out"
before=$(grep -c 'PromisePrototypeThen(kResolvedPromise, forwardChunk);' "$src")
after=$(grep -c 'PromisePrototypeThen(kResolvedPromise, forwardChunk);' "$out")
changed=$(grep -c 'queueMicrotask(forwardChunk);' "$out")
if [ "$changed" != 1 ] || [ "$after" != $((before - 1)) ]; then
  echo "patch.sh: expected exactly one change in readableStreamDefaultTee (changed=$changed, before=$before, after=$after)" >&2
  exit 1
fi
echo "patch.sh: wrote $out (line $(grep -n 'queueMicrotask(forwardChunk);' "$out" | cut -d: -f1))"

# webstreams-pwr.js: one line added after the PromiseReject override in the primordials_web shim
out=experiments/tee-microtask/webstreams-pwr.js
anchor='  descriptors.PromiseReject = { value: PromiseReject, enumerable: true };'
pwr='  descriptors.PromiseWithResolvers = { value: function PromiseWithResolvers() { let resolve, reject; const promise = new Promise((res, rej) => { resolve = res; reject = rej; }); return { promise, resolve, reject }; }, enumerable: true };'
anchors=$(grep -cxF "$anchor" "$src")
awk -v a="$anchor" -v l="$pwr" '{ print } $0 == a { print l }' "$src" > "$out"
added=$(grep -c 'descriptors.PromiseWithResolvers = ' "$out")
if [ "$anchors" != 1 ] || [ "$added" != 1 ]; then
  echo "patch.sh: expected one PromiseReject override to patch after (anchors=$anchors, added=$added)" >&2
  exit 1
fi
echo "patch.sh: wrote $out (line $(grep -n 'descriptors.PromiseWithResolvers = ' "$out" | cut -d: -f1))"
