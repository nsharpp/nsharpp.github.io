---
title: Standard library catalog
description: Optional N# packages, exported APIs, platform requirements, and current limits.
---

# Standard library catalog

N# has no automatic imports or required runtime. Each library is an optional `.ill` package. Select the package in the project's `project.link`, then import the public functions used by the source. These packages use caller-provided buffers and storage unless a function explicitly says otherwise; the libraries do not silently allocate a heap.

This catalog describes the **0.1.0 library packages** bundled with N# Development Kit **0.1.3**. Package version and SDK version are separate. Check that the matching `.ill` file is present in the SDK or obtain/build it from the [library source directory](https://github.com/Tobias30yt/nsharp/tree/main/lib) before using it. Host compiler, native NSDK, and target-specific capabilities are not interchangeable.

## Use a package

Place the package inside the application project so the build remains portable. Select it in `project.link`:

```text
lib/base64.ill
```

Link that file from source and import only the exported function you need:

```nsharp
#link ../project.link
import Base64.encode
```

In the current native NSDK source, the `.link` selection and source import are enough to select a source-only library package; the native end-to-end package test uses an empty `libraries` array in `nsdk.json`. Keep the `.link` file and package in the project tree. The library packages are statically linked: an unselected package does not become a dependency of the program.

## Portable data and algorithm packages

These packages operate on scalar values or caller-owned memory and do not call a Windows API.

| Package | Main exports | Contract |
| --- | --- | --- |
| `core.ill` | `Core.memory_copy`, `memory_move`, `memory_set`, `memory_compare`, `bit_get`, `bit_set`, `bit_clear`, `align_up`, checked `u64` add/subtract/multiply, `load_le16`, `load_le32`, `store_le32` | Raw pointers must describe valid ranges. `memory_move` requires the caller to choose backward copying when ranges overlap. Checked arithmetic returns false without changing the output on overflow. `align_up` returns zero for zero alignment or overflow. |
| `memory.ill` | `Memory.copy`, `fill`, `compare` | Basic byte operations over caller-provided ranges. |
| `string.ill` | `String.length`, `compare`, `copy`, `find`, ASCII case/classification, `parse_u64`, `format_u64`, `utf8_valid` | Most functions take byte lengths. `length` alone expects NUL termination. `format_u64` writes digits without a trailing NUL. Parsing is unsigned; signed parse/format helpers are not provided. |
| `math.ill` | Signed min/max/clamp/absolute; unsigned power, integer square root, GCD/LCM, population/leading/trailing zero counts | `pow_u64` and `lcm_u64` wrap on overflow. `abs_i64` cannot represent the magnitude of `INT64_MIN`. |
| `alloc.ill` | `Alloc.bump_alloc` | Uses a caller-owned arena and cursor. Alignment must be a nonzero power of two. A failed allocation leaves the cursor and output offset unchanged. |
| `collections.ill` | `Collections.array_push`, stack, ring queue, `map_insert_u64`, `map_find_u64` | Storage and metadata are supplied by the caller. Values and map keys are `u64`; the map occupancy buffer must start at zero. No generic element type or allocator callback is provided. |
| `bits.ill` | 64-bit rotates, bit and byte reversal, isolate/clear lowest set bit | Pure `u64` bit operations; rotate amounts are reduced to the word width by the implementation. |
| `checksum.ill` | `Checksum.crc32`, `adler32`, `fnv1a64` | Reads a caller-owned byte range. FNV-1a is a non-cryptographic hash; none of these functions provides cryptographic integrity. |
| `base64.ill` | `Base64.encoded_size`, `decoded_size`, `encode`, `decode` | Standard RFC 4648 alphabet with canonical padding. Whitespace and URL-safe alphabet are rejected. Returns a byte count, `-1` for invalid input/size overflow, or `-2` for insufficient capacity. Decode validates before writing output. |
| `geometry.ill` | Integer vector add/subtract/scale/dot; rectangle contains/overlap/intersection | Coordinates and dimensions are signed `i64`. Rectangles use half-open edges. Keep coordinate-plus-size arithmetic representable; intersection writes outputs only when there is an overlap. |
| `fixed.ill` | Q32.32 conversion, truncating integer part, checked add/subtract/multiply/divide | Raw values are signed `i64`; checked operations return false and leave the output unchanged on failure. Division fails on zero and when its scaled numerator cannot be represented. |
| `path.ill` | `Path.join`, `basename`, `dirname`, `extension` | Lexically slices byte-oriented NUL-terminated paths into a caller buffer. Recognizes `/` and `\`, but does not resolve `.` or `..`, query the filesystem, or canonicalize a path. Input and output buffers must not overlap. |

## Windows API packages

These wrappers call Win32 directly and are Windows-only. They use the documented string encoding and storage contract; they do not provide a cross-platform abstraction.

| Package | Main exports | Platform and caller duties |
| --- | --- | --- |
| `filesystem.ill` | `FileSystem.open_read`, `create_truncate`, `open_append`, read/write/size/seek/flush/close, exists, directory and file operations | Uses NUL-terminated UTF-16 paths. Check handles with `is_valid`. Reads and writes may be partial, so inspect the output count. The caller owns data buffers; directory traversal and path choice are not provided. |
| `environment.ill` | `Environment.required_capacity`, `get`, `set` | Uses NUL-terminated ANSI names and values and caller-owned buffers. Reads and updates the current process environment. Deletion is not exposed. |
| `process.ill` | `Process.start`, handle/id accessors, wait, exit-code, close | Uses `CreateProcessA`, starts the named program without a shell, and expects writable command-line storage plus aligned 104-byte `STARTUPINFOA` and 24-byte `PROCESS_INFORMATION` buffers. Close returned handles. |
| `graphics.ill` | `Graphics.fill_rect`; `GraphicsWindow.open`, `key_down`, `present`, `close`; `Graphics3D` OpenGL 1.1 context, frame, matrix, and triangle calls; `OpenGL46` Core context, shader/program logs, VAOs, buffers, textures, uniforms, viewport, and drawing; `GraphicsVulkan` instance and physical-device discovery | Windows-only package. The 2D surface uses a 32-bit DIB; `fill_rect` clips to the surface and uses opaque `0x00RRGGBB`, with width in the high and height in the low 32 bits of `dimensions`. `Graphics3D` wraps OpenGL 1.1 fixed-function rendering through WGL. `OpenGL46` requires a driver exposing OpenGL 4.6 Core and compiles NUL-terminated GLSL source at runtime. `GraphicsVulkan` dynamically loads the Vulkan loader and currently stops at instance and physical-device discovery; it does not create a rendering device or draw. Keep caller-owned context/state buffers alive and release successful contexts/instances. |

Native and host package linking support selected N# source and supported COFF members, but they do not compile C-source package members or import C headers. Review [release status](/reference/release-status/) for the current DLL-import and target limits. The v0.1.3 release built every bundled `.ill` package with the self-hosted Stage 4 NSDK; the OpenGL 4.6 sample also built with Stage 4 and passed a short runtime check on the release host.

## Verified behavior and limits

The source repository's `tests/test_stdlib.py` executes integration cases for `core`, `math`, `string`, `alloc`, and `collections` using the host compiler's `x86_64-none` path. Package construction and package import are covered separately by library and native NSDK tests. These checks do not prove that every new Windows wrapper works on every Windows version, nor that a host-run result proves a native Windows ABI path.

No package provides floating-point operations, a general-purpose heap, generic collections, cryptography, a package registry, or a Linux syscall layer. Check the installed compiler's help and the [release status](/reference/release-status/) before relying on a package or target feature.
