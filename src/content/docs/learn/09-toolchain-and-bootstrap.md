---
title: Toolchain and bootstrap stages
description: Understand the host and native tools and the verified self-compilation milestone.
---

## Objectives

- Name the main N# tools and their roles.
- Distinguish the host compiler path from the native Windows toolchain.
- Describe what the current bootstrap result does and does not prove.

## Tool roles

NSDK creates and builds a project. NSC checks and compiles N# source. NSASM assembles a supported AMD64 subset. NSLINK links supported native object workflows. NSRUN executes a trusted flat image and is not a sandbox. The host Python compiler and native Windows tools have different options and support; use the help for the installed build.

## Self-hosting status

The published 0.1.0 SDK provides native tools; users do not need Python for the native workflow. During SDK creation, the Python-hosted bootstrap compiler seeded Stage 1. Stage 1 then built Stage 2, and later native stages rebuilt the same compiler source. For the checked Windows x64 build, Stage 2, Stage 3, and Stage 4 outputs were byte-identical. This is evidence for repeated self-compilation of this compiler source on that target. It does not show that the full language is implemented, that all compiler inputs behave equivalently, or that other targets are self-hosted. The prepared 0.1.1 archive no longer bundles the Python compiler.

The native compiler has grown beyond its earlier source-only package path: the current SDK validates and statically links supported N# and COFF members from `.ill` packages. It still has a narrower language subset than the host compiler, including incomplete string and aggregate support. Check [NSC](/tools/nsc/) and [release status](/reference/release-status/) before relying on a feature.

## Common mistakes

- Assuming NSDK templates and flags are identical in the Python and native implementations.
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
