# Enterprise React Design System

A screenshot-inspired React + TypeScript design-system starter. The reference is included in `reference/source.webp`. The visual gallery reconstructs the layout, palettes, forms, message variants, typography, menu, surfaces, avatars, labels and modal. Colors, sizes, icon shapes and sample copy are approximate, not exact extracted design specifications. Interactive colors are adjusted for readability. The font is Arial/Helvetica fallback, rather than an unverified San Francisco font asset.

## Quick start

Requires Node.js 22 and npm. From this folder:

```sh
npm install
npm run dev          # http://127.0.0.1:5173
npm run storybook    # http://localhost:6006
```

The first install generates `package-lock.json`; commit it before enabling publishing. Storybook is pinned to the 8.6 series for this starter, not claimed to be the latest release.

## Components and consumption

Exports: Button, TextField, Message, Icon, Avatar, Label, Surface, ActionMenu, Switch, Modal and ModalFrame. The library ships ESM, TypeScript declarations, token JSON and CSS. Build and inspect locally:

```sh
npm run build
npm pack --dry-run
npm pack
```

After choosing your npm scope or installing the local `.tgz` in another React app:

```tsx
import { Button, Message, TextField } from '@your-org/enterprise-react-design-system';
import '@your-org/enterprise-react-design-system/styles.css';

export function Example() {
  return <>
    <Message tone="info" heading="Welcome">Review your workspace.</Message>
    <TextField label="Email" type="email" required />
    <Button variant="primary">Save</Button>
  </>;
}
```

React and React DOM are peer dependencies. The demo uses React 18; React 19 is declared compatible but not verified here. Styles must be imported explicitly. `Modal` and `Switch` are controlled components; see their stories.

## Tokens and Figma

`tokens/design.tokens.json` is the canonical DTCG-style source; `npm run tokens` generates CSS variables and the Figma import payload. `npm run tokens:check` detects drift. See `figma/README.md` and `figma/component-map.md` for import, variants and mapping. The archive contains no live Figma document.

## Verification

```sh
npx playwright install chromium
npm run tokens:check
npm run typecheck
npm run build
npm run build-storybook
npm test
npm run test:visual:update  # first run only; review and commit candidate images
npm run test:visual
```

Automated tests include keyboard interaction, modal focus/dismissal, switch state, form semantics, mobile overflow, axe scans and visual regression. Use the supplied GitHub baseline workflow to generate screenshots in the same pinned Linux container as CI. The screenshot supplied by the user is design inspiration, not a golden screenshot from a running app. See `docs/accessibility.md` for manual checks and `docs/release.md` for release setup. CI intentionally fails until approved screenshot baselines exist.

## Project structure

```text
src/                   React components, public exports, CSS
stories/               Storybook component states and complete gallery
.storybook/            Storybook setup and accessibility addon
demo/                  Responsive screenshot-inspired gallery
tokens/                Canonical design tokens
figma/                 Generated variables and component mapping
scripts/               Token generation and build asset copy
tests/                 Playwright interaction, axe and visual tests
.github/workflows/     CI, baseline generation, guarded publishing
docs/                  Accessibility and release guides
reference/             User-provided visual reference
```

## Verification status at archive creation

Token generation and drift validation, TypeScript syntax-only transpilation and JSON/YAML parsing were executed. The npm registry was unreachable in the build environment; dependency installation, full TypeScript type checking, React rendering, Storybook build and Playwright/axe tests were not executed. No verified visual baselines, package lockfile, published npm package or Figma library are included. Follow the steps above before using in production.
# enterprise-react-design-system
