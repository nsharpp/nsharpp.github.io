---
title: Pointers and unsafe code
description: Read pointer operations and identify their proof obligations.
---

## Objectives

- Read a pointer declaration and address-of expression.
- Describe what an `unsafe` block tells the reader.
- List the assumptions to check before dereferencing a pointer.

## A pointer refers to storage

The type `*i32` is a pointer to an `i32`. The address-of operator `&` obtains an address. The dereference operator `*` accesses the value at that address. N# requires pointer dereference and pointer arithmetic to appear in an `unsafe` block.

```nsharp verify=42
#link main.link

class Main (
    fn main[] -> i32 (
        var value: i32 = 5
        let address: *i32 = &value
        unsafe (
            *address = 40
            if *address == 40 (return 42)
        )
        return 0
    )
)
```

The pointer is created from a local variable, so that variable is still in scope when the pointer is used. `unsafe` marks a point where the programmer must establish conditions that the compiler does not prove.

## A checklist for unsafe operations

Before a dereference, ask:

1. Does this pointer refer to a real object or byte in memory?
2. Is the object still alive at this point?
3. Is the address aligned for the pointed-to type?
4. Is the object writable if the operation stores a value?
5. Is the access within the valid object bounds?

Pointer arithmetic adds a scaled number of elements, not necessarily a number of bytes. Reinterpreting a pointer as a different pointer type has additional alignment and representation risks. Keep unsafe blocks small so readers can see which operation requires each assumption.

## Common mistakes

- Assuming a pointer owns or allocates its target.
- Dereferencing an uninitialized, expired, or misaligned address.
- Using pointer arithmetic to move outside an object.
- Treating an `unsafe` block as a runtime safety feature.

## Exercise

What keeps `address` valid in the sample while it is dereferenced?

<details>
<summary>Show solution</summary>

`value` remains a local variable in scope for the entire function, including the `unsafe` block.

</details>

## Quick quiz

Try to answer from memory before opening the key.

<details>
<summary>Show answers</summary>

1. What type points to an `i32`? **`*i32`.**
2. Does `unsafe` allocate memory or validate an address? **No.**

</details>
