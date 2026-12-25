---
title: Source files and project structure
description: Learn named scopes, entry functions, and link files.
---

## Objectives

- Read N#'s `class` and `fn` structure.
- Identify the entry function in a sample.
- Explain what a comment-only `.link` file means.

The word `class` currently introduces a named scope for functions; it does not imply the complete object-oriented feature set found in other languages. In this example `Main.main` is the entry function selected by the SDK template. This is the exact arithmetic sample from `examples/arithmetic/main.n`:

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

`fn main[]` declares a function with no parameters. `-> i32` declares its result type. Parentheses delimit the body. `main.link` contains only comments, so it selects no libraries.

## Common mistakes

- Treating `class` as evidence that inheritance or methods are implemented.
- Treating the `.link` file as optional: the source directive is still required.
- Expecting the entry function to print its result.

## Exercise

Find the function name and result type in the example.

**Solution:** The qualified function is `Main.main`; it returns `i32`.

## Quick quiz

1. What does `-> i32` mean? **The function returns an `i32`.**
2. What is the current role of `class`? **A named scope for declarations.**
