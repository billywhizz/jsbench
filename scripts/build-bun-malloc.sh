#!/bin/sh
# build bun's allocator, bun_malloc (bun 1.5's own allocator in Rust, oven-sh/bun src/malloc), as a C library for the
# "+bm" configurations: bin/libbun_malloc.a (linked into lo-webstreams-bm) and bin/libbun_malloc.so (preloaded into
# node). With every runtime on bun's allocator, allocator differences are out of the comparison.
#
#   scripts/build-bun-malloc.sh
#
# BUN_REF: the bun commit (default bun 1.5.0); BUN_REPO: where to fetch it (default GitHub over https); RUST_TOOLCHAIN:
# bun's pinned nightly at that commit (its rust-toolchain.toml; the script warns if they differ); CARGO_FLAGS: extra
# cargo flags (e.g. --offline). Only src/malloc, src/global_allocator and rust-toolchain.toml are fetched, into
# .build/bun-<ref>/; the wrapper crate (allocators/bun_malloc/: Cargo.toml and lib.rs) is assembled in .build/bun-malloc/
# with bun's src/malloc and its src/global_allocator/c_library.rs, both unchanged.
set -e
cd "$(dirname "$0")/.."
BUN_REF=${BUN_REF:-086e1593d2c1cc6bea017bb3a8760fe3983dbea3}
BUN_REPO=${BUN_REPO:-https://github.com/oven-sh/bun.git}
RUST_TOOLCHAIN=${RUST_TOOLCHAIN:-nightly-2026-11-14}
SRC=.build/bun-$BUN_REF
WORK=.build/bun-malloc

if [ ! -d "$SRC/src/malloc" ]; then
  echo "--- fetching bun $BUN_REF (src/malloc, src/global_allocator)"
  rm -rf "$SRC"
  git init -q "$SRC"
  git -C "$SRC" remote add origin "$BUN_REPO"
  git -C "$SRC" fetch -q --depth 1 --filter=blob:none origin "$BUN_REF"
  git -C "$SRC" sparse-checkout set --no-cone /rust-toolchain.toml /src/malloc/ /src/global_allocator/
  git -C "$SRC" checkout -q FETCH_HEAD
fi
pinned=$(sed -n 's/^channel = "\(.*\)"/\1/p' "$SRC/rust-toolchain.toml")
[ "$pinned" = "$RUST_TOOLCHAIN" ] || echo "# warning: bun $BUN_REF pins $pinned, building with $RUST_TOOLCHAIN" >&2

echo "--- assembling $WORK"
rm -rf "$WORK/src" "$WORK/bun_malloc"
mkdir -p "$WORK/src"
cp allocators/bun_malloc/Cargo.toml "$WORK/Cargo.toml"
cp allocators/bun_malloc/src/lib.rs "$WORK/src/lib.rs"
cp "$SRC/src/global_allocator/c_library.rs" "$WORK/src/c_library.rs"
cp -r "$SRC/src/malloc" "$WORK/bun_malloc"

echo "--- cargo build ($RUST_TOOLCHAIN)"
# RUSTUP_TOOLCHAIN overrides any rust-toolchain.toml (bun's included); -crt-static: musl targets build a cdylib only
# without a static C runtime
(cd "$WORK" && RUSTUP_TOOLCHAIN=$RUST_TOOLCHAIN RUSTFLAGS="-C target-feature=-crt-static" cargo build --release $CARGO_FLAGS)
mkdir -p bin
cp "$WORK/target/release/libbun_malloc_c.a" bin/libbun_malloc.a
cp "$WORK/target/release/libbun_malloc_c.so" bin/libbun_malloc.so
echo "--- bin/libbun_malloc.a bin/libbun_malloc.so (bun $BUN_REF)"
