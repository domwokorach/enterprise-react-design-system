# Icons

`src/icons` exports `Icon`, 183 named icon components, the catalogue (`iconCatalog`, `iconCategories`) and types. Browse them in the portal's **Icons** page.

```
src/icons/
├── Icon.tsx               Icon (name-based) and iconNames
├── Icon.types.ts          IconName, IconProps, IconTone, iconSizes
├── IconBase.tsx           shared SVG renderer
├── createIcon.tsx         builds a named icon component from one glyph
├── Icon.stories.tsx       Storybook (controls, tones, by category)
├── Icon.test.tsx          unit tests
├── index.ts               public barrel
└── *.generated.ts         glyphs, catalogue, named components (do not edit)
```

Source of truth: `scripts/icons/icon-set.json`. Run `npm run icons` after editing it; `npm run icons:check` fails if the generated files are stale.

## Categories

Navigation, Actions, Communication, Files and folders, Status and feedback, Media, Accessibility, Security, Commerce, Data visualisation, Arrows and directional controls, User and account, System and settings. Counts per category are in the portal.

## Usage

```tsx
import { Icon, SearchIcon } from '@domwokorach/enterprise-react-design-system';

<Icon name="search" />                                  // decorative: aria-hidden
<SearchIcon size="lg" tone="muted" label="Search" />    // meaningful: role="img"
```

| Prop | Values |
|---|---|
| `size` | number, or `sm` 16, `md` 20, `lg` 24, `xl` 32 (default 16) |
| `tone` | `inherit` (currentColor, default), `text`, `muted`, `subtle`, `action`, `info`, `positive`, `negative`, `warning`. Mapped to semantic tokens, so both themes work. |
| `label` | Accessible name. Omit for decorative icons. |

**Tree shaking:** a named icon imports only its own path (verified in `verify:package`). `Icon name=…` includes the whole set. `AnimatedIcon` (in `src/animated`) animates between two icons.

## Licensing

144 icons come from Lucide (lucide-static 1.88.0, ISC; Feather-derived shapes MIT). 39 were drawn for this system. Each icon's source is recorded in `icon-set.json` and the catalogue. The licence notices are in [`NOTICE-icons.md`](../NOTICE-icons.md), which is included in the published package.

## Deviation from the brief

The brief lists `Icon.module.css`. The library ships one prefixed stylesheet built from tokens (see the dependency inventory), so icon tone classes live in `src/styles/base.css`.
