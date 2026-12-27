---
title: NSDK development kit
description: Native project management and build workflows.
---

NSDK creates and builds projects using the installed native N# tools. In the 0.0.7-alpha Windows SDK, NSDK is a native executable and does not require Python. The verified native CLI reports commands for `version`, `help`, `init`, `check`, `build`, `run`, `clean`, `doctor`, `env`, `targets`, `libraries`, `inspect`, and `test`.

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

Projects can explicitly select `.ill` packages. The native SDK validates manifests, exports, dependency versions, and imports, then statically links N# source and supported AMD64 COFF members. Native library projects can create `.ill` packages. C-source package members and C-header imports are not supported. Windows import support is limited to x64 COFF short import objects for function-by-name imports; data and ordinal imports and ordinary static archives are outside the supported subset. Raw `.res` files must be converted to COFF resource objects first. Linux ELF64 programs require Linux to run; a Windows host cannot execute them directly.

The N# source catalog has optional package builds at version 0.1.0, including `core`, `memory`, `string`, `math`, `alloc`, `collections`, `bits`, `checksum`, `base64`, `geometry`, `fixed`, `path`, `filesystem`, `environment`, `process`, and `graphics`. Select a package by its project-relative path in `project.link`, then import the exported functions used by source. The current native NSDK source tree has an end-to-end source-package consumer check for this `.link` workflow. Windows API packages have additional DLL-import and target requirements; inspect the [standard library catalog](/reference/standard-library/) before choosing one. An older installed SDK may not contain the 0.1.0 package files.

Use `nsdk <command> --help` from the installed build for current argument details. NSDK checks that tools advertise required `nsdk-tool-v1` capabilities before selecting optional object workflows. It returns 127 if a requested executable cannot start and preserves child exit codes.
