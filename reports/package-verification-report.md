# Package verification report

Run on 2026-12-05 on macOS (Node 24) from branch `feat/design-system-update`. Output is from the commands named, not summarised from memory. `npm ci` was not re-run locally (it would delete `node_modules`); CI runs it.

## Local gate results

| Gate | Result |
|---|---|
| `tokens:check`, `tokens:sd`, `icons:check`, `audit:exports:check`, `audit:cycles` | passed |
| `typecheck`, `lint`, `format:check`, `docs:api:check`, `release:check` | passed |
| `test:unit:coverage` | 302 tests passed; statements 96.93%, branches 88.34%, functions 94.71%, lines 98.7% (thresholds 90/85/90/90) |
| `npm test` (Playwright, 163 tests) | 161 passed, 2 skipped, 0 failed (one run lost 4 tests to a full disk, `ENOSPC`; they passed when re-run) |
| `build`, `build:showcase`, `build-storybook` | passed |
| `test:stories` (axe over every story, light and dark) | passed |
| `verify:brand` | passed |
| `test:visual` | **not passing**, see below |
| `npm pack --dry-run` | succeeds; tarball includes `NOTICE-icons.md` |

## `verify:package` (tarball installed in a clean consumer app)

-   ✓ tarball contains only dist, README, CHANGELOG and the icon licence notice (229 files, 160 kB)
-   ✓ tarball has no source maps, tests or stories
-   ✓ tarball ships declarations, CSS and tokens
-   ✓ consumer app type-checks against shipped declarations (strict, skipLibCheck off)
-   ✓ consumer production build succeeds
-   ✓ bundled CSS carries tokens and component styles
-   ✓ full bundle includes the components it imports
-   ✓ tree-shaking: a Button-only app excludes Table, Pagination, Modal and the token list (164 kB vs 217 kB)
-   ✓ optional entry points (./aria, ./effects, effects.css) build from the tarball
-   ✓ core bundle stays free of optional effects and React Aria
-   ✓ tree-shaking: importing SearchIcon keeps its glyph and drops the other icons (183 glyphs, bundle 140 kB)
-   ✓ runtime exports of the root module match the audited public API (250 exports)
-   ✓ every file named in package.json "exports" exists in the tarball (15 targets)
-   ✓ each JavaScript entry point (., ./tokens, ./aria, ./effects) resolves and exports something in Node ESM
-   ✓ server-side rendering works from the packaged ESM

## Visual regression: needs human review

`npm run test:visual` fails on macOS because the sidebar gained entries (Foundations, Icons, Accessibility, Installation, Testing and QA, Changelog and group headings), which changes nearly every full-page screenshot. No approved baseline was changed. Unchanged pages still match (tokens, mobile gallery, modal states).

- `reports/visual-candidates/changed-pages/`: the new renders of existing pages (`*-actual.png`).
- `reports/visual-candidates/new-routes/`: first renders of the six new routes in light and dark. Playwright wrote these into `tests/screenshots/`; they were moved here so no unreviewed baseline is committed.

Once a human approves, run `npm run test:visual:update`. Linux baselines for CI do not exist yet (known limitation), so the CI `visual` job was already failing before this change.

## Not verified

Hydration in a specific SSR framework, Figma library synchronisation, and manual assistive-technology testing.
