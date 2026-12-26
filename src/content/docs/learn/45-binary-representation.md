---
title: Binary representation and endianness
description: Turn fixed-width integers into bytes with explicit order and bounds.
---

## Objectives

- Explain why byte order belongs to a file or protocol contract.
- Separate a value's meaning from its in-memory representation.
- Plan checks for a fixed-width field before encoding or decoding it.

## A number is not a byte sequence

The integer `0x12345678` is a numeric value. A file format must decide which byte comes first. In little-endian order its four bytes are `78 56 34 12`; in big-endian order they are `12 34 56 78`. Neither order is universally correct. The format specification decides.

Do not serialize a struct by copying its memory and assuming the result is portable. The representation can include padding, target-specific layout, and native endianness. Instead, define every field's width and byte order, then assemble or extract each byte with fixed-width operations supported by the selected compiler. This also makes versioning and validation more explicit.

Before decoding a field, check that its whole byte range is present. If the input can be untrusted, validate reserved bits, allowed values, and size limits before allocating or processing dependent data. When encoding, define whether the value is signed or unsigned and what happens when it does not fit the field width. Silent truncation is only valid if the format explicitly asks for it.

## Common mistakes

- Assuming host byte order is the format's required order.
- Copying struct memory directly into a portable file.
- Forgetting that the final byte range may be truncated.
- Narrowing a value without checking whether it fits.

## Exercise

For a two-byte big-endian unsigned field with value `0x2A17`, which byte appears first in the file?

<details>
<summary>Show solution</summary>

`0x2A` appears first, followed by `0x17`. The format's big-endian rule places the most significant byte first.

</details>

## Quick quiz

<details>
<summary>Show answers</summary>

1. What decides byte order? **The file or protocol contract.**
2. Is an in-memory struct automatically a portable serialization format? **No.**

</details>
