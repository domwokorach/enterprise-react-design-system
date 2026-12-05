# Motion governance

## Principles

Motion explains **state** (something changed), **hierarchy** (what is above or inside what) and **space** (where it came from). It never carries information alone, never blocks an action, and is always interruptible.

## Productive and expressive

| | Productive | Expressive |
|---|---|---|
| Use | Repeated work: hover, press, menus, dialogs, tabs, accordion, tables | Moments of feedback or orientation: toasts, chart entrances, theme change |
| Duration | 50-300 ms (`motion.semantic.state-duration`, `enter-duration`, `exit-duration`) | up to 700 ms (`slow`, `slower`, `slowest`) |
| Easing | `standard`, `decelerate` (enter), `accelerate` (exit) | `emphasized`, springs |
| Rule | Enforced: `npm run tokens` fails a productive pattern over 300 ms | Needs a stated reason in the pattern entry |

## Token naming

`motion.<group>.<name>`; groups: `duration`, `easing`, `spring.<preset>.{stiffness,damping,mass}`, `delay`, `stagger`, `distance`, `scale`, `opacity`, `rotation`, `semantic`. Semantic tokens say what the motion is *for* (`enter-duration`), not how long it is. Component tokens live under `component.<name>.<property>` and alias semantic tokens (`component.modal.enter-duration`). Names are kebab-case; TypeScript exports are camelCase. Never hard-code a duration, easing, distance or scale in a component: use the CSS variable or `useMotion()`.

## Standards

- Exits are faster than entrances (`exit-duration` 100 ms, `enter-duration` 200 ms).
- Enter with `decelerate`, exit with `accelerate`, state changes with `standard`.
- Overlays move at most 8 px and scale from 0.96; never both slide and scale large distances.
- Stagger at most 8 items and 80 ms apart.
- Animate `opacity` and `transform`. Layout properties are allowed only where the page must reflow: Accordion `height`, Sidebar `width`, SVG chart attributes.
- Springs: `default` for UI, `snappy` for small controls, `soft` for large surfaces; `bouncy` only for expressive moments.

## Accessibility requirements (every shared pattern)

1. A reduced-motion alternative is written in `tokens/motion-patterns.json` (`reduced`) and verified in `tests/motion.spec.ts`.
2. Keyboard operation and focus order are unchanged during and after the animation; focus is moved on state change, not on animation end.
3. Animation never delays an essential action; it is interruptible (reversing mid-flight is tested).
4. No flashing above 3 per second (WCAG 2.3.1); no component flashes.
5. Anything moving for more than 5 s offers a pause (`MotionProvider`: `paused`; spinner, skeleton and indeterminate progress honour it) or is replaced under reduced motion (WCAG 2.2.2).
6. Meaning is also present as text, role or icon (progress value, chart data table, toast live region).
7. Drag interactions have a non-dragging alternative (WCAG 2.5.7).

## Performance requirements

- Bundle budgets and runtime budgets in `tokens/motion-budgets.json`, enforced by `npm run verify:motion` (writes `docs/motion-performance-report.json`).
- Advanced features load on demand; a component that needs `domMax` must not import `motion` (use `m`, `motion/react-m`).
- Clean up on unmount (timers, observers, listeners); verified by the unmount test.
- Frame rate is measured, never promised. Mobile hardware is not measured by CI: record it manually before claiming it.

## Component motion review

A new shared animation pattern (anything in `tokens/motion-patterns.json`) needs **both a design and an engineering reviewer**:

1. Add the pattern entry (trigger, what it communicates, tokens, Figma prototype settings, reduced alternative, implementation).
2. Use existing tokens. A new token needs a reason and a reduced value.
3. Run `npm run tokens`, `npm test`, `npm run verify:motion`.
4. Design reviewer: communicates the right thing, matches productive/expressive tier, Figma prototype and Storybook story match. Engineering reviewer: accessibility checklist above, budgets, tests for entrance, exit, interruption, reduced motion.
5. Add or update the Storybook story and the Figma prototype in the same change.

One-off animation inside a single product screen does not need this process but must still use tokens and honour reduced motion.

## Visual regression approval

Baselines are per platform. Animation states are captured deterministically: CSS transitions are paused at 0, 0.5 and 1 progress with the Web Animations API; Motion-driven states are captured in their settled state. A baseline change in a pull request needs the reviewer to open the expected, actual and diff images, record that in the pull request, and a design reviewer for any change to a motion-related image. Baselines are never updated to make CI green without that review (`npm run test:visual:update`, then review `git diff` of the images).

## Deprecation

A motion token or pattern is deprecated by setting `$extensions["eds.deprecated"]` (or `"status": "deprecated"` on the pattern) with a replacement and the version in which it will be removed. Deprecated items stay for at least one minor release and are listed in the changelog. Removal is a major version change because tokens are public API (`baseline.lock.json` guards the original tokens).
