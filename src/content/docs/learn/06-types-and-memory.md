---
title: Types, pointers, and memory
description: Understand the implemented scalar model and safety boundaries.
---

## Objectives

- Name the supported scalar type families.
- Describe what `unsafe` marks.
- Recognize memory features that remain limited.

N# implements fixed-width integer types (`i8` through `i64`, `u8` through `u64`), pointer-sized integer types, and `bool`. Fixed-size arrays are supported by both compilers. This sample reads and writes an array element inside `unsafe`:

```nsharp verify=42
#link main.link

class Main (
    fn main[] -> i32 (
        var values: [3]i32 = [10, 20, 30]
        unsafe (
            values[1] = 40
            if values[0] == 10 && values[1] == 40 && values[2] == 30 (return 42)
        )
        return 0
    )
)
```

The host compiler requires `unsafe` for array indexing. The native compiler diagnoses constant out-of-range indices and traps on dynamic out-of-range access; do not assume every toolchain reports a bad index in the same way. Local pointers, address-of, dereference and scaled pointer arithmetic are also supported, with dereference and pointer arithmetic requiring `unsafe`.

`sizeof[T]` and `alignof[T]` are available for supported types. The current ABI is not a complete platform ABI. Aggregate returns, broad external interoperability, heap allocation, and a standard runtime are not available as general language services. Native and host support for strings and aggregates differs; check the [language reference](/reference/language/) before using those features.

## Common mistakes

- Assuming `unsafe` makes an invalid address valid.
- Treating a pointer as owning allocated memory.
- Assuming `str` is a managed string; it is a local view of UTF-8 bytes and length.

## Exercise

Why is the array access inside `unsafe`?

<details>
<summary>Show solution</summary>

The compiler does not provide general dynamic bounds checking for the host array operation, so the programmer must ensure each index is valid. `unsafe` marks that responsibility.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. Does N# automatically provide a heap? **No.**
2. Are array bounds always dynamically checked? **No.**

</details>
