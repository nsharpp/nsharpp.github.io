---
title: Graphics capstone and current API limits
description: Plan a small N# graphics project and keep resource cleanup and platform assumptions explicit.
---

# Graphics capstone and current API limits

## Objectives

- Choose one graphics route and keep its setup and cleanup visible.
- Size caller-owned buffers from each API's documented contract.
- Describe the current boundary between OpenGL rendering and Vulkan discovery.

Build one small project using a single graphics route. Keep setup, per-frame work, error handling, and cleanup visible in the project structure. The package is Windows-specific and currently provides a narrow set of entry points rather than a cross-platform engine.

## Capstone A: pixel drawing

Create a `GraphicsWindow` surface, draw a rectangle whose position changes while a key is held, and leave the loop when the window is no longer alive. Keep the title storage valid through `open`, pack width and height in the documented order, and close the context exactly once.

## Capstone B: OpenGL triangle

Start with the checked-in `examples/graphics3d` shape. Create context storage, render the triangle inside a frame, stop when the frame or buffer swap fails, and destroy the context. Then load a known-good projection matrix and report `vendor` and `renderer` strings for diagnostics.

## Capstone C: Vulkan adapter discovery

Start with `examples/vulkan-devices`. Create an instance, get the physical-device count, cap the output buffer to its real capacity, enumerate handles, query a name, and destroy the instance. Handle a missing loader and an empty device list separately. The current example queries but does not print the name; add an output path if the capstone needs visible text.

## Review checklist

- Does the project target Windows x86-64 and use the expected NSDK path?
- Are pointer buffers writable and large enough for each API call?
- Does each successful initialization have a matching cleanup call?
- Does the program stop cleanly when a window, context, or loader call fails?
- Does the documentation describe only APIs the selected route actually implements?

## Current graphics boundary

The `graphics.ill` package is version 0.1.0 and ships with the SDK 0.1.2. It contains CPU framebuffer drawing, a Windows OpenGL 1.1 fixed-function triangle path, OpenGL 4.6 Core and GLSL 4.60 helpers, and Vulkan loader/physical-device discovery. Vulkan logical devices and rendering, a portable window layer, and a game-engine abstraction are not exposed by this package.

Read the [standard library catalog](/reference/standard-library/) for package selection and the [release status](/reference/release-status/) for what is present in a particular SDK build. A package source tree can contain newer work than an older installed SDK.

## Common mistakes

- Combining different graphics APIs into one loop without tracking which context is current.
- Using a buffer smaller than the API's documented minimum size.
- Forgetting to release a successfully created window, context, or Vulkan instance.
- Describing the Vulkan discovery wrapper as a renderer.

## Exercise

Choose one capstone route and write a short project plan with setup, per-frame or query work, failure handling, buffer ownership, and one cleanup path. State exactly what the route cannot do yet.

## Quick quiz

1. Which routes currently draw using a 3D API? **The OpenGL 1.1 `Graphics3D` and OpenGL 4.6 Core `OpenGL46` routes.**
2. Which route currently performs adapter discovery but no rendering? **`GraphicsVulkan`.**
3. What should happen after an initialization succeeds? **Keep the state storage valid, check subsequent calls, and release the acquired resources once.**
