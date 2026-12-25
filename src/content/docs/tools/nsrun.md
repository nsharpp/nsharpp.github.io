---
title: NSRUN runner
description: Running trusted native images with the host loader.
---

NSRUN is a host-side loader for flat native images accompanied by build metadata. Its command form is:

```text
nsrun <image> [--manifest path]
```

It validates manifest section offsets, maps the image writable during loading, then applies executable/read-only protections and invokes the entry point. The program's return value is reported by the runner. Windows and Linux x86-64 are supported by the host implementation where the required native execution facilities are available.

NSRUN is not a sandbox. Only execute images you trust. It does not implement a general operating-system runtime, and its manifest-backed flat image contract is distinct from launching a standalone PE or ELF executable.
