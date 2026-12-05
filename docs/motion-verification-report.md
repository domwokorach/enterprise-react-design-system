# Motion and UI verification report

Run on 2026-12-05, macOS (Darwin 25.5), Node 24, Playwright 1.51.1 / Chromium only. Results below are from commands run against this tree.

## Automated checks

| Check | Result |
|---|---|
| `npm run tokens:check` | 309 tokens valid; 85 baseline tokens retained; 82 semantic contrast checks and 66 brand contrast checks pass; 12 generated outputs up to date; 22 motion patterns reference existing tokens; productive patterns all ≤ 300 ms |
| `npm run typecheck`, `npm run lint` | pass (strict TypeScript; ESLint with jsx-a11y) |
| `npm run docs:api:check` | API docs for 47 exported components up to date |
| `npm run build` + `npm run verify:package` | pass: tarball (109 files), consumer app type-checks and builds, tree-shaking intact, server-side rendering from packaged ESM works without warnings |
| `npm run release:check` | pass for 0.3.0 |
| `npx playwright test` (all suites incl. visual, axe, motion) | **174 passed, 0 failed**, three consecutive runs |
| `npm run build-storybook` + `npm run test:stories` | pass: axe over every story (including the new Motion Design stories) in light and dark |
| `npm run verify:motion` | bundle and runtime budgets met (below) |
| Dependencies | one runtime dependency: `motion@15.0.1` (`npm ls --omit=dev`). No other animation library installed |

Two real defects were found and fixed during verification: the header search button's accessible name did not contain its visible label (axe `label-content-name-mismatch`), and the Motion Playground code block was a scrollable region without keyboard focus (axe `scrollable-region-focusable`). A table with visually hidden labels also caused page-level horizontal overflow on narrow screens.

## Motion test coverage (`tests/motion.spec.ts`, 32 tests)

| Area | Tests |
|---|---|
| Tokens | CSS variables equal the generated TypeScript values; reduced values apply for OS preference, `data-motion="reduced"` and are overridden by `data-motion="full"`; preference persists |
| Entrance / exit | Modal entrance observed at intermediate opacity (CSS animation paused at 50 %), exit completes and content unmounts; dropdown, drawer and accordion open and close; closed accordion panels leave the accessibility tree |
| Interactive states | Press scale token applied; switch and checkbox; field error animation; tab indicator geometry |
| Interruption and rapid input | 7 rapid accordion toggles end in the requested state; modal open, Escape, open again; 8 rapid toasts capped at 4, announced, Escape dismisses, clear all; toast with action stays |
| Keyboard during transitions | Accordion Enter / Arrow / End while animating; Cmd/Ctrl+K command palette with arrows and Escape; sortable list Move buttons announce |
| Focus | Focus moves into the modal, is contained over repeated Tab, returns to the opener within 50 ms of Escape (not after the exit animation) |
| Reduced motion | Dialog has no transform offset at animation start; accordion height changes instantly; indeterminate progress pulses; pause control sets `animation-play-state: paused`; chart renders final state with data-table alternative |
| Cleanup / responsive | Navigating away leaves no running non-loading animations and no console errors; mobile (375 px) page and drawer fit the viewport; every new route loads without console errors; 320 and 390 px overflow checks for all 17 routes |
| Playground | Replay ends with boxes at rest and shows the spring settle time |
| Theming | Brand and density attributes change tokens, dark brand values apply |

## Visual regression

- Baselines are per platform; only **macOS** baselines exist. Linux baselines (needed by CI) are not generated.
- Deterministic animation states: `modal-initial`, `modal-intermediate`, `modal-final` (CSS transitions paused with the Web Animations API at 0, 0.5 and 1) and `lab-stage-final`. Motion-driven (JS) animations are captured only in their settled state; the portal visual tests run with reduced motion so charts are settled.
- Baselines for all 17 routes in light and dark, tablet, mobile and modal states were regenerated because navigation and the header changed. Reviewer notes: the diffs of Forms and Open modal were opened and showed only the new sidebar entries and search button; `modal-intermediate` was opened and shows a semi-transparent dialog mid-transition; the new route baselines were generated, not individually inspected, apart from Motion playground and Data visualisation.

## Performance (measured, not guaranteed)

Headless desktop Chromium, 1280×900, scenario frame intervals via `requestAnimationFrame`, `docs/motion-performance-report.json`:

| Scenario | p50 / p95 / max frame (ms) | Frames over 20 ms | Long tasks |
|---|---|---|---|
| modal open and close | 16.7 / 16.7 / 16.8 | 0 | 0 |
| drawer open and close | 16.7 / 16.7 / 16.8 | 0 | 0 |
| dropdown menu | 16.7 / 16.8 / 16.8 | 0 | 0 |
| accordion toggles | 16.7 / 16.7 / 16.8 | 0 | 0 |
| toast burst | 16.7 / 16.8 / 16.8 | 0 | 0 |
| chart data update | 16.7 / 16.8 / 16.8 | 0 | 0 |
| sidebar collapse | 16.7 / 16.7 / 16.8 | 0 | 0 |
| command palette | 16.7 / 16.7 / 16.7 | 0 | 0 |

An earlier run showed one 167 ms frame in the command-palette scenario, so timings vary. **Not measured:** mobile or low-end hardware, Safari, Firefox, GPU/compositing layers, memory.

Bundle (gzip, built showcase): initial JS 125.0 KB (budget 140), Motion features chunk 37.4 KB loaded on demand (budget 45), drag chunk 4.3 KB (budget 8), CSS 13.4 KB (budget 16).

## Acceptance criteria

| Criterion | Status |
|---|---|
| Consistent visual language | Yes: all new components use existing semantic tokens; reviewed in the portal and Storybook |
| Animations use centralised tokens | Yes for durations, easings, distances, scales and springs. Exceptions, documented: chart geometry constants, indeterminate bar keyframes (1.6 s), skeleton shimmer easing |
| Interactive states implemented | Yes (hover, press, focus, selected, disabled, loading, error) |
| Reduced motion respected | Yes: OS, application preference and `data-motion`; tested |
| Keyboard interactions remain accessible | Yes for tested paths. **No manual screen-reader testing was performed** |
| Animation performance measured | Yes, desktop headless Chromium only |
| Figma motion documentation exists | **Partly**: generated variables, specs and mapping docs exist; **no live Figma library, prototypes or Smart Animate examples were created** |
| Storybook motion examples function | Yes: built and axe-tested |
| Visual regression baselines reviewed | Partly (see above); macOS only |
| Automated tests pass | Yes: 174 / 174 |
| Package compilation succeeds | Yes |
| No unnecessary animation dependencies | Yes: `motion` only |
| Headless foundation selected | React Aria selected on paper, not installed, no spike built |
| WCAG flashing / moving content | No component flashes; pause and reduced alternatives exist. Analysis by design and tests, no photosensitivity tool was run |
