---
title: N# performance notes
description: A measured N# and CPython microbenchmark, with scope and reproducibility details.
---

# N# performance notes

## The recorded result

In a Windows x86-64 run using the native **N# SDK 0.1.1** build, a 10,000,000-iteration sum-of-squares program completed in a median **21.66 ms**. CPython 3.12.10 completed the same checksum workload in **916.14 ms**. The measured ratio is **42.3×** by those medians, so the short version is: **more than 34× faster than Python in this benchmark**.

| Implementation | Median | Exit checksum |
| --- | ---: | ---: |
| N# native, SDK 0.1.1 | 21.66 ms | 192 |
| C compiled with `clang -O2` | 7.47 ms | 192 |
| CPython 3.12.10 | 916.14 ms | 192 |

All three programs returned the same low byte, `192`. The run used seven samples and reports each implementation's median. The ratio comes from `916.14 / 21.66`; these values make N# about 2.9× slower than optimized C in this test.

## What this benchmark does and does not show

This is one local microbenchmark, not a general language ranking. It measures a tight integer loop and includes process startup. The N# native compiler's output is currently unoptimized, while C was compiled with `-O2`. Results can vary with CPU, operating system, compiler build, Python version, power settings, and background load. Do not assume the same ratio for I/O, allocation, graphics, or a different algorithm.

The tested SDK was a **local 0.1.1 build**. Version 0.1.1 is prepared but not published; the [release preparation commit](https://github.com/Tobias30yt/nsharp/commit/ca2e4b5e85c54f58e14fbbff748b9ed99862021c) records the native-only archive. The latest published SDK remains the v0.1.0 release linked from [Downloads](/downloads/).

The comparison used the native-only v0.1.1 archive, Clang 23.1.7 with `-O2` for C, CPython 3.12.10, and seven timed runs per implementation. The local harness checked that each program returned the same checksum before reporting medians. It requires the Windows SDK import library for the C sample. The [v0.1.1 release preparation commit](https://github.com/Tobias30yt/nsharp/commit/ca2e4b5e85c54f58e14fbbff748b9ed99862021c) identifies the SDK build used for this result.
