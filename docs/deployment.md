# Deployment

Production: <https://enterprise-design-system-iota.vercel.app/> (Vercel project `enterprise-design-system`, production branch `master`).

## How a change reaches production

| Change | What happens | Who builds |
|---|---|---|
| Feature branch / pull request | Preview deployment | Vercel Git integration |
| Merge to `master` | `deploy.yml`: CI, visual regression, accessibility and security gates, then approval on the `production` environment, then build and deploy, then live verification | GitHub Actions (`vercel build --prod` + `vercel deploy --prebuilt --prod`) |

`vercel.json` sets `git.deploymentEnabled.master = false`, so Vercel never builds `master` itself. That prevents two mechanisms deploying the same commit and means a failed gate cannot reach production.

Controls: the `production-deploy` concurrency group serialises deploys without cancelling one in flight; a run skips itself when `master` has already moved past its commit (outdated builds cannot overwrite newer ones); workflow permissions are `contents: read`; the token is only exposed to the deploy and rollback jobs.

Build settings: Node 22 (`.nvmrc`, `engines`), install `npm ci`, build `npm run build:deploy` (Vite build, then `scripts/write-build-info.mjs` writes `version.json` with the commit SHA), output `showcase-dist`. No runtime environment variables are required.

## One-time setup (needs a repository admin)

1. Repository secret `VERCEL_TOKEN`: a Vercel token scoped to the team (Vercel > Account > Tokens).
2. Repository variables `VERCEL_ORG_ID` (`team_xIcFS2jKcSClcKJXK5qxdJJq`) and `VERCEL_PROJECT_ID` (`prj_FvpFHuUfQz7goXLkdtgArO0sqIYA`). These are identifiers, not secrets.
3. Environment `production` with required reviewers (Settings > Environments). This is the human approval step.
4. Branch protection on `master`: require pull requests and the checks `Tokens, types, lint, build, package`, `Interaction, keyboard, responsive and accessibility tests`, `Visual regression`, `Accessibility (axe-core)`, `Storybook build and story accessibility`, `Dependency security scan` and `Analyze (javascript-typescript)`.
5. Vercel project `enterprise-design-system`: Root Directory `.` (not `sandbox/registry-lab`); Git disconnected from the older `enterprise-react-design-system` project.

## Verification

`npm run verify:deployment` (needs `DEPLOY_URL`, optionally `EXPECTED_SHA`) checks HTTP availability, the production host, the served commit via `/version.json` (polled until the new commit is live, cache-busted), security headers, rendering, navigation and deep links, static assets, light and dark themes, three viewport widths, the icon search interaction, console errors, an axe smoke test and load-time budgets. It runs after every deploy and every six hours (`deployment-verification.yml`).

## Rollback

Fastest, no rebuild: run the **Rollback** workflow (Actions > Rollback > Run workflow) with the target deployment URL, or locally:

```bash
vercel ls enterprise-design-system --prod      # pick the last good deployment
vercel rollback <deployment-url>
curl -s https://enterprise-design-system-iota.vercel.app/version.json   # confirm the SHA
```

Permanent fix: `git revert <bad-commit>` through a pull request. The revert goes through every gate and redeploys. Do not force-push `master`.
