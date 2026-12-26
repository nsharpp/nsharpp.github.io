---
title: Project paths and next steps
description: Pick a verified N# project shape and understand its output contract.
---

## Objectives

- Choose between a raw image and a Windows console project.
- Find the repository projects that exercise arithmetic, control flow, and multiple source files.
- Explain why target-specific behavior must be checked before choosing a project.

## Start with a small project

The repository includes executable-source examples under `examples/arithmetic`, `examples/control-flow`, and `examples/multifile`. They return values from N# entry functions; the first two use the host compiler's flat image path. The multifile example shows one `.link` project selecting another source file. Start with one of these before adding pointers, unsafe memory operations, package imports, or platform calls.

For an installed SDK, `nsdk init HelloWorld --template windows-console` creates a Windows console project. Run `nsdk check`, `nsdk build`, and `nsdk run` in that directory; the program prints `Hello World!`. For a minimal freestanding project, choose `raw-bin` instead. Raw BIN has no output API by itself. These templates are distinct from the host compiler's PE/ELF/PEX output paths.

## Project progression

1. Start from the Windows console template and confirm `nsdk run` prints `Hello World!`.
2. Change the program's return value, then run `nsdk check` before building again.
3. Use the control-flow lesson to calculate a value with a loop and verify the result.
4. Split a helper function into a second `.n` file and call it through its scope name.
5. Add an `.ill` package only after checking its exports, dependencies, and compatibility with the compiler selected by NSDK.

There is no verified bootable or bare-metal image target in this checkout. Hardware intrinsics and a complete platform ABI are also unavailable.

## Common mistakes

- Expecting raw BIN to write to a terminal.
- Assuming an example that works with host NSDK will build with native NSDK unchanged.
- Treating optional libraries as automatically linked.

## Exercise

What should you verify before adding an `.ill` dependency?

<details>
<summary>Show solution</summary>

That the project selects the intended package, the symbol is exported and imported, dependencies match their required versions, and the selected toolchain supports the package member formats.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. Which template is Windows-specific and creates console output? **`windows-console`.**
2. Are `.ill` packages linked automatically? **No; host projects select packages explicitly.**

</details>
