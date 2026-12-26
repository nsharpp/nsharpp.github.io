---
title: Bounds-first parsing
description: Read a byte buffer safely by proving ranges before accessing them.
---

## Objectives

- Describe a parser position as an offset into a bounded input.
- Check a complete field range before reading it.
- Keep malformed and truncated input paths explicit.

## Treat the buffer length as a hard boundary

A parser should know the input pointer and its length. Track a cursor `pos` that starts at zero and advances only after successful validation. Before reading a one-byte field, establish that `pos` is less than the buffer length. Before reading `count` bytes, establish that the requested range fits in the remaining input. Do this before forming or dereferencing a pointer to the range.

Avoid checking `pos + count <= length` when integer addition could overflow. A safer reasoning pattern is: first establish `pos <= length`, then check `count <= length - pos`. The subtraction is meaningful only after the first condition is true. This is a general arithmetic technique; express it using operations and types accepted by the selected compiler.

Parsing should distinguish complete input from a truncated field. If a file format has a header followed by records, validate the entire header before interpreting its fields, then validate each record before advancing. Do not let a failed record leave the cursor in a state that looks like a successfully parsed record. If the grammar permits optional data, make that rule explicit rather than treating every missing byte as an optional value.

For UTF-8, range checking and character decoding are separate steps. A byte range can be inside the buffer and still contain malformed UTF-8. Validate encoding only if the program's contract requires text rather than arbitrary bytes.

## Common mistakes

- Reading a field before checking that the full field is present.
- Checking an addition that may wrap before comparing it with the length.
- Treating NUL as the end of every input buffer.
- Advancing the cursor after a failed read.

## Exercise

A buffer has length `len`, the cursor is `pos`, and the next field needs `count` bytes. State a safe order for deciding whether the field is available.

<details>
<summary>Show solution</summary>

First establish `pos <= len`. Then test `count <= len - pos`. Only after both checks pass may the parser read the range and advance `pos` by `count`.

</details>

## Quick quiz

<details>
<summary>Show answers</summary>

1. Why check `pos <= len` before subtracting? **Otherwise `len - pos` may underflow.**
2. Does an in-bounds byte range prove valid UTF-8? **No.**

</details>
