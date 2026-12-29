---
title: Strings and UTF-8
description: Understand string views, byte lengths, and host-native differences.
---

## Objectives

- Explain why an N# string length is measured in bytes.
- Distinguish a string view from an owning string object.
- Check whether a string feature is available in the selected compiler.

## Historical string-view model

The former Python compiler represented `str` as a view containing a pointer to UTF-8 bytes and a byte length. It was not a managed string object and did not allocate or own its storage. The length counted bytes, so it could be larger than the number of visible characters. This compiler was removed before v0.1.5.

This verified host-compiler example uses the string `Grüße 42`. The `ü` character uses two bytes in UTF-8, so the complete byte view has length ten. Indexing positions two and three reads those two bytes.

```nsharp verify=42
#link main.link

class Main (
    fn byte_at[s: str, i: usize] -> i32 (return s[i] as i32)
    fn main[] -> i32 (
        let greeting: str = "Grüße 42"
        if greeting.len == 10 && byte_at[greeting, 8] == 52 (return 42) else (return 0)
    )
)
```

This is a **historical example** from the former Python compiler. Native NSC does not support the complete string and string-view feature set. Do not copy this example into a native NSDK project unless the installed NSC help and capability report say the required operations are supported.

## Bytes are not characters

ASCII letters and digits use one byte in UTF-8. Many other characters use two, three, or four bytes. A byte index can land in the middle of a multi-byte character. If an algorithm needs Unicode characters rather than bytes, it needs a decoder and a clear policy for invalid sequences; a byte view alone does not provide those operations.

## Common mistakes

- Assuming `.len` counts visible characters.
- Treating a `str` view as an owning allocation.
- Assuming host string support means native NSC supports the same operation.
- Indexing UTF-8 bytes as though each byte were a complete character.

## Exercise

Why is the length of `Grüße 42` ten bytes rather than eight characters?

<details>
<summary>Show solution</summary>

There are eight visible characters, but `ü` is encoded as two UTF-8 bytes, adding one byte to the total.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. What did `str.len` count in the former compiler? **UTF-8 bytes.**
2. Does a `str` view own its bytes? **No.**

</details>
