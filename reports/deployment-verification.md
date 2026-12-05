# Deployment verification

Observed on 2026-12-05. Nothing here is assumed; items I could not check are marked **not verified**.

## Production (https://enterprise-react-design-system.vercel.app/)

- **Defect found.** `GET /` returns HTTP 200 but the body is the text of `src/index.ts` (`export * from './icons/index.js'; …`), not the portal. The Vercel project is publishing the wrong directory. The repository had no `vercel.json`, so nothing told Vercel how to build the portal.
- **Fix in this PR.** `vercel.json` sets `installCommand: npm ci`, `buildCommand: npm run build:showcase`, `outputDirectory: showcase-dist`. The portal uses hash routing and relative asset paths, so no rewrites are needed.
- **Production has not been redeployed.** Production deploys come from merging to `master` through the Vercel Git integration. I did not deploy manually. After the merge, the live site must be re-checked (see checklist).

## Preview for this branch

- The Vercel check on the pushed commits is reported by GitHub (see the PR). Preview URLs are behind Vercel SSO, and the Vercel MCP returned 403 for deployment listing, so I **could not load the preview and click through it**. The status below comes from the GitHub commit status only.
- Local equivalent, which I did run: the Vite production build (`build:showcase`) succeeds, and the full Playwright suite (navigation, 23 routes in light and dark with axe, responsive overflow, icon gallery search, filters, copy and keyboard use) passes against the dev server serving the same code.

## Post-merge checklist (not yet done)

1. `curl -s https://enterprise-react-design-system.vercel.app/` returns HTML with `<div id="root">`.
2. Brand assets resolve (`/brand/logo.png`, `/brand/favicon-32x32.png`, `/site.webmanifest`).
3. Each section in the sidebar opens (#/icons, #/components, #/motion, …).
4. Icons gallery search, copy and size controls work; a component's documentation panel opens.
5. Motion playground replay works with and without reduced motion.
