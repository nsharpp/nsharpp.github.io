---
title: OpenGL matrices and driver information
description: Load caller-owned column-major OpenGL matrices and inspect the current renderer.
---

# OpenGL matrices and driver information

## Objectives

- Distinguish projection from model-view state.
- Pass sixteen valid column-major double bit patterns in caller-owned storage.
- Read driver strings without making assumptions about adapter selection.

The N# OpenGL wrapper uses OpenGL's fixed-function matrix state. The API accepts a pointer to sixteen column-major IEEE-754 double values. Matrix data belongs to the caller and must remain readable for the duration of `load_matrix`.

## Projection and model-view state

Pass matrix mode `0x1701` for the projection matrix or `0x1700` for the model-view matrix. Projection maps a view volume into clip space. Model-view positions and orients geometry before projection. The example triangle leaves both matrices at their default identity values, so its integer vertices are already in clip space.

`Graphics3D.push_matrix` and `pop_matrix` save and restore the active matrix stack. Choose a matrix mode before loading a matrix or changing the corresponding stack. The current wrapper does not supply a matrix builder, camera, perspective helper, or floating-point math package; the application must prepare valid double values and storage.

## Query the renderer

After context creation, `Graphics3D.vendor` and `Graphics3D.renderer` return OpenGL strings from the active context. `uses_nvidia_driver` checks whether the vendor string begins with `NVIDIA`. `hardware_renderer` classifies common generic/software renderer names versus other renderer strings. Treat these helpers as hints based on driver-provided text, not as a guarantee of performance or a complete GPU capability query.

Windows chooses the OpenGL implementation for the context. A machine may have multiple adapters, remote desktop may change the selected implementation, and a driver may expose a software renderer. Read the actual strings when diagnosing a machine instead of assuming that a specific GPU is active.

## Common mistakes

- Passing sixteen values in row-major order when the API expects column-major order.
- Passing uninitialized matrix storage or freeing it before the OpenGL call reads it.
- Treating the `hardware_renderer` name check as a performance benchmark.

## Exercise

Why would the triangle move off screen if a projection matrix contains invalid or uninitialized bytes?

<details>
<summary>Show solution</summary>

OpenGL reads all sixteen doubles from the supplied pointer. Invalid storage can produce arbitrary clip coordinates. Initialize all sixteen values, preserve their column-major order, and keep the backing array alive while the call reads it.

</details>

## Quick quiz

1. How many double values does `load_matrix` read? **Sixteen.**
2. Which mode is projection? **`0x1701`.**
3. Does the renderer-name helper prove a GPU is faster than software? **No. It reports a name-based classification only.**
