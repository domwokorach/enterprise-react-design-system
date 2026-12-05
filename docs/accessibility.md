# Accessibility

**Target: WCAG 2.2 AA.** This is a target, not a conformance claim. See the [audit report](accessibility-audit.md) for what has and has not been verified.

## Built in

| Area | Implementation |
|---|---|
| Semantics | Native `button`, `input`, `select`, `textarea`, `fieldset/legend`, `dialog`, `table/caption/th scope`, `nav`, lists. ARIA only where native elements cannot express the pattern (`role=switch`, tabs, menu button, tooltip). |
| Names | TextField/TextArea/Select require `label`; IconButton requires `label`; Avatar requires `name`; Table requires `caption`; TabList requires `aria-label`. Icons are decorative unless `label` is set. |
| Forms | `aria-describedby` links helper and error text; `aria-invalid` on invalid controls; errors are text with an icon (not colour alone), prefixed "Error:" for screen readers, in a polite live region. RadioGroup is a `fieldset`. The Forms page adds a focused error summary with links to fields. |
| Keyboard | Everything operable by keyboard. Tabs: arrows/Home/End with roving tabindex. Dropdown: APG menu button (arrows, Home/End, type-ahead, Escape, Tab). RadioGroup: native arrows. Tooltip: focus shows, Escape dismisses. Pagination, Table sort: native buttons. |
| Focus | 2px ring (`color.semantic.focus`, ≥ 3:1 on all surfaces) on every interactive element; skip link; route changes move focus to the page heading. |
| Modal | Native `<dialog>.showModal()`: page behind is inert, Escape closes, focus returns to the opener, `aria-labelledby`/`describedby`. `Dialog` uses `role=alertdialog` and focuses Cancel first when destructive. Body scroll is locked. |
| Contrast | Semantic colour pairs are checked in both themes at token build time (`docs/contrast-report.json`). |
| Targets | Controls are ≥ 28px high; WCAG 2.5.8 minimum (24px) is enforced by a test. |
| Motion | `prefers-reduced-motion`: transitions shortened, spinner pulses instead of rotating, skeleton shimmer removed. |
| Forced colours | `forced-colors: active` rules for switch, labels, avatars, menu, tabs, pagination, buttons. |
| Status messages | Alert (`role=alert`/`status`), Spinner (`role=status`), Table sort announcements, copy/selection confirmations. |

## Authoring rules

- Don't use placeholder as a label. Don't put essential information in a Tooltip.
- Choose heading levels from document structure (`Typography as=`, `CardHeader headingLevel`).
- Announce messages (`Alert`, `Message announce`) only when they appear in response to user action.
- `Dropdown` menus are positioned with CSS (no portal); keep them out of `overflow: hidden` ancestors.

## Manual checks (cannot be automated)

Run before each release and record browser / assistive technology / date / result:

1. **Screen readers:** VoiceOver + Safari (macOS, iOS), NVDA + Firefox/Chrome, JAWS + Chrome, TalkBack + Chrome. Walk through: form with errors, modal open/close, dropdown, tabs, table sort, pagination, alert dismissal.
2. **Keyboard only:** unplug the mouse; complete every task on the Forms, Modals and Components pages; check focus never disappears or lands behind a modal.
3. **Zoom and reflow:** 200% and 400% browser zoom at 1280px width; text-only zoom; no loss of content or horizontal scrolling (except the table region).
4. **Text spacing (1.4.12):** apply the text-spacing bookmarklet; nothing clipped.
5. **Forced colours:** Windows High Contrast; check switch, checkbox, radio, tabs, current page, focus ring.
6. **Voice control (2.5.3 label in name):** Dragon / Voice Control with visible labels, including Pagination ("Page 3").
7. **Touch:** iOS and Android: target sizes, no hover-only content, Tooltip not required for understanding.
8. **Cognitive:** error wording, consistent help, redundant entry (3.3.7), accessible authentication (3.3.8, not applicable to the showcase).
9. **Colour:** simulate colour-vision deficiencies for tone components (Message, Alert, Badge): meaning must survive without colour (icons and text are present).
10. **Dragging (2.5.7), consistent help (3.2.6):** no dragging interactions exist; confirm when adding any.
