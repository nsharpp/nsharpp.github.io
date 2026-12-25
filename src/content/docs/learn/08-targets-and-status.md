---
title: Targets and next steps
description: Choose a supported output and understand what is still experimental or planned.
---

## Objectives

- Identify the current verified output formats.
- Choose an appropriate starting project template.
- Separate implemented features from planned system programming goals.

The bootstrap compiler supports raw flat x86-64 BIN output and limited Windows PE32+ output for N# programs with data. The host SDK also has Linux ELF64 executable support. Native NSDK supports raw BIN/freestanding, Windows console, Windows GUI, and Linux ELF64 templates, but its implementation differs from the host toolchain. Check the release status and tool reference for the exact capabilities of the installed version.

Native NSC has completed repeated self-compilation through its current Stage 1–4 Windows x64 chain, with byte-identical later stages documented for that build. This is a real self-hosting milestone, but not proof that the full language is implemented. Bare-metal/UEFI targets, kernel APIs, hardware intrinsics, a complete platform ABI, and general-purpose runtime facilities remain unsupported or planned.

To explore projects, start with the repository's examples: `examples/arithmetic`, `examples/control-flow`, and `examples/multifile`. Their results are respectively return values, not console text. For an actual console greeting, use the NSDK `windows-console` template, which calls Windows APIs.

## Common mistakes

- Calling raw BIN a standalone operating-system executable.
- Treating a target name as proof of full platform ABI support.
- Describing self-hosting as full language completeness.

## Exercise

Which sample is best for learning cross-file function calls?

**Solution:** `examples/multifile`.

## Quick quiz

1. Is bare-metal development currently implemented? **No.**
2. Does a raw image itself provide console output? **No.**
