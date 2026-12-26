---
title: Constants and enums
description: Name fixed values and represent a small set of choices.
---

## Objectives

- Distinguish a compile-time constant from a mutable variable.
- Read an integer-backed enum declaration.
- Use qualified enum values in a condition.

## Give stable values names

When a number has a meaning beyond its arithmetic value, give it a name. A `const` is a named value that cannot be changed. It is useful for limits, format identifiers, and values repeated across a module. Unlike `var`, a constant is not storage that a function updates at runtime.

```nsharp verify=42
#link main.link

const BASE: i32 = 40
const ANSWER: i32 = BASE + 2

enum Result: u8 { Pending = 0, Complete = 1 }

class Main (
    fn main[] -> i32 (
        let state: Result = Result.Complete
        if state == Result.Complete (return ANSWER) else (return 0)
    )
)
```

`Result` has an explicit `u8` representation. Its choices have names, and the qualified name `Result.Complete` makes it clear which enum the value belongs to. This example returns 42 when the state is `Complete`.

## When to use each form

- Use `const` for a fixed value used in expressions.
- Use an enum when a value must be one of a small set of named states.
- Use `let` for a local value computed once inside a function.
- Use `var` for a local value that changes.

These are different tools. A set of unrelated magic numbers can be hard to maintain, while an enum communicates the intended alternatives. An enum does not by itself validate data arriving from an external file or operating system; validate external values before treating them as one of the enum cases.

## Common mistakes

- Changing a constant as though it were a mutable variable.
- Forgetting the enum's underlying integer type.
- Comparing a state against an unexplained numeric literal.
- Assuming an enum protects untrusted input automatically.

## Exercise

If the program needs the values `Idle`, `Running`, and `Finished`, why might an enum be clearer than three unrelated integers?

<details>
<summary>Show solution</summary>

The enum gives each allowed state a name and a shared type, making conditions easier to read and review.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. Which declaration is for a value that does not change? **`const` or `let`, depending on scope and use.**
2. What does `Result.Complete` show? **The enum type and the selected case.**

</details>
