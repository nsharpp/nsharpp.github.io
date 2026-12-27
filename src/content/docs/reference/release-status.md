---
title: Release and capability status
description: Current public release, verified toolchain capabilities, and known limits.
---

# Release and capability status

This page separates the latest published SDK from the newer 0.1.1 source build, whose local artifacts are prepared but not published.

## Current release

**N# Development Kit 0.1.0** is the latest published SDK for Windows x86-64. It includes a portable archive, SHA-256 file, Windows MSI, and MSI checksum. Native NSDK, NSC, NSASM, NSLINK, and NSRUN are available for the installed workflow; Python is not needed to use those native commands.

- [Release notes and all v0.1.0 assets](https://github.com/Tobias30yt/nsharp-releases/releases/tag/v0.1.0)
- [Download and checksum instructions](/downloads/)
- [N# compiler and SDK source](https://github.com/Tobias30yt/nsharp)

The v0.1.0 source changelog records 121 passing tests with 3 skips. That evidence applies to the recorded test suite and targets; it is not a claim that every possible input or platform is supported.

## Version 0.1.1 source build

The **0.1.1** native-only archive has been built and locally verified, but it has not been published. It removes Python files and host launchers from the shipped archive. The source checkout still uses Python for Stage 1 bootstrap and host-side tests. See the [v0.1.1 artifact preparation commit](https://github.com/Tobias30yt/nsharp/commit/ca2e4b5e85c54f58e14fbbff748b9ed99862021c) for its recorded local archive details. Until publication, use the v0.1.0 links on the downloads page.

## Standard-library source catalog

The compiler source tree now contains an optional library catalog at package version **0.1.0**. It adds Base64, bit operations, checksums, integer geometry, Q32.32 fixed-point arithmetic, lexical paths, Windows filesystem/environment/process wrappers, and graphics, alongside the earlier core, text, math, allocator, and collection packages. The graphics package includes a Windows DIB drawing surface, an OpenGL 1.1 fixed-function triangle path, and Vulkan loader/physical-device discovery. The current Vulkan layer does not render. These are explicit `.ill` packages, not automatic imports or a mandatory runtime. The [standard library catalog](/reference/standard-library/) and [graphics course](/learn/52-graphics-apis/) document each API and its limits.

Package version is distinct from the version of an installed SDK. Check that the `.ill` files are included with the SDK or build they are using before following a package example. The `0.1.0` package source does not, by itself, change which release archive is linked from the downloads page.

## Capability boundaries

The native Windows SDK supports raw BIN/freestanding, Windows console, Windows GUI, Linux ELF64, and native-library project templates. Native N# packages (`.ill`) support N# source and AMD64 COFF object members, explicit exports and imports, exact-version dependencies, `#compile.exclude`, and source-scoped `#autoimport`. Native library projects can create `.ill` packages.

The host Python compiler has additional output and object workflows, including PE32+, PhobOS PEX, ELF64, and host package/C interoperability paths. Do not assume a host command or feature is available in the native Windows tools. Use the help output from the compiler selected by your project.

Known native package and linker limits include no C-source package compilation, no C-header imports, no transformed import names, and no ordinary static archive members. x64 COFF short import objects support function imports by name or ordinal and data imports through `__imp_` symbols. Windows resource input must be a COFF resource object, such as one produced by `cvtres.exe`; raw `.res` input is not supported. The native compiler still has a narrower language subset than the host implementation, including incomplete string and aggregate support.

There is no UEFI or bootable image target, complete platform ABI, or general-purpose runtime. The native compiler has repeatedly compiled its current source through Windows x64 Stages 2–4 with matching later-stage outputs. That demonstrates repeatable self-compilation for this compiler source and target; it does not demonstrate full language completeness or equivalence for all inputs. See the [performance notes](/reference/performance/) for a scoped native N# versus CPython microbenchmark.

## Website

This documentation is maintained separately from the compiler in [nsharpp/nsharpp.github.io](https://github.com/nsharpp/nsharpp.github.io) and deployed with GitHub Actions to [nsharpp.github.io](https://nsharpp.github.io/).
