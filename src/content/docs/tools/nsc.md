---
title: NSC compiler
description: Native N# compiler commands and supported output paths.
---

NSC checks and compiles N# source. N# Development Kit 0.1.6 ships the native self-hosted Windows compiler. The former Python compiler and its host-only test suite have been removed from the source repository. Use `nsc help` and `nsc capabilities --json` from the installed build as that build's command contract.

## Native compiler commands

The native CLI reports:

```text
nsc.exe version|help|capabilities --json|check <file.n>|build <file.n> -o <file.exe>
```

NSC builds Windows PE32+ executables and can emit AMD64 COFF objects for the native linker pipeline. The NSDK also builds Linux ELF64 outputs and links supported `.ill` package members. Native command options and supported language features are narrower than a general purpose compiler; consult the installed help and [release status](/reference/release-status/) before relying on a feature.

The release bootstrap uses a SHA-256-pinned native Stage 0 executable, builds NSC through Stages 1–4, and requires Stage 2–4 compiler files to be byte-identical. This verifies the release compiler chain; it does not prove complete language support.

## Important constraints

The `nsharp64-v0` convention is custom and limited. It is not a general platform ABI. Native packages do not compile C source or import C headers. The current native compiler subset does not support every construct described in older language notes, including complete string and aggregate support. Builds fail for unsupported constructs rather than providing an implicit runtime.
