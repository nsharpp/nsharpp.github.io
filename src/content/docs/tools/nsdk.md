---
title: NSDK development kit
description: Native project management and build workflows.
---

NSDK creates and builds projects using the installed native N# tools. The verified native CLI reports commands for `version`, `help`, `init`, `check`, `build`, `run`, `clean`, `doctor`, `env`, `targets`, `libraries`, `inspect`, and `test`.

## Quick start

```powershell
nsdk init HelloWorld --template windows-console
cd HelloWorld
nsdk check
nsdk build
nsdk run
```

Native templates include raw BIN, freestanding, Windows console, Windows GUI and Linux ELF64 depending on the installed build. `nsdk test` currently aliases a source check; project test discovery and execution are not implemented.

## Projects and toolchain

Projects use `nsdk.json`; the native implementation supports single-source direct builds and a capability-gated object pipeline for configured multi-source and assembly builds. Tool discovery can use `NSDK_NSC`, `NSDK_NSASM`, `NSDK_NSLINK`, and `NSDK_NSRUN`. `check`, `build`, `run`, and `clean` operate on the current project. `doctor`, `env`, `targets`, `libraries`, and `inspect` report environment, target, package filename, or project configuration information.

Native `.ill` dependency resolution, export validation, package creation and static linking are not implemented. `libraries` discovers package filenames but does not link them. Windows import libraries remain unsupported. Linux ELF64 execution requires Linux; a Windows host cannot execute it directly.

Use `nsdk <command> --help` from the installed build for current argument details. NSDK checks that tools advertise required `nsdk-tool-v1` capabilities before selecting optional object workflows. It returns 127 if a requested executable cannot start and preserves child exit codes.
