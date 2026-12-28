---
title: Windows windows and a CPU framebuffer
description: Create a Windows drawing surface and present clipped rectangles from caller-owned code.
---

# Windows windows and a CPU framebuffer

## Objectives

- Describe the DIB context and its caller-owned lifetime.
- Pack dimensions and color in the format expected by `Graphics.fill_rect`.
- Keep the frame loop and window cleanup explicit.

`GraphicsWindow` opens a Win32 window backed by a 32-bit DIB section. `Graphics.fill_rect` writes directly into that pixel memory. This route does not use OpenGL or Vulkan; it is a useful first step because the application can see where each pixel is stored.

## The surface contract

The graphics package exposes these calls for the basic window route:

| Function | Result |
| --- | --- |
| `GraphicsWindow.open[width, height, title]` | A heap-owned context pointer. The API has no separate success result. |
| `Graphics.fill_rect[context, x, y, dimensions, color]` | Fills the clipped rectangle and returns an integer status. |
| `GraphicsWindow.key_down[key]` | Reports whether the requested virtual key is down. |
| `GraphicsWindow.present[context]` | Dispatches pending messages and reports whether the window still exists. |
| `GraphicsWindow.close[context]` | Destroys the window and its bitmap and releases context storage. |

`dimensions` packs the rectangle width into the high 32 bits and its height into the low 32 bits. The color is opaque `0x00RRGGBB`. Negative starts are clipped to the left/top edge, and the far edges are clipped to the surface size. Keep the coordinate-plus-size arithmetic in range before calling the function.

The title is a NUL-terminated pointer. The returned context is owned by the application until `close`; do not keep using it after cleanup. Because `open` has no separate success result, use the first `present` call to check that the window is alive. If it returns false, call `close` to release the context and stop. Later `present` calls dispatch messages and report when the window was closed.

## Frame-loop shape

An application normally performs these steps:

1. Create a NUL-terminated title and open the surface.
2. While `present` says the window is alive, read input and draw the next frame.
3. Call `close` once when the loop ends.

The DIB uses 32-bit pixels. The current helper does not expose a resize callback or a general event queue, and `key_down` polls the current key state rather than returning a queued key event.

## When to move to OpenGL

Use this route for simple pixel graphics and small exercises. Move to `Graphics3D` when the goal is to exercise an OpenGL rendering context and draw 3D primitives. The framebuffer route does not become an OpenGL context just because its output is shown in a window.

## Common mistakes

- Passing a non-NUL-terminated title string.
- Reversing the packed width/height order or using a color outside `0x00RRGGBB`.
- Continuing to write through the context after `GraphicsWindow.close`.

## Exercise

Design a loop that fills the upper-left 80-by-40 region in green, changes a position when a key is held, and closes cleanly. What must happen if the first `present` call returns false?

<details>
<summary>Show solution</summary>

Pack dimensions as `(80 as u64) << 32 | 40`, pass `0x0000ff00` for green, update the position from `key_down`, and leave the loop when `present` returns false. Call `GraphicsWindow.close` once after leaving the loop, including when the first `present` call reports that window creation failed.

</details>

## Quick quiz

1. Does `fill_rect` allocate a new bitmap for each call? **No. It writes into the context's existing DIB pixels.**
2. What is the color format? **Opaque `0x00RRGGBB`.**
3. Who releases the context? **The caller, by calling `GraphicsWindow.close`.**
