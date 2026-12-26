---
title: Targets and next steps
description: Choose a supported output and understand what is still experimental or planned.
---

## Objectives

- Identify the current verified output formats.
- Choose an appropriate starting project template.
- Separate implemented features from planned system programming goals.

The native Windows SDK supports raw BIN/freestanding, Windows console, Windows GUI, and Linux ELF64 project targets. The host compiler also supports selected PE32+, PhobOS PEX, ELF64 and package/object workflows. These lists describe different implementations; check the command reference for the tool your project actually runs.

Native NSC has completed repeated self-compilation through its Windows x64 Stage 1–4 chain, with Stages 2–4 byte-identical for the checked compiler source. That is a useful compiler milestone, not proof that every language feature is implemented. UEFI, bootable images, kernel APIs, hardware intrinsics, a complete platform ABI, and general-purpose runtime facilities remain unsupported.

To explore projects, start with the repository's examples: `examples/arithmetic`, `examples/control-flow`, and `examples/multifile`. Their results are respectively return values, not console text. For an actual console greeting, use the NSDK `windows-console` template, which calls Windows APIs.

## Common mistakes

- Calling raw BIN a standalone operating-system executable.
- Treating a target name as proof of full platform ABI support.
- Describing self-hosting as full language completeness.

## Exercise

Which sample is best for learning cross-file function calls?

<details>
<summary>Show solution</summary>

`examples/multifile`.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. Is UEFI or bootable image generation currently implemented? **No.**
2. Does a raw image itself provide console output? **No.**

</details>
