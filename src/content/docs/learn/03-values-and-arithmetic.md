---
title: Values, variables, and arithmetic
description: Use typed locals and expressions.
---

## Objectives

- Read typed local declarations.
- Distinguish immutable `let` from mutable `var`.
- Trace an integer arithmetic expression.

This repository sample compiles to a native image whose entry result is 42:

```nsharp verify=42
#link main.link

class Main (
    fn main[] -> i32 (
        let a: i32 = 6
        let b: i32 = 7
        return a * b
    )
)
```

`let` declares a local binding that cannot be reassigned. `var` is used when a local will change. The type checker supports signed and unsigned integers through 64 bits, `isize`, `usize`, and `bool`; `void` can be used as a function result. Integer widths and signedness matter for casts and operations. Arithmetic wraps to the declared width. Division by zero and some overflow edge cases are outside defined execution.

**Expected result:** exit value 42 when the generated image is run with the supported runner. No text is printed.

## Common mistakes

- Reassigning a `let` binding.
- Assuming integer arithmetic prints a value.
- Assuming arithmetic traps consistently on overflow; width normalization is part of the current semantics.

## Exercise

Trace the return expression in the sample.

**Solution:** `6 * 7` is `42`.

## Quick quiz

1. Which declaration is intended for a changing local? **`var`.**
2. Is an output runtime automatically linked? **No.**
