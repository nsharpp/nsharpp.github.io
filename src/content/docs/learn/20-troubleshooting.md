---
title: Troubleshooting builds
description: Use native NSDK diagnostics to narrow down project failures.
---

## Objectives

- Separate project, source, tool, and runtime failures.
- Choose the next diagnostic command instead of making random edits.
- Record enough information for another developer to reproduce a problem.

## Start with the exact command and output

When a build fails, copy the exact command, the complete diagnostic, and the project files involved. Preserve the first error; later errors can be consequences of it. Make one change at a time so you can tell which edit changed the result.

Use the native SDK's `version`, `doctor`, and `env` commands to establish which tools and environment are active. Use `nsdk inspect` to see the configured project fields, `nsdk check` to validate the current source, and `nsdk build` after the check passes. The exact options can vary between builds, so `nsdk <command> --help` from the installed SDK is the authority for that version.

## A failure-isolation ladder

1. **Command not found:** open a new PowerShell window after installation; check `nsdk version` and `nsdk doctor`.
2. **Project not found or invalid:** confirm that the current directory contains `nsdk.json`, then inspect its source and output paths.
3. **Source diagnostic:** run `nsdk check`, read the first file and line reported, and compare the declaration with the expected type or name.
4. **Build or link failure:** check the target, output format, entry function, selected package versions, and whether required tool capabilities are present.
5. **Program runs incorrectly:** compare expected behavior with actual output, then reduce the project to the smallest case that still fails.

`nsdk test` in this release aliases a source check; it does not discover and execute a project test suite. For runtime testing, run the built program and check its output or return behavior for the selected target.

## Environment matters

Native NSDK is self-hosted and does not require Python. If you also use Python-hosted tools, record that choice separately so a helper command does not accidentally use a different compiler than the SDK project. For Linux output, run the result in Linux; a Windows host does not execute an ELF64 binary directly. For raw BIN, use the expected loader and manifest contract instead of treating it as a regular Windows executable.

## Common mistakes

- Installing an SDK but continuing to use an old open terminal with an outdated PATH.
- Changing the source, target, and project settings at the same time.
- Treating a warning from one compiler implementation as a result from another.
- Calling `nsdk test` a runtime test when it only checks source.

## Exercise

The source check passes, but `nsdk run` cannot start the output. Which facts would you check first?

<details>
<summary>Show solution</summary>

Check whether the build produced the configured output, whether the target is runnable on this operating system, and whether `nsdk run` has the required runner or platform support.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. Which command checks the project before building? **`nsdk check`.**
2. Does `nsdk test` run a discovered test suite in the published 0.1.2 SDK? **No; it aliases a source check.**

</details>
