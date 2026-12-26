---
title: Loaders, runners, and runtime services
description: Tell apart executable loading, the N# runner, and services supplied by an operating system.
---

## Objectives

- Describe the separate jobs of a loader and a runner.
- Identify which runtime services a program assumes.
- Avoid reading more capability into a successful launch than it proves.

## Three separate jobs

A loader maps an executable into memory, prepares its initial state, and transfers control to its entry point. A runner can provide a development workflow around a program, such as selecting or launching a supported artifact. Runtime services are the operations the program can use after startup: output, file access, allocation, process exit, or operating-system calls.

These jobs can be combined in a tool, but they are still separate questions. NSRUN is the native N# runner and should be used according to the installed kit's help and target support. A native console template may provide startup code for a particular platform. A flat binary may instead depend on an external loader. A Linux ELF image can enter through its startup symbol and then use the services built into that path; this does not imply a general libc runtime.

When a program starts but cannot print, inspect the output service rather than the instruction encoder. When the loader rejects the image, inspect format, architecture, and entry details before debugging application logic. When a system call fails, check the operating-system contract and permissions. One successful launch confirms only that the tested artifact started in that environment.

## Common mistakes

- Calling every startup component “the runtime.”
- Assuming a runner supplies arbitrary library functions.
- Treating a program that launches as fully validated.
- Debugging application calculations when the output service is unavailable.

## Exercise

Classify each problem: (a) the OS says the file format is invalid, (b) the program starts but displays no text, (c) a file read returns an error.

<details>
<summary>Show solution</summary>

(a) loader or image format; (b) output service or program path; (c) file service, path, or permissions. More evidence may be needed inside each category.

</details>

## Quick quiz

<details>
<summary>Show answers</summary>

1. Does a runner automatically provide file APIs? **No.**
2. What does a successful launch prove? **That this artifact started in this tested environment.**

</details>
