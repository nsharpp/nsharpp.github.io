---
title: N# performance benchmarks
description: Reproducible CPU benchmark workloads, published results, source code, and measurement limits.
---

# N# performance benchmarks

This page publishes the N# benchmark workloads and the measurements currently available. Each table labels the compiler and runtime used. The recorded N# numbers below are from SDK 0.1.1 or the host compiler; they are **not measurements of SDK 0.1.3**.

## Sum-of-squares microbenchmark

The first workload runs a 10,000,000-iteration sum-of-squares loop using wrapping 32-bit arithmetic. Each program receives its iteration count at runtime and returns the same low-byte checksum (`192`). Times are medians of seven separate process launches, so JVM and .NET startup are included.

| Implementation | Compiler/runtime | Median | Checksum |
| --- | --- | ---: | ---: |
| N# native, SDK 0.1.1 | Native NSDK | 13.62 ms | 192 |
| C | Clang `-O2` | 8.57 ms | 192 |
| C++ | Clang `-O2` | 9.16 ms | 192 |
| C# | .NET 8 | 94.22 ms | 192 |
| Java | Java 25 | 105.21 ms | 192 |
| Python | CPython | 1,372.47 ms | 192 |

For this one run, C took about 0.63× the N# time and C++ about 0.67×. Python took about 100.77× as long. These ratios describe this loop and machine only; they are not a general language ranking.

## Fixed-point cube transform

This workload applies the same Q16.16 fixed-point Y rotation to eight cube vertices for 200,000 frames. It checks the checksum before accepting timings. The N# program was compiled with the **host compiler**, not the installed native NSDK. Each timing includes a new process launch; Java therefore includes cold JVM startup.

Recorded on Windows 11 x64 with Python 3.12.10, Clang 23.1.7, and OpenJDK 25.0.5.1:

| Implementation | Median | Checksum |
| --- | ---: | ---: |
| N# host compiler | 21.769 ms | 2036011408 |
| C, Clang `-O0` | 20.338 ms | 2036011408 |
| C, Clang `-O2` | 12.407 ms | 2036011408 |
| Python 3.12 | 1,060.872 ms | 2036011408 |
| Java 25 | 97.808 ms | 2036011408 |

This is CPU integer math. It does not measure rendered frames, GPU throughput, OpenGL, or Vulkan.

## Run the benchmarks

The source repository contains the complete programs and runners:

- [Six-language loop benchmark sources](https://github.com/Tobias30yt/nsharp/tree/main/benchmarks/speed): N#, C, C++, C#, Java, and Python.
- [Cube transform benchmark sources](https://github.com/Tobias30yt/nsharp/tree/main/benchmarks/cube): N#, C, Python, and Java.
- [OpenGL cube example](https://github.com/Tobias30yt/nsharp/tree/main/examples/opengl46-cube): a graphics example, not part of either CPU benchmark.

On Windows, with Clang, the Windows SDK libraries, Java, .NET, and Python installed, run the loop benchmark from the N# repository root:

```powershell
.\benchmarks\speed\run.ps1 -Runs 7 -ArchivePath .\dist\NSDK-0.1.3-windows-x86_64.zip
```

Run the fixed-point cube workload with:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\benchmarks\cube\run.ps1 -Runs 5
```

The runners check that implementations return matching checksums and print every sample plus the median. See each benchmark folder's README for compiler flags, prerequisites, and workload details.

## SDK 0.1.3 status and limits

No 0.1.3 timing is published yet. During a Windows run, Microsoft Defender quarantined the native compiler and runner, so the benchmark could not complete against the installed 0.1.3 SDK. The 0.1.1 and host-compiler measurements above remain useful historical samples, but they do not certify current-release performance. The source and release are available from [Downloads](/downloads/); report false-positive detections to the security vendor rather than treating an incomplete run as a benchmark result.

CPU, operating system, compiler/runtime versions, power settings, and background load can all change the results. Neither workload predicts I/O, allocation, graphics, or performance across other algorithms.
