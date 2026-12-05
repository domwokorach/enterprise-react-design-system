# Figma motion library

**Status: not created in a live Figma file.** The generated files below are ready to import; no Figma file, prototypes or Smart Animate examples exist yet. See [known limitations](../docs/known-limitations.md).

## Generated files

| File | Contents |
|---|---|
| `variables.rest.json` | Figma Variables REST payload. **Motion** collection with modes **Standard** and **Reduced**; **Component** collection with modes **Value** and **Compact** (density) |
| `variables.light.tokens.json`, `variables.dark.tokens.json` | DTCG token trees including motion (Standard values) |
| `motion-specs.json` | One entry per approved pattern: component, trigger, token values (standard and reduced), prototype transition type, duration in ms, cubic-bezier points, notes and reduced alternative |

## What Figma variables can and cannot hold

- Durations, distances, scales, rotations, opacities, springs' numbers: FLOAT variables.
- Cubic-bezier curves: STRING variables in CSS syntax (`cubic-bezier(0.2, 0, 0, 1)`). Prototype transitions cannot bind to variables.
- Spring stiffness/damping/mass: FLOAT variables for documentation; Figma's prototype springs are presets (Gentle, Quick, Bouncy, Slow), so pick the closest and note the token.
- Stagger and delay: approximated with After-delay triggers or chained frames.
- Reduced motion: switch the Motion collection to mode *Reduced* on the frame, or build a second prototype flow that dissolves.

## Prototype to React mapping

| Figma prototype | React / CSS |
|---|---|
| Smart Animate, custom curve, 200 ms | CSS `transition` using `--eds-motion-semantic-*` variables, or Motion `transition={presets.enter}` |
| Dissolve | opacity-only transition (reduced-motion alternative for every pattern) |
| Move in from bottom 8 px | `initial={{ y: motionTokens.semantic.overlayOffset }}` / `--eds-component-modal-enter-offset` |
| Spring (Gentle/Quick/Bouncy) | `motionTokens.spring.{soft,default,snappy,bouncy}` |
| After delay | `delay` transition option or `motionTokens.delay.*` |
| Interactive components (hover/press) | CSS `:hover`, `:active`; scale from `component.button.press-scale` |

## Building the file (next step)

Follow the Figma plugin workflow (`figma-generate-library`): create variables from `variables.rest.json`, build one component set per row of `motion-specs.json`, add Smart Animate prototypes with the listed duration and easing, then publish the library and record file keys and Code Connect mappings here.
