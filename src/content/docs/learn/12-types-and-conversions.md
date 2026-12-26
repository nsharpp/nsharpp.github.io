---
title: Types and conversions
description: Choose integer widths and make conversions explicit.
---

## Objectives

- Read a function's input and result types.
- Explain why integer width and signedness matter.
- Use an explicit cast at a type boundary.

## A type is a constraint

The declaration `count: i32` says that `count` is a signed 32-bit integer. N# also has signed and unsigned 8-, 16-, and 64-bit integers, plus pointer-sized `isize` and `usize`. `bool` is used for conditions. A function result type appears after `->`; for example, `fn main[] -> i32` returns an `i32`.

Types help the compiler reject invalid operations. They also affect how values are represented and how arithmetic wraps. Choose a type from the range and operation you need, not from a guess about which type is always faster.

## Convert at a clear boundary

The `as` operator performs an explicit conversion. This verified example keeps intermediate values as `i16` and converts the sum to the entry function's required `i32` result:

```nsharp verify=42
#link main.link

class Main (
    fn main[] -> i32 (
        let tens: i16 = 40
        let ones: i16 = 2
        let total: i16 = tens + ones
        return total as i32
    )
)
```

The cast makes the boundary visible to a reader. It does not prove that every value is in range. When converting a wide integer to a narrower type, check the source range yourself.

## Signed and unsigned values

Signed types represent negative and positive values. Unsigned types represent zero and positive values over a different range. Comparing a signed quantity with an unsigned quantity can be a sign that the data model needs a clearer choice. Prefer explicit conversions and guards over relying on a conversion's wrap behavior.

## Common mistakes

- Returning `i16` from a function declared to return `i32` without converting it.
- Using an unsigned type for a quantity that can be negative.
- Assuming casts perform range validation.
- Confusing a function's result type with its process exit code or printed output.

## Exercise

Why is the `as i32` cast present in the sample?

<details>
<summary>Show solution</summary>

`main` promises an `i32` result, while `total` is an `i16`.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. What does `-> i32` declare? **The function's result type.**
2. Does an `as` cast guarantee that the value fits? **No.**

</details>
