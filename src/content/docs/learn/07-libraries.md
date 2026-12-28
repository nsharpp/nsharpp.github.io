---
title: Libraries and packages
description: Learn the implemented .ill format and its current toolchain limits.
---

## Objectives

- Explain what a `.ill` package contains.
- Understand explicit selection and exports.
- Distinguish host SDK support from native SDK support.

An `.ill` package is a ZIP package with a manifest and explicit `.exports` declarations. Projects select package files in `.link`; libraries are not linked automatically. The export list defines the package boundary, and source code imports only the symbols it uses.

The host compiler and native SDK both support selected `.ill` workflows, but their capabilities differ. The native SDK validates manifests, exports, exact-version dependencies, and imports, then statically links N# source or supported AMD64 COFF object members. It can also create native library packages. Native package builds do not compile C source or import C headers. The host toolchain has additional C interoperability paths, which still depend on object format and ABI compatibility. Check the [NSDK reference](/tools/nsdk/) for the current limits.

The 0.1.2 SDK bundles optional Base64, checksums, bit operations, fixed-point math, geometry, path helpers, graphics, and Windows API wrappers in addition to the foundational packages. The package version is 0.1.0; it is separate from the SDK version. See the [standard library catalog](/reference/standard-library/) for exports, buffer rules, and target requirements. An older installed SDK may not contain the packages described there.

Before adding a package, answer three questions: which exact package file is selected, which names does it export, and which of those names does your source import? If any answer is implicit, the project configuration is incomplete.

## Common mistakes

- Expecting implicit library discovery.
- Assuming a package dependency is fetched from a registry.
- Assuming the native SDK implements the host compiler's `.ill` features.

## Exercise

Does selecting an `.ill` package automatically expose every symbol?

<details>
<summary>Show solution</summary>

No. The package must export a name, and the program must explicitly import it.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. What file declares a package's public API? **Its `.exports` file.**
2. Does the native SDK compile C source members in `.ill` packages? **No.**

</details>
