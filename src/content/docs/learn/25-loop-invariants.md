---
title: Loop invariants and termination
description: Explain what remains true during a loop and why the loop stops.
---

## Objectives

- State a loop invariant in plain language.
- Identify the loop's progress variable and stopping condition.
- Trace an accumulator through each iteration.

## A loop needs progress

A `while` loop repeats while its condition is true. Before entering one, identify the state that changes and the condition that eventually becomes false. If no statement moves the state toward the stopping condition, the loop can run indefinitely.

An invariant is a statement that should be true at the start of every iteration. For the summation loop below, a useful invariant is: “`total` equals the sum of all integers from one through `i`.” The update increments `i` and then adds that new value to `total`, preserving the invariant.

```nsharp verify=42
#link main.link

class Main (
    fn sum[n: i32] -> i32 (
        var i: i32 = 0
        var total: i32 = 0
        while i < n (
            i = i + 1
            total = total + i
        )
        return total
    )
    fn main[] -> i32 (
        if sum[6] == 21 (return sum[6] * 2) else (return 0)
    )
)
```

With `n` equal to six, `i` increases from zero to six. After the sixth update, `i < n` is false and the loop ends. The sum is 21, so `main` returns 42.

## Prove the loop informally

For a bounded loop, answer three questions: what is true before the first iteration, what update preserves that fact, and what bound makes progress stop? If one answer is unclear, the loop is not yet easy to trust.

## Common mistakes

- Updating the accumulator before the index when the invariant assumes the opposite order.
- Using a stopping condition that skips the last value or includes one too many.
- Updating a different variable from the one used in the condition.
- Assuming a finite loop without identifying a bound.

## Exercise

What are `i` and `total` after the third iteration of the sample?

<details>
<summary>Show solution</summary>

`i` is 3 and `total` is 6, because the loop has added 1, 2, and 3.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. Which value makes the sample loop stop? **`i` reaches `n`.**
2. What does the invariant describe? **The relationship between `i` and the accumulated sum.**

</details>
