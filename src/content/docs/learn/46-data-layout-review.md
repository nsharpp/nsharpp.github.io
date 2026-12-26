---
title: Data layout review
description: Review field sizes, alignment, and padding before sharing data across a boundary.
---

## Objectives

- Compute the minimum field storage of a simple record.
- Identify where alignment can add padding.
- Verify layout assumptions instead of guessing.

## Field sizes are only the beginning

For fields with widths of 1, 2, 4, and 8 bytes, their widths add up to 15 bytes. A record's actual size can be larger if fields are aligned or the whole record is padded. The order of fields can affect padding. A pointer field also depends on the target architecture's pointer width and alignment.

When a layout matters, write down each field's size, alignment requirement, and offset. For each field, place it at the next offset satisfying its required alignment, then account for trailing padding required by the record's alignment. Use the compiler's supported layout inspection or `sizeof` features only where they are documented for that compiler path. Do not infer native NSC support from a host-only layout result.

For an external boundary, compare the N# layout with the consumer's ABI and compiler rules. A matching total size is not enough: offsets, packing, signedness, and field interpretation must also match. If this release does not provide a verified ABI for a desired boundary, use a simpler interface such as individual fixed-width values or a byte buffer with an explicit format.

## Common mistakes

- Adding field sizes and calling the sum the final struct size.
- Checking total size but not individual offsets.
- Assuming pointer size is the same on every target.
- Reordering public fields without considering consumers.

## Exercise

A record has a `u8` followed by a `u32`. Why might the second field not start at offset 1?

<details>
<summary>Show solution</summary>

The target's layout rules may require the `u32` to begin at an aligned offset, adding padding after the `u8`. The exact offset must be checked for the compiler and target in use.

</details>

## Quick quiz

<details>
<summary>Show answers</summary>

1. Does equal struct size prove ABI compatibility? **No; field offsets and other rules matter too.**
2. Can pointer layout vary by target? **Yes.**

</details>
