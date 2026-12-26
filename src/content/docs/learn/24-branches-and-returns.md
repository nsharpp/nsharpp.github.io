---
title: Branches and return paths
description: Check that every reachable path returns the function's declared result.
---

## Objectives

- Trace the true and false paths through an `if`/`else`.
- Identify a path that falls through without returning.
- Keep return types consistent across branches.

## Each branch is a separate path

An `if` selects a block when its boolean condition is true. An `else` block handles the false case. A function with a non-`void` result must return a value on every syntactically reachable path. The compiler may not infer that a loop never stops, so write an explicit return when the function can fall through.

```nsharp verify=42
#link main.link

class Main (
    fn classify[value: i32] -> i32 (
        if value >= 40 (
            return value + 2
        ) else (
            return 0
        )
    )
    fn main[] -> i32 (
        return classify[40]
    )
)
```

The call passes `40`; the true branch returns `42`. If the call passed `39`, the other branch would return zero. Both branches return an `i32`, so the function satisfies its signature.

## Review every route

When a function has several conditions, make a small path table before editing it. Include the value that reaches each condition, which branch it selects, and the return value. This is especially useful when branches nest or when one branch continues to another check.

Do not assume the compiler can prove the intent of a complicated condition. The compiler checks types and the syntactic return paths; you still need to verify that the logic matches the desired cases.

## Common mistakes

- Returning a value in the `if` block but falling through the `else` path.
- Returning different types from different branches.
- Assuming a condition covers every input when its boundary uses `<` instead of `<=`.
- Adding nested branches without writing down the expected cases.

## Exercise

What does `classify[39]` return, and which block returns it?

<details>
<summary>Show solution</summary>

It returns zero from the `else` block because `39 >= 40` is false.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. What must every reachable branch of a non-`void` function do? **Return a value of the declared result type.**
2. Does the compiler infer that every loop runs forever? **No.**

</details>
