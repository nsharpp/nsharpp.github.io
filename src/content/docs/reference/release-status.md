---
title: Release and capability status
description: Current public release, verified toolchain capabilities, and known limits.
---

# Release and capability status

This page separates the released Windows SDK from features available only in the host compiler or a particular native tool.

## Current release

**N# Development Kit 0.0.7-alpha** is the current public prerelease for Windows x86-64. It ships native, self-hosted SDK tools; Python is not required for normal installation or use. The release includes the portable SDK ZIP, its SHA-256 checksum, the Windows MSI, and the MSI checksum. The published MSI passed install, upgrade from 0.0.6, uninstall, and fresh-install checks; the installed SDK reports version 0.0.7-alpha and `nsdk doctor` passes.

- [Release notes and all assets](https://github.com/Tobias30yt/nsharp-releases/releases/tag/v0.0.7-alpha)
- [Download and checksum instructions](/downloads/)
- [N# compiler and SDK source](https://github.com/Tobias30yt/nsharp)

The source regression suite passed 120 tests. Both WSL execution tests passed; the optional PhobOS comparison was skipped because `PHOBOS_ROOT` was not configured. This evidence is for the source and release checks recorded in the N# repository, not a claim that every possible input is supported.

## Standard-library source catalog

The compiler source tree now contains an optional library catalog at package version **0.1.0**. It adds Base64, bit operations, checksums, integer geometry, Q32.32 fixed-point arithmetic, lexical paths, Windows filesystem/environment/process wrappers, and graphics, alongside the earlier core, text, math, allocator, and collection packages. These are explicit `.ill` packages, not automatic imports or a mandatory runtime. The [standard library catalog](/reference/standard-library/) documents each API and its limits.

Package version is distinct from the version of an installed SDK. Check that the `.ill` files are included with the SDK or build they are using before following a package example. The `0.1.0` package source does not, by itself, change which release archive is linked from the downloads page.

## Capability boundaries

The native Windows SDK supports raw BIN/freestanding, Windows console, Windows GUI, and Linux ELF64 project targets. Native N# packages (`.ill`) support N# source and AMD64 COFF object members, explicit exports and imports, exact-version dependencies, `#compile.exclude`, and source-scoped `#autoimport`. Native library projects can create `.ill` packages.

The host Python compiler has additional output and object workflows, including PE32+, PhobOS PEX, ELF64, and host package/C interoperability paths. Do not assume a host command or feature is available in the native Windows tools. Use the help output from the compiler selected by your project.

Known native package and linker limits include no C-source package compilation or C-header imports, no ordinary static archive members, and no data or ordinal imports from Windows import libraries. Function-by-name x64 COFF short import objects are supported. Windows resource input must be a COFF resource object, such as one produced by `cvtres.exe`; raw `.res` input is not supported. The native compiler also has a narrower language subset than the host compiler, including incomplete string and aggregate support.

There is no UEFI or bootable image target, complete platform ABI, or general-purpose runtime. The native compiler has repeatedly compiled its current source through Windows x64 Stages 2–4 with matching later-stage outputs. That demonstrates repeatable self-compilation for this compiler source and target; it does not demonstrate full language completeness or equivalence for all inputs.

## Website

This documentation is maintained separately from the compiler in [nsharpp/nsharpp.github.io](https://github.com/nsharpp/nsharpp.github.io) and deployed with GitHub Actions to [nsharpp.github.io](https://nsharpp.github.io/).
