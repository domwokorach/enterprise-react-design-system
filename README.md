# Enterprise React Design System

Accessible, token-driven React components (WCAG 2.2 AA target) with Storybook, Figma-ready variables, Playwright visual regression and a guarded npm release pipeline. The visual direction follows `reference/source.webp`.

> **Status:** 26 components, 206 design tokens, light and dark themes. See [docs/known-limitations.md](docs/known-limitations.md) for what is *not* verified (no live Figma library, Linux visual baselines pending, manual assistive-technology testing outstanding).

## Install and use

```bash
npm install @your-org/enterprise-react-design-system   # replace the placeholder scope before publishing
```

```tsx
import '@your-org/enterprise-react-design-system/styles.css';
import { Button, TextField, Modal } from '@your-org/enterprise-react-design-system';
import { tokens, cssVar } from '@your-org/enterprise-react-design-system/tokens';
```

Peer dependencies: React 18.2+ or 19. Theme: set `data-theme="light" | "dark"` on `<html>` (or any element); omit it to follow `prefers-color-scheme`.

## Develop

Requires Node 22 (`.nvmrc`).

| Command | Purpose |
|---|---|
| `npm install` | Install (lockfile is committed; CI uses `npm ci`) |
| `npm run tokens` / `tokens:check` | Generate / validate tokens and derived files |
| `npm run dev` | Showcase app at http://127.0.0.1:5173 |
| `npm run storybook` | Storybook at http://localhost:6006 |
| `npm run typecheck`, `npm run lint` | Strict TypeScript, ESLint (incl. jsx-a11y) |
| `npm run build` | Library to `dist/` (tokens → tsc → CSS/Figma assets) |
| `npm run build-storybook` | Static Storybook to `storybook-static/` |
| `npm run build:showcase` | Static showcase to `showcase-dist/` |
| `npx playwright install chromium` | One-time browser install |
| `npm test` | Interaction, keyboard, responsive, theme, token and axe tests |
| `npm run test:visual` | Visual regression against reviewed baselines |
| `npm run test:stories` | axe over every Storybook story (build Storybook first) |
| `npm pack` / `npm run verify:package` | Tarball / install it in a clean consumer app |

## Repository map

```
tokens/design.tokens.json   canonical tokens (edit this)       docs/        accessibility, release, tokens, reports
tokens/baseline.lock.json   the original 85 tokens, locked      figma/       generated variables, styles, mapping, Code Connect
src/components/*            components     src/styles/*   CSS    scripts/     token build, package verification, release check
src/tokens.{css,ts}         generated      demo/          showcase app    stories/   Storybook
tests/                      Playwright     .github/workflows/  CI, release, baselines
```

## Documentation

- [Tokens](docs/tokens.md) · [Accessibility](docs/accessibility.md) · [Accessibility audit](docs/accessibility-audit.md) · [Visual regression report](docs/visual-regression-report.md)
- [Figma workflow](figma/README.md) · [Component mapping](figma/component-map.md)
- [Installation and deployment](docs/installation-deployment.md) · [Release process](docs/release.md) · [Known limitations](docs/known-limitations.md) · [Changelog](CHANGELOG.md)
