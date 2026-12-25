---
title: NSLINK linker
description: Native COFF linking and object inspection.
---

NSLINK inspects AMD64 COFF and little-endian x86-64 ELF64 relocatable objects, and links supported COFF inputs. The verified native command help reports:

```text
nslink inspect <file>
nslink link <COFF> --format bin -o <output>
nslink link <COFF> --format pe64 -o <exe> [--entry symbol]
nslink link <COFF> --format elf64 -o <output> [--entry symbol]
```

The source implementation also documents `pe64-gui`. `bin` and `elf64` are limited to a single `.text` output section. PE output merges compatible sections and supports Windows GUI subsystem output. ELF64 output is static ET_EXEC at fixed base `0x400000`, with an `_start` wrapper that calls the selected entry and exits through Linux syscall.

The linker resolves supported COFF `REL32` family and resource `ADDR32NB` relocations. It rejects duplicate globals, unresolved references, unsupported layouts and relocation kinds. It does not provide Windows imports, dynamic base relocations, configurable bases, or arbitrary linker-script behavior. Raw `.res` files must first be converted to COFF resource objects with `cvtres.exe`.

The repository records Windows verification for inspection, flat output and PE output. Linux execution may depend on WSL availability in the build environment.
