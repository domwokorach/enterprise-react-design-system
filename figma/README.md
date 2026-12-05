# Figma integration
The repository does not contain a live Figma file or a proprietary `.fig` binary. The generated `variables.tokens.json` is a DTCG-style import payload with colors and numbers. Import into a Figma Design variable collection using the Variables import UI (where available); numeric px tokens have been converted to unitless Figma numbers. Import support and alias handling depend on your Figma version/plan; verify the resulting collection. See https://help.figma.com/hc/en-us/articles/15343816063383-Modes-for-variables .

1. Create a collection named Enterprise / Light; import `variables.tokens.json`.
2. Build components using the reference image and `component-map.md`. Assign variables to fills, strokes, padding, corner radius and font sizes. Create text styles with the matching sizes/weights and your chosen font.
3. Publish the Figma library if your plan allows it; map each published component to the Storybook story and React export. No Code Connect IDs have been guessed.
4. Keep `tokens/design.tokens.json` as the canonical source; run `npm run tokens` after edits and re-import to Figma. Review duplicate-variable/alias behavior before replacing existing variables. No automatic two-way sync is configured.
