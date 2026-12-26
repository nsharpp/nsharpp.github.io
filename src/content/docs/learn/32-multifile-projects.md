---
title: Multi-file SDK projects
description: Organize a native N# project into small source modules and build it with NSDK.
---

## Objectives

- Separate a program into files with clear responsibilities.
- Configure NSDK to include source directories and entry files.
- Distinguish source inclusion from package imports.

## Start with a project boundary

A multi-file project is still one program. One file normally owns the entry point, while helper files define functions and types used by that entry point. Keep the entry file small: parse the request, call a helper, and return a result. Put reusable calculations in a module whose name explains its job.

In a native SDK project, the project configuration tells NSDK which source inputs and directories belong to the build. Do not rely on the current shell directory to imply that every neighboring file is part of the program. Keep generated output in the configured build directory and source files in the source tree. This makes clean builds easier to repeat and review.

## Source files and package imports are different

Adding a source directory compiles source into the current program. An explicit package import instead consumes a package interface such as `.ill`. These are different boundaries: source composition is useful while developing one application; a package boundary is useful when a library is built and consumed as a separately selected artifact.

Use the native template and its generated project file as the shape to follow. Names and options can differ by template, so inspect `nsdk help` and the generated configuration before copying commands from another project. Build and run the smallest project first, then add a second file and rebuild. If the build stops finding a helper, check the project input list before changing the function itself.

## Common mistakes

- Assuming a file is included just because it is beside the entry file.
- Giving two files competing entry points.
- Treating a source directory as an exported package interface.
- Mixing generated artifacts into the source directory without a reason.

## Exercise

Plan a two-file console program. Write down which file owns `main`, which helper it calls, and which NSDK project setting makes the helper source part of the build. Then name one reason you might later turn that helper into a library package.

<details>
<summary>Show solution</summary>

Keep `main` in the application entry file and put the reusable calculation in a helper source file. Configure the project's source inputs or source directories to include both. A stable helper used by multiple projects is a good candidate for a separately built `.ill` package.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. Does a neighboring source file automatically belong to every NSDK build? **No; project inputs determine that.**
2. Is a source directory the same as a package import? **No.**

</details>
