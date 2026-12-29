---
title: Self-hosting in detail
description: Read the N# bootstrap stages and state exactly what self-hosting evidence means.
---

## Objectives

- Explain a staged compiler bootstrap.
- Describe the verified N# self-hosting chain accurately.
- Separate reproducibility from feature completeness.

## Why stages matter

A compiler written in its own language cannot compile itself before some compiler already exists. A bootstrap starts with a seed compiler, uses it to build a compiler written in the language, then uses that compiler to build a later stage. Comparing stage outputs can reveal whether the compiler can compile its own implementation consistently.

For N# 0.1.5, the release uses a SHA-256-pinned native NSC Stage 0 executable to seed Stage 1. Native Stages 1 through 4 build one another. Stages 2 through 4 are byte-identical. This is evidence that the checked Windows x64 stages can build the compiler source consistently in that environment. It does not show that every N# construct is implemented, that every platform behaves identically, or that the compiler has no bugs.

Read bootstrap evidence with its conditions attached: which seed was used, which target and host were involved, whether artifacts matched byte for byte, and which tests ran. If only one target has a verified chain, state that target. If a feature is missing from native NSC, a successful bootstrap does not erase the limitation; the compiler source may not exercise that feature.

Self-hosting is a property of the compiler implementation and build path. For a learner, it is not an installation requirement: the released self-hosted SDK can be used without installing Python. Python remains part of repository automation only; it is not the compiler seed or runtime.

## Common mistakes

- Saying “self-hosted” means no seed compiler was ever needed.
- Treating identical output as proof of language completeness.
- Omitting the host, target, or stage numbers from a claim.
- Confusing developer bootstrap tooling with the installed SDK workflow.

## Exercise

Rewrite this claim so it is defensible: “N# compiles itself everywhere and therefore has no compiler bugs.”

<details>
<summary>Show solution</summary>

“On the verified Windows x64 bootstrap path, native stages 2–4 were built by the native compiler and the recorded later-stage outputs were byte-identical. This supports consistency for that chain; it does not establish all-target support or absence of compiler bugs.”

</details>

## Quick quiz

<details>
<summary>Show answers</summary>

1. What seeds Stage 1 in the 0.1.5 release? **A SHA-256-pinned native NSC Stage 0 executable.**
2. What do byte-identical later stages establish? **Consistency for the recorded build chain, not completeness.**

</details>
