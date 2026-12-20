# profiling image for the tee microtask experiment: the main jsbench image plus perf and bun's symbol-carrying build of
# the same bun release (bun-linux-<arch>-musl-profile.zip from the GitHub release; the release binary is stripped).
# Build the main image first (it builds bin/lo-webstreams-prof), then this one:
#   docker build -f docker/Dockerfile -t jsbench .
#   docker build -f experiments/tee-microtask/Dockerfile.profile -t jsbench-profile .
#   docker run --rm --privileged --memory=4g --cpuset-cpus=2,3 -e HOST_NAME=$(hostname) \
#     -v "$PWD/results:/jsbench/results" jsbench-profile [chunks] [rounds]
# --privileged also lets perf open its events (perf_event_paranoid doesn't apply with CAP_PERFMON/CAP_SYS_ADMIN).
ARG BASE=jsbench
FROM ${BASE}
RUN apk add --no-cache perf
ARG BUN_VERSION=1.5.0
RUN arch=$(uname -m | sed 's/x86_64/x64/') \
 && wget -q -O /tmp/bun-profile.zip \
      "https://github.com/oven-sh/bun/releases/download/bun-v${BUN_VERSION}/bun-linux-${arch}-musl-profile.zip" \
 && mkdir -p /tmp/bun-profile /opt/bun-profile \
 && unzip -q /tmp/bun-profile.zip -d /tmp/bun-profile \
 && mv /tmp/bun-profile/*/bun-profile /opt/bun-profile/bun-profile \
 && rm -rf /tmp/bun-profile /tmp/bun-profile.zip \
 && /opt/bun-profile/bun-profile --revision && perf --version
ENTRYPOINT ["experiments/tee-microtask/profile.sh"]
