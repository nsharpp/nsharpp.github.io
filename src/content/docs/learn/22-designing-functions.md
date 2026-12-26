---
title: Designing functions
description: Decompose a task into small functions with explicit inputs and results.
---

## Objectives

- Identify one responsibility for a function.
- Match parameters and results to the work a function performs.
- Trace a direct function call through its inputs and output.

## Start with the value flow

A useful function has a clear job. Write down what information it needs, what result it produces, and what it should not change. Parameters are the inputs; the declared result type describes the output. The caller remains responsible for deciding what to do with that output.

```nsharp verify=42
#link main.link

class Main (
    fn add[a: i32, b: i32] -> i32 (
        return a + b
    )
    fn main[] -> i32 (
        let subtotal: i32 = add[40, 2]
        return subtotal
    )
)
```

The helper `add` does one job: it returns the sum of its two arguments. `main` chooses the arguments and returns the helper's result. The sample is intentionally small, but the same separation helps when functions contain several steps.

## Keep responsibilities narrow

If a function both parses input, changes global state, chooses a platform API, and formats an output, it is difficult to test and reason about. Separate those decisions when each one has a clear boundary. Avoid splitting every statement into its own function: a helper should name a meaningful operation, not just hide one line.

Use a qualified function name when the function is declared in a named scope, such as `Math.add`. Parameters are passed in declaration order. The compiler checks the number and types of arguments, which makes the function signature part of the program's interface.

## Common mistakes

- Using unclear parameter names such as `a`, `b`, and `x` in a large API.
- Returning a value that the function's signature does not declare.
- Repeating the same calculation in several callers instead of sharing one helper.
- Adding a helper whose name does not explain the operation.

## Exercise

In the sample, which function decides the two input numbers, and which function performs addition?

<details>
<summary>Show solution</summary>

`main` chooses `40` and `2`; `add` performs the addition and returns `42`.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. What do parameters describe? **The values a function receives as inputs.**
2. What does a result type describe? **The value a function returns to its caller.**

</details>
