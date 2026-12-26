---
title: Assembly with NSASM
description: Assemble a small AMD64 routine and understand the limits of the supported subset.
---

## Objectives

- Describe the NSASM assemble/check workflow.
- Recognize the difference between instruction encoding and execution.
- Identify common reasons an assembly source is rejected.

## From text to bytes

NSASM reads its assembly language and can check or assemble a source file. The native tool's verified help lists `version`, `help`, `check`, and `assemble`; inspect help from the installed kit because available formats can depend on the build. Current source supports flat binary, COFF, and ELF64 relocatable output, but not every build exposes every capability.

An assembler translates a supported instruction and its operands into bytes. That does not make the result a complete program. A flat binary needs a loader or a deliberately chosen execution environment. An object file can carry sections and symbols, but it still needs compatible linking and any required runtime services.

The implemented AMD64 subset includes common integer operations, registers, memory operands, labels, branches, stack operations, selected atomics and selected SSE/SSE2 instructions. It is intentionally bounded. Unsupported forms such as AVX-family instructions, x87, or an unimplemented operand combination should be expected to fail with a diagnostic. The list is not a promise that every instruction in a named family works.

Use `nsasm check file.asm` while editing, then assemble to a fresh output path. Read the error at the first unsupported line and reduce the example to the smallest case. For external symbols, consider object format and relocation support before assuming a source-level label can be resolved later.

## Common mistakes

- Assuming accepted syntax means the resulting bytes are safe to execute.
- Treating a flat binary as an object file with symbols and relocations.
- Assuming the assembler implements the whole AMD64 ISA.
- Ignoring format-specific relocation restrictions.

## Exercise

Why can an instruction assemble successfully and still fail when the resulting program runs?

<details>
<summary>Show solution</summary>

Assembly confirms that the selected encoder accepts the form and emits bytes. The runtime may lack a loader, the program may have an invalid entry point or calling convention, memory may be wrong, or the CPU and operating system may not permit the instruction.

</details>

## Quick quiz

<details>
<summary>Show answers</summary>

1. What does `check` establish? **That the source passes the assembler's checks; it does not prove runtime correctness.**
2. Is NSASM a complete AMD64 assembler? **No, it implements a documented subset.**

</details>
