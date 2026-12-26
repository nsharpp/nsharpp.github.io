---
title: Conditions and loops
description: Follow a verified while loop and if/else branch.
---

## Objectives

- Identify a mutable loop counter.
- Explain a `while` condition.
- Follow an `if`/`else` return path.

This is the exact verified sample in `examples/control-flow/main.n`:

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
        if sum[6] == 21 (
            return sum[6] * 2
        ) else (
            return 0
        )
    )
)
```

The loop adds 1 through 6, so `sum[6]` is 21. The condition is true, and `main` returns 42. N# also supports `break` and `continue` in loops.

| End of iteration | `i` | `total` |
| --- | ---: | ---: |
| start | 0 | 0 |
| 1 | 1 | 1 |
| 2 | 2 | 3 |
| 3 | 3 | 6 |
| 4 | 4 | 10 |
| 5 | 5 | 15 |
| 6 | 6 | 21 |

**Expected result:** exit value 42; no output text.

## Common mistakes

- Using `let` for a counter that is reassigned.
- Forgetting to update the loop state, which can create a nonterminating loop.
- Assuming the compiler infers that every loop eventually terminates.

## Exercise

What is the value of `total` after the loop finishes?

<details>
<summary>Show solution</summary>

`1 + 2 + 3 + 4 + 5 + 6 = 21`.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. What makes `i` legal to update? **It is declared with `var`.**
2. Which branch runs when the comparison is false? **The `else` block.**

</details>
