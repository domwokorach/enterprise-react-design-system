# Known limitations and outstanding issues

## Not done / not verified

| Item | Status |
|---|---|
| **Figma library** | **Published as a team library** (verified: listed by `get_libraries` and searchable for components, variables and styles): https://www.figma.com/design/p10mbhdLv4HQcwVhKM7yfF . Contains 7 variable collections (147 variables; Color has Light/Dark, Motion has Standard/Reduced, Brand accent has 8 modes, Density has 2), 9 text and 3 effect styles, and **only 9 of the 36 components** (Button 25 variants, Switch 4, Badge 6, TextField 5, Select 5, Checkbox 6, RadioButton 4, Tab 4, Tooltip 1; the last six were added after the first publish and need a re-publish) with Smart Animate reactions (Button hover/press, Switch toggle), plus Foundations and Motion & Accessibility pages. Brand themes (Brand accent collection, 8 modes) and density (Density collection) **are** in Figma, but only Button height is bound to density; the other 27 components are not built. Only Button and the field components use density. Brand and Color modes must be set together on a frame (e.g. Violet Dark + Dark). **Code Connect is not set up**: Figma rejects it on this team's Pro plan (it requires an Organization or Enterprise plan); `figma/code-connect` templates are ready for that case. Prototypes were built through the Plugin API and inspected as static renders; playback was not exercised in Figma's Play mode. Semantic colour variables are mostly literal values (as in the token source) and are not all aliased to primitives. |
| **React Aria** | Installed and used for the optional `./aria` entry point (ComboBox, DatePicker, Calendar). Existing components (native `<dialog>`, native `<select>`, hand-rolled tabs/menus) were **not** migrated to it; Select is still native, Menus/Tooltips/Popover still use CSS positioning. |
| Animate UI, shadcn/ui, Tailwind, Motion Primitives, Magic UI CLI, Aceternity | Not installed; see `docs/dependency-inventory.md` (React 19 / motion 14 peer conflict, Tailwind conflict with the CSS-variable architecture). |
| Unit test coverage | Vitest suite (32 tests) covers Button, Switch, TextField, Tabs, motion provider, ARIA components and effects; v8 statement coverage is ~43% of `src`, so most other components are covered only by Playwright. |
| Style Dictionary | Runs as a verified parity pipeline; it does not replace the repo generator (which handles modes, contrast checks and Figma payloads). Typography composites are expanded differently and are not compared. |
| **Mobile performance** | Only headless desktop Chromium frame timings were measured (`docs/motion-performance-report.json`). No phone or tablet hardware, no Safari or Firefox. |
| **Native dialog transitions** | Need Chromium 117+, Safari 17.5+, Firefox 129+; older browsers show and hide without animation (functionality unchanged). Not tested in Safari or Firefox. |
| Linux visual baselines | Missing (60 needed, see `tests/visual/baseline-manifest.json`). CI `visual` job fails until they are generated in the CI container and reviewed. |
| Human review of all 60 macOS baselines | Partial (see visual report). |
| Screen reader / real-device testing | Not performed. |
| Non-Chromium browsers | Not tested (Playwright config has only Chromium). |
| GitHub Actions execution | Workflows not run on GitHub. |
| npm publication | Not performed (placeholder scope `@your-org`, license `UNLICENSED`). |
| RSC / framework SSR hydration | `renderToString` verified; no `'use client'` directives. |

## Known issues

- **Dev-dependency advisories** (`npm audit`: 7 moderate, 0 high/critical, none in shipped code; the package's only runtime dependency is `motion`). Storybook, Vite, Vitest, Playwright and TypeScript were upgraded on 2026-12-05 (Storybook 11, Vite 8, Vitest 5, Playwright 1.65.2, TypeScript 5.9). What remains is a `glob`/`minimatch` chain inside `style-dictionary` and `@figma/code-connect` (dev tools), which has no fix available from those packages yet.
- Motion: frame timings vary between runs (one earlier run of the command-palette scenario showed a single 167 ms frame; the final run was clean). Treat the report as a regression signal. The Motion library prints a development-only notice on /patterns because a forced-reduced preview is shown next to a live one.
- Brands override the accent only (ocean, violet, ember); brand and density are not yet Figma modes for brand (density is). Set `data-brand`/`data-density` on the root element; nested scopes re-declare dependants for density and motion but brand colours are not aliased by other tokens.
- `Dropdown`, `Popover` and `Tooltip` position with CSS (no portal/collision detection): clipped by `overflow: hidden` ancestors and not flipped near viewport edges.
- `Select` is a native select (accessible, but the popup cannot be styled). There is no combobox/autocomplete component.
- `Table` is client-side only (sorting); no selection, pagination integration or virtualisation.
- Native `<dialog>` needs a browser that supports `showModal()` and `::backdrop` inheriting custom properties (Chromium 122+, Firefox 120+, Safari 17.4+).
- `color-mix()` (ghost/subtle button hover) requires Chrome 111+, Safari 16.2+, Firefox 113+.
- Icons are a hand-drawn 39-icon set, not a licensed icon family.
- Fonts: the system font stack is used (San Francisco on Apple platforms, as in the reference); Linux CI renders with another font, which is why baselines are per platform.
- The reference gallery's decorative gradient uses primitive colour tokens and is not theme-aware.
- Token `breakpoint.*` values are exported but CSS custom properties cannot be used in media queries; components use fixed breakpoints in CSS.
