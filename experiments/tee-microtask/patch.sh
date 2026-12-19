#!/bin/sh
# writes experiments/tee-microtask/webstreams-qm.js (gitignored): webstreams/lib/webstreams.js with one change, in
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
