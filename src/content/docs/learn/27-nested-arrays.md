---
title: Nested arrays and memory shape
description: Read multi-dimensional fixed-size arrays and check their indices.
---

## Objectives

- Read a two-dimensional array type from its outer dimension inward.
- Calculate the valid index range at each level.
- Explain how nested arrays differ from a dynamically growing collection.

## An array of arrays

`[2][2]u16` describes two elements, each of which is an array of two `u16` values. A literal can be written as `[[1, 2], [3, 4]]`. The first index selects an inner row; the second selects an element within that row. Valid index pairs are `(0,0)`, `(0,1)`, `(1,0)`, and `(1,1)`.

The representation is fixed-size storage. It does not contain a hidden length field or allocate more elements on demand. A nested array can be useful for a small table with known dimensions, such as a 2-by-2 transform or board. For data whose size changes at runtime, the current language does not provide a general-purpose managed dynamic array.

## Bounds at every level

Check each index separately. If a matrix has two rows, row index 2 is invalid, regardless of the column index. If each row has two elements, column index 2 is also invalid. With nested indexing, an incorrect first index can make the whole second access invalid.

In the host compiler, array indexing requires `unsafe`. The native compiler has constant-index diagnostics and runtime traps for dynamic out-of-range indices. Neither compiler turns a nested array into a bounds-checked collection with resize operations.

## Common mistakes

- Reversing row and column when interpreting `matrix[row][column]`.
- Checking only the second index and forgetting the first.
- Assuming nested arrays allocate each inner row separately.
- Treating fixed storage as an automatically resizable collection.

## Exercise

For `var matrix: [2][2]u16`, why is `matrix[1][2]` invalid?

<details>
<summary>Show solution</summary>

The second dimension has length two, so its valid indices are zero and one. Column index two is one past the end.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. What does the first index in `matrix[row][column]` select? **The outer array element, commonly a row.**
2. Does a fixed-size nested array resize automatically? **No.**

</details>
