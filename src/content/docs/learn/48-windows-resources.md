---
title: Windows resource pipeline
description: Understand the supported conversion step for Windows resource inputs.
---

## Objectives

- Distinguish a `.res` file from a COFF resource object.
- Place resource conversion before linking.
- Confirm whether the selected toolchain path supports the desired resource.

## Resource files have a format boundary

Windows resources can carry application data such as icons, dialogs, or version information. A resource compiler may produce a raw `.res` file, but the native NSLINK path expects resource input as a COFF object. A raw `.res` file is not interchangeable with that object format.

The documented conversion uses Microsoft's `cvtres.exe` to turn a raw `.res` file into a COFF resource object. That object can then be supplied to a supported COFF linking workflow. Keep the generated resource object in the build output area and record the tool version and command. If the conversion tool is missing, the N# compiler cannot substitute for it.

After conversion, inspect the object and run the link with the target format and entry expected by the project. Resource handling is only one part of producing a valid PE. The program still needs compatible code, supported relocations, a valid entry, and the intended Windows subsystem. Test the final executable in Windows and check that the resource is actually present or visible in the application.

## Common mistakes

- Passing `.res` directly to a linker path that expects COFF.
- Treating successful conversion as proof that the final executable is correct.
- Forgetting that the resource conversion tool is external to the N# SDK.
- Mixing generated objects with source inputs without tracking their origin.

## Exercise

The final link rejects a resource input as the wrong format. What should you check before changing N# source?

<details>
<summary>Show solution</summary>

Check whether the input is still raw `.res`, convert it to a COFF resource object with `cvtres.exe`, then inspect and pass that object to the supported COFF link workflow.

</details>

## Quick quiz

<details>
<summary>Show answers</summary>

1. What does native NSLINK expect for Windows resources? **A COFF resource object.**
2. Does `cvtres.exe` replace the N# linker? **No, it converts the resource input.**

</details>
