---
title: Release checklist for an N# project
description: Prepare a clean, reviewable build and handoff for another N# developer.
---

## Objectives

- Rebuild a project from tracked inputs.
- Record the exact SDK, target, and commands used.
- Describe verified behavior and known limits accurately.

## Before sharing the project

Start with a clean output directory and confirm the project contains every required source file, package selection, and configuration value. Run `nsdk version`, `nsdk doctor`, and `nsdk check`. Then build for the intended target and run the result in the environment it was designed for. Test normal, boundary, and invalid input paths if the program accepts input.

Review the artifact itself: confirm its path, format, and target. If you have an object or package boundary, verify the expected exports and dependency versions. If you produce Windows resources, confirm the resource object came from the conversion step. Keep temporary objects and executables out of the source tree unless they are deliberate release assets.

Write a handoff that says exactly what you checked. Include source revision, SDK version, target, configuration, commands, observed outputs, and any external tools. Record untested targets or behavior as untested. Do not turn “it compiled on my machine” into a claim that every OS, ABI, or compiler implementation supports the project.

For a published binary, provide a checksum from the same artifact that was tested and identify its target. A checksum helps detect accidental changes; it does not prove that the binary is safe or correct.

## Common mistakes

- Shipping an artifact that came from a dirty or undocumented build.
- Omitting the SDK version and target from release notes.
- Claiming all-target support from one local run.
- Providing a checksum for a different file than the published one.

## Exercise

Write a one-sentence release claim for a Windows console project that passed check, build, and run on your machine, but was not tested on Linux.

<details>
<summary>Show solution</summary>

“This source revision was checked, built, and run as a Windows console project with N# SDK 0.0.7-alpha; Linux behavior has not been tested.” Include the exact commands and observed output in the surrounding release notes.

</details>

## Quick quiz

<details>
<summary>Show answers</summary>

1. Does a checksum prove correctness? **No; it helps identify file changes.**
2. What does a release claim need to state? **What version, target, commands, and behavior were actually verified.**

</details>
