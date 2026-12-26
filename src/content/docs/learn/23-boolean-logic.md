---
title: Boolean logic and short-circuiting
description: Compose conditions and understand when the right side is evaluated.
---

## Objectives

- Read `&&`, `||`, and comparison expressions.
- Explain when short-circuit evaluation skips an expression.
- Build a guard before an operation with a precondition.

## Conditions produce booleans

Comparisons such as `count < limit` produce a `bool`. The logical operators combine boolean values: `&&` is true only when both sides are true, while `||` is true when at least one side is true. `!` negates a boolean.

N# evaluates `&&` and `||` from left to right with short-circuit behavior. For `left && right`, a false `left` means `right` is skipped. For `left || right`, a true `left` means `right` is skipped. This can make a guard safe when the second expression needs the first condition to be true.

```nsharp verify=42
#link main.link

class Main (
    fn main[] -> i32 (
        let divisor: i32 = 0
        if divisor == 0 || (42 / divisor) == 42 (return 42) else (return 0)
    )
)
```

Because `divisor == 0` is true, the right side of `||` is not evaluated. This protects the sample from evaluating the division by zero. A check must be ordered before the operation it guards.

## Keep conditions readable

Parentheses can show the intended grouping even when operator precedence already determines it. Long conditions are easier to review when broken into named boolean values or nested `if` statements. Keep in mind that a boolean guard only protects the operation if its order and logic match the precondition.

## Common mistakes

- Using `||` when both conditions must be true.
- Putting an unsafe operation before the condition that should guard it.
- Assuming every operator short-circuits; arithmetic and bitwise operators do not express boolean short-circuiting.
- Writing a condition so dense that its grouping is hard to review.

## Exercise

Why is `divisor == 0` on the left side of `||` in the sample?

<details>
<summary>Show solution</summary>

When it is true, short-circuit evaluation skips the division on the right, so the program never divides by zero.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. When does `left && right` skip `right`? **When `left` is false.**
2. When does `left || right` skip `right`? **When `left` is true.**

</details>
