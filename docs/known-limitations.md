# Known limitations and outstanding issues

## Not done / not verified

| Item | Status |
|---|---|
| **Figma library** | **Not created.** Figma access was available but no file or library was built; no file keys, node IDs or Code Connect mappings exist. Delivered: variable files per mode, REST payload, text/effect styles, component/property mapping, Code Connect templates. The REST payload and DTCG files were validated structurally only, not imported into Figma. |
| Linux visual baselines | Missing (Docker not running). CI `visual` job fails until they are generated and reviewed. |
| Human review of all 28 macOS baselines | Partial (see visual report). |
| Screen reader / real-device testing | Not performed. |
| Non-Chromium browsers | Not tested (Playwright config has only Chromium). |
| GitHub Actions execution | Workflows not run on GitHub. |
| npm publication | Not performed (placeholder scope `@your-org`, license `UNLICENSED`). |
| RSC / framework SSR hydration | `renderToString` verified; no `'use client'` directives. |

## Known issues

- **Dev-dependency advisories** (`npm audit`: 13, none in shipped code — the package has zero runtime dependencies): Storybook 8.6.14 (critical, preview origin validation, dev server only), Playwright 1.51.1 and Vite 5 (high). Versions were pinned by the starter; upgrading Storybook to 9/10, Playwright and Vite 6/7 is recommended and may require updating baselines and the pseudo-states addon.
- `Dropdown` and `Tooltip` position with CSS (no portal/collision detection): clipped by `overflow: hidden` ancestors and not flipped near viewport edges.
- `Select` is a native select (accessible, but the popup cannot be styled). There is no combobox/autocomplete component.
- `Table` is client-side only (sorting); no selection, pagination integration or virtualisation.
- Native `<dialog>` needs a browser that supports `showModal()` and `::backdrop` inheriting custom properties (Chromium 122+, Firefox 120+, Safari 17.4+).
- `color-mix()` (ghost/subtle button hover) requires Chrome 111+, Safari 16.2+, Firefox 113+.
- Icons are a hand-drawn 39-icon set, not a licensed icon family.
- Fonts: the system font stack is used (San Francisco on Apple platforms, as in the reference); Linux CI renders with another font, which is why baselines are per platform.
- The reference gallery's decorative gradient uses primitive colour tokens and is not theme-aware.
- Token `breakpoint.*` values are exported but CSS custom properties cannot be used in media queries; components use fixed breakpoints in CSS.
