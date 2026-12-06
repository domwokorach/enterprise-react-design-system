# Enterprise React Design System
<img width="1740" height="941" alt="Screenshot 2026-12-05 at 20 49 50" src="https://github.com/user-attachments/assets/5f05f5a6-054f-4065-943d-38b046affd7e" />

Development release candidate.

Production publication is subject to successful quality gates, approved visual baselines and final release authorisation.
<img width="1735" height="987" alt="Screenshot 2026-12-05 at 20 49 22" src="https://github.com/user-attachments/assets/c646d61c-1ab9-4b06-8e1c-ebf1cf059468" />
<img width="1742" height="972" alt="Screenshot 2026-12-05 at 20 48 23" src="https://github.com/user-attachments/assets/4d03f9d8-e769-466b-8ef5-4aa69fa95452" />

[![CI](https://github.com/domwokorach/enterprise-react-design-system/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/domwokorach/enterprise-react-design-system/actions/workflows/ci.yml)
[![Security](https://github.com/domwokorach/enterprise-react-design-system/actions/workflows/security.yml/badge.svg?branch=master)](https://github.com/domwokorach/enterprise-react-design-system/actions/workflows/security.yml)
[![CodeQL](https://github.com/domwokorach/enterprise-react-design-system/actions/workflows/codeql.yml/badge.svg?branch=master)](https://github.com/domwokorach/enterprise-react-design-system/actions/workflows/codeql.yml)
[![Accessibility](https://github.com/domwokorach/enterprise-react-design-system/actions/workflows/accessibility.yml/badge.svg?branch=master)](https://github.com/domwokorach/enterprise-react-design-system/actions/workflows/accessibility.yml)
[![Visual regression](https://github.com/domwokorach/enterprise-react-design-system/actions/workflows/visual-regression.yml/badge.svg?branch=master)](https://github.com/domwokorach/enterprise-react-design-system/actions/workflows/visual-regression.yml)
[![Production deployment](https://github.com/domwokorach/enterprise-react-design-system/actions/workflows/deploy.yml/badge.svg?branch=master)](https://github.com/domwokorach/enterprise-react-design-system/actions/workflows/deploy.yml)
[![Deployment verification](https://github.com/domwokorach/enterprise-react-design-system/actions/workflows/deployment-verification.yml/badge.svg?branch=master)](https://github.com/domwokorach/enterprise-react-design-system/actions/workflows/deployment-verification.yml)

**Live portal:** <https://enterprise-design-system-iota.vercel.app/>

Accessible, token-driven React components (WCAG 2.2 AA target) with Storybook, Figma-ready variables, Playwright visual regression and a guarded npm release pipeline. The visual direction follows `reference/source.webp`.

> **Status:** 36 components, 309 design tokens (including motion), light and dark themes, density modes, three brands and a token-driven motion system. See [docs/known-limitations.md](docs/known-limitations.md) for what is *not* verified (no live Figma library, Linux visual baselines pending, manual assistive-technology testing outstanding).

## Install and use

```bash
npm install @domwokorach/enterprise-react-design-system   # replace the placeholder scope before publishing
```

```tsx
import '@domwokorach/enterprise-react-design-system/styles.css';
import { Button, TextField, Modal } from '@domwokorach/enterprise-react-design-system';
import { tokens, cssVar } from '@domwokorach/enterprise-react-design-system/tokens';
```

Peer dependencies: React 18.2+ or 19. Theme: set `data-theme="light" | "dark"` on `<html>` (or any element); omit it to follow `prefers-color-scheme`.

## Motion

Motion values are design tokens (`motion.*`, with *reduced* values), generated to CSS, TypeScript (`motionTokens`), JSON (`dist/motion.json`) and Figma specs. CSS handles lightweight interactions; [Motion for React](https://motion.dev) (lazy-loaded) handles exits, height, layout and drag.

```tsx
import { MotionProvider, ToastProvider, motionTokens, useMotion } from '@domwokorach/enterprise-react-design-system';

<MotionProvider>   {/* optional: app-level preference, pause control, lazy features */}
  <ToastProvider><App /></ToastProvider>
</MotionProvider>
```

Reduced motion follows `prefers-reduced-motion`, `MotionProvider` (`system | reduced | full`) or `<html data-motion="reduced">`. Brands and density: `<html data-brand="ocean" data-density="compact">`. See [motion architecture](docs/motion-architecture.md), [governance](docs/motion-governance.md), [verification report](docs/motion-verification-report.md).

## Optional entry points

```tsx
import { ComboBox, DatePicker, Calendar } from '@domwokorach/enterprise-react-design-system/aria'; // needs react-aria-components + @internationalized/date
import { ShimmerButton, Marquee, NumberTicker } from '@domwokorach/enterprise-react-design-system/effects';
import '@domwokorach/enterprise-react-design-system/effects.css';
```

Both are outside the core bundle and styles. See [dependency inventory](docs/dependency-inventory.md).

## Develop

Requires Node 22 (`.nvmrc`).

| Command | Purpose |
|---|---|
| `npm install` | Install (lockfile is committed; CI uses `npm ci`) |
| `npm run tokens` / `tokens:check` | Generate / validate tokens and derived files |
| `npm run dev` | Showcase app at http://127.0.0.1:5173 |
| `npm run storybook` | Storybook at http://localhost:6006 |
| `npm run test:unit` / `test:unit:coverage` | Vitest + Testing Library + axe-core (jsdom) |
| `npm run tokens:sd` | Style Dictionary build and parity check against the repo generator |
| `npm run licences` | Licence summary to `docs/licence-report.json` |
| `npm run typecheck`, `npm run lint` | Strict TypeScript, ESLint (incl. jsx-a11y) |
| `npm run build` | Library to `dist/` (tokens → tsc → CSS/Figma assets) |
| `npm run build-storybook` | Static Storybook to `storybook-static/` |
| `npm run build:showcase` | Static showcase to `showcase-dist/` |
| `npm run build:deploy` | Showcase plus `version.json` (what production serves) |
| `npm run verify:deployment` | Post-deployment checks against `DEPLOY_URL` (see [docs/deployment.md](docs/deployment.md)) |
| `npx playwright install chromium` | One-time browser install |
| `npm test` | Interaction, keyboard, responsive, theme, token and axe tests |
| `npm run test:visual` | Visual regression against reviewed baselines |
| `npm run test:stories` | axe over every Storybook story (build Storybook first) |
| `npm run verify:brand` | Build under several base paths and verify favicon, manifest and logo URLs |
| `npm run verify:motion` | Bundle budgets and animation frame measurements (writes `docs/motion-performance-report.json`) |
| `npm run docs:api` | Regenerate the portal's component API docs from TypeScript |
| `npm pack` / `npm run verify:package` | Tarball / install it in a clean consumer app |

## Coverage

Unit test coverage is measured with Vitest and V8 (`npm run test:unit:coverage`). The HTML report is written to `coverage/index.html`.

| Metric | Covered | Total | Threshold |
|---|---|---|---|
| Statements | 97.01% | 1299 / 1339 | 90% |
| Branches | 88.45% | 789 / 892 | 85% |
| Functions | 95.04% | 288 / 303 | 90% |
| Lines | 98.7% | 1147 / 1162 | 90% |

Thresholds are enforced in `vitest.config.ts` and fail the run if missed. Generated tokens, type declarations, tests and stories are excluded. Branches are the weakest metric. The lowest files are `SortableList` (66.66%), `Table` (74.13%) and `Chart` (78.26%).

## Brand

The official logo is the `BrandLogo` component (`src/components/navigation/BrandLogo`). It is the only place the artwork is rendered.

```tsx
import { BrandLogo } from '@/components/navigation/BrandLogo';

<BrandLogo />                      {/* full logo, follows the active theme, links to #/ */}
<BrandLogo collapsed />            {/* symbol only, for a collapsed sidebar */}
<BrandLogo size="sm" theme="dark" />
```

Files live in `apps/showcase/public/brand/` (the Vite root's public folder, also served by Storybook through `staticDirs`). Reference them with `%BASE_URL%` in HTML and `import.meta.env.BASE_URL` in code, never with a root-absolute `/brand/...`, so they work under `./`, a GitHub Pages sub-path and Vercel. `npm run verify:brand` builds under three base paths and checks every reference. See [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md#brand-assets) for the rules.

## Repository map

```
tokens/design.tokens.json   canonical tokens (edit this)       docs/        accessibility, release, tokens, reports
tokens/baseline.lock.json   the original 85 tokens, locked      figma/       generated variables, styles, mapping, Code Connect
src/components/*            components     src/styles/*   CSS    scripts/     token build, package verification, release check
src/tokens.{css,ts}         generated      demo/          showcase app    stories/   Storybook
tests/                      Playwright     .github/workflows/  CI, release, baselines
```

## Deployment

Pull requests and feature branches get Vercel preview deployments. Merging to `master` runs every quality gate, waits for approval on the `production` environment, deploys to <https://enterprise-design-system-iota.vercel.app/> and verifies the live site serves the merged commit. Rollback: run the **Rollback** workflow or `vercel rollback <deployment-url>`. Full process, one-time setup and rollback steps: [docs/deployment.md](docs/deployment.md).

Badge note: the pull-request gates (CI, Security, Accessibility, Visual regression) also run nightly on `master`, so their badges show master's last scheduled run; the Deploy badge shows the last release.

## Documentation

- Motion: [architecture and decisions](docs/motion-architecture.md) · [governance](docs/motion-governance.md) · [tokens](docs/motion-tokens.md) · [performance](docs/motion-performance-report.json) · [Figma motion](figma/motion.md)
- [Design system rules and brand assets](DESIGN-SYSTEM.md) · [Guidance for AI agents](AGENTS.md)
- [Tokens](docs/tokens.md) · [Accessibility](docs/accessibility.md) · [Accessibility audit](docs/accessibility-audit.md) · [Visual regression report](docs/visual-regression-report.md)
- [Figma workflow](figma/README.md) · [Component mapping](figma/component-map.md)
- [Deployment, verification and rollback](docs/deployment.md) · [Installation and deployment](docs/installation-deployment.md) · [Release process](docs/release.md) · [Known limitations](docs/known-limitations.md) · [Changelog](CHANGELOG.md)
