---
title: Arrays in practice
description: Store several same-typed values and make indexing assumptions visible.
---

## Objectives

- Read a fixed-size array type and initializer.
- Compare the former host compiler's indexing rules with native NSC's bounds behavior.
- Check the valid index range before using an array element.

## A fixed-size collection

`[3]i32` describes an array of three `i32` values. Its literal must provide three initial values. The valid element positions are `0`, `1`, and `2`; the declared length is not itself a valid index.

```nsharp verify=42
#link main.link

class Main (
    fn main[] -> i32 (
        var values: [3]i32 = [10, 20, 30]
        unsafe (
            values[1] = 40
            if values[0] == 10 && values[1] == 40 && values[2] == 30 (return 42)
        )
        return 0
    )
)
```

This program changes the middle element and then checks all three values. The array itself is a local value; it is not a heap allocation and does not grow when more values are added.

## Bounds are a program responsibility

The former Python compiler required `unsafe` for array indexing; it was removed before v0.1.5. Native NSC diagnoses constant out-of-range indices and traps on dynamic out-of-range indices. Neither behavior replaces deciding which index is valid in your algorithm.

For a fixed array of length three, a loop index should start at zero and stop before it reaches three. If you have to calculate the bound, write down the invariant: “At the top of each iteration, the index is between zero and the length minus one.” This simple habit catches many off-by-one errors before they become memory bugs.

## Common mistakes

- Reading `values[3]` from an array whose length is three.
- Providing too few elements in an array literal.
- Treating `unsafe` as a bounds check.
- Assuming an array is automatically allocated on the heap.

## Exercise

Which indices are valid for `[3]i32`, and why is index `3` invalid?

<details>
<summary>Show solution</summary>

Indices `0`, `1`, and `2` are valid. Index `3` is one past the final element.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. How many values does `[3]i32` contain? **Three.**
2. Does `unsafe` make an out-of-range index valid? **No.**

</details>
