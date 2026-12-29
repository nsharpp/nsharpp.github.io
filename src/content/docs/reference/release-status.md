---
title: Release and capability status
description: Current public release, verified toolchain capabilities, and known limits.
---

# Release and capability status

## Current release

**N# Development Kit 0.1.3** is the latest published SDK for Windows x86-64. The portable ZIP and corrected MSI are available from the [release page](https://github.com/Tobias30yt/nsharp-releases/releases/tag/v0.1.3). The native NSDK, NSC, NSASM, NSLINK, and NSRUN tools do not require Python after installation.

- [Download the SDK and verify its hashes](/downloads/)
- [Release assets and notes](https://github.com/Tobias30yt/nsharp-releases/releases/tag/v0.1.3)
- [N# compiler and SDK source](https://github.com/Tobias30yt/nsharp)
- [Public benchmark results and reproducible benchmark sources](/reference/performance/)

The v0.1.3 release pipeline passed 125 regression tests with 9 skipped, built a fresh Stage 1–4 self-hosted toolchain, built all 16 bundled `.ill` packages with Stage 4, built the OpenGL 4.6 sample, and produced a reproducible SDK ZIP. The initial MSI used a stale installer source that expected `nsdk.py`; that source was replaced with the native NSDK bootstrap and the MSI asset was rebuilt. The corrected MSI installed successfully and reported NSDK 0.1.3. Upgrade and uninstall lifecycle checks remain unverified.

One Windows test host's Microsoft Defender quarantined `nsc.exe` and `nsrun.exe` after installation. On that host `nsdk version` still worked, but native builds could not run after the compiler was removed. This is a host-specific antivirus finding; it is not represented as a benchmark result. Check Defender Protection History if these files disappear and use the security vendor's false-positive reporting process.

NSDK 0.1.3 adds the authenticated `nsdk publish OWNER/REPO TAG ASSET` command. It registers a `.ill` asset from an existing public GitHub Release; it does not upload package binaries. `nsdk login` uses a registry token separate from GitHub CLI authentication. The registry client still does not install packages or resolve registry dependencies.

## Native toolchain and targets

The native NSDK provides `raw-bin`, `freestanding`, `windows-console`, `windows-gui`, `linux-elf64`, and `native-library` project templates. Linux ELF64 execution was verified under Ubuntu 24.04 on WSL 2. The source-checkout host NSDK additionally supports PhobOS PEX; native NSDK does not advertise that target. See the [tool reference](/tools/nsdk/) for commands and [target reference](/learn/36-targets-and-formats/) for format boundaries.

The portable Windows SDK distribution contains native executables and bundled packages, not Python launchers or modules. Python remains a source-checkout dependency for the Stage 1 bootstrap and host tooling.

## Optional standard libraries

The source catalog contains optional `.ill` packages for core byte operations, memory, strings, math, allocation, collections, bit operations, checksums, Base64, geometry, fixed-point math, filesystem, paths, environment, process control, and graphics. The package files in this release use their own package versions, separate from the SDK version. Projects select packages explicitly and import only the exports they use; libraries are statically linked and are not implicit runtime dependencies. See the [standard-library catalog](/reference/standard-library/).

The graphics package provides a Windows DIB surface, OpenGL 1.1 compatibility calls, an OpenGL 4.6 Core API with GLSL 4.60 shader compilation and buffer/texture/draw helpers, and Vulkan loader/physical-device discovery. Vulkan logical-device creation, surfaces, swapchains, and rendering are not implemented. See the [graphics course](/learn/52-graphics-apis/).

## Native package and linker boundaries

Native `.ill` support validates ZIP32 packages, manifests, exports, exact-version dependencies, and listed members. It links selected N# source and supported AMD64 COFF object members. Explicit imports, `#compile.exclude`, and source-scoped `#autoimport` are supported. C-source package compilation, C-header imports, and package-local `.link` payloads are not supported.

The native GUI linker accepts x64 COFF short import objects for supported function-by-name, function-by-ordinal, and data imports. Windows resource input must be a COFF resource object, such as one created with `cvtres.exe`; raw `.res` input is not supported. Transformed import names, other architectures, and ordinary static archive members are outside the current support set.

## General language and platform boundaries

N# implements a language subset, not the full Alpha Draft. Native NSC and the host Python compiler do not expose identical features. `nsharp64-v0` is a limited N# calling convention, not a complete platform ABI. There is no UEFI or bootable image target, non-x64 target, package registry/lockfile, or complete runtime. `nsrun` executes trusted native code and is not a sandbox.

The source repository's repeatable Stage 2–4 compiler outputs demonstrate self-compilation for the checked Windows x64 compiler source. They do not prove language completeness or equivalence for all inputs and targets.

## Website source

This documentation is maintained in the separate [nsharpp.github.io repository](https://github.com/nsharpp/nsharpp.github.io) and deployed to [nsharpp.github.io](https://nsharpp.github.io/) by GitHub Actions.
