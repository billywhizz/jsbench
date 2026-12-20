# jsbench image: lo (built from source), node (musl) and bun (musl) with the benchmarks.
# NOT YET BUILT: written in a sandbox without Docker; the lo stage follows lo's own Alpine CI job (build-linux-musl).
#
#   docker build -f docker/Dockerfile -t jsbench .
#   docker buildx build --platform linux/amd64,linux/arm64 -f docker/Dockerfile -t jsbench .
#   docker run --rm --privileged --memory=4g --cpuset-cpus=2,3 -e HOST_NAME=$(hostname) \
#     -v "$PWD/results:/jsbench/results" jsbench [chunks] [rounds] [passes]
# --privileged: raised priority (nice -20 needs CAP_SYS_NICE) and no seccomp filter on system calls; the narrower
# equivalent is --cap-add=SYS_NICE --security-opt seccomp=unconfined
#
# Build arguments: LO_REF (lo commit), MIMALLOC_REF (mimalloc tag), BUN_REF and RUST_TOOLCHAIN (bun's allocator),
# RUNTIMES (runtimes/<name>.config.js to build), AOT=0 (skip the bun AOT executables). Stages: bun-malloc (bun's
# allocator as a C library), lo-build (lo + mimalloc + the runtimes), bun-aot, final (node:26-alpine).

# ---- bun's allocator (bun_malloc) as a C library, for the +bm configurations ----
FROM alpine:3.23 AS bun-malloc
RUN apk add --no-cache git gcc musl-dev rustup
# bun's pinned nightly at BUN_REF (its rust-toolchain.toml); bun_malloc needs nightly features
ARG RUST_TOOLCHAIN=nightly-2026-11-14
RUN rustup-init -y --profile minimal --default-toolchain "$RUST_TOOLCHAIN"
ENV PATH=/root/.cargo/bin:$PATH
ARG BUN_REF=086e1593d2c1cc6bea017bb3a8760fe3983dbea3
WORKDIR /jsbench
COPY allocators/ allocators/
COPY scripts/build-bun-malloc.sh scripts/
RUN BUN_REF=$BUN_REF RUST_TOOLCHAIN=$RUST_TOOLCHAIN scripts/build-bun-malloc.sh

# ---- lo, mimalloc and the lo runtimes ----
FROM alpine:3.23 AS lo-build
# lo's docker/Dockerfile.alpine package set (its CI builds lo with these), plus git
RUN apk add --no-cache make binutils musl-dev linux-headers libstdc++-dev clang21 lld21 curl curl-dev openssl-dev \
    zlib-dev bash git
# as lo's Dockerfile.alpine: lo's Makefile and lib/build.js build for glibc unless MUSL=1 (which adds
# -D_LARGEFILE64_SOURCE, for getdents64 and the other LFS64 names, and the glibc symbol shims the V8 library needs);
# the sysroot is the image itself
ENV MUSL=1 MUSL_SYSROOT=/
ARG TARGETARCH
# mimalloc, built twice from one source with the same flags: an object linked into lo runtimes (replacing malloc for
# the whole process), and a shared library preloaded into node (MIMALLOC_SO), so lo and node get the same allocator.
# v2.2.4+: v2.2.3 doesn't compile on musl (src/prim/unix/prim.c includes <linux/prctl.h> and <sys/prctl.h>, both define
# struct prctl_mm_map). Alpine's hardened mimalloc2 package is a separate configuration (env.txt records its version).
ARG MIMALLOC_REF=v2.2.7
RUN git clone --depth 1 --branch "$MIMALLOC_REF" https://github.com/microsoft/mimalloc /mimalloc \
 && cd /mimalloc \
 && clang -O3 -DNDEBUG -DMI_MALLOC_OVERRIDE -DMI_LIBC_MUSL=1 -Iinclude -c src/static.c -o mimalloc.o \
 && clang -O3 -DNDEBUG -DMI_MALLOC_OVERRIDE -DMI_LIBC_MUSL=1 -fPIC -shared -ftls-model=local-dynamic -Iinclude \
      src/static.c -o libmimalloc.so
ARG LO_REF=5020f0d1740f0e31b96ca073730c32af1396eaa1
RUN git clone https://github.com/just-js/lo /lo && git -C /lo checkout "$LO_REF"
WORKDIR /lo
RUN ARCH=$( [ "$TARGETARCH" = arm64 ] && echo arm64 || echo x64 ) && make ARCH=$ARCH lo
COPY . /jsbench
COPY --from=bun-malloc /jsbench/bin/libbun_malloc.a /jsbench/bin/libbun_malloc.a
WORKDIR /jsbench
# webstreams: mimalloc linked in; webstreams-bm: bun_malloc linked in; webstreams-qm, webstreams-prof: the tee microtask
# experiment (experiments/tee-microtask: the bundle with one line changed, run with --entrypoint
# experiments/tee-microtask/run.sh; an unstripped runtime with V8 perf maps, for its Dockerfile.profile)
ARG RUNTIMES="webstreams webstreams-bm webstreams-qm webstreams-prof"
RUN sh experiments/tee-microtask/patch.sh
RUN LO_HOME=/lo LO_MIMALLOC_PATH=/mimalloc/mimalloc.o scripts/build-runtime.sh $RUNTIMES && rm bin/libbun_malloc.a

# ---- bun AOT executables ----
FROM oven/bun:1.5.0-alpine AS bun-aot
WORKDIR /jsbench
COPY common/ common/
COPY webstreams/ webstreams/
ARG AOT=1
# bun's --aot is experimental: a failure leaves these out, and scripts/run.sh skips them
RUN mkdir -p /out && if [ "$AOT" = 1 ]; then \
      bun compile --outfile=/out/bench-bun-aot webstreams/bench.mjs || echo "bench-bun-aot: build failed, skipped"; \
      bun compile --outfile=/out/bench-bun-aot-ts webstreams/bench.ts || echo "bench-bun-aot-ts: build failed, skipped"; \
    fi

# ---- final: node (musl), bun, lo runtimes ----
FROM node:26-alpine
# libstdc++/libgcc for bun; mimalloc2: Alpine's hardened mimalloc (a separate configuration); util-linux-misc: taskset
RUN apk add --no-cache libstdc++ libgcc mimalloc2 util-linux-misc
COPY --from=bun-aot /usr/local/bin/bun /usr/local/bin/bun
COPY --from=lo-build /mimalloc/libmimalloc.so /opt/mimalloc/libmimalloc.so
WORKDIR /jsbench
COPY . .
COPY --from=lo-build /jsbench/bin/ bin/
COPY --from=bun-aot /out/ bin/
COPY --from=bun-malloc /jsbench/bin/libbun_malloc.so bin/libbun_malloc.so
# the mount point for results (excluded from the build context by .dockerignore; scripts/run.sh also creates it)
RUN mkdir -p results
# the cores come from docker run --cpuset-cpus, so no pinning inside (CPUS empty); node+mi preloads the same mimalloc
ENV MIMALLOC_SO=/opt/mimalloc/libmimalloc.so CPUS=
ENTRYPOINT ["scripts/run.sh"]
