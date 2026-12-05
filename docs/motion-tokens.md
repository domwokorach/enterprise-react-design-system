# Motion tokens

> Generated from `tokens/design.tokens.json` by `npm run tokens`. Do not edit.

100 motion tokens. **Standard** is the default; **Reduced** applies under `prefers-reduced-motion: reduce` (unless `data-motion="full"`) or `data-motion="reduced"`.

## duration

| Token | CSS variable | Standard | Reduced | Notes |
| --- | --- | --- | --- | --- |
| `motion.duration.instant` | `--eds-motion-duration-instant` | `50ms` | same | Micro-feedback: colour and opacity changes. |
| `motion.duration.fast` | `--eds-motion-duration-fast` | `100ms` | same |  |
| `motion.duration.base` | `--eds-motion-duration-base` | `200ms` | `100ms` |  |
| `motion.duration.slow` | `--eds-motion-duration-slow` | `300ms` | `100ms` |  |
| `motion.duration.slower` | `--eds-motion-duration-slower` | `450ms` | `100ms` | Large spatial changes and chart draws. |
| `motion.duration.slowest` | `--eds-motion-duration-slowest` | `700ms` | `100ms` | Expressive sequences only. |

## easing

| Token | CSS variable | Standard | Reduced | Notes |
| --- | --- | --- | --- | --- |
| `motion.easing.standard` | `--eds-motion-easing-standard` | `cubic-bezier(0.2, 0, 0, 1)` | same |  |
| `motion.easing.emphasized` | `--eds-motion-easing-emphasized` | `cubic-bezier(0.3, 0, 0, 1.2)` | same |  |
| `motion.easing.decelerate` | `--eds-motion-easing-decelerate` | `cubic-bezier(0.05, 0.7, 0.1, 1)` | same | Entrances: arrive quickly, settle gently. |
| `motion.easing.accelerate` | `--eds-motion-easing-accelerate` | `cubic-bezier(0.3, 0, 0.8, 0.15)` | same | Exits: leave slowly, finish quickly. |
| `motion.easing.linear` | `--eds-motion-easing-linear` | `cubic-bezier(0, 0, 1, 1)` | same | Continuous loops only. |

## spring

| Token | CSS variable | Standard | Reduced | Notes |
| --- | --- | --- | --- | --- |
| `motion.spring.soft.stiffness` | `--eds-motion-spring-soft-stiffness` | `170` | same |  |
| `motion.spring.soft.damping` | `--eds-motion-spring-soft-damping` | `26` | same |  |
| `motion.spring.soft.mass` | `--eds-motion-spring-soft-mass` | `1` | same |  |
| `motion.spring.default.stiffness` | `--eds-motion-spring-default-stiffness` | `300` | same |  |
| `motion.spring.default.damping` | `--eds-motion-spring-default-damping` | `30` | same |  |
| `motion.spring.default.mass` | `--eds-motion-spring-default-mass` | `1` | same |  |
| `motion.spring.snappy.stiffness` | `--eds-motion-spring-snappy-stiffness` | `500` | same |  |
| `motion.spring.snappy.damping` | `--eds-motion-spring-snappy-damping` | `35` | same |  |
| `motion.spring.snappy.mass` | `--eds-motion-spring-snappy-mass` | `1` | same |  |
| `motion.spring.bouncy.stiffness` | `--eds-motion-spring-bouncy-stiffness` | `400` | same |  |
| `motion.spring.bouncy.damping` | `--eds-motion-spring-bouncy-damping` | `18` | same |  |
| `motion.spring.bouncy.mass` | `--eds-motion-spring-bouncy-mass` | `1` | same |  |

## delay

| Token | CSS variable | Standard | Reduced | Notes |
| --- | --- | --- | --- | --- |
| `motion.delay.none` | `--eds-motion-delay-none` | `0ms` | same |  |
| `motion.delay.short` | `--eds-motion-delay-short` | `100ms` | same |  |
| `motion.delay.medium` | `--eds-motion-delay-medium` | `300ms` | same |  |
| `motion.delay.long` | `--eds-motion-delay-long` | `500ms` | same |  |

## stagger

| Token | CSS variable | Standard | Reduced | Notes |
| --- | --- | --- | --- | --- |
| `motion.stagger.tight` | `--eds-motion-stagger-tight` | `20ms` | `0ms` |  |
| `motion.stagger.base` | `--eds-motion-stagger-base` | `40ms` | `0ms` |  |
| `motion.stagger.loose` | `--eds-motion-stagger-loose` | `80ms` | `0ms` |  |

## distance

