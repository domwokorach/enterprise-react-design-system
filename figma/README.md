# Figma integration

**Status: no Figma file or library has been created from this repository.** Nothing here contains a Figma file key or node ID, and nothing claims a live library exists. Figma access was available in the authoring environment; building and publishing the component library is outstanding work.

## What is generated or maintained here

| File | Purpose | Verified |
|---|---|---|
| `variables.light.tokens.json`, `variables.dark.tokens.json` | DTCG files for Figma's *Import variables* (one per mode), colours as sRGB objects, px as numbers, aliases preserved | Structure only |
| `variables.rest.json` | Payload for `POST /v1/files/:file_key/variables` — collections **Primitives** (1 mode), **Semantic** (Light, Dark), **Component** (1 mode), scopes, `hiddenFromPublishing` on primitives, `codeSyntax.WEB` = `var(--eds-…)` | Structure only (needs Enterprise plan + `file_variables:write`) |
| `styles.json` | 9 text styles (Display XL … Caption) and 3 elevation effect styles (light and dark) | Generated |
| `components.json`, `component-map.md` | Component → variant properties → React props / Storybook / Auto Layout / tokens | Hand-maintained |
| `code-connect/templates/*.template` | Code Connect templates for Button, TextField, Badge, Alert | Not compiled (need real node URLs) |
| `../figma.config.json` | Code Connect config (React parser) | Not run |

## Workflow

1. **Tokens → Figma.** Edit `tokens/design.tokens.json` → `npm run tokens`. In Figma (Variables panel → Import) import `variables.light.tokens.json` into collection *Semantic*/mode *Light* and the dark file into mode *Dark*, or post `variables.rest.json` via the REST API. Check that aliases between collections resolved; primitives should be hidden from publishing. Only bind component fills, strokes, radius, spacing and text to **Semantic** and **Component** variables.
2. **Styles.** Create the text and effect styles listed in `styles.json`.
3. **Components.** Build each component with Auto Layout as specified in `components.json`, exposing the listed variant properties (names must match exactly so Code Connect can map them). Use the reference screenshot (`reference/source.webp`) and the Storybook story named in the mapping as the visual source of truth.
4. **Publish** the library, then copy the node URLs into Code Connect files (`cp figma/code-connect/templates/Button.figma.tsx.template figma/code-connect/Button.figma.tsx`, replace `FIGMA_COMPONENT_URL`) and run `npx figma connect publish` (install `@figma/code-connect` first).
5. **Storybook → Figma references.** Add the Figma node URL to each story's `parameters.design` (or use the Storybook Designs addon) once URLs exist.
6. **React → Figma.** Prop names map as: `variant`→*Variant*, `size`→*Size*, `tone`→*Tone*, `disabled`/`loading`→*State*, boolean props → Figma boolean properties, text props → text properties (see `components.json`).

## Spacing, typography and layout conventions

- Spacing scale `space.0–10` (0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64 px). Use Auto Layout with gaps and padding bound to these variables; avoid absolute positioning.
- Buttons and badges hug contents; fields, messages and cards fill the container; menus use a fixed width token.
- Typography styles are named `Typography/<name>` and match `type.*` tokens (font stack: system UI — use *SF Pro* / *Inter* in Figma as a stand-in).
- Hover, focus and pressed are variant values in Figma and CSS pseudo-classes in code.

Keep `tokens/design.tokens.json` canonical. There is no automatic two-way sync; re-import after token changes and review variable diffs before overwriting.
