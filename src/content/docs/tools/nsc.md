---
title: NSC compiler
description: N# compiler commands and supported output paths.
---

NSC checks and compiles N# source. The repository has a Python host compiler and a native Windows compiler; their language and output capabilities differ. Use `nsc help` and `nsc capabilities --json` from the exact installed build as the command contract for that build.

## Native compiler commands

The verified native CLI reports:

```text
nsc.exe version|help|check <file.n>|build <file.n> -o <file.exe>
```

It also supports capability reporting, direct PE32+ executable builds and AMD64 COFF object output through the native toolchain. Check and build validate the source subset accepted by that compiler build. Native NSC emits Windows PE executables; native multi-object workflows use COFF plus NSLINK.

## Host compiler workflows

The host Python compiler exposes richer targets and package functionality. Common commands include:

```powershell
py -3 nsc.py check examples/arithmetic/main.n --target x86_64-none --abi nsharp64-v0
py -3 nsc.py build examples/arithmetic/main.n --target x86_64-none --abi nsharp64-v0 --entry Main.main --output answer.bin --manifest answer.json
```

Raw `.bin` is the primary freestanding output. Host builds also support selected PE32+, PEX, ELF64 and package/object workflows described in the root implementation and release status. Exact options vary by source and build; use that compiler's help output as authoritative.

## Important constraints

The `nsharp64-v0` convention is custom and limited. It is not a general platform ABI. Native compiler support is incomplete for `.ill` packages, aggregate ABI forms, and other features listed in the [language overview](/reference/language/). Builds fail for unsupported constructs rather than providing an implicit runtime.
