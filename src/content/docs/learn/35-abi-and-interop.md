---
title: Calling conventions and interoperability
description: Plan safe boundaries between N# code, object files, and operating system interfaces.
---

## Objectives

- Identify the questions an ABI boundary must answer.
- Explain why a matching symbol name is not enough for interoperability.
- Separate compiler support from operating-system service availability.

## A call is a contract

An application binary interface describes how separately compiled code communicates. At minimum, a caller and callee must agree on argument locations, result locations, preserved registers, stack alignment, symbol naming, and data layout. They also need matching assumptions about errors and ownership. If either side disagrees, a call can appear to work for simple values and corrupt state for more complex ones.

N# support varies by toolchain path and target. The host compiler has features that the native compiler does not yet support, and the native assembler and linker accept only implemented subsets. Treat a C header, a familiar symbol, or a COFF file as evidence of format compatibility only; none by itself proves that N# can safely call that interface. Check release status and the exact installed tool's capability output before designing around an external ABI.

For a boundary you control, write a small contract first: integer widths, pointer ownership, buffer lengths, which side allocates and frees, and what errors mean. Start with fixed-width scalar arguments and a tiny test. Avoid passing structs until layout and alignment have been verified for both sides. Avoid callbacks until indirect calls and the target ABI are both supported.

An operating-system API is another layer. A program can follow an ABI and still fail because it uses the wrong subsystem, imports unavailable functions, or assumes services that its runtime does not provide.

## Common mistakes

- Assuming a matching function name guarantees a compatible call.
- Passing a pointer without documenting its length or lifetime.
- Assuming struct layout is identical across compiler modes.
- Confusing object format compatibility with ABI compatibility.

## Exercise

Write a four-item checklist for a function that receives a byte pointer and a length from another module.

<details>
<summary>Show solution</summary>

Specify pointer validity and lifetime, the meaning and unit of the length, whether the callee may mutate bytes, and how invalid input or failure is reported. Also state the calling convention and integer width used for each argument.

</details>

## Quick quiz

<details>
<summary>Show answers</summary>

1. Does COFF compatibility prove ABI compatibility? **No.**
2. Why begin with scalar values? **They make layout and ownership assumptions easier to verify.**

</details>
