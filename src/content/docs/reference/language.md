---
title: Language overview
description: The implemented N# source language and its current limits.
---

N# source files use the `.n` extension. Each file begins with exactly one `#link` directive naming a `.link` project file. The compiler parses source, checks types and emits x86-64 native code for the supported subset.

## Source shape

Top-level declarations include `class` scopes, functions, external declarations, structs, constants, enums, static variables and imports. Functions may be declared inside a class; their qualified names use `Class.function`. A class is a name scope, not an object type.

```nsharp verify=42
#link project.link

class Main (
    fn main[] -> i32 (
        let answer: i32 = 6 * 7
        return answer
    )
)
```

Statements end at a newline or semicolon. Parentheses delimit function bodies and control-flow blocks. The link file may be empty or contain comments. It can select source files and `.ill` packages in the host compiler implementation.

## Types

Implemented scalar types are `i8`, `i16`, `i32`, `i64`, `u8`, `u16`, `u32`, `u64`, `isize`, `usize`, `bool`, and `void` as a function result. `str` is a two-field UTF-8 byte view (`data: *u8`, `len: usize`). Raw pointers use `*T`; function pointer types use `fn[T1, T2] -> R`. Fixed-size arrays use `[count]T`. User-defined `struct` types and integer-backed `enum` types are supported within documented aggregate limits.

The `let` declaration is immutable; `var` is mutable. Types can be inferred from initializers or written explicitly. Integer casts use `as`, for example `value as u64`. Pointer reinterpret casts require `unsafe`.

## Expressions and operators

Expressions include integer and string literals, booleans, names, calls, array and struct initialization, indexing, `sizeof[T]`, `alignof[T]`, unary operators, and binary operators. Precedence from lower to higher is:

| Operators | Meaning |
| --- | --- |
| `||` | logical OR |
| `&&` | logical AND |
| `|` | bitwise OR |
| `^` | bitwise XOR |
| `&` | bitwise AND |
| `==`, `!=` | equality |
| `<`, `<=`, `>`, `>=` | comparison |
| `<<`, `>>` | shifts |
| `+`, `-` | addition and subtraction |
| `*`, `/`, `%` | multiplication, division and remainder |
| `as` | explicit cast |

Unary `-`, `!`, `~`, `&`, and `*` bind more tightly. Integer arithmetic follows the width and signedness rules of the selected type. Guard dynamic division and shift counts: some edge cases are outside the defined execution contract.

## Statements

Supported statements include declarations, assignment, function-call expression statements, `return`, `if`/`else`, `while`, `break`, `continue`, and `unsafe` blocks. Conditions must be boolean. The compiler checks mutability, types, call arity, return types and pointer safety restrictions.

## Memory and data layout

The host compiler supports local scalar values, pointers, arrays, structs, static scalar data and string views. Dereferencing, pointer arithmetic and pointer writes require `unsafe`. Array indexing is also an unsafe operation in the host compiler. Fixed-size arrays are implemented in the native compiler too; it diagnoses constant out-of-range indices and emits a runtime trap for dynamic out-of-range indices. Local aggregate arguments are passed by reference under the host compiler's internal N# ABI; aggregate returns are not implemented. Struct fields use natural alignment and padding in the host compiler.

The `nsharp64-v0` ABI is an internal scalar calling convention. It uses integer argument registers and stack arguments, and returns scalar results in EAX/RAX. It is not a general Windows x64 or System V interoperability promise. C interoperability exists only for explicitly selected host `.ill` packages containing compatible ELF64 objects and supported relocations.

## Modules, imports and packages

`import Namespace.symbol` requests a package export. `import "header.h"` requests a C header for supported host package workflows. `.link` files can list `.n` sources and `.ill` packages, declare `#autoimport source.n [import Namespace.symbol]`, and identify excluded package code with `#compile.exclude:`.

Both toolchains support selected `.ill` package workflows, but their package formats and implementation boundaries differ. The native SDK statically links N# source and supported AMD64 COFF members; it does not compile C-source package members or import C headers. The host compiler has additional package and C interoperability paths. Check the [NSDK reference](/tools/nsdk/) for native package limits.

## Lexical forms

Identifiers start with an ASCII letter or underscore and continue with letters, digits or underscores. Integer literals are decimal, `0x` hexadecimal, or `0b` binary. Single-line `//` and block `/* ... */` comments are recognized. String literals use double quotes and are decoded as UTF-8. Newlines and semicolons separate simple statements.

Reserved words in the current host frontend include `class`, `fn`, `let`, `var`, `const`, `static`, `if`, `else`, `while`, `break`, `continue`, `return`, `import`, `true`, `false`, `null`, `struct`, `enum`, `unsafe`, `sizeof`, `alignof`, `as`, and the built-in type names.

## Status boundaries

This reference describes implemented subsets in the repository, not a complete language specification. Generic functions, floating-point types, overloads, aggregate returns, external function pointers, hardware intrinsics and bootable image generation are not supported. The native self-hosted compiler has a narrower language surface than the host Python compiler. Check the command-specific and implementation-status pages before relying on a feature in a native-toolchain project.