| Token | CSS variable | Standard | Reduced | Notes |
| --- | --- | --- | --- | --- |
| `motion.distance.xs` | `--eds-motion-distance-xs` | `4px` | `0px` |  |
| `motion.distance.sm` | `--eds-motion-distance-sm` | `8px` | `0px` |  |
| `motion.distance.md` | `--eds-motion-distance-md` | `16px` | `0px` |  |
| `motion.distance.lg` | `--eds-motion-distance-lg` | `24px` | `0px` |  |

## scale

| Token | CSS variable | Standard | Reduced | Notes |
| --- | --- | --- | --- | --- |
| `motion.scale.press` | `--eds-motion-scale-press` | `0.97` | `1` |  |
| `motion.scale.hover` | `--eds-motion-scale-hover` | `1.02` | `1` |  |
| `motion.scale.enter` | `--eds-motion-scale-enter` | `0.96` | `1` |  |
| `motion.scale.exit` | `--eds-motion-scale-exit` | `0.98` | `1` |  |

## opacity

| Token | CSS variable | Standard | Reduced | Notes |
| --- | --- | --- | --- | --- |
| `motion.opacity.hidden` | `--eds-motion-opacity-hidden` | `0` | same |  |
| `motion.opacity.dim` | `--eds-motion-opacity-dim` | `0.4` | same |  |
| `motion.opacity.visible` | `--eds-motion-opacity-visible` | `1` | same |  |

## rotation

| Token | CSS variable | Standard | Reduced | Notes |
| --- | --- | --- | --- | --- |
| `motion.rotation.quarter` | `--eds-motion-rotation-quarter` | `90deg` | same |  |
| `motion.rotation.half` | `--eds-motion-rotation-half` | `180deg` | same |  |
| `motion.rotation.full` | `--eds-motion-rotation-full` | `360deg` | same |  |

## semantic

| Token | CSS variable | Standard | Reduced | Notes |
| --- | --- | --- | --- | --- |
| `motion.semantic.state-duration` | `--eds-motion-semantic-state-duration` | `100ms` | same | alias of `motion.duration.fast` |
| `motion.semantic.state-easing` | `--eds-motion-semantic-state-easing` | `cubic-bezier(0.2, 0, 0, 1)` | same | alias of `motion.easing.standard` |
| `motion.semantic.enter-duration` | `--eds-motion-semantic-enter-duration` | `200ms` | `100ms` | alias of `motion.duration.base` |
| `motion.semantic.enter-easing` | `--eds-motion-semantic-enter-easing` | `cubic-bezier(0.05, 0.7, 0.1, 1)` | same | alias of `motion.easing.decelerate` |
| `motion.semantic.exit-duration` | `--eds-motion-semantic-exit-duration` | `100ms` | same | alias of `motion.duration.fast` |
| `motion.semantic.exit-easing` | `--eds-motion-semantic-exit-easing` | `cubic-bezier(0.3, 0, 0.8, 0.15)` | same | alias of `motion.easing.accelerate` |
| `motion.semantic.expressive-duration` | `--eds-motion-semantic-expressive-duration` | `300ms` | `100ms` | alias of `motion.duration.slow` |
| `motion.semantic.expressive-easing` | `--eds-motion-semantic-expressive-easing` | `cubic-bezier(0.3, 0, 0, 1.2)` | same | alias of `motion.easing.emphasized` |
| `motion.semantic.overlay-offset` | `--eds-motion-semantic-overlay-offset` | `8px` | `0px` | alias of `motion.distance.sm` |
| `motion.semantic.overlay-scale` | `--eds-motion-semantic-overlay-scale` | `0.96` | `1` | alias of `motion.scale.enter` |
| `motion.semantic.press-scale` | `--eds-motion-semantic-press-scale` | `0.97` | `1` | alias of `motion.scale.press` |
| `motion.semantic.list-stagger` | `--eds-motion-semantic-list-stagger` | `40ms` | `0ms` | alias of `motion.stagger.base` |
| `motion.semantic.spring-stiffness` | `--eds-motion-semantic-spring-stiffness` | `300` | same | alias of `motion.spring.default.stiffness` |
| `motion.semantic.spring-damping` | `--eds-motion-semantic-spring-damping` | `30` | same | alias of `motion.spring.default.damping` |
| `motion.semantic.spring-mass` | `--eds-motion-semantic-spring-mass` | `1` | same | alias of `motion.spring.default.mass` |
| `motion.semantic.chart-duration` | `--eds-motion-semantic-chart-duration` | `450ms` | `100ms` | alias of `motion.duration.slower` |
| `motion.semantic.tooltip-delay` | `--eds-motion-semantic-tooltip-delay` | `300ms` | same | alias of `motion.delay.medium` |
| `motion.semantic.spatial-duration` | `--eds-motion-semantic-spatial-duration` | `200ms` | `0.01ms` | alias of `motion.duration.base` |

