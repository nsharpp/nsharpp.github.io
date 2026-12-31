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

The build refreshes `public/releases.json` from the official GitHub Releases API and validates the ZIP, MSI, and both checksum files against their SHA-256 digests. Downloads HTML imports that same snapshot during the static build. If the API or an asset fails, the build keeps the last verified complete snapshot and labels it cached. With no valid snapshot, the build fails. Run `npm run test:release` for isolated success and failure cases.

## GitHub Pages

Pushes to `main` run documentation validation, build the static site, run browser checks, and deploy to GitHub Pages through Actions. In repository settings, Pages must use **GitHub Actions** as the build and deployment source.
