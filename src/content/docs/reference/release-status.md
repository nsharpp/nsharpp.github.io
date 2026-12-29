---
title: Release and capability status
description: Current public release, verified toolchain capabilities, and known limits.
---

# Release and capability status

## Current release

**N# Development Kit 0.1.6** is the latest published SDK for Windows x86-64. Download the [portable ZIP or MSI from GitHub Releases](https://github.com/Tobias30yt/nsharp-releases/releases/tag/v0.1.6).

- [Download the SDK and verify its hashes](/downloads/)
- [Release assets and notes](https://github.com/Tobias30yt/nsharp-releases/releases/tag/v0.1.6)
- [N# compiler and SDK source](https://github.com/Tobias30yt/nsharp)
- [Public benchmark results and reproducible benchmark sources](/reference/performance/)

The v0.1.6 release passed 44 regression tests. It rebuilt NSC through native Stages 1–4 from the pinned native Stage 0 compiler; Stages 2–4 were byte-identical. All 16 bundled `.ill` packages and the OpenGL 4.6 example built with the fresh Stage 4 SDK. The ZIP build was reproducible. The existing WiX MSI passed database identity and action checks, and its published checksum matched. The release adds register-counted xorshift32 loop lowering and a focused N# versus C benchmark mode.

The SDK no longer contains or depends on the former Python compiler. The source repository also removed that compiler and its host-only tests. Python remains useful for repository build and test automation, but it does not compile or run N# programs in the released SDK.

The MSI install and uninstall lifecycle was not run because this Windows profile already has an SDK installation. Upgrade testing is also outstanding. Linux runtime execution was not verified on the release host because WSL access was denied.

The native registry client supports health checks, search, package details, login, `whoami`, logout, and registering a `.ill` asset already attached to a public GitHub Release. It does not upload package binaries, install registry packages, or resolve registry dependencies. Registry tokens are separate from GitHub CLI credentials.

## Native toolchain and targets

The native NSDK provides `raw-bin`, `freestanding`, `windows-console`, `windows-gui`, `linux-elf64`, and `native-library` project templates. Linux ELF64 output is supported; runtime execution depends on a Linux host and was not verified in the v0.1.6 release environment. The SDK does not advertise PhobOS PEX. See the [tool reference](/tools/nsdk/) and [target reference](/learn/36-targets-and-formats/) for current boundaries.

Release builds use a SHA-256-pinned native Stage 0 NSC executable, then build Stages 1–4 with the native compiler. Stages 2–4 must match byte for byte. This verifies the compiler bootstrap chain for Windows x64; it does not prove complete language support or correctness for every input and target.

## Optional standard libraries

The SDK bundles optional `.ill` packages for core byte operations, memory, strings, math, allocation, collections, bit operations, checksums, Base64, geometry, fixed-point math, filesystem, paths, environment, process control, and graphics. Project files select packages explicitly; libraries are statically linked and are not implicit runtime dependencies. See the [standard-library catalog](/reference/standard-library/).

The graphics package provides a Windows DIB surface, OpenGL 1.1 compatibility calls, an OpenGL 4.6 Core API with GLSL 4.60 helpers, and Vulkan loader/physical-device discovery. Vulkan logical-device creation, surfaces, swapchains, and rendering are not implemented. See the [graphics course](/learn/52-graphics-apis/).

## Native package and linker boundaries

Native `.ill` support validates ZIP32 packages, manifests, exports, exact-version dependencies, and listed members. It links selected N# source and supported AMD64 COFF object members. Explicit imports, `#compile.exclude`, and source-scoped `#autoimport` are supported. C-source package compilation, C-header imports, package-local `.link` payloads, ordinary static archive members, and transformed import names are not supported.

The native GUI linker accepts supported x64 COFF short import objects for function-by-name, function-by-ordinal, and data imports. Windows resource input must be a COFF resource object, such as one created with `cvtres.exe`; raw `.res` input is not supported.

## General language and platform boundaries

N# implements a language subset, not the full Alpha Draft. `nsharp64-v0` is a limited N# calling convention, not a complete platform ABI. There is no UEFI or bootable image target, non-x64 target, package lockfile, or complete runtime. `nsrun` executes trusted native code and is not a sandbox.

## Website source

This documentation is maintained in the separate [nsharpp.github.io repository](https://github.com/nsharpp/nsharpp.github.io) and deployed to [nsharpp.github.io](https://nsharpp.github.io/) by GitHub Actions.
