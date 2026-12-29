---
title: NSRUN runner
description: Running trusted flat native images with NSRUN.
---

NSRUN is a host-side loader for flat native images accompanied by build metadata. Its command form is:

```text
nsrun <image> [--manifest path]
```

NSRUN validates flat-image metadata, maps the image, and invokes its entry point. The program's return value is reported by the runner. Use the installed native NSRUN help for its supported image and platform contract; the Python host loader has been removed.

NSRUN is not a sandbox. Only execute images you trust. It does not implement a general operating-system runtime, and its manifest-backed flat image contract is distinct from launching a standalone PE or ELF executable.
