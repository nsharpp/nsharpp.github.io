---
title: NSASM assembler
description: The native assembler command and implemented instruction subset.
---

NSASM is an N# implementation of an AMD64 assembler. Its command help in the verified native distribution is:

```text
nsasm commands:
  version | help | check <file> | assemble <file> -o <out> --format bin
```

The assembler supports binary output plus COFF and ELF64 relocatable output in the current source implementation. Confirm accepted formats with the selected build's `help` output and capability report.

## Implemented subset

The encoder covers a substantial, explicitly bounded AMD64 subset: integer GPR moves and arithmetic, memory addressing with base/index/scale, stack operations, direct and indirect branches, conditional branches, labels, selected integer and atomic operations, selected SSE/SSE2 foundation, and system/privileged instruction encodings. Data directives include `db`, `dw`, `dd`, `dq`, `align`, and `resb`/`resw`/`resd`/`resq`. Sections and symbols support object output.

This is not full AMD64 ISA coverage. AVX, AVX-512, x87, and unsupported instruction forms are rejected. Privileged instruction encoding tests do not establish that instructions are safe or usable from a user process. Symbolic relocation support is format-specific; unresolved short external branches are rejected.
