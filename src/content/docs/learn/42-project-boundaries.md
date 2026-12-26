---
title: Designing a project boundary
description: Decide what belongs in N# source, NSDK configuration, and generated output.
---

## Objectives

- Separate source inputs from build settings and generated files.
- Keep one clear entry point for an application.
- Make the intended build reproducible from a clean checkout.

## Give each part one job

A project is easier to understand when its files have distinct roles. N# source describes program behavior. `nsdk.json` describes the project inputs, target, entry, and output choices supported by the installed SDK. Generated binaries and intermediate files are results of the build, not source inputs. A README explains the commands and assumptions to a person opening the project later.

Start with the native template that matches the real target. Keep the generated startup and platform code until the baseline builds and runs. Then add one behavior at a time. If the project has several source files, name them by responsibility and explicitly configure the inputs or source directories. Never depend on an undeclared file being picked up just because it happens to sit nearby.

Keep output paths predictable and separate from the source tree where practical. A clean build should be able to remove generated output and recreate it from tracked inputs. If a binary is intentionally committed, record why and how it was produced. Otherwise, make sure the project can build it again.

## Trace a build from inputs to output

For every command, identify the project file it reads, the source files it compiles, the target it selects, and the artifact it writes. If a command unexpectedly uses a different compiler, target, or output directory, inspect environment overrides and the current working directory before editing source.

## Common mistakes

- Editing generated output and expecting the next build to preserve it.
- Assuming nearby source files are automatically part of the project.
- Hiding target choices in a shell command that nobody records.
- Changing the template before establishing a known-good baseline.

## Exercise

For a small console project, name one tracked input, one build setting, one generated artifact, and one piece of documentation a teammate needs.

<details>
<summary>Show solution</summary>

A source file such as `src/main.n`, an `nsdk.json` target or entry setting, the built console executable, and a README with the SDK version plus check/build/run commands are a reasonable set.

</details>

## Quick quiz

<details>
<summary>Show answers</summary>

1. Is a built executable normally a source input? **No; it is a build result.**
2. What should decide included source files? **The project configuration and explicit build inputs.**

</details>
