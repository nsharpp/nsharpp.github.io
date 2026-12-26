---
title: Object files and NSLINK
description: Follow symbols, sections, and relocations through a native link.
---

## Objectives

- Explain why object files still need linking.
- Read the basic NSLINK inspect and link workflow.
- Recognize a relocation or layout limitation from a linker error.

## What an object file carries

An object file packages code and metadata such as sections, symbols, and relocation records. A relocation says that a value in one section depends on the final location of a symbol. The linker lays out supported sections, resolves symbols, applies supported relocations, and writes an output format. If the object references a name that no input defines, a final executable cannot be completed.

NSLINK can inspect AMD64 COFF and little-endian x86-64 ELF64 relocatable objects. Its documented link forms accept COFF inputs for flat binary, PE64, and ELF64 output. The current linker has deliberate limits: flat binary and ELF output expect a single `.text` output section, PE has supported section merging, and only selected relocation kinds are implemented. Unsupported layouts and relocations should stop the link rather than be guessed.

Before linking, inspect each object and confirm that the intended entry symbol and external names exist. Use the link format that matches the actual runtime. A Windows PE executable and a Linux ELF executable need different operating-system conventions even when their machine code is AMD64. Raw Windows resource files require conversion to COFF resource objects before they can take part in the supported path.

## Diagnose the boundary

When a link fails, classify the error: missing symbol, duplicate global, unsupported relocation, unsupported section layout, or wrong file format. This classification tells you whether to change inputs, symbol definitions, or the output target. Rebuilding the same object will not fix a format mismatch.

## Common mistakes

- Expecting an object file to run directly as a finished executable.
- Mixing ELF and COFF assumptions in one link command.
- Treating every relocation kind as supported.
- Selecting an entry symbol that is absent from the input objects.

## Exercise

An object contains a call to `helper`, but the link says the symbol is unresolved. List two checks you would make before changing the linker.

<details>
<summary>Show solution</summary>

Check that an object defining `helper` is included, and check that its exported symbol spelling and visibility match the reference. Also verify the object uses a format accepted by the selected link path.

</details>

## Quick quiz

<details>
<summary>Show answers</summary>

1. What does a relocation represent? **A value that depends on a symbol's final location.**
2. Does `inspect` execute an object? **No; it reports object structure.**

</details>
