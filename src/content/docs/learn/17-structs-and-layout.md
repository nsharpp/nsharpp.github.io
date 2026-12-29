---
title: Structs and layout
description: Group related values and understand layout limits.
---

## Objectives

- Read a struct declaration and initializer.
- Explain why padding can appear between fields.
- Use `sizeof` and `alignof` to inspect a supported host layout.

## Group values with a struct

A `struct` groups named fields into one value. A field has its own type, and field access uses a dot. The former Python compiler laid out fields with natural alignment and may insert padding so fields begin at aligned addresses.

```nsharp verify=42
#link main.link

struct Inner (
    a: u8
    b: i32
)
struct Outer (
    tag: i8
    inner: Inner
    tail: u64
)
class Main (
    fn main[] -> i32 (
        var item: Outer = Outer{tag: 1, inner: Inner{a: 2, b: 40}, tail: 9000000000}
        item.inner.b = item.inner.b + 2
        if item.inner.a == 2 && item.inner.b == 42 && sizeof[Outer] == 24 && alignof[Outer] == 8 (return 42) else (return 0)
    )
)
```

The `Outer` value includes a byte-sized tag, an `Inner` value, and a 64-bit tail. The compiler's layout includes padding where needed to satisfy alignment. `sizeof[Outer]` reports the total layout size; `alignof[Outer]` reports the type's alignment.

This lesson describes aggregate layout from the former Python compiler, which was removed before v0.1.5. Native NSC has a narrower aggregate feature set; do not rely on this layout in a native project unless the installed compiler documents the needed support.

## Layout is an interface concern

Field order can affect padding and binary layout. If a struct is written to a file, shared with another language, or passed across a platform ABI, the layout becomes part of an interface. Do not assume a host N# struct is automatically compatible with a C struct or a Windows API structure. That requires an explicit, supported ABI and matching field rules.

## Common mistakes

- Assuming `sizeof` equals the sum of field sizes.
- Changing field order without considering serialized or external layouts.
- Assuming aggregate support is identical in host and native compilers.
- Returning a struct from a function when aggregate returns are not implemented.

## Exercise

Why can `sizeof[Outer]` be larger than the sum of the declared field sizes?

<details>
<summary>Show solution</summary>

The compiler can insert padding so fields and the overall struct satisfy their alignment requirements.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. What does `alignof[T]` report? **The required alignment of type `T`.**
2. Is host struct layout automatically a platform ABI? **No.**

</details>
