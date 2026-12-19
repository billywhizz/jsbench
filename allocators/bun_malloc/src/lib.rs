//! bun 1.5.0's allocator, `bun_malloc`, as the `malloc` of any program: the C functions (`malloc`, `free`,
//! `operator new` ...) come from bun's own `src/global_allocator/c_library.rs`, copied unchanged; what bun's
//! `src/global_allocator/lib.rs` adds around it is reproduced here, except the allocator shim symbol (rustc generates
//! it for a staticlib or cdylib) and `Bun__outOfMemory` (bun's crash handler: here `abort`).

use core::ffi::c_void;

#[cfg(target_os = "linux")]
mod c_library;

#[global_allocator]
static ALLOC: bun_malloc::Global = bun_malloc::Global;

/// Without exceptions, `operator new` cannot throw (bun calls its crash handler; here the process aborts).
#[inline]
fn or_crash(block: *mut c_void) -> *mut c_void {
    if block.is_null() {
        unsafe extern "C" {
            safe fn abort() -> !;
        }
        abort()
    } else {
        block
    }
}

#[inline(never)]
fn new_slowly(size: usize) -> *mut c_void {
    or_crash(bun_malloc::inlined::malloc(size))
}
