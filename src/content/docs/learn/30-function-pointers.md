---
title: Function pointers
description: Compare direct calls with host-compiler indirect calls.
---

## Objectives

- Recognize a function pointer type.
- Explain how an indirect call differs from a direct qualified call.
- Check the selected compiler before using indirect calls.

## A callable value

A function pointer stores a reference to a function. Its type describes the parameter types and result type, such as `fn[i32] -> i32`. A direct call names the function in source. An indirect call invokes the function through a variable.

```text
let operation: fn[i32] -> i32 = &Main.double
let result: i32 = operation[21]
```

This is a syntax sketch, not a runnable example: the host compiler accepts this shape, but its runner currently faults when executing this one-argument indirect-call case. The native self-hosted compiler in 0.0.7-alpha does not support general indirect function calls. Keep both limitations visible and do not infer working runtime support from parsing or compilation alone.

## Why the type matters

The function pointer type must match the selected function's signature. A pointer to a function that accepts one `i32` cannot be used as if it accepted a different number or type of arguments. Indirect calls can support tables of operations or callbacks, but they make it harder to know from the call expression which implementation will run.

Function pointers are not general external function pointers. The custom N# calling convention does not automatically make a pointer compatible with Windows, Linux, or C APIs. Interoperability requires a documented supported ABI.

## Common mistakes

- Assigning a function with a different signature to the pointer.
- Treating a function pointer as an ordinary data pointer.
- Assuming indirect calls work in the native compiler because they work in the host compiler.
- Passing a N# function pointer to an external API without an ABI adapter.

## Exercise

What signature does `fn[i32] -> i32` describe?

<details>
<summary>Show solution</summary>

It describes a function that accepts one `i32` parameter and returns an `i32`.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. Is the snippet a verified runnable example? **No, it is a syntax sketch.**
2. Does `nsharp64-v0` promise compatibility with every external ABI? **No.**

</details>