## component

| Token | CSS variable | Standard | Reduced | Notes |
| --- | --- | --- | --- | --- |
| `component.button.press-scale` | `--eds-component-button-press-scale` | `0.97` | `1` | alias of `motion.semantic.press-scale` |
| `component.checkbox.mark-scale` | `--eds-component-checkbox-mark-scale` | `0.5` | `1` |  |
| `component.switch.thumb-duration` | `--eds-component-switch-thumb-duration` | `200ms` | `0.01ms` | alias of `motion.semantic.spatial-duration` |
| `component.menu.enter-duration` | `--eds-component-menu-enter-duration` | `200ms` | `100ms` | alias of `motion.semantic.enter-duration` |
| `component.menu.exit-duration` | `--eds-component-menu-exit-duration` | `100ms` | same | alias of `motion.semantic.exit-duration` |
| `component.menu.enter-offset` | `--eds-component-menu-enter-offset` | `4px` | `0px` | alias of `motion.distance.xs` |
| `component.modal.enter-duration` | `--eds-component-modal-enter-duration` | `200ms` | `100ms` | alias of `motion.semantic.enter-duration` |
| `component.modal.exit-duration` | `--eds-component-modal-exit-duration` | `100ms` | same | alias of `motion.semantic.exit-duration` |
| `component.modal.enter-offset` | `--eds-component-modal-enter-offset` | `8px` | `0px` | alias of `motion.semantic.overlay-offset` |
| `component.modal.enter-scale` | `--eds-component-modal-enter-scale` | `0.96` | `1` | alias of `motion.semantic.overlay-scale` |
| `component.tooltip.delay` | `--eds-component-tooltip-delay` | `300ms` | same | alias of `motion.semantic.tooltip-delay` |
| `component.tooltip.enter-duration` | `--eds-component-tooltip-enter-duration` | `100ms` | same | alias of `motion.duration.fast` |
| `component.card.hover-lift` | `--eds-component-card-hover-lift` | `4px` | `0px` | alias of `motion.distance.xs` |
| `component.card.hover-duration` | `--eds-component-card-hover-duration` | `100ms` | same | alias of `motion.duration.fast` |
| `component.table.row-duration` | `--eds-component-table-row-duration` | `100ms` | same | alias of `motion.duration.fast` |
| `component.popover.enter-duration` | `--eds-component-popover-enter-duration` | `200ms` | `100ms` | alias of `motion.semantic.enter-duration` |
| `component.popover.exit-duration` | `--eds-component-popover-exit-duration` | `100ms` | same | alias of `motion.semantic.exit-duration` |
| `component.popover.enter-offset` | `--eds-component-popover-enter-offset` | `4px` | `0px` | alias of `motion.distance.xs` |
| `component.accordion.duration` | `--eds-component-accordion-duration` | `200ms` | `100ms` | alias of `motion.duration.base` |
| `component.accordion.icon-rotation` | `--eds-component-accordion-icon-rotation` | `180deg` | same | alias of `motion.rotation.half` |
| `component.accordion.icon-duration` | `--eds-component-accordion-icon-duration` | `200ms` | `0.01ms` | alias of `motion.semantic.spatial-duration` |
| `component.tabs.indicator-duration` | `--eds-component-tabs-indicator-duration` | `200ms` | `0.01ms` | alias of `motion.semantic.spatial-duration` |
| `component.drawer.enter-duration` | `--eds-component-drawer-enter-duration` | `200ms` | `100ms` | alias of `motion.semantic.enter-duration` |
| `component.drawer.exit-duration` | `--eds-component-drawer-exit-duration` | `100ms` | same | alias of `motion.semantic.exit-duration` |
| `component.drawer.enter-offset` | `--eds-component-drawer-enter-offset` | `100%` | `0%` |  |
| `component.toast.enter-duration` | `--eds-component-toast-enter-duration` | `200ms` | `100ms` | alias of `motion.semantic.enter-duration` |
| `component.toast.exit-duration` | `--eds-component-toast-exit-duration` | `100ms` | same | alias of `motion.semantic.exit-duration` |
| `component.toast.enter-offset` | `--eds-component-toast-enter-offset` | `16px` | `0px` | alias of `motion.distance.md` |
| `component.toast.auto-dismiss` | `--eds-component-toast-auto-dismiss` | `6000ms` | same | Default auto-dismiss delay. Pauses on hover and focus. |
| `component.progress.duration` | `--eds-component-progress-duration` | `300ms` | `0.01ms` | alias of `motion.duration.slow` |
| `component.command-palette.enter-duration` | `--eds-component-command-palette-enter-duration` | `200ms` | `100ms` | alias of `motion.semantic.enter-duration` |
| `component.command-palette.exit-duration` | `--eds-component-command-palette-exit-duration` | `100ms` | same | alias of `motion.semantic.exit-duration` |
| `component.command-palette.item-stagger` | `--eds-component-command-palette-item-stagger` | `20ms` | `0ms` | alias of `motion.stagger.tight` |
| `component.sidebar.duration` | `--eds-component-sidebar-duration` | `200ms` | `0.01ms` | alias of `motion.semantic.spatial-duration` |
| `component.chart.draw-duration` | `--eds-component-chart-draw-duration` | `450ms` | `100ms` | alias of `motion.semantic.chart-duration` |
| `component.chart.stagger` | `--eds-component-chart-stagger` | `40ms` | `0ms` | alias of `motion.stagger.base` |
| `component.skeleton.shimmer-duration` | `--eds-component-skeleton-shimmer-duration` | `1400ms` | same |  |
| `component.radio.mark-scale` | `--eds-component-radio-mark-scale` | `0.4` | `1` |  |

