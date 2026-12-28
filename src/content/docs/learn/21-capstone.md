---
title: 'Capstone: a small N# project'
description: Put the native SDK workflow, project structure, and language basics together.
---

## Objectives

- Create a new project with the published native 0.1.2 SDK.
- Check, build, and run it without Python.
- Explain the role of its source, project configuration, and link file.

## The brief

Create a small Windows console program with the `windows-console` template. Your deliverable is a project that builds through native NSDK and prints its greeting when run. Keep the generated platform code intact for the first pass; focus on learning the project layout and reliable build loop.

## Build in small steps

Open PowerShell and run:

```powershell
nsdk init CourseCapstone --template windows-console
cd CourseCapstone
nsdk check
nsdk build
nsdk run
```

Confirm that the program prints `Hello World!`. Then inspect the project:

1. Open `nsdk.json`. Find the entry, Windows target, PE format, source path, and output path.
2. Open `src/main.n`. Find `Main.main` and trace the calls that obtain a console handle and write bytes.
3. Open `project.link`. Confirm that it does not select a package for this template.
4. Run `nsdk check` again after any source edit, then run `nsdk build` and `nsdk run`.

The SDK commands are native executables in 0.1.2. Python is not part of this installed project workflow. The Python-hosted compiler may be useful for separate host-only targets, but it is not needed to complete this capstone.

## Extension challenges

- Change the project name and output path in `nsdk.json`, then confirm the new output appears after a build.
- Add a helper function in the same scope that returns an `i32`, and call it from `Main.main` without changing the Windows output declarations.
- Create a separate `raw-bin` project and compare its return value behavior with the console program's printed output.
- Write a short README containing the SDK version, commands used, expected output, and target.

After each change, keep a simple evidence log: command, result, and one sentence describing what changed. This makes regressions much easier to diagnose.

## Completion checklist

- `nsdk version` reports the installed 0.1.2 SDK.
- `nsdk check` succeeds.
- `nsdk build` creates the configured PE output.
- `nsdk run` prints the expected greeting.
- You can explain why the raw BIN comparison does not print text.
- You can identify one native-language limitation that you checked before extending the project.

## Common mistakes

- Replacing the project template before the original baseline has built.
- Changing the entry function name without updating `nsdk.json`.
- Assuming a successful compile proves the output will run on every operating system.
- Adding host-only language features to a native project without checking support.

## Exercise

What is the smallest reliable sequence after changing source code?

<details>
<summary>Show solution</summary>

Run `nsdk check`, then `nsdk build`, then `nsdk run`, and compare the result with the expected output.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. Does this capstone require Python? **No.**
2. What distinguishes a Windows console project from raw BIN? **The console project is a PE executable that calls Windows APIs for output; raw BIN has no console service.**

</details>
