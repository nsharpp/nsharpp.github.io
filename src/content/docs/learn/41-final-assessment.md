---
title: Final assessment and next steps
description: Review the N# course by designing, building, and explaining a small project.
---

## Objectives

- Choose a project structure and target deliberately.
- Explain how types, control flow, memory, and packages shape a program.
- Produce evidence for a build without overstating what it proves.

## Assessment project

Design a tiny command-line program that accepts a fixed set of input values, computes a result, and reports success or failure. You may implement it with the native Windows console template. Keep the program in at least two source files, give each helper a clear purpose, and document the integer widths and boundary behavior. If you reuse a helper from a package, select the `.ill` interface explicitly through NSDK.

Before building, write down the target, entry point, inputs, output behavior, and the build command. Then use the installed SDK to check, build, and run the project. Test a normal case, a boundary case, and an invalid case. If any step fails, record the exact message and classify it as project configuration, compiler, linker, loader, or runtime behavior before making a change.

## Explain your result

Prepare a short handoff with the source revision, N# SDK version, selected target, project inputs, commands, and observed outcomes. Describe one limitation that affects your design and one thing you have not tested. If you used the host compiler for an example, label that evidence as host-only; do not silently transfer it to native NSC.

## Common mistakes

- Starting implementation before choosing input and error behavior.
- Testing only the happy path.
- Claiming a platform works because it built on another platform.
- Leaving out the SDK version or exact command from the handoff.

## Exercise

What evidence would you give a reviewer to support the claim: “This small project builds and runs with the N# 0.0.7-alpha Windows console SDK”?

<details>
<summary>Show solution</summary>

Provide the source revision, SDK version, generated project configuration, exact check/build/run commands, and the observed exit/result for the tested cases. State that the evidence covers the tested Windows console environment and list any untested target or behavior.

</details>

## Quick quiz

<details>
<summary>Show answers</summary>

1. Does a Windows run establish Linux runtime behavior? **No.**
2. What should a useful handoff include? **Version, target, inputs, commands, outcomes, and limits.**

</details>
