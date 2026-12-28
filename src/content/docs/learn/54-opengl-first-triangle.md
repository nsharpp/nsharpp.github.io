---
title: "OpenGL 1.1: context and first triangle"
description: Trace the N# Windows OpenGL setup and frame lifecycle used by the graphics3d example.
---

# OpenGL 1.1: context and first triangle

## Objectives

- Follow the window, pixel-format, WGL-context, and cleanup lifecycle.
- Submit a complete primitive between `begin_triangles` and `end_triangles`.
- Handle context and frame failures before drawing further.

The current `Graphics3D` package is a Windows OpenGL 1.1 wrapper. Its sample opens a Win32 window, chooses a pixel format with a depth buffer and double buffering, creates a WGL context, makes that context current, and then draws a triangle using OpenGL's fixed-function immediate-mode calls.

## Context storage and lifetime

The caller supplies 40 bytes of writable context storage. The package stores the window handle, device-context handle, rendering-context handle, width, and height there. Keep that storage valid for the entire context lifetime. If creation returns false, do not start a frame. After a successful create, call `Graphics3D.destroy_context` once when the loop ends.

The sample uses a 640-by-480 window. A typical lifecycle is:

1. Allocate five `u64` words for context storage and a NUL-terminated title.
2. Call `Graphics3D.create_context` and check its Boolean result.
3. Start each iteration with `Graphics3D.begin_frame`.
4. Submit a complete primitive between `begin_triangles` and `end_triangles`.
5. Call `Graphics3D.swap_buffers` to process window messages and present the back buffer.
6. Destroy the context after the loop.

The example triangle uses three integer vertices in clip space and one RGB color. There is no vertex buffer, shader program, texture system, or modern OpenGL core profile in this wrapper. It specifically uses OpenGL 1.1's fixed-function interface.

## Build and run the checked-in sample

From the `examples/graphics3d` project directory, use the self-hosted native NSDK:

```powershell
nsdk build
```

Run `build\graphics3d.exe` on Windows with a working OpenGL driver, then close the window to stop the loop. The operating system's OpenGL implementation selects the installed vendor driver for the context.

## Failure handling

Context creation can fail at window creation, pixel-format selection, setting the pixel format, or creating/making-current the rendering context. Treat false as a setup failure and stop before drawing. `begin_frame` and `swap_buffers` can also return false; stop the loop and proceed to cleanup.

## Common mistakes

- Drawing before `create_context` succeeds.
- Calling `end_triangles` without a matching `begin_triangles`.
- Forgetting `destroy_context` on normal exit or a later frame failure.

## Exercise

The sample clears the frame before drawing. Name the cleanup call and two calls that should cause the render loop to end when they return false.

<details>
<summary>Show solution</summary>

Use `Graphics3D.destroy_context` for cleanup. `Graphics3D.begin_frame` and `Graphics3D.swap_buffers` can both signal failure, so exit the loop if either returns false.

</details>

## Quick quiz

1. Which API creates the Windows OpenGL context? **WGL through `Graphics3D.create_context`.**
2. Does this wrapper expose OpenGL shaders? **No. It uses OpenGL 1.1 fixed-function calls.**
3. Is the back buffer presented by `swap_buffers`? **Yes.**
