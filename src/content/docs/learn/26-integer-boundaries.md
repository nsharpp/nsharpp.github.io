---
title: Integer boundaries
description: Reason about fixed-width wraparound and undefined arithmetic edges.
---

## Objectives

- Explain what happens when fixed-width arithmetic exceeds its range.
- Recognize division and shift cases that need guards.
- Choose an integer type from the values the program must represent.

## Width is part of the meaning

An `i8` value has a different range and representation from an `i32` value. In the host compiler, arithmetic wraps to the declared width. For example, adding one to the largest positive `i8` value produces the smallest negative `i8` value. Unsigned arithmetic wraps from its maximum back to zero.

```nsharp verify=42
#link main.link

class Main (
    fn main[] -> i32 (
        let signed: i8 = 127
        let unsigned: u8 = 255
        if signed + 1 == -128 && unsigned + 1 == 0 (return 42) else (return 0)
    )
)
```

This example shows the host compiler's fixed-width behavior. It is not a request to rely on overflow for ordinary application logic. The native compiler has its own support subset; verify behavior with the exact installed tool before depending on an edge case.

## Guard operations with edge cases

Dynamic division by zero, signed minimum divided by negative one, and shift counts outside the valid range are outside the documented host execution contract. Check values before performing those operations. Avoid performing a risky operation and then trying to detect that something went wrong afterward.

Pick a type that can represent the full input range and all intermediate values. If an algorithm's temporary sum can be larger than any input, the result type must account for that. A cast does not widen an already-overflowed value retroactively.

## Common mistakes

- Assuming arithmetic overflow always traps.
- Assuming a cast checks whether a value fits the destination.
- Choosing an integer type from the final output while ignoring intermediate sums.
- Forgetting to validate a divisor or shift count.

## Exercise

Why should a sum use a type wide enough for intermediate totals, even if each input fits in a narrower type?

<details>
<summary>Show solution</summary>

The total can exceed the range of one input before the calculation is complete, causing wraparound or an invalid result.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. Does a cast automatically detect an out-of-range value? **No.**
2. Name one operation whose dynamic edge cases need guarding. **Division or a shift.**

</details>
