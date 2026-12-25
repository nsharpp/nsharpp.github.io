---
title: Types, pointers, and memory
description: Understand the implemented scalar model and safety boundaries.
---

## Objectives

- Name the supported scalar type families.
- Describe what `unsafe` marks.
- Recognize memory features that remain limited.

N# implements fixed-width integer types (`i8` through `i64`, `u8` through `u64`), pointer-sized integer types, and `bool`. It also supports local pointers, address-of, dereference and scaled pointer arithmetic. Dereferencing and pointer arithmetic require an `unsafe` block. Fixed-size local arrays and local structs are implemented, but array indexing requires `unsafe` in the bootstrap compiler and dynamic bounds checks are not generally provided there. The native compiler has its own feature subset; consult its current status before using those capabilities.

`sizeof[T]` and `alignof[T]` are available for supported types. The current ABI is not a complete platform ABI. Aggregate returns, broad external interoperability, heap allocation, and a standard runtime are not available as general language services.

There is no code block here: memory examples require careful project-specific validation, and this lesson focuses on the contract and its limits.

## Common mistakes

- Assuming `unsafe` makes an invalid address valid.
- Treating a pointer as owning allocated memory.
- Assuming `str` is a managed string; it is a local view of UTF-8 bytes and length.

## Exercise

Why does a pointer dereference need additional care?

**Solution:** The compiler cannot guarantee that the address is valid or that the pointed-to storage is alive and correctly aligned.

## Quick quiz

1. Does N# automatically provide a heap? **No.**
2. Are array bounds always dynamically checked? **No.**
