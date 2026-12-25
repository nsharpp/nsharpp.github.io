# N# documentation and learning site

This repository contains the standalone Astro + Starlight site for N#. The temporary public URL is <https://Tobias30yt.github.io>; the planned organization URL is <https://nsharpp.github.io> after the organization repository is available.

## Local development

```sh
npm ci
python -m pip --version
npm run dev
```

Run the documentation check and static build from this directory:

```sh
npm run check
npm run build
npx playwright install chromium
npm run test:e2e
```

The documentation check compiles and executes tagged N# examples with the repository's host compiler. CI checks out the N# compiler repository as a sibling directory so those examples use the current compiler source.

## GitHub Pages

Pushes to `main` run documentation validation, build the static site, run browser checks, and deploy to GitHub Pages through Actions. The compiler source repository is private, so add a fine-grained token as the repository Actions secret `NSHARP_SOURCE_TOKEN`. Give it **Contents: read-only** access to `Tobias30yt/nsharp`. In repository settings, Pages must use **GitHub Actions** as the build and deployment source.
