---
title: Values, variables, and arithmetic
description: Use typed locals and expressions.
---

## Objectives

- Read typed local declarations.
- Distinguish immutable `let` from mutable `var`.
- Trace an integer arithmetic expression.

Here `score` changes, so it uses `var`. The final binding uses `let` because it is not reassigned:

```nsharp verify=42
#link main.link

class Main (
    fn main[] -> i32 (
        var score: i32 = 40
        score = score + 2
        let answer: i32 = score
        return answer
    )
)
```

`let` declares a local binding that cannot be reassigned. `var` is used when a local will change. You can write a type explicitly, as in `score: i32`, or infer it from an initializer. The type checker supports signed and unsigned integers through 64 bits, `isize`, `usize`, and `bool`; `void` can be used as a function result. Integer widths and signedness matter for casts and operations. Arithmetic wraps to the declared width. Division by zero and some overflow edge cases are outside defined execution.

**Expected result:** exit value 42 when the generated image is run with the supported runner. No text is printed.

## Common mistakes

- Reassigning a `let` binding.
- Assuming integer arithmetic prints a value.
- Assuming arithmetic traps consistently on overflow; width normalization is part of the current semantics.

## Exercise

Why is `score` declared with `var`, while `answer` can use `let`?

<details>
<summary>Show solution</summary>

`score` is reassigned; `answer` is assigned once and then returned.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. Which declaration is intended for a changing local? **`var`.**
2. Is an output runtime automatically linked? **No.**

</details>
