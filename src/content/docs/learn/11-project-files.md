---
title: Project files and configuration
description: Learn what the native NSDK reads before it builds an N# project.
---

## Objectives

- Find `nsdk.json`, the source file, and the `.link` file.
- Explain what the project entry point and output format select.
- Make one safe project configuration change.

## A project is more than one source file

When you run `nsdk init App --template windows-console`, NSDK creates a directory with a project configuration, source code, and link configuration. The project configuration is `nsdk.json`. It records the project name, N# entry function, target, ABI, output file, and format. The source file contains the program. Each `.n` file names a `.link` file at its top, even when that link file has no packages in it.

The generated console project uses a Windows x64 target and creates a PE executable. A raw template uses the `x86_64-none` target and emits a flat BIN image. The target and output format are connected choices; renaming `.bin` to `.exe` does not turn a raw image into a Windows executable.

## Read the project before changing it

From the project directory, inspect `nsdk.json` and find these fields:

| Field | What it controls |
| --- | --- |
| `source` | The initial source file path. |
| `entry` | The qualified N# function the program starts at. |
| `target` | The target environment selected for the build. |
| `build_format` | The output kind, such as `pe` or `bin`. |
| `output` | The file NSDK writes when the build succeeds. |

The native project format also has optional fields for source directories, object files, assembly files, libraries, and build profiles. Those fields activate different tools and capabilities. Add them only when the project needs them and the installed tools report support.

## Safe first change

Change the project `name`, then run `nsdk check` and `nsdk build`. A name change should not alter the program's behavior. If the check or build fails after that edit, compare the edited file against the original template before changing N# source.

## Common mistakes

- Editing `entry` without matching the qualified function in source.
- Treating `build_format` as a filename extension only.
- Assuming `.link` lists source files; it selects packages and related import directives.
- Adding optional object fields before confirming the installed tools support them.

## Exercise

Which project field should you inspect if NSDK cannot find the requested start function?

<details>
<summary>Show solution</summary>

Check `entry` in `nsdk.json` and confirm that the matching qualified function exists in the source files.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. What file describes the native SDK project? **`nsdk.json`.**
2. Does changing a file extension change the target format? **No.**

</details>
