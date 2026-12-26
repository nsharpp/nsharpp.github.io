---
title: Reproducible builds and evidence
description: Make build results traceable to inputs, tools, targets, and checks.
---

## Objectives

- Record enough information to reproduce a build.
- Separate validation evidence from claims about correctness.
- Plan a compact verification ladder for a change.

## Make the build explain itself

A build result is useful only when its inputs are known. Record the source revision, SDK/compiler version, target, project configuration, and exact command. Keep generated outputs separate from source inputs so a clean build can reveal hidden dependencies. If environment variables or external tools affect the result, write those down too.

Use a verification ladder. First check source and project configuration. Then build from a clean output directory. Run the smallest relevant test, followed by the application in the intended environment. For a toolchain change, add focused regression coverage and a self-hosting or compatibility check where applicable. Save logs with the artifact or release evidence so a later person can see what actually ran.

Evidence has boundaries. A successful compile shows that the compiler accepted the inputs. A passing test shows the tested behavior for that case. A successful local launch does not prove that every target works. A bootstrap stage that reproduces another stage is evidence about that chain, not proof that the compiler implements every language feature.

Prefer one precise claim per piece of evidence. For example: “This commit built the Windows console template with SDK 0.0.7-alpha and its smoke test exited with code zero.” That statement is easier to assess than “the toolchain works.”

## Common mistakes

- Recording only the output binary and omitting tool versions.
- Treating one smoke test as proof of all behavior.
- Reusing stale generated files without noticing.
- Claiming a broader target matrix than was actually tested.

## Exercise

List five fields you would include with a downloadable compiler example so another person can reproduce its build.

<details>
<summary>Show solution</summary>

Source revision, SDK version, target, project configuration, and build command are a useful core. Add relevant environment/tool versions and test results when they affect the outcome.

</details>

## Quick quiz

<details>
<summary>Show answers</summary>

1. Does a passing test prove every target works? **No.**
2. Why separate a clean output directory? **It exposes undeclared dependencies on stale artifacts.**

</details>
