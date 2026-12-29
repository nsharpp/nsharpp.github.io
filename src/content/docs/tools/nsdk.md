---
title: NSDK development kit
description: Native project management and build workflows.
---

NSDK creates and builds projects using native N# tools. The public 0.1.5 Windows SDK includes the native NSDK and does not need Python for installed project workflows. The verified native CLI reports `version`, `help`, `init`, `check`, `build`, `run`, `clean`, `doctor`, `env`, `targets`, `libraries`, `inspect`, and `test`, plus registry search, package details, login, `whoami`, logout, and publish.

## Quick start

```powershell
nsdk init HelloWorld --template windows-console
cd HelloWorld
nsdk check
nsdk build
nsdk run
```

Native templates include raw BIN, freestanding, Windows console, Windows GUI, Linux ELF64, and native-library projects. `nsdk test` aliases a source check; project test discovery and execution are not implemented.

## Projects and toolchain

Projects use `nsdk.json`; the native implementation supports single-source direct builds and a capability-gated object pipeline for configured multi-source and assembly builds. Tool discovery can use `NSDK_NSC`, `NSDK_NSASM`, `NSDK_NSLINK`, and `NSDK_NSRUN`. `check`, `build`, `run`, and `clean` operate on the current project. `doctor`, `env`, `targets`, `libraries`, and `inspect` report environment, target, package filename, or project configuration information.

In VS Code, **N#: Create Empty Project (include .ill libraries)** creates an empty starter workspace. Enter package names such as `graphics, math@1.2.0`; matching packages are copied from the installed SDK, and missing ones are downloaded from the registry with HTTPS redirect host checks and SHA-256 verification. The wizard resolves exact-version manifest dependencies, validates each `.ill` with `nsc inspect`, and records project-local package paths in `nsdk.json`'s `libraries` array. It leaves `main.link` for N# link directives. Extension 0.0.5 selects the N# v2 file icon theme on first activation when VS Code still uses its built-in default theme; newly created projects also set it at workspace scope. A theme the user already chose is preserved; run **N#: Set N# File Icons as Default** to switch explicitly. Do not put binary `.ill` paths in `main.link`: `nsc` reads those entries as source files, which produced the misleading parse error near byte 1401.

Package-included projects build through the extension's **Build Project** path. A fresh Stage 4 NSDK build with an external `lib/demo.ill` package now compiles and links successfully; the resulting Windows executable returned the expected exit code 42.

Projects can explicitly select `.ill` packages. The native SDK validates manifests, exports, dependency versions, and imports, then statically links N# source and supported AMD64 COFF members. Native library projects can create `.ill` packages. C-source package members and C-header imports are not supported. Windows import support includes x64 COFF short import objects for function-by-name, function-by-ordinal, and data imports; transformed names and ordinary static archives remain outside the subset. Raw `.res` files must be converted to COFF resource objects first. Linux ELF64 programs require Linux to run; a Windows host cannot execute them directly.

The SDK bundles optional packages including `core`, `memory`, `string`, `math`, `alloc`, `collections`, `bits`, `checksum`, `base64`, `geometry`, `fixed`, `path`, `filesystem`, `environment`, `process`, and `graphics`. Select packages in the project's `nsdk.json` `libraries` array, then import the exported functions used by source. Bare names can resolve from the installed `NSDK/lib`; project-local relative paths keep package bytes with the project. Windows API packages have additional DLL-import and target requirements; inspect the [standard library catalog](/reference/standard-library/) before choosing one.

## Registry client preview

The native Windows client currently supports registry health checks, package
search and package details, plus GitHub login, `whoami`, and logout:

```powershell
nsdk registry health
nsdk search graphics
nsdk info graphics
nsdk info graphics@1.2.0
nsdk login
nsdk whoami
nsdk logout
nsdk publish OWNER/REPO v1.2.3 library.ill
```

Login opens the registry authorization page and stores the resulting token
protected with Windows DPAPI for the current user. This registry token is
separate from GitHub CLI authentication. Search and details are public;
`whoami` and `publish` send the saved bearer token over HTTPS. `publish`
registers an `.ill` file already attached to a public GitHub Release by
repository, tag, and asset filename. It does not upload package binaries.
Package installation, dependency resolution, lockfiles, and alternate registry
configuration are not implemented in the native CLI yet.

Use `nsdk <command> --help` from the installed build for current argument details. NSDK checks that tools advertise required `nsdk-tool-v1` capabilities before selecting optional object workflows. It returns 127 if a requested executable cannot start and preserves child exit codes.
