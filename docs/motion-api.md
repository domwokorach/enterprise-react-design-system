# Motion API

Everything below is exported from `src/motion/index.ts` and the package root.

| Export | Kind | Purpose |
|---|---|---|
| `MotionProvider` | component | App-level preference (`system`, `reduced`, `full`), pause control, lazy Motion features. Props: `defaultPreference`, `persist`, `syncDocument`. |
| `MotionScope` | component | Wraps Motion-for-React components. Does nothing under a provider; standalone it supplies lazy features and `reducedMotion="user"`. |
| `useMotion()` | hook | `{ preference, setPreference, reduced, paused, setPaused, presets, tokens }`. Works without a provider (follows the OS setting, read-only). |
| `motionTokens`, `reducedMotionTokens` | values | Generated token values: duration, easing, spring, delay, stagger, distance, scale, opacity, rotation, semantic and component groups. |
| `standardPresets`, `reducedPresets` | values | Ready transitions: `state`, `enter`, `exit`, `spring`, `overlay`. |
| `createPresets(tokens)`, `bezier(b)` | functions | Build presets from tokens; convert a token curve to a Motion 4-tuple. |
| `transitionTheme(update)` | function | Runs a theme change in a View Transition; falls back to a direct update under reduced motion. |
| `MotionPreference`, `MotionProviderProps`, `MotionTokens`, `MotionPresets` | types | |

Fade, slide, scale, layout, stagger and gesture feedback are expressed as tokens (`motion.opacity.*`, `motion.distance.*`, `motion.scale.*`, `motion.stagger.*`, `motion.scale.press`) and consumed by components; there are no separate named transition exports beyond the presets above.

## Usage

```tsx
import { MotionProvider, useMotion } from '@domwokorach/enterprise-react-design-system';
import { m } from 'motion/react';

function Panel({ open }: { open: boolean }) {
  const { presets, reduced } = useMotion();
  return <m.div animate={{ opacity: open ? 1 : 0, y: open || reduced ? 0 : presets.overlay.offset }} transition={presets.enter} />;
}
```

## Token source and Figma

`tokens/design.tokens.json` is canonical. `npm run tokens` generates CSS variables (with reduced values), `src/motion/tokens.ts`, `dist/motion.json`, the Figma Motion collection and `figma/motion-specs.json`. `npm run tokens:check` fails if any is stale. No live Figma library has been created (see known limitations), so motion is synchronised with the exported Figma JSON, not a Figma file.

## Playground and accessibility

The portal's **Motion playground** previews and tunes motion and copies code. Accessibility rules: never convey essential information through motion alone; every token has a reduced value; provide a pause control for continuous animation (`setPaused`). More in [motion-architecture.md](motion-architecture.md) and [motion-governance.md](motion-governance.md).
