---
title: Toolchain and bootstrap stages
description: Understand the host and native tools and the verified self-compilation milestone.
---

## Objectives

- Name the main N# tools and their roles.
- Describe the native Windows compiler bootstrap accurately.
- Describe what the current bootstrap result does and does not prove.

## Tool roles

NSDK creates and builds a project. NSC checks and compiles N# source. NSASM assembles a supported AMD64 subset. NSLINK links supported native object workflows. NSRUN executes a trusted flat image and is not a sandbox. The released toolchain is native; use the installed commands' help for their supported options.

## Self-hosting status

The published 0.1.5 SDK provides native tools; users do not need Python for the installed workflow. The release starts Stage 1 from a SHA-256-pinned native Stage 0 NSC executable, then builds each compiler stage with the previous native stage. Stage 2, Stage 3, and Stage 4 outputs were byte-identical. This is evidence for repeated self-compilation of this compiler source on Windows x64. It does not show that the full language is implemented, that all compiler inputs behave equivalently, or that other targets are self-hosted.

The current SDK validates and statically links supported N# and COFF members from `.ill` packages. Native NSC still has incomplete string and aggregate support. The former Python compiler is no longer shipped or maintained in this source tree. Check [NSC](/tools/nsc/) and [release status](/reference/release-status/) before relying on a feature.

## Common mistakes

- Assuming a successful self-hosted bootstrap proves that every language feature is implemented.
- Treating a successful bootstrap as proof that all requested language features are complete.
- Running an untrusted image with NSRUN.

## Exercise

Which tool runs a trusted raw image, and does it provide a security sandbox?

<details>
<summary>Show solution</summary>

NSRUN runs the image. No, it is not a sandbox.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. Which tool assembles AMD64 assembly? **NSASM.**
2. Does Stage 2–4 byte equality prove all N# features are implemented? **No.**

</details>
