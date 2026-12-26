---
title: How console output works
description: Follow the native Windows console template and its output path.
---

## Objectives

- Explain why raw BIN does not print by itself.
- Identify the output service used by the native console template.
- Build and run a Windows console project with the native SDK.

## Raw code has no operating system service

A raw BIN is a flat native image. It has no console, file system, or runtime linked into it automatically. Its entry function can return a value to a compatible runner, but that return value is not a string sent to the terminal.

The native SDK's `windows-console` template produces a standalone Windows executable. The template calls `GetStdHandle` to obtain the console output handle and `WriteFile` to send bytes to it. Those functions come from `kernel32.dll`. This is a Windows-specific path; it is not a general N# console library that works unchanged on every target.

## Build the template

Use the installed native NSDK from PowerShell:

```powershell
nsdk init HelloWorld --template windows-console
cd HelloWorld
nsdk check
nsdk build
nsdk run
```

You should see `Hello World!`. The `check` command validates the project before the build. `build` creates the PE executable configured in `nsdk.json`. `run` launches that output. No Python interpreter is involved in this workflow.

## Read the source without changing the platform contract

Open `src/main.n` in the generated project. The entry function requests the standard output handle, writes a sequence of bytes, and returns a status code. In the template, the text is represented by integer values and byte pointers; that keeps the example within the current native compiler's supported subset. The pointer operations appear in an `unsafe` block because the compiler cannot prove that the addresses passed to the Windows API are valid.

When you adapt the template, keep platform declarations, calling conventions, pointer types, and buffer lengths consistent with the Windows API. A mismatch can produce an invalid native call even if the N# source type-checks.

## Common mistakes

- Expecting raw BIN to print without calling an output service.
- Reusing a Windows API declaration for a Linux target.
- Passing a byte count that does not match the buffer.
- Removing `unsafe` while keeping raw pointer operations.

## Exercise

What two Windows API calls does the template use before it can write text?

<details>
<summary>Show solution</summary>

It calls `GetStdHandle` for the console handle and `WriteFile` to write the bytes.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. Does raw BIN include a console service? **No.**
2. Is the template's output code portable unchanged to Linux? **No; it calls Windows APIs.**

</details>
