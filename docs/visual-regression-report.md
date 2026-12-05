# Visual regression report

**Date:** 2026-12-05 · **Runner:** Playwright 1.51.1, Chromium, 1440×1000 at deviceScaleFactor 1 (mobile 390×844, tablet 768×1024), locale en-GB, timezone UTC, animations disabled, `maxDiffPixelRatio` 0.001.

## What exists

28 candidate baselines in `tests/screenshots/chromium/visual/visual.spec.ts/` named `<scenario>-<platform>.png`:

- All 9 routes at desktop × light and dark (18)
- Gallery at mobile × light and dark, Overview at tablet × light and dark (4)
- Open modal, open dropdown menu, form with validation errors × light and dark (6)

Existing files are **`-darwin` baselines rendered on macOS**. Docker was not running in the authoring environment, so **no Linux baselines exist**. CI compares against `-linux` files and its `visual` job deliberately fails until they are produced (run the *Visual baselines* workflow, review the artifact, commit the images).

## Review status

I rendered each candidate set twice (`test:visual:update`, then `test:visual`): the second run passed 28/28, so the renders are deterministic on this machine. I then looked at these images before accepting them: gallery desktop light, gallery desktop dark, gallery mobile light, overview desktop light, components desktop light (full page), tokens desktop light (full page), modal dark, dropdown open (light and dark), form errors (light and dark).

Not individually inspected: the remaining images (typography, colors, playground, modals and forms page screenshots, tablet, and the other-theme variants of the pages listed above). **A human must review all 28 before treating them as approved baselines.**

## Defects found by reviewing candidates (fixed before accepting)

- The Gallery "Modal" label overlapped the warning message (layout row structure) — restructured the grid.
- Alert tones rendered neutral because of CSS source order — fixed.
- Form-errors capture was clipped by the sticky header; dropdown capture clipped the open menu; the token inspector hid the Dark column off-screen — fixed the page CSS and capture method.
- A focus ring was visible on the page heading in screenshots — suppressed for programmatic focus.

## Rules

- Never run `test:visual:update` to make a failing run pass. A diff is a design decision: inspect `test-results/**/-diff.png`, fix the cause or approve deliberately in review.
- Baselines are per platform. Review Linux baselines from the CI container, not from a laptop.
