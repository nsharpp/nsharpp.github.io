---
title: Packages and imports
description: Understand exports, explicit dependencies, and native package limits.
---

## Objectives

- Describe the role of an `.ill` package and its exports file.
- Trace a dependency from project selection to source import.
- Identify which package member formats the native SDK supports.

## A package defines a boundary

An `.ill` package is a ZIP-based N# library package. It contains a manifest, an export declaration, and implementation members. A package does not become available just because a file exists beside the project. The project selects the package, and source imports the public symbols it needs.

An export declaration describes the package's public API. The package implementation may include private helper functions that are not exposed to consumers. Exact dependency versions matter: if a package requires one version and the project selects a different version, the build should stop and tell you about the mismatch.

## Native SDK workflow

The native SDK can create an `native-library` project and build `.ill` packages from N# source and supported AMD64 COFF object members. The library project uses `library.json` and `library.exports`. A consuming project selects a package in its `.link` file and imports exported names explicitly. Source-scoped `#autoimport` can be used when the project intentionally configures it; it does not mean every library symbol is automatically public.

The native Windows SDK does not compile C source members or import C headers from packages. Its Windows import-library subset supports x64 function-by-name COFF short import objects, not data imports, ordinal imports, transformed names, or arbitrary static archives. Host compiler package workflows have additional C and object-format options, but those are not interchangeable with native NSDK commands.

For concrete first-party packages, open the [standard library catalog](/reference/standard-library/). It distinguishes portable byte and math routines from Windows-only wrappers and calls out each API's ownership and capacity rules.

## Design a small library on paper

Before writing an implementation, choose a narrow API. Name one function, write its exact parameter and result types, and decide whether consumers need it. Add only that declaration to the exports file. Then list the package file in the consuming project's `.link` configuration and add an explicit source import. This order makes it easier to spot a missing export or import before a larger build fails.

## Common mistakes

- Assuming package discovery automatically links every package.
- Importing a private function that is absent from the exports declaration.
- Selecting a dependency version that does not match the manifest.
- Assuming the native SDK compiles a C source file inside the package.

## Exercise

What three steps make a package function available to a consumer?

<details>
<summary>Show solution</summary>

Select the package in the project configuration, declare the symbol in the package exports, and import that symbol in the consumer source.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. What file declares a package's public API? **Its exports file, such as `library.exports`.**
2. Does native NSDK compile C-source package members? **No.**

</details>
