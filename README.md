# N# documentation and learning site

This repository contains the standalone Astro + Starlight site for N#. Its intended public URL is <https://nsharpp.github.io>.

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

Pushes to `main` run documentation validation, build the static site, run browser checks, and deploy to GitHub Pages through Actions. In repository settings, Pages must use **GitHub Actions** as the build and deployment source.
