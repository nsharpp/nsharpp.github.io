---
title: Byte-oriented text processing
description: Process UTF-8 bytes carefully and keep text boundaries explicit.
---

## Objectives

- Separate byte offsets from Unicode character positions.
- Describe the data needed to parse a byte sequence.
- Identify the parser guarantees an N# program must add itself.

## A string view is a span of bytes

The former Python compiler represented `str` as a pointer plus a byte length. It told a function where the bytes were and how many bytes to inspect. It did not own those bytes, find a terminator, or automatically convert byte indexes into Unicode character indexes. That compiler was removed before v0.1.5.

For a byte-oriented parser, make its contract explicit: which encoding is expected, what counts as a valid input, whether the parser accepts partial input, and what happens on malformed bytes. Keep the current position within the view length before reading. A NUL byte is just one possible byte value; it is not the length contract for a view.

## Inspect one byte at a time

ASCII characters use one byte in UTF-8. Non-ASCII characters can use several. If a parser needs Unicode character boundaries, it must decode UTF-8 and advance by the full sequence length. Advancing by one byte is correct only when the algorithm is deliberately operating on bytes or has proved that the relevant range is ASCII.

The native compiler does not implement the full string-view feature set. Treat this material as a historical data-model lesson; the removed host compiler is not available as an alternate workflow. The native SDK remains the supported installed workflow.

## Common mistakes

- Using a byte offset as a character index.
- Reading beyond `len` because a string is assumed to have a terminator.
- Treating text decoding as a property of the pointer type.
- Forgetting that the view does not own its storage.

## Exercise

When is it safe to increment a UTF-8 position by exactly one byte and call the result the next character?

<details>
<summary>Show solution</summary>

Only when the algorithm has established that the current byte is a single-byte ASCII character, or when it is intentionally processing raw bytes rather than Unicode characters.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. What does a host `str` length count? **Bytes.**
2. Does a byte pointer automatically decode UTF-8? **No.**

</details>
