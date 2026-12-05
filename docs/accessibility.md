# Accessibility
Target: WCAG 2.2 AA. This is a target, not a compliance certification. The automated axe scan currently covers WCAG 2.0 and 2.1 A/AA tags; manually test WCAG 2.2-specific criteria, target spacing, zoom, reflow, assistive technology and forced colors.

- Buttons and fields use native semantics, accessible labels and visible focus; required/error/helper text is linked to the input.
- The switch is a native button with role=switch and aria-checked; Space and Enter work without custom key handling.
- ActionMenu is a labelled group of buttons, not a popup ARIA menu. It uses Tab rather than arrow navigation.
- Modal uses native dialog/showModal with browser focus management and Escape dismissal. The inline gallery preview is not a modal and does not trap focus. Test focus return with your target browser/AT combinations.
- Messages have visible text and icons; pass announce for live messages. Mounting a status region and changing its content may be more reliable than mounting a populated region.
- Icons are decorative by default. Supply accessible text on icon-only controls; avatars require a name.
- Colors are approximated from the screenshot with darker interactive/semantic foregrounds to improve contrast. Disabled controls are intentionally visually distinct.

Manual checklist: keyboard-only Tab/Shift+Tab, Escape, screen reader labels/errors, zoom 200%/400%, mobile reflow, Windows forced colors, color contrast and target sizes. Record browser/AT and findings before release.
