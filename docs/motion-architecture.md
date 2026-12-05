# Motion architecture and decisions

## Engines

| Library | Decision | Reason |
|---|---|---|
| **CSS transitions and keyframes** | Used | Lightweight interactions: hover, press, selection, dialogs/drawers/tooltips on the top layer, tabs indicator, progress, skeleton, spinner. All values are token variables. |
| **Motion for React** (`motion`) | **Primary advanced engine** | Exit animations (`AnimatePresence`), `height: auto`, layout reflow, springs, drag reorder, reduced-motion handling (`MotionConfig`). `m` components with `LazyMotion`: the feature bundle is a separate chunk loaded on demand. |
| Animate UI, Motion Primitives, Magic UI, Aceternity UI, React Bits | Not installed | Copy-in component recipes on top of Motion. Nothing required that the owned components do not cover; they were used only as inspiration. |
| GSAP | Not installed | Duplicates Motion for UI work. Revisit for timeline-heavy marketing pages. |
| Rive, Lottie, Three.js | Not installed | Needed only for illustration/3D; creative marketing animation stays outside this package. |

Only one engine (Motion) is a dependency. Check with `npm ls --prod`.

## Headless foundation: React Aria vs Radix UI

This was an evaluation from documentation and prior experience; no prototype of either was built in this repository.

| Criterion | React Aria (Components) | Radix UI |
|---|---|---|
| Accessibility depth | Behaviour tested across assistive technology; internationalisation, RTL, touch, press normalisation | Good WAI-ARIA coverage; fewer interaction details handled |
| Coverage | ComboBox, Select, DatePicker, Table with selection, drag and drop with keyboard support, Popover with collision handling, Toast | No combobox, date picker or drag and drop; strong on dialog, menu, tabs, popover |
| Styling and API ownership | Unstyled; hooks and components, our wrappers keep the public API | Unstyled primitives; our wrappers keep the public API |
| Maintenance | Adobe, active, versioned per package | Active, but coverage gaps push teams to extra libraries |

**Decision: React Aria is the primary foundation for components that need behaviour the platform does not provide** (Select/ComboBox, collision-aware Popover and Menu, selectable Table, keyboard drag and drop, DatePicker).

**It is not installed yet.** Every current component uses native elements (`<dialog>`, `<button>`, `<input>`, `<details>`-like patterns) that satisfy the accessibility requirements without a dependency, and the brief asks to avoid unnecessary dependencies. Add it with the first component that needs it, behind our own public API and tokens. The documented limits that this resolves: Dropdown, Popover and Tooltip have no collision detection; Select is native; no ComboBox.

## Data flow

```
tokens/design.tokens.json  (canonical)         tokens/motion-patterns.json (approved patterns, references tokens)
          │                                                   │
          └──────────────── npm run tokens ───────────────────┘
   src/tokens.css            CSS variables incl. reduced (data-motion / media query), density, brands
   src/tokens.ts             all tokens;  src/motion/tokens.ts   motionTokens / reducedMotionTokens (seconds, px)
   src/motion/motion.tokens.json → dist/motion.json
   figma/variables.*.json    Figma variables (Motion collection: Standard / Reduced);  figma/motion-specs.json  prototype specs
   docs/motion-tokens.md     reference;           stories/motion/motion-data.generated.ts   Storybook data
```

`npm run tokens:check` fails if any output is stale, if a pattern references an unknown token, or if a productive pattern exceeds 300 ms.

## Runtime

- `MotionProvider` (once, at the app root): `LazyMotion` (features loaded on demand), `MotionConfig reducedMotion` (`system` → `user`, `reduced` → `always`, `full` → `never`), application preference persisted in `localStorage`, `data-motion` and `data-motion-paused` mirrored on `<html>`.
- Components work without the provider: they wrap themselves in `MotionScope` (lazy features, `reducedMotion="user"`).
- `useMotion()` returns the effective `reduced` flag, `presets` (Motion transitions built from tokens) and `tokens` (standard or reduced).
- `transitionTheme(update)` runs a theme change in a View Transition (cross-fade); it no-ops under reduced motion or when the API is missing.

## Native dialog transitions

Modal, Drawer and CommandPalette use `<dialog>` with CSS transitions on `opacity`, `transform`, `overlay` and `display` (`allow-discrete`, `@starting-style`). `useNativeDialog` closes the dialog immediately, so focus returns to the opener at once; content stays mounted only until the exit transition ends and the closing dialog is `inert`. Needs Chromium 117+, Safari 17.5+, Firefox 129+; older browsers show and hide without animation.
