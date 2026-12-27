---
title: Package boundaries and versions
description: Design an N# package interface that consumers can select and validate.
---

## Objectives

- Explain what an `.ill` package boundary exposes.
- Keep public exports separate from implementation details.
- Check exact dependency selection and target compatibility.

## Make the interface deliberate

A native `.ill` package gives an N# project an explicit package boundary. The package can provide N# source and supported AMD64 COFF object members. The SDK validates package metadata, exports, dependency versions, and imports before selecting the package for a build. A package should expose only what consumers need; internal helpers belong to the implementation.

Choose function signatures that are easy for a consumer to use and document. Record parameter widths, result meaning, pointer and buffer rules, and failure behavior. Keep the interface small until you have a concrete second consumer. A small public surface is easier to test and change than a package that exports every implementation symbol.

Dependencies should be explicit and versioned. The native package workflow uses exact-version dependencies, so update the consumer's selection intentionally when a dependency changes. Do not assume a package built for one target or ABI is automatically compatible with another. Check the package and project settings using the installed SDK's help and inspection commands.

The current first-party package list and per-function contracts are in the [standard library catalog](/reference/standard-library/).

Native packages do not compile C source or import C headers in this release. Windows imports are limited to supported x64 COFF short import objects for function-by-name imports. These are separate interoperability limits; an `.ill` file does not erase them.

## Common mistakes

- Relying on a package file being present without explicitly selecting it.
- Exporting internal symbols as a shortcut.
- Updating a package without updating exact dependency versions.
- Treating `.ill` as a universal cross-language or cross-target ABI.

## Exercise

Before publishing a `geometry` package, name four facts a consumer needs in order to call its `area` function safely.

<details>
<summary>Show solution</summary>

The function's exact name and signature, input units and valid range, result units and behavior, and failure or overflow rules. The consumer also needs the package version and compatible target information.

</details>

## Quick quiz

<details>
<summary>Show answers</summary>

1. Are dependencies selected implicitly by file proximity? **No, configure imports explicitly.**
2. Does `.ill` mean C headers are supported? **No.**

</details>
