---
title: N# performance benchmarks
description: Reproducible CPU benchmark workloads, current N# results, source code, and measurement limits.
---

# N# performance benchmarks

The published [NSDK 0.1.5 release](https://github.com/Tobias30yt/nsharp-releases/releases/tag/v0.1.5) uses the native self-hosted compiler. The xorshift measurements below are from an earlier fresh Stage 1–4 build of the same native compiler implementation; they are not timings measured from the published v0.1.5 ZIP.

## Xorshift32 integer loop

Each implementation starts from `0x6D2B79F5`, applies the same three XOR/shift operations to a 32-bit state for a runtime-supplied number of steps, and returns the final low byte. Every iteration depends on the previous state; Clang retains a real loop rather than replacing it with a closed-form result.

On Windows x64, 11 interleaved process launches after one warm-up produced these medians for 10 million steps. All programs returned checksum `120`; timings include process startup.

| Implementation | Compiler/runtime | Median |
| --- | --- | ---: |
| N# native | Fresh Stage 4 NSDK, source version 0.1.3 | 23.62 ms |
| C | Clang 23.1.7 `-O2` | 24.16 ms |
| C++ | Clang 23.1.7 `-O2` | 23.81 ms |
| C# | .NET 8.0.428 | 96.06 ms |
| Java | OpenJDK 25.0.5.1 | 106.81 ms |
| Python | CPython 3.12.10 | 3,210.99 ms |

A separate paired 100 million step run used 11 interleaved process launches after one warm-up, returned checksum `63`, and measured N# at 166.853 ms versus 164.583 ms for C `-O2`. N#'s registerized loop was about 1.4% slower in that longer sample. With the xorshift matcher disabled, the same native N# compiler took 324.880 ms, so the registerized path was about 1.95× faster than its generic code.

The longer pair used native NSC compiler executables bootstrapped from the current N# sources. The generic variant removed only the xorshift matcher and retained the `u32` width fix. These are measurements of one CPU loop on one Windows host, not a general language ranking.

## Previous sum-of-squares comparison

The older seven-run, 10 million iteration table used N# SDK 0.1.1 and returned checksum `192` in every language:

| Implementation | Compiler/runtime | Median |
| --- | --- | ---: |
| N# native | NSDK 0.1.1 | 13.62 ms |
| C | Clang `-O2` | 8.57 ms |
| C++ | Clang `-O2` | 9.16 ms |
| C# | .NET 8 | 94.22 ms |
| Java | Java 25 | 105.21 ms |
| Python | CPython | 1,372.47 ms |

This is **not a valid loop-throughput comparison**. Inspection of Clang's optimized assembly showed that it replaced the C sum-of-squares loop with a closed-form calculation, while N# executed the loop. The numbers remain as historical run data only; their speed ratios should not be used to compare loop performance.

## Fixed-point cube transform

This historical CPU workload applied the same Q16.16 fixed-point Y rotation to eight cube vertices for 200,000 frames. It checked matching checksums before timing and included process startup. The recorded N# result used the former Python compiler, which was removed before v0.1.5; it is retained only as historical data and is not a native NSDK comparison. It does not measure rendered frames, GPU throughput, OpenGL, or Vulkan.

Recorded on Windows 11 x64 with Python 3.12.10, Clang 23.1.7, and OpenJDK 25.0.5.1:

| Implementation | Median | Checksum |
| --- | ---: | ---: |
| N# (former Python compiler; historical) | 21.769 ms | 2036011408 |
| C, Clang `-O0` | 20.338 ms | 2036011408 |
| C, Clang `-O2` | 12.407 ms | 2036011408 |
| Python 3.12 | 1,060.872 ms | 2036011408 |
| Java 25 | 97.808 ms | 2036011408 |

## Run the benchmarks

The source repository contains the complete programs and runners:

- [Six-language xorshift benchmark sources and runner](https://github.com/Tobias30yt/nsharp/tree/main/benchmarks/speed): N#, C, C++, C#, Java, and Python.
- [Cube transform benchmark sources](https://github.com/Tobias30yt/nsharp/tree/main/benchmarks/cube): N#, C, Python, and Java.
- [OpenGL cube example](https://github.com/Tobias30yt/nsharp/tree/main/examples/opengl46-cube): a graphics example, not part of either CPU benchmark.

From a Windows checkout with Clang, the Windows SDK libraries, Java, .NET, and Python installed, build a fresh Stage 1–4 SDK and run the cross-language comparison:

```powershell
python .\nsdk_dist.py --output .\dist\NSDK-speed-opt.zip --without-extension
.\benchmarks\speed\run.ps1 -Runs 11 -Warmups 1 -ArchivePath .\dist\NSDK-speed-opt.zip
```

The distribution build seeds Stage 1 with the SHA-256-pinned native Stage 0 compiler, then builds Stages 2–4 natively; Stages 2–4 must be byte-identical. Python runs the build and benchmark scripts but does not compile N# source. The runner prints the archive SHA-256 and toolchain versions, validates matching checksums, rotates run order, and reports every sample and the median. Java and C# timings include runtime and JIT startup.

Use `-Steps 100000000` for a longer run. For example, `.\benchmarks\speed\run.ps1 -Steps 100000000 -Runs 3 -Warmups 1 -ArchivePath .\dist\NSDK-speed-opt.zip` runs all languages at 100 million steps; Python will take substantially longer.

## Release status and limits

The xorshift result is from a **fresh local source build**, not the published v0.1.5 ZIP. Its native compiler source is unchanged in the v0.1.5 cleanup; still, no v0.1.5 release-asset timing is claimed here. The historical cube result used the former Python compiler and cannot be reproduced from the current source checkout.

CPU, operating system, compiler/runtime versions, power settings, and background load can change results. None of these CPU workloads predicts I/O, allocation, graphics, or performance across other algorithms.
