# Installation and deployment

## Consume the package

```bash
npm install @domwokorach/enterprise-react-design-system react react-dom
```
Import `styles.css` once at the app root. For SSR frameworks import it in the root layout. Components are plain React (no browser access at render time) and were verified with `renderToString` in Node; hydration in a framework was not tested. Add `'use client'` boundaries yourself when using React Server Components: the library does not add the directive.

Install from a tarball (e.g. before publishing): `npm pack` then `npm install ./your-org-enterprise-react-design-system-0.2.0.tgz`.

## Run locally

```bash
nvm use                 # Node 22
npm ci                  # or npm install
npx playwright install chromium
npm run dev             # showcase
npm run storybook       # Storybook
```

## Deploy the showcase and Storybook

Both are static sites with relative asset paths.

```bash
npm run build:showcase       # → showcase-dist/   (hash routing: no server rewrites needed)
npm run build-storybook      # → storybook-static/
```
Upload either directory to any static host (GitHub Pages, Netlify, Cloudflare Pages, S3 + CDN). CI already uploads `storybook-static` as an artifact; no deployment workflow is configured because no hosting target was specified.

## CI/CD (GitHub Actions)

| Workflow | Trigger | What it does |
|---|---|---|
| `ci.yml` | push to main, PRs, manual, reusable | tokens:check → typecheck → lint → build → release:check → verify:package → pack dry-run; Playwright tests (interaction + axe); visual regression (needs Linux baselines); Storybook build + story axe |
| `visual-baselines.yml` | manual | Generates **candidate** Linux baselines as an artifact and checks them against the baseline manifest. Never commits. |
| `release.yml` | tag `vX.Y.Z` | Runs all of CI, then `publish` job in the `npm-production` environment (required reviewers) with `id-token: write` for provenance, `npm publish --provenance` using `secrets.NPM_TOKEN`. Fails on placeholder scope, tag/version mismatch or missing changelog. |

Workflow permissions default to `contents: read`; only the publish job adds `id-token: write`. Actions are pinned to major versions; consider pinning to commit SHAs. **The workflows have not been executed on GitHub** (no remote exists); they were reviewed but only the commands they call were run locally.

## One-time repository setup

1. Rename the package scope (`@your-org`) and choose a licence.
2. Create the GitHub environment `npm-production` with required reviewers; add `NPM_TOKEN` (granular, publish-only for this package) as an environment secret.
3. Run *Visual baselines*, review, commit the `-linux.png` files.
4. Enable branch protection requiring the `ci` jobs.
