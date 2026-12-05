# Design tokens

`tokens/design.tokens.json` (W3C DTCG-style) is the single source of truth. `npm run tokens` validates it and regenerates everything derived; `npm run tokens:check` (CI) fails on any problem or stale output.

## Tiers

| Tier | Examples | Rule |
|---|---|---|
| Primitive | `color.blue.600`, `space.4`, `font.size.md`, `motion.duration.base` | Raw values. Not used by components directly (except decorative needs). |
| Semantic | `color.semantic.action`, `color.semantic.surface-raised`, `shadow.md`, `type.heading-xl` | Meaning. Carry light and dark values. |
| Component | `component.button.height-md`, `component.switch.width` | Sizes and shapes per component; alias primitives. |

Groups: colour palettes (neutral, blue, green, red, yellow, purple), semantic colours, spacing, radius, typography (`font.*` and composite `type.*`), shadow, opacity, breakpoints, motion (duration, easing, spring, delay, stagger, distance, scale, opacity, rotation; see motion-tokens.md), z-index, size (touch targets).

## Modes

A token may define `"$extensions": { "eds.modes": { "dark": <value or {alias}> } }`. Generated CSS declares light on `:root, [data-theme='light']`, dark on `[data-theme='dark']` and (when no `data-theme` is set) inside `@media (prefers-color-scheme: dark)`. Every token whose resolved dark value differs is re-declared in the dark block so nested theme scopes resolve correctly.

## Generated files

| File | Contents |
|---|---|
| `src/tokens.css` | CSS custom properties, prefix `--eds-` |
| `src/tokens.ts` | `tokenList`, `tokens` (light), `darkTokens`, `TokenPath`, `cssVar()` |
| `figma/variables.light.tokens.json`, `variables.dark.tokens.json` | DTCG files for Figma's variables import, one per mode |
| `figma/variables.rest.json` | Payload for the Figma Variables REST API (collections Primitives / Semantic / Component) |
| `figma/styles.json` | Text and effect styles |
| `docs/contrast-report.json` | Every checked colour pair and its ratio, per mode |

## Validation

- Names are kebab-case; types are one of colour, dimension, number, fontFamily, shadow, duration, cubicBezier, typography.
- Aliases resolve, are acyclic and keep their type; colour `hex` matches `components`.
- **Retention:** `tokens/baseline.lock.json` snapshots the original 85 tokens. Removing, retyping or changing one fails the check. Update the lock only in a reviewed change.
- **Contrast:** 41 semantic pairs (text, muted text, links, focus ring ≥ 3:1, control borders ≥ 3:1, tone text on tone backgrounds, text on solid fills, switch tracks…) must meet their WCAG ratio in light and dark.

## Adding or changing a token

1. Edit `tokens/design.tokens.json`. Prefer a semantic or component token over a new primitive.
2. `npm run tokens`; commit the regenerated files.
3. Use `var(--eds-…)` in CSS or `cssVar('…')` in TypeScript; never hard-code colours that have a semantic token.


## Modes

Besides `dark`, tokens may carry `$extensions["eds.modes"].reduced` (reduced motion) and `.compact` (density). The generator emits `[data-motion='reduced']` and the `prefers-reduced-motion` media query for reduced values, and `[data-density='compact']` for compact values; both re-declare dependent aliases so nested scopes resolve. Brands live in `tokens/brands.json` and generate `[data-brand]` blocks, failing the build if contrast drops below WCAG AA in light or dark.
