# Accessibility audit report

**Date:** 2026-12-05 · **Scope:** the library, showcase app and Storybook in this repository · **Target:** WCAG 2.2 AA · **Tools:** axe-core 4.x via `@axe-core/playwright` (tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`), Chromium 134 (Playwright 1.51.1), macOS.

> Automated testing detects a minority of accessibility problems. This report is **not** a conformance statement.

## Verified (automated, passing at time of writing)

| Check | Result |
|---|---|
| axe on all 9 showcase routes × light and dark (18 scans) | 0 violations |
| axe with a modal, alertdialog and open menu (both themes) | 0 violations |
| axe on the Forms page with validation errors (both themes) | 0 violations |
| axe with dropdown open, tooltip focused and field in error (both themes) | 0 violations |
| axe on **all 109 Storybook stories × light and dark** (`npm run test:stories`) | 0 violations |
| Contrast of 41 semantic colour pairs × 2 modes (82 checks, `docs/contrast-report.json`) | all pass; closest margins: link/action text on surface 4.96:1 (needs 4.5), control border 3.16:1 (needs 3), dark switch track 3.32:1 (needs 3) |
| Keyboard operation: tabs, dropdown menu, radio group, modal focus, dialog, forms, skip link, focus-ring presence | pass (Playwright) |
| Modal: focus never lands on the inert page behind; Escape and backdrop close; focus returns to opener | pass |
| Form validation: errors linked via `aria-describedby`, `aria-invalid`, focused summary with working links | pass |
| Target size ≥ 24×24 CSS px for interactive controls (2.5.8) on the Components page | pass |
| Reflow: no horizontal page scroll at 320, 390, 768, 1024, 1440 px on every route | pass |
| Reduced motion: spinner animation changes, skeleton shimmer removed, transitions shortened | pass |
| Landmarks, single `h1`, `lang` | pass |

## Issues found and fixed during this work

| Finding | Fix |
|---|---|
| `aria-invalid`/`aria-required` on `fieldset` (axe `aria-allowed-attr`) | Removed; error is exposed through `aria-describedby` on the group |
| Swatch buttons whose accessible name did not contain the visible text (`label-content-name-mismatch`) | Name now derives from visible content |
| Inline links in the error summary below the 24px target (`target-size`) | Links sized to ≥ 24px |
| Hidden tooltip text extended the scrollable area, causing horizontal page scroll at 390px | Closed tooltips use `display: none` (still referenced by `aria-describedby`) |
| Skip link `#main` collided with the hash router | Click handler moves focus to `<main>` |
| Initial focus landed on the page heading in dev (StrictMode double effect) | Focus moves only on actual route changes |
| Storybook `preview.ts` shadowed the themed `preview.tsx`, so the first "dark" story run did not use dark | Removed the stale file; the story run was repeated and passes |

## Not verified (manual work required)

- **No screen reader testing was performed** (VoiceOver, NVDA, JAWS, TalkBack). Roles and names are exposed correctly per Chromium's accessibility tree (asserted with Playwright role queries), which is not the same thing.
- Browsers other than Chromium; mobile browsers; touch.
- 200%/400% zoom with real browser zoom, text-spacing overrides, Windows forced colours (CSS rules exist but were not rendered in forced-colors mode).
- Voice control, switch access.
- Colour-vision simulation; cognitive review of copy.
- Dark-mode contrast of *non-semantic* values used only in the showcase (e.g. the gradient frame around the reference gallery is decorative).
- Native `<dialog>` lets Tab move focus to browser chrome from the last control; this is platform behaviour and keeps the page behind inert, but should be confirmed with assistive technology.

See [accessibility.md](accessibility.md) for the manual checklist.
