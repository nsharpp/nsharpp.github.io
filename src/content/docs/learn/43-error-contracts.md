---
title: Error contracts
description: Decide how N# functions communicate invalid inputs and unsuccessful work.
---

## Objectives

- State a function's failure behavior before implementing it.
- Distinguish a valid result from a failure signal.
- Keep error checks close to the operation that can fail.

## Specify success and failure

A function contract should explain its accepted inputs, its result on success, and what happens when the request cannot be completed. “Returns an integer” is not enough if callers cannot tell whether a value is a real answer or an error marker. Pick a representation that is clear for the project and supported by the compiler path in use.

For a small command-line program, a helper can return a status code while writing a result to an output location, or the program can define a small result convention using values the caller can distinguish. The exact design depends on the available N# features. Avoid inventing syntax for optional or tagged result types if the native compiler does not support it. Document the convention in the function comment and test each branch.

Check failure immediately after the operation that can fail. This keeps the original cause visible and prevents later code from treating partial state as complete. If a function owns cleanup or modifies a buffer, also define what remains changed after failure. “The function returned an error” does not automatically mean it rolled back earlier writes.

At the program boundary, convert internal status into the behavior the user can observe: a printed message, a nonzero process return, or another documented result. This lesson describes the contract; available console and exit behavior depends on the selected project template.

## Common mistakes

- Returning a value that can also be a valid success result without a way to distinguish it.
- Checking failure only after using an invalid result.
- Leaving buffer or state changes unspecified when a function fails.
- Treating every nonzero value as the same error without documenting it.

## Exercise

Design a contract for a helper that converts a byte to a decimal digit. State its valid input range and what the caller receives for a byte outside that range.

<details>
<summary>Show solution</summary>

For example: accept only byte values for ASCII `'0'` through `'9'`; on success return the numeric value 0 through 9. On invalid input, return a documented failure status and do not claim the result output is valid. The project must choose a representation its compiler supports.

</details>

## Quick quiz

<details>
<summary>Show answers</summary>

1. What must a caller know about failure? **How it is represented and what state may have changed.**
2. When should a failure be checked? **At the operation boundary, before using its result.**

</details>
