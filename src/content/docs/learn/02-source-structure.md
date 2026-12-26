---
title: Source files and project structure
description: Learn named scopes, entry functions, and link files.
---

## Objectives

- Read N#'s `class` and `fn` structure.
- Identify the entry function in a sample.
- Explain what a comment-only `.link` file means.

Read the declaration from the outside in: `class Main` provides a name scope, `fn main[]` names a function with no parameters, and `-> i32` gives its result type. `class` is not a promise of inheritance or the full object-oriented model used by some other languages. The SDK project selects `Main.main` as the entry point.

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

Every source file starts with exactly one `#link` directive. The named `.link` file can be empty or comment-only when there are no selected libraries. It is also where supported package selections and import directives are configured. In an NSDK project, `nsdk.json` describes the source directories and entry point; the `.link` file is not a replacement for the project file.

## Common mistakes

- Treating `class` as evidence that inheritance or methods are implemented.
- Treating the `.link` file as optional: the source directive is still required.
- Expecting the entry function to print its result.

## Exercise

Find the function name and result type in the example.

<details>
<summary>Show solution</summary>

The qualified function is `Main.main`; it returns `i32`.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. What does `-> i32` mean? **The function returns an `i32`.**
2. What is the current role of `class`? **A named scope for declarations.**

</details>
