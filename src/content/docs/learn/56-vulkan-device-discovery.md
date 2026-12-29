---
title: "Vulkan: loader and physical devices"
description: Load the Vulkan runtime only when requested, create an instance, and enumerate adapters.
---

# Vulkan: loader and physical devices

## Objectives

- Explain when the Vulkan DLL is loaded and how the wrapper finds entry points.
- Keep instance state, handle buffers, and properties storage caller-owned.
- Distinguish physical-device discovery from a complete renderer.

The current N# Vulkan wrapper is an early Windows discovery layer. It loads `vulkan-1.dll` dynamically when called, finds the required Vulkan entry points, creates a Vulkan instance, and queries physical devices. It does not put a Vulkan DLL dependency in the executable's static import table, so a program that never calls this wrapper does not load Vulkan through this package path.

## Caller-owned state and buffers

`GraphicsVulkan.create_instance` takes a NUL-terminated application name and a pointer to two `u64` words. The wrapper stores the loader handle and `VkInstance` in those words. Keep the storage alive until `destroy_instance` is called.

After creation:

1. Call `physical_device_count` to ask the loader how many physical devices are available.
2. Allocate storage for that many handles, or choose a smaller capacity.
3. Call `physical_devices` with the capacity and writable handle buffer. It returns how many handles were written.
4. For one handle, call `physical_device_name` with at least 824 writable bytes for the Vulkan 1.0 64-bit properties structure. The returned pointer addresses the NUL-terminated `deviceName` field inside that structure.
5. Call `destroy_instance` to destroy the Vulkan instance and unload the Vulkan DLL.

`0xffffffff` from the count/enumeration calls indicates a loader or Vulkan-call failure. A zero count means the call succeeded but found no devices. A missing loader makes `create_instance` return false.

## Build and run the device probe

The `examples/vulkan-devices` project is a Windows console app. Build it from that project directory with the native NSDK from the published 0.1.3 SDK:

```powershell
nsdk build
```

Run the generated executable on a Windows machine with a Vulkan loader installed. The sample asks for the device count and queries the first device name when one is available. It does not print that name: its `Main.main` returns the count as the process exit code. Add an output call or inspect the returned string in a debugger if you need to display the adapter name. An older installed SDK may not include the current graphics package sources; check its `lib/graphics.ill` before building this example.

## What this is not yet

Physical-device discovery is not a renderer. The current package does not create a logical device or queues, inspect queue-family capabilities, create a window surface or swapchain, allocate GPU memory, load shaders, record command buffers, or submit rendering work. Those are later Vulkan topics and require additional APIs and carefully versioned structure layouts.

## Common mistakes

- Treating a successful instance creation as proof that a rendering device or swapchain exists.
- Passing a handle capacity larger than the actual writable buffer.
- Forgetting to destroy the instance and unload the DLL after successful setup.
- Confusing `0xffffffff` (error) with a successful zero-device result.

## Exercise

Why should a device-enumeration program call `destroy_instance` even when it only queries a device name?

<details>
<summary>Show solution</summary>

The instance owns Vulkan-side state, and the wrapper also holds the dynamically loaded DLL handle. Destroying the instance and unloading the library releases those resources before the process exits.

</details>

## Quick quiz

1. Does linking the graphics package alone load `vulkan-1.dll`? **No. The wrapper loads it when `create_instance` is called.**
2. Does the current sample create a swapchain? **No.**
3. Who owns the state and output buffers? **The caller.**
