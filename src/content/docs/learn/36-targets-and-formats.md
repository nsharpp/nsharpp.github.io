---
title: Targets and executable formats
description: Match a build target to the loader and services that will run it.
---

## Objectives

- Distinguish a target from an output file format.
- Compare the native SDK's current output families.
- Choose a format by asking how the program will be loaded.

## Start with the environment

A target describes assumptions about where code will run. An output format describes how bytes and metadata are arranged for a loader or consumer. They are related, but not interchangeable: a PE file does not create Windows services, and ELF output does not provide Linux libraries automatically.

The published 0.1.3 native SDK includes templates for raw binary, freestanding output, Windows console, Windows GUI, Linux ELF64, and native-library projects. Use the template closest to the real deployment environment, then inspect the generated project settings and the release status for its limits. Raw output is useful when a separate loader owns startup. A console or GUI program needs the matching platform conventions. A library needs a consumer-compatible interface and object/package path.

NSLINK currently supports selected COFF link paths for flat binary, PE64, and static ELF64 output. The target's startup behavior matters: the documented ELF path uses a small `_start` wrapper and Linux syscalls, while a Windows PE program depends on Windows loader and subsystem behavior. A file extension is not proof that all platform features are present.

Before choosing, answer: who loads this file, what symbol starts it, where do arguments come from, how does it exit, and which runtime services can it call? If those answers are unknown, first build and run the matching SDK template unchanged.

## Common mistakes

- Treating architecture and executable format as the same setting.
- Expecting a raw binary to have a system loader's metadata.
- Selecting Linux or Windows output based only on the development machine.
- Assuming a library target includes an ABI that the consumer supports.

## Exercise

You develop on Windows but want a command-line executable that runs under Linux. Which questions should you answer before selecting the project template?

<details>
<summary>Show solution</summary>

Confirm the supported Linux target and ELF output path, the runtime and system-call assumptions, the entry behavior, and whether the available build environment can validate execution. Then use the Linux ELF64 template rather than choosing from the host OS alone.

</details>

## Quick quiz

<details>
<summary>Show answers</summary>

1. Is PE64 a complete runtime? **No, it is an executable format.**
2. What should decide the target? **The actual loader and services of the deployment environment.**

</details>
