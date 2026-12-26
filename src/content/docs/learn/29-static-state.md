---
title: Static state and initialization
description: Compare function-local variables with program-wide static storage.
---

## Objectives

- Distinguish a local variable from a static variable.
- Trace a state change across two function calls.
- Identify when shared mutable state makes a program harder to reason about.

## State that lives beyond one call

A local variable exists within a function's execution. A `static var` is declared at module scope and remains available to functions during the program's lifetime. That can be useful for counters or persistent module state, but it creates shared mutable state: the result of a call can depend on earlier calls.

```nsharp verify=42
#link main.link

static var counter: i64 = 20
class Main (
    fn add[value: i64] -> i64 (
        counter = counter + value
        return counter
    )
    fn main[] -> i32 (
        if add[22] == 42 (return 42) else (return 0)
    )
)
```

The counter begins at 20. `add[22]` updates the stored value and returns 42. A later call would observe the new counter value, not the original initializer.

## Prefer explicit state flow

Passing a value into a function and returning an updated value makes state changes visible at the call site. Use static state when it represents a real module-level resource and the program needs its lifetime. Keep the number of writers small and document who may change it.

The sample uses one simple scalar. It does not establish a general concurrency or synchronization model. If several threads can access shared data, use a supported synchronization mechanism and consult its target-specific documentation; do not assume a `static` declaration makes access safe.

## Common mistakes

- Assuming `static var` resets on every function call.
- Hiding important state changes inside unrelated helpers.
- Treating static storage as automatically synchronized between threads.
- Using global mutable state when a parameter and result would be clearer.

## Exercise

What value would `counter` hold immediately after `add[22]` returns?

<details>
<summary>Show solution</summary>

It holds 42, because the function stores the sum of 20 and 22 before returning.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. Does a static variable live only for one function call? **No.**
2. Does static storage imply thread safety? **No.**

</details>
