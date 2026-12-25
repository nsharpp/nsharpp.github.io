---
title: Toolchain and bootstrap stages
description: Understand the host and native tools and the bounded self-hosting milestone.
---

## Objectives

- Name the main N# tools and their roles.
- Distinguish the host compiler path from the native Windows toolchain.
- Describe what the current bootstrap result does and does not prove.

## Tool roles

NSDK creates and builds a project. NSC checks and compiles N# source. NSASM assembles a supported AMD64 subset. NSLINK links supported native object workflows. NSRUN executes a trusted flat image and is not a sandbox. The host Python compiler and native Windows tools have different options and support; use the help for the installed build.

## Self-hosting status

The bootstrap compiler builds the native compiler, and later native compiler stages rebuild the same compiler source. The checked Windows x64 Stage 2, Stage 3, and Stage 4 outputs were byte-identical. That is evidence for repeated self-compilation of this compiler source on that target. It does not show that the full language is implemented, that all compiler inputs behave equivalently, or that other targets are self-hosted.

Native `.ill` package resolution, strings and aggregates remain incomplete in the native compiler. Check [NSC](/tools/nsc/) and [self-hosting status](/reference/release-status/) before relying on a host-only feature.

## Common mistakes

- Assuming NSDK templates and flags are identical in the Python and native implementations.
- Treating a successful bootstrap as proof that all requested language features are complete.
- Running an untrusted image with NSRUN.

## Exercise

Which tool runs a trusted raw image, and does it provide a security sandbox?

**Solution:** NSRUN runs the image. No, it is not a sandbox.

## Quick quiz

1. Which tool assembles AMD64 assembly? **NSASM.**
2. Does Stage 2–4 byte equality prove all N# features are implemented? **No.**
