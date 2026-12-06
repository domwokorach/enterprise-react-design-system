# Visual regression report

**Date:** 2026-12-05 · **Runner:** Playwright 1.51.1, Chromium, 1440×1000 at deviceScaleFactor 1 (mobile 390×844, tablet 768×1024), locale en-GB, timezone UTC, animations disabled, `maxDiffPixelRatio` 0.001.

## What exists

60 screenshots, listed in `tests/visual/baseline-manifest.json` (the source of truth for completeness):

- `tests/screenshots/chromium/visual/visual.spec.ts/` (56): 23 routes at desktop × light and dark (46); Gallery at mobile and Overview at tablet × 2 themes (4); open modal, open dropdown menu and form errors × 2 themes (6).
- `tests/screenshots/chromium/e2e/motion.spec.ts/` (4): modal initial, intermediate and final, and the motion playground stage.

Files are named `<scenario>-<platform>.png`. The existing ones are **`-darwin`**. CI compares against **`-linux`** files, rendered in the `mcr.microsoft.com/playwright:v1.65.2-noble` container by the *Visual baselines* workflow.

## Keeping the set complete

- `npm run verify:visual-baselines -- --platform linux` fails if a manifest entry has no baseline, a baseline is not in the manifest, or the manifest length differs from the number of `@visual` tests (`playwright test --grep @visual --list`). CI runs it before the visual tests; the *Visual baselines* workflow runs it on the candidate set.
- Adding or removing an `@visual` test means updating the manifest (`node scripts/verify-visual-baselines.mjs --write`, then review the diff) and generating reviewed baselines for every platform.
- In CI, Playwright runs with `updateSnapshots: 'none'`: a missing reference fails the test; CI never creates or approves one. Tolerance (`maxDiffPixelRatio` 0.001, 0.002 for modal transitions) is unchanged.

## Approving Linux baselines

1. Actions → *Visual baselines* → Run workflow. It produces a `candidate-baselines` artifact and fails if the set is not exactly the manifest.
2. Download, copy the `*-linux.png` files into `tests/screenshots/` preserving paths, open every image.
3. Commit only the approved files; `npm run verify:visual-baselines` must pass.

## Review status

I rendered each candidate set twice (`test:visual:update`, then `test:visual`): the second run passed (28 at the time; the suite has since grown to 60), so the renders are deterministic on this machine. I then looked at these images before accepting them: gallery desktop light, gallery desktop dark, gallery mobile light, overview desktop light, components desktop light (full page), tokens desktop light (full page), modal dark, dropdown open (light and dark), form errors (light and dark).

Not individually inspected: the remaining images (typography, colors, playground, modals and forms page screenshots, tablet, and the other-theme variants of the pages listed above). **A human must review every image before treating them as approved baselines.**

## Defects found by reviewing candidates (fixed before accepting)

- The Gallery "Modal" label overlapped the warning message (layout row structure) — restructured the grid.
- Alert tones rendered neutral because of CSS source order — fixed.
- Form-errors capture was clipped by the sticky header; dropdown capture clipped the open menu; the token inspector hid the Dark column off-screen — fixed the page CSS and capture method.
- A focus ring was visible on the page heading in screenshots — suppressed for programmatic focus.

## Rules

- Never run `test:visual:update` to make a failing run pass. A diff is a design decision: inspect `test-results/**/-diff.png`, fix the cause or approve deliberately in review.
- Baselines are per platform. Review Linux baselines from the CI container, not from a laptop.
