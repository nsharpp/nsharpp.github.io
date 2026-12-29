# N# documentation and learning site

This repository contains the standalone Astro + Starlight site for N#. It is published at <https://nsharpp.github.io>.

## Local development

```sh
npm ci
npm run dev
```

Run the documentation check and static build from this directory:

```sh
npm run check
npm run build
npx playwright install chromium
npm run test:e2e
```

The documentation check validates lesson structure, internal routes, and tagged example contracts. It does not execute N# snippets. The released toolchain is Windows-native; compiler regression and runtime checks are recorded in the source repository's release status.

## GitHub Pages

Pushes to `main` run documentation validation, build the static site, run browser checks, and deploy to GitHub Pages through Actions. In repository settings, Pages must use **GitHub Actions** as the build and deployment source.
