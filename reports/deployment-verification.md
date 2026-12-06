# Deployment verification

Observed on 2026-12-05. Nothing here is assumed; items I could not check are marked **not verified**.

## Production (https://enterprise-design-system-iota.vercel.app/)

Superseded 2026-12-06 by [docs/deployment.md](../docs/deployment.md). Findings of the CI/CD audit:

- Two Vercel projects were Git-linked to this repo: `enterprise-design-system` (owns the `iota` domain; its Root Directory was `sandbox/registry-lab`, so the domain served the "Registry lab" sandbox app) and `enterprise-react-design-system` (served the real portal at its own URL). Every push built twice.
- Fixed by pointing `enterprise-design-system` at the repository root and disconnecting Git from `enterprise-react-design-system`.
- The portal uses hash routing and relative asset paths, so no SPA rewrites are needed.
- Production is now deployed by GitHub Actions only after CI passes (`.github/workflows/deploy.yml`); Vercel's Git integration builds previews only.

## Preview for this branch

- The Vercel check on the pushed commits is reported by GitHub (see the PR). Preview URLs are behind Vercel SSO, and the Vercel MCP returned 403 for deployment listing, so I **could not load the preview and click through it**. The status below comes from the GitHub commit status only.
- Local equivalent, which I did run: the Vite production build (`build:showcase`) succeeds, and the full Playwright suite (navigation, 23 routes in light and dark with axe, responsive overflow, icon gallery search, filters, copy and keyboard use) passes against the dev server serving the same code.

## Post-merge checklist (not yet done)

1. `curl -s https://enterprise-design-system-iota.vercel.app/` returns HTML with `<div id="root">`.
2. Brand assets resolve (`/brand/logo.png`, `/brand/favicon-32x32.png`, `/site.webmanifest`).
3. Each section in the sidebar opens (#/icons, #/components, #/motion, …).
4. Icons gallery search, copy and size controls work; a component's documentation panel opens.
5. Motion playground replay works with and without reduced motion.
