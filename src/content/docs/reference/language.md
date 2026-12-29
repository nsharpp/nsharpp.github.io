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

Statements end at a newline or semicolon. Parentheses delimit function bodies and control-flow blocks. A `.link` file can name additional N# source files. Native NSDK projects select `.ill` packages through their project configuration and explicit imports.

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

Native NSC supports local scalar values, pointers, fixed-size arrays, control flow, and the documented unsafe pointer operations. Constant out-of-range array indices are diagnosed; dynamic out-of-range indices trap at runtime. String views and aggregate behavior described in some older lessons came from the former Python compiler and are not a promise of native NSC 0.1.5.

The `nsharp64-v0` ABI is an internal scalar calling convention. It uses integer argument registers and stack arguments, and returns scalar results in EAX/RAX. It is not a general Windows x64 or System V interoperability promise. Native `.ill` packages may include supported AMD64 COFF object members; C interoperability and C-header imports are not provided.

## Modules, imports and packages

`import Namespace.symbol` requests a package export. `.link` files can list `.n` sources, declare `#autoimport source.n [import Namespace.symbol]`, and identify excluded package code with `#compile.exclude:`. Native NSDK projects select `.ill` packages through their project configuration.

Native NSDK supports selected `.ill` packages and statically links N# source and supported AMD64 COFF members. It does not compile C-source package members or import C headers. The former Python compiler and its host-specific package paths were removed from the source repository before v0.1.5. Check the [NSDK reference](/tools/nsdk/) for native package limits.

## Lexical forms

Identifiers start with an ASCII letter or underscore and continue with letters, digits or underscores. Integer literals are decimal, `0x` hexadecimal, or `0b` binary. Single-line `//` and block `/* ... */` comments are recognized. String literals use double quotes and are decoded as UTF-8. Newlines and semicolons separate simple statements.

Reserved words in the language include `class`, `fn`, `let`, `var`, `const`, `static`, `if`, `else`, `while`, `break`, `continue`, `return`, `import`, `true`, `false`, `null`, `struct`, `enum`, `unsafe`, `sizeof`, `alignof`, `as`, and the built-in type names. Native NSC support is a subset of this syntax.

## Status boundaries

This reference describes N# syntax and current implementation limits, not a complete language specification. Generic functions, floating-point types, overloads, aggregate returns, external function pointers, hardware intrinsics and bootable image generation are not supported in the released native toolchain. The former Python compiler is no longer in the repository; older lessons that mention host-only features are historical material, not alternate commands for v0.1.5. Check the command-specific and [release status](/reference/release-status/) pages before relying on a feature.
