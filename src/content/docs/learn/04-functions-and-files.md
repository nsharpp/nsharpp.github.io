---
title: Functions and multiple source files
description: Declare parameters and call a function across project files.
---

## Objectives

- Read a function parameter list.
- Follow a qualified function call.
- Understand when a `.link` file selects libraries.

The verified `examples/multifile` project has `main.n`, `math.n`, and `project.link`. `Main.main` calls `Math.add` with two `i32` values. The `Math.add` declaration returns their sum. Each file starts with `#link project.link` so the compiler reads the same project configuration.

```nsharp verify=42 file=main.n
#link project.link

class Main (
    fn main[] -> i32 (
        return Math.add[40, 2]
    )
)
```

```nsharp verify=42 file=math.n
#link project.link

class Math (
    fn add[a: i32, b: i32] -> i32 (
        return a + b
    )
)
```

In this example, `project.link` contains only a comment because no libraries are needed. The SDK project or compiler command supplies both source files; `.link` does not list them here. The `Math` prefix is a named scope, so the call is written `Math.add[...]`. N#'s custom scalar ABI supports scalar parameters, including stack-passed scalar arguments beyond the first six. This is an internal N# ABI, not a general Windows or System V external-call ABI.

**Expected result:** the entry returns 42.

## Common mistakes

- Leaving a source file out of the SDK project's configured source directories.
- Confusing the `Math` scope with a package or automatically imported library.
- Assuming the internal N# calling convention is compatible with every platform function.

## Exercise

Which source provides `Math.add`, and what role does `project.link` play in this sample?

<details>
<summary>Show solution</summary>

`math.n` provides it. The comment-only `project.link` satisfies the required `#link` directive and selects no libraries.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. How is a scoped function called? **With its qualified name, such as `Math.add`.**
2. Are platform ABI calls generally available? **No; platform interoperability is limited and documented per target.**

</details>
