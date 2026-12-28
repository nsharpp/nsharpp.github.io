---
title: Toolchain diagnostics in practice
description: Choose the next N# diagnostic command based on the failure stage.
---

## Objectives

- Identify which toolchain stage produced a failure.
- Use NSDK diagnostics to collect environment and project facts.
- Keep a minimal reproduction when reporting a problem.

## Follow the failing stage

Begin with `nsdk version` and `nsdk doctor` to see which installed SDK and tools are active. If the command is not found, check the installation and current PowerShell PATH. If the project cannot be read, confirm the current directory and inspect `nsdk.json`. If source checking fails, use `nsdk check` and fix the first diagnostic before chasing later messages.

If source checking succeeds but linking fails, inspect the selected target, entry symbol, package versions, object formats, and tool capability report. A linker cannot resolve an absent symbol or apply a relocation it does not support. If the output builds but will not launch, check whether the target belongs to the current operating system and whether the chosen runner supports that artifact. `nsdk inspect`, `nsdk env`, and the specific tool's `help` output provide different kinds of evidence; use the one that matches the question.

Keep the first failing command and full output. Then reproduce the problem with the smallest project that still fails. Include the SDK version, target, relevant project settings, and whether the same behavior occurs with the stock template. This makes a report actionable without requiring someone to guess your environment.

Remember that `nsdk test` in the published 0.1.2 SDK aliases a source check. It is not a test discovery runner. Use explicit runtime checks for behavior and label which platform and build you tested.

## Common mistakes

- Changing several project settings before identifying the failing stage.
- Reporting only the last error after a chain of earlier diagnostics.
- Confusing an unsupported target with a source-language error.
- Calling `nsdk test` an executed test suite in this release.

## Exercise

`nsdk check` passes, but the link says an external symbol is unresolved. List three facts to inspect.

<details>
<summary>Show solution</summary>

Check whether an input object or package defines the symbol, whether the spelling and export are correct, and whether the selected object format and link workflow can consume that input.

</details>

## Quick quiz

<details>
<summary>Show answers</summary>

1. Which command helps identify installed tool paths? **`nsdk env` (and `nsdk doctor` for diagnostics).**
2. Does a passing source check prove the executable launches? **No.**

</details>
