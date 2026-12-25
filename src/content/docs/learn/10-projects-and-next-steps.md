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

For an installed SDK, `nsdk init HelloWorld --template raw-bin` creates a minimal freestanding project. `nsdk init ConsoleApp --template windows-console` chooses a Windows-specific output path. Raw BIN has no output API by itself; the Windows console template uses Windows APIs. These templates and the host compiler's PE/ELF/PEX output paths are distinct project choices.

## Project progression

1. Build the arithmetic example and confirm the runner reports its return value.
2. Read the control-flow example and trace the loop result.
3. Build the multifile project to see qualified calls across `.n` files.
4. Explore optional host `.ill` packages only after reviewing their explicit exports and platform object requirements.

There is no verified bootable or bare-metal image target in this checkout. Hardware intrinsics and a complete platform ABI are also unavailable.

## Common mistakes

- Expecting raw BIN to write to a terminal.
- Assuming an example that works with host NSDK will build with native NSDK unchanged.
- Treating optional libraries as automatically linked.

## Exercise

Which example should you inspect for a function call across source files?

**Solution:** `examples/multifile`.

## Quick quiz

1. Which template is Windows-specific and creates console output? **`windows-console`.**
2. Are `.ill` packages linked automatically? **No; host projects select packages explicitly.**
