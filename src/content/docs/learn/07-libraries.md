---
title: Libraries and packages
description: Learn the implemented .ill format and its current toolchain limits.
---

## Objectives

- Explain what a `.ill` package contains.
- Understand explicit selection and exports.
- Distinguish host SDK support from native SDK support.

The host toolchain supports `.ill` ZIP packages with a manifest and mandatory `.exports` declarations. Projects explicitly select package files in `.link`; libraries are not linked automatically. The package API controls which symbols may be imported. Source packages can be linked statically by the host compiler. C interoperability and native object support have additional format and ABI constraints described in the language and SDK reference.

The native NSDK does not yet implement `.ill` parsing, dependency resolution, export validation, or static linking. Therefore this topic is supported by the host toolchain only. Verify which compiler your project invokes before following package instructions.

No code example is included here because package operations depend on a host SDK project and explicit compiler selection; the technical reference documents the full verified manifest and command syntax.

## Common mistakes

- Expecting implicit library discovery.
- Assuming a package dependency is fetched from a registry.
- Assuming the native SDK implements the host compiler's `.ill` features.

## Exercise

Does selecting an `.ill` package automatically expose every symbol?

**Solution:** No. Only names declared in the package exports and imported by the program are available across package boundaries.

## Quick quiz

1. What file declares a package's public API? **Its `.exports` file.**
2. Does native NSDK currently link `.ill` packages? **No.**
