---
title: NSC compiler
description: N# compiler commands and supported output paths.
---

NSC checks and compiles N# source. The public 0.1.0 SDK ships a native, self-hosted Windows compiler. The prepared but unpublished 0.1.1 archive contains only native executables; the Python host compiler remains in the source checkout for Stage 1 bootstrap and regression workflows, not in that archive. Use `nsc help` and `nsc capabilities --json` from the installed build as that build's command contract.

## Native compiler commands

The verified native CLI reports:

```text
nsc.exe version|help|check <file.n>|build <file.n> -o <file.exe>
```

It also supports capability reporting, direct PE32+ executable builds and AMD64 COFF object output through the native toolchain. Check and build validate the source subset accepted by that compiler build. Native NSC emits Windows PE executables; native multi-object workflows use COFF plus NSLINK. The native SDK can statically link supported `.ill` package members written in N# or supplied as AMD64 COFF objects.

## Host compiler workflows

The source checkout retains a Python-hosted compiler for bootstrap and host-side workflows. The 0.1.1 installed SDK archive does not ship it. Host builds expose additional targets and package functionality; those commands are not part of the native-only distribution. Common source-checkout commands include:

```powershell
py -3 nsc.py check examples/arithmetic/main.n --target x86_64-none --abi nsharp64-v0
py -3 nsc.py build examples/arithmetic/main.n --target x86_64-none --abi nsharp64-v0 --entry Main.main --output answer.bin --manifest answer.json
```

Raw `.bin` is the primary freestanding output. Host builds also support selected PE32+, PEX, ELF64 and package/object workflows described in the root implementation and release status. Exact options vary by source and build; use that compiler's help output as authoritative.

## Important constraints

The `nsharp64-v0` convention is custom and limited. It is not a general platform ABI. Native packages do not compile C source or import C headers, and the native language subset still lacks some host features, including complete string and aggregate support. See the [language overview](/reference/language/) and [release status](/reference/release-status/) before relying on a feature. Builds fail for unsupported constructs rather than providing an implicit runtime.
