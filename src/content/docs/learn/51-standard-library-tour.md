---
title: Tour of the optional standard libraries
description: Pick an N# library package by its API, storage model, and platform contract.
---

## Objectives

- Group the standard library packages by the work they perform.
- Identify which routines need caller-owned memory.
- Separate portable algorithms from Windows API wrappers.

## Choose the smallest package that fits

N# does not import a standard library automatically. The 0.1.3 SDK bundles optional packages for low-level bytes, text, arithmetic, allocation, collections, encoding, checksums, geometry, fixed-point values, paths, Windows APIs, and graphics. The package version is 0.1.0, separate from the SDK version. Read the [full library catalog](/reference/standard-library/) for exported names and exact contracts.

For byte operations, start with `Core` or the smaller `Memory` API. For bounded text, use `String`; its byte-oriented functions need lengths except `String.length`, which expects NUL termination. For numeric algorithms use `Math`, or `Fixed` when a Q32.32 fixed-point representation fits the problem. `Collections` provides selected `u64` structures backed by storage you supply. `Alloc` offers a caller-buffer bump allocator; it does not create an operating-system heap.

For common data tasks, `Base64` encodes and decodes canonical standard-alphabet input, `Checksum` provides CRC-32, Adler-32, and FNV-1a, and `Bits` provides fixed-width `u64` operations. `Geometry` uses integer coordinates and half-open rectangles. `Path` manipulates path strings lexically, without checking whether a path exists.

`FileSystem`, `Environment`, `Process`, and `Graphics` wrap Windows APIs. They are not portable substitutes for Linux services. For filesystem and process operations, handle validity, partial I/O, writable command lines, and buffer encodings are part of the call contract.

## Select and import explicitly

Keep the `.ill` file inside the project, add its relative path to `project.link`, then import a public symbol in the source file. Do not copy the whole library into a project without checking its platform and storage requirements. For the native NSDK source build, the package selection test confirms a source-only `.ill` can be selected from `project.link` and called by a consumer.

The SDK package files are version 0.1.0. An older installed SDK may not include these files. Check that the selected package is present and consult the installed build's help before using the examples.

## Common mistakes

- Assuming an optional package is available because a function name looks familiar.
- Treating a checksum as a cryptographic signature.
- Passing a byte pointer without a valid range and capacity.
- Using a Windows wrapper as if it were cross-platform.
- Assuming an `.ill` package automatically allocates memory.

## Exercise

Choose a package for each task: (a) strict standard Base64 decoding into a caller buffer, (b) a caller-owned `u64` stack, (c) a Windows file read, and (d) checking whether a byte range is valid UTF-8.

<details>
<summary>Show solution</summary>

(a) `Base64.decode`, (b) `Collections.stack_push` and `Collections.stack_pop`, (c) `FileSystem.open_read` and `FileSystem.read`, and (d) `String.utf8_valid`. The Windows filesystem calls require Windows; all calls still require valid caller-owned buffers.

</details>

## Quick quiz

<details>
<summary>Show answers</summary>

1. Are library packages imported automatically? **No.**
2. Which package checksums are cryptographic? **None; the listed checksum/hash functions are not cryptographic.**
3. What determines whether a library can be used on a target? **Its implementation, imports, and the selected compiler/linker capabilities.**

</details>
