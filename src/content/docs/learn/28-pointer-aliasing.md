---
title: Pointer aliasing
description: Understand when a pointer and a variable name refer to the same storage.
---

## Objectives

- Define aliasing in terms of two names referring to one value.
- Track a write through a pointer back to the original variable.
- Recognize why aliasing complicates reasoning about memory.

## Two names, one location

Aliasing occurs when two expressions can access the same storage. A local variable name and a pointer created from its address are aliases for the same value. A write through either name changes the value observed through the other.

```nsharp verify=42
#link main.link

class Main (
    fn main[] -> i32 (
        var value: i32 = 5
        let address: *i32 = &value
        unsafe (
            *address = 40
            if value == 40 && *address == 40 (return 42)
        )
        return 0
    )
)
```

The pointer does not make a second copy of `value`. It refers to the same local storage, so both reads observe the write. The variable remains alive because its scope covers the whole `unsafe` block.

## Why aliases matter

If one function receives a pointer while another name can mutate the same object, a reader has to follow both paths to understand the current value. This is one reason small unsafe blocks and explicit ownership conventions are useful even when the language does not provide a managed ownership system.

Before sharing a pointer, establish that the object is still alive, the address is valid and aligned, and writes are allowed. The compiler does not infer a general ownership model from a raw pointer.

## Common mistakes

- Expecting a pointer write to update a separate copy.
- Keeping an alias after the pointed-to local leaves scope.
- Assuming two different pointer variables refer to different memory.
- Using `unsafe` as a replacement for a lifetime or ownership design.

## Exercise

After `*address = 40`, what values do `value` and `*address` read in the sample?

<details>
<summary>Show solution</summary>

Both read 40 because the pointer aliases the storage for `value`.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. What does aliasing mean? **More than one expression can access the same storage.**
2. Does a pointer automatically own its target? **No.**

</details>
