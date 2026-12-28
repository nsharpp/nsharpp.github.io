---
title: Graphics APIs and project setup
description: Choose between N#'s Windows pixel surface, OpenGL 1.1, OpenGL 4.6 Core, and Vulkan device discovery.
---

# Graphics APIs and project setup

## Objectives

- Distinguish the DIB framebuffer, OpenGL 1.1, OpenGL 4.6 Core, and Vulkan discovery routes.
- Choose the API whose capabilities match a small graphics task.
- State which graphics functions are optional and which Vulkan parts are missing.

This course follows the graphics code currently present in the N# source tree. It covers four routes: a Windows pixel surface, a small OpenGL 1.1 renderer, an OpenGL 4.6 Core renderer with GLSL 4.60, and Vulkan loader/physical-device queries. These are separate APIs with separate project needs.

## Three levels of graphics work

| Route | What it currently does | What it teaches |
| --- | --- | --- |
| `GraphicsWindow` + `Graphics` | Opens a Win32 window backed by a 32-bit DIB, writes pixels, polls a key, and presents the window. | A frame loop, pixel layout, clipping, and ownership of a window context. |
| `Graphics3D` | Creates a Windows OpenGL 1.1 context, clears a frame, draws immediate-mode colored triangles, and swaps buffers. | Context lifetime, fixed-function state, matrix data, and the GPU driver boundary. |
| `OpenGL46` | Requests an OpenGL 4.6 Core context, compiles GLSL 4.60, configures a VAO and uniforms, and draws a rotating cube. | Core-profile setup, shader logs, buffer/texture APIs, and explicit rendering state. |
| `GraphicsVulkan` | Loads `vulkan-1.dll` at runtime, creates an instance, and lists physical devices. | Dynamic loading, API handles, caller buffers, and device discovery. |

The first three routes can display pixels. The Vulkan route is only a discovery layer: it does not draw anything yet. It does not create a logical device, window surface, swapchain, or render pass.

## Select the package

The source package is `lib/graphics.ill`, version 0.1.0, bundled with the published N# SDK 0.1.2. Keep it in the project and select it through `project.link`. Import the exact exported symbols your source uses. A project can use one route without calling the others; linking the package does not mean every API is initialized.

The examples are Windows x86-64 projects. The OpenGL 4.6 cube builds with a freshly bootstrapped native Stage 4 NSDK. The OpenGL 1.1 triangle also builds with native NSDK; the older OpenGL cube directory is a host-compiler example. The Vulkan device probe uses the Windows console template and loads the Vulkan runtime only when its code calls `GraphicsVulkan.create_instance`.

## Pick a first exercise

- Start with a rectangle if you want to understand pixels, dimensions, and window lifetime.
- Start with the OpenGL triangle if you want to understand a rendering context and frame presentation; continue to the OpenGL 4.6 lesson for shaders and core-profile state.
- Start with the Vulkan probe if your goal is to list graphics adapters without creating a rendering surface.

Do not treat the four routes as interchangeable. OpenGL and Vulkan differ in their setup and command models, and this N# package exposes a much smaller API than either full graphics standard.

## Common mistakes

- Treating Vulkan device discovery as rendering support.
- Assuming linking `graphics.ill` creates a window or initializes a graphics API.
- Assuming Windows will select a particular GPU without checking the active driver strings.

## Exercise

For each task, choose a route: (a) draw a solid rectangle into a CPU-visible pixel buffer, (b) draw a triangle through the current N# 3D sample, (c) list installed Vulkan physical devices without linking the Vulkan DLL into the executable's import table.

<details>
<summary>Show solution</summary>

(a) `GraphicsWindow` with `Graphics.fill_rect`, (b) `Graphics3D`, and (c) `GraphicsVulkan`.

</details>

## Quick quiz

1. Which route currently creates an OpenGL context? **`Graphics3D`.**
2. Does the current Vulkan layer render a triangle? **No. It discovers devices only.**
3. Is the graphics package automatically imported by every N# program? **No. Select it in the project and import the needed exports.**