## Patterns

| Pattern | Tier | Components | Reduced alternative |
| --- | --- | --- | --- |
| Hover and press feedback | productive | Button, IconButton, Menu item, Tab, Pagination | Colour change only; no scale. |
| Animated icon | productive | AnimatedIcon, Accordion | The end state (rotated or swapped icon) is applied instantly so the state stays visible. |
| Checkbox and radio selection | productive | Checkbox, RadioButton | Mark appears without scaling. |
| Switch toggle | productive | Switch | Thumb jumps; track colour still changes. |
| Field focus and validation | productive | TextField, TextArea, Select | Message appears with an opacity fade only. |
| Menu and select reveal | productive | Dropdown, ActionMenu | Opacity fade only. |
| Expandable content | productive | Accordion, Collapsible | Panel opens instantly. |
| Tab indicator | productive | Tabs | Indicator jumps. |
| Dialog and modal | productive | Modal, Dialog | Opacity only; focus handling unchanged. |
| Drawer | productive | Drawer | Opacity only. |
| Tooltip | productive | Tooltip | Same: opacity only. |
| Popover | productive | Popover | Opacity only. |
| Toast notification | expressive | Toast | Fade only; stack reflows instantly. |
| Progress and loading | productive | Progress, Spinner, Skeleton, Button (loading) | Spinner pulses; skeleton is static; bar updates without easing. |
| Card hover lift | productive | Card | Shadow change only. |
| Table rows | productive | Table | Changes apply instantly. |
| Chart entrance | expressive | BarChart, LineChart | Final state is rendered immediately. |
| Sidebar and navigation | productive | Sidebar | Width changes instantly. |
| Command palette | productive | CommandPalette | Opacity only; results reorder instantly. |
| Theme transition | expressive | Theme switcher | Theme switches instantly. |
| Drag to reorder | productive | SortableList | Items follow the pointer; siblings jump. |
| Success and error feedback | productive | TextField error, Select error, Toast | Opacity only. |

## Discouraged

| Pattern | Why | Instead |
| --- | --- | --- |
| Looping decorative animation beside task content | WCAG 2.2.2: anything moving for more than 5 s needs a pause control; it competes with the task. | Static content, or a user-started animation. |
| Bounce or shake on validation errors | Penalises users with vestibular disorders and conveys nothing text does not. | Inline message with icon and text, fade only. |
| Productive transitions longer than 300 ms | Feels slow in repeated workflows. | Use state-duration or enter-duration. |
| Animating width, height, top or left on large or frequent elements | Triggers layout; drops frames on mid-range mobile. | Transform and opacity. Height: auto is allowed for Accordion only. |
| Blocking input until an animation finishes | Essential actions must not wait. | Make animations interruptible; state changes apply immediately. |
| Flashing more than three times per second | WCAG 2.3.1 seizure risk. | Single fades. |
| Parallax and scroll-jacking in product UI | Motion-triggered discomfort and unpredictable scrolling. | Marketing pages only, kept outside this package. |
| Hard-coded durations and easings | Bypasses reduced-motion tokens and review. | Use motion tokens. |
