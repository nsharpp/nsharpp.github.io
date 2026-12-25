---
title: Release and capability status
description: Verified release artifacts, supported targets, and deployment evidence.
---

# Release and capability evidence

This page records claims that the documentation site can make from this checkout. `VERSION` is the kit version source used by `nsdk_dist.py`.

## Release state

- Source version: `0.0.7-alpha` (`VERSION`).
- Verified candidate status: `RELEASE_STATUS.md` reports 111 regression tests passed and 3 skipped, Windows native distribution/self-hosting checks, and lists remaining release blockers.
- Public release: not verified. The release status explicitly says no public release has been published and the expected 0.0.7 download URLs have not been confirmed.
- Local archive present: `dist/NSDK-0.0.6-alpha-windows-x86_64.zip` and its `.sha256` only. There is no 0.0.7 ZIP, checksum, or MSI in `dist/` at audit time.
- The 0.0.7 installer is a planned/release-candidate artifact described in `installer/README.md`; it must not be advertised as downloadable until the matching public release assets are checked.
- This checkout's Git remote is `https://github.com/Tobias30yt/nsharp.git`, not the requested Pages repository `nsharpp/nsharpp.github.io`.

This site is temporarily published from `Tobias30yt/Tobias30yt.github.io` while the `nsharpp` organization is created. The planned final organization URL is `https://nsharpp.github.io`.

## Implemented targets and boundaries

The host SDK docs and `RELEASE_STATUS.md` describe Raw BIN/freestanding, Windows console, Windows GUI, and Linux ELF64 workflows. The Windows native NSDK also has verified Raw BIN, freestanding, Windows console, Windows GUI, and Linux ELF64 builds. Linux output was executed under Ubuntu 24.04 on WSL 2 according to release status; WSL is unavailable in the current sandbox test context. Windows MSI packaging and installer lifecycle have isolated test evidence, but the production download URL remains unverified.

Host `.ill` parsing and static linking exist. Native NSDK `.ill` parsing/linking, native-library template/package writing, Windows import libraries, raw `.res` inputs, and UEFI are not implemented or verified. The native NSDK requires `.res` resources to be converted to COFF with `cvtres.exe`. Do not describe the project as having a complete runtime, package manager, general platform ABI, or bootable/bare-metal target.

`SELFHOSTING.md` documents repeated native compiler stages and byte equality of Stages 2–4 for the checked Windows x64 compiler source. This is a bounded self-compilation result, not proof of complete language support or arbitrary-input equivalence. The native compiler's documented limitations include package resolution, strings and aggregates, and other features described in that file.

## Browser execution and examples

The repository's compiler targets are x86-64 native formats; no WebAssembly target or compiler-to-WASM build path is implemented. The documentation site therefore has no browser compiler and does not fabricate execution results. Its source editor can reset, copy, and download an example project; use a local SDK to compile and run it.

## CLI evidence

The native source and docs define NSC commands `version`, `help`, `check`, and `build`; NSDK supports `version`, `help`, `init`, `check`, `build`, `run`, `clean`, `doctor`, `env`, and `test`; NSASM documents `assemble` and `check`; NSRUN documents execution, version, help, and inspection. Do not copy flags, exit codes, or command variants between host and native tools without checking the corresponding CLI source/help because the two implementations differ.

Help output observed from local generated binaries (useful as a smoke check, not a release artifact):

```text
build/nsc-stage1.exe help
Usage: nsc.exe version|help|check <file.n>|build <file.n> -o <file.exe>

build/nsdk-native.exe help
NSDK commands:
version
help
init <name>
check
build
run [args]
clean
doctor
env

build/nsasm.exe help
nsasm commands:
  assemble
  check

build/nsrun-native.exe help
nsrun <image> [--manifest path]
version
help
inspect <image>
```

The `build/` executables are generated development artifacts and are not the release archive. The `build/nslink-native.exe` present in this checkout did not start as a valid Windows application during the audit, so no help claims are based on it.

## Deployment access

`gh auth status` reports that the configured `Tobias30yt` GitHub token is invalid; its API probe also failed with DNS/network unavailable (`lookup api.github.com: no such host`). This local evidence does not establish access to `nsharpp/nsharpp.github.io`. A Pages repository, organization ownership, authenticated push, and deployed URL therefore require external verification after GitHub access is available.
