---
title: N# performance notes
description: Full local microbenchmark results for N#, C, C++, Java, C#, and Python.
---

# N# performance notes

## Latest six-language result

A seven-run Windows x86-64 sample used the native **N# SDK 0.1.1** compiler and a 10,000,000-iteration sum-of-squares loop. The table shows each implementation's median elapsed time, including process startup. All programs returned the same exit checksum, **192**.

| Implementation | Median | Exit checksum | Time vs. N# (lower is better) |
| --- | ---: | ---: | ---: |
| N# native, SDK 0.1.1 | 13.62 ms | 192 | 1.00× |
| C, Clang `-O2` | 8.57 ms | 192 | 0.63× |
| C++, Clang `-O2` | 9.16 ms | 192 | 0.67× |
| C# (.NET 8) | 94.22 ms | 192 | 6.92× |
| Java 25 | 105.21 ms | 192 | 7.72× |
| Python | 1,372.47 ms | 192 | 100.77× |

On this run, Python took **100.77× as long as N#** for this one loop. C was about **1.59× faster** than N#, and C++ about **1.49× faster**. Java and C# timings include their runtime and JIT startup, which is part of the measured process-launch time.

## Earlier three-language sample

An earlier seven-run sample of the same 10,000,000-iteration workload recorded these medians:

| Implementation | Median | Exit checksum |
| --- | ---: | ---: |
| N# native, SDK 0.1.1 | 21.66 ms | 192 |
| C, Clang `-O2` | 7.47 ms | 192 |
| CPython 3.12.10 | 916.14 ms | 192 |

That sample measured N# at **42.3× faster than Python** by median. The six-language run above is the latest full comparison and supersedes it as the headline result. Both runs show the same checksum for every implementation.

## Scope and reproducibility

This is a small local microbenchmark, not a general language ranking. It measures a tight integer loop and includes process startup. N# uses the native SDK compiler; C and C++ use Clang with `-O2`; Java uses Java 25; C# targets .NET 8; Python uses the interpreter available to the benchmark runner. The runner passes the iteration count at runtime and checks that every program returns the same low-byte checksum. Arithmetic wraps as unsigned 32-bit integers.

Results can change with CPU, operating system, compiler/runtime version, power settings, and background load. This loop does not predict performance for I/O, allocation, graphics, or other algorithms. The C and C++ results are useful optimized-native baselines; the current N# code generator does not yet match them on this loop.

The measured SDK is a **local 0.1.1 build**. Version 0.1.1 is prepared but not published; the [release preparation commit](https://github.com/Tobias30yt/nsharp/commit/ca2e4b5e85c54f58e14fbbff748b9ed99862021c) records the native-only archive. The latest published SDK remains the v0.1.0 release linked from [Downloads](/downloads/).
