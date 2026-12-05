// Generated from tokens/design.tokens.json and tokens/motion-patterns.json; do not edit.
export interface MotionTokenRow { path: string; cssVar: string; type: string; standard: string; reduced: string; alias?: string; description?: string }
export const motionTokenRows: MotionTokenRow[] = [
  {
    "path": "motion.duration.instant",
    "cssVar": "--eds-motion-duration-instant",
    "type": "duration",
    "standard": "50ms",
    "reduced": "50ms",
    "description": "Micro-feedback: colour and opacity changes."
  },
  {
    "path": "motion.duration.fast",
    "cssVar": "--eds-motion-duration-fast",
    "type": "duration",
    "standard": "100ms",
    "reduced": "100ms"
  },
  {
    "path": "motion.duration.base",
    "cssVar": "--eds-motion-duration-base",
    "type": "duration",
    "standard": "200ms",
    "reduced": "100ms"
  },
  {
    "path": "motion.duration.slow",
    "cssVar": "--eds-motion-duration-slow",
    "type": "duration",
    "standard": "300ms",
    "reduced": "100ms"
  },
  {
    "path": "motion.duration.slower",
    "cssVar": "--eds-motion-duration-slower",
    "type": "duration",
    "standard": "450ms",
    "reduced": "100ms",
    "description": "Large spatial changes and chart draws."
  },
  {
    "path": "motion.duration.slowest",
    "cssVar": "--eds-motion-duration-slowest",
    "type": "duration",
    "standard": "700ms",
    "reduced": "100ms",
    "description": "Expressive sequences only."
  },
  {
    "path": "motion.easing.standard",
    "cssVar": "--eds-motion-easing-standard",
    "type": "cubicBezier",
    "standard": "cubic-bezier(0.2, 0, 0, 1)",
    "reduced": "cubic-bezier(0.2, 0, 0, 1)"
  },
  {
    "path": "motion.easing.emphasized",
    "cssVar": "--eds-motion-easing-emphasized",
    "type": "cubicBezier",
    "standard": "cubic-bezier(0.3, 0, 0, 1.2)",
    "reduced": "cubic-bezier(0.3, 0, 0, 1.2)"
  },
  {
    "path": "motion.easing.decelerate",
    "cssVar": "--eds-motion-easing-decelerate",
    "type": "cubicBezier",
    "standard": "cubic-bezier(0.05, 0.7, 0.1, 1)",
    "reduced": "cubic-bezier(0.05, 0.7, 0.1, 1)",
    "description": "Entrances: arrive quickly, settle gently."
  },
  {
    "path": "motion.easing.accelerate",
    "cssVar": "--eds-motion-easing-accelerate",
    "type": "cubicBezier",
    "standard": "cubic-bezier(0.3, 0, 0.8, 0.15)",
    "reduced": "cubic-bezier(0.3, 0, 0.8, 0.15)",
    "description": "Exits: leave slowly, finish quickly."
  },
  {
    "path": "motion.easing.linear",
    "cssVar": "--eds-motion-easing-linear",
    "type": "cubicBezier",
    "standard": "cubic-bezier(0, 0, 1, 1)",
    "reduced": "cubic-bezier(0, 0, 1, 1)",
    "description": "Continuous loops only."
  },
  {
    "path": "motion.spring.soft.stiffness",
    "cssVar": "--eds-motion-spring-soft-stiffness",
    "type": "number",
    "standard": "170",
    "reduced": "170"
  },
  {
    "path": "motion.spring.soft.damping",
    "cssVar": "--eds-motion-spring-soft-damping",
    "type": "number",
    "standard": "26",
    "reduced": "26"
  },
  {
    "path": "motion.spring.soft.mass",
    "cssVar": "--eds-motion-spring-soft-mass",
    "type": "number",
    "standard": "1",
    "reduced": "1"
  },
  {
    "path": "motion.spring.default.stiffness",
    "cssVar": "--eds-motion-spring-default-stiffness",
    "type": "number",
    "standard": "300",
    "reduced": "300"
  },
  {
    "path": "motion.spring.default.damping",
    "cssVar": "--eds-motion-spring-default-damping",
    "type": "number",
    "standard": "30",
    "reduced": "30"
  },
  {
    "path": "motion.spring.default.mass",
    "cssVar": "--eds-motion-spring-default-mass",
    "type": "number",
    "standard": "1",
    "reduced": "1"
  },
  {
    "path": "motion.spring.snappy.stiffness",
    "cssVar": "--eds-motion-spring-snappy-stiffness",
    "type": "number",
    "standard": "500",
    "reduced": "500"
  },
  {
    "path": "motion.spring.snappy.damping",
    "cssVar": "--eds-motion-spring-snappy-damping",
    "type": "number",
    "standard": "35",
    "reduced": "35"
  },
  {
    "path": "motion.spring.snappy.mass",
    "cssVar": "--eds-motion-spring-snappy-mass",
    "type": "number",
    "standard": "1",
    "reduced": "1"
  },
  {
    "path": "motion.spring.bouncy.stiffness",
    "cssVar": "--eds-motion-spring-bouncy-stiffness",
    "type": "number",
    "standard": "400",
    "reduced": "400"
  },
  {
    "path": "motion.spring.bouncy.damping",
    "cssVar": "--eds-motion-spring-bouncy-damping",
    "type": "number",
    "standard": "18",
    "reduced": "18"
  },
  {
    "path": "motion.spring.bouncy.mass",
    "cssVar": "--eds-motion-spring-bouncy-mass",
    "type": "number",
    "standard": "1",
    "reduced": "1"
  },
  {
    "path": "motion.delay.none",
    "cssVar": "--eds-motion-delay-none",
    "type": "duration",
    "standard": "0ms",
    "reduced": "0ms"
  },
  {
    "path": "motion.delay.short",
    "cssVar": "--eds-motion-delay-short",
    "type": "duration",
    "standard": "100ms",
    "reduced": "100ms"
  },
  {
    "path": "motion.delay.medium",
    "cssVar": "--eds-motion-delay-medium",
    "type": "duration",
    "standard": "300ms",
    "reduced": "300ms"
  },
  {
    "path": "motion.delay.long",
    "cssVar": "--eds-motion-delay-long",
    "type": "duration",
    "standard": "500ms",
    "reduced": "500ms"
  },
  {
    "path": "motion.stagger.tight",
    "cssVar": "--eds-motion-stagger-tight",
    "type": "duration",
    "standard": "20ms",
    "reduced": "0ms"
  },
  {
    "path": "motion.stagger.base",
    "cssVar": "--eds-motion-stagger-base",
    "type": "duration",
    "standard": "40ms",
    "reduced": "0ms"
  },
  {
    "path": "motion.stagger.loose",
    "cssVar": "--eds-motion-stagger-loose",
    "type": "duration",
    "standard": "80ms",
    "reduced": "0ms"
  },
  {
    "path": "motion.distance.xs",
    "cssVar": "--eds-motion-distance-xs",
    "type": "dimension",
    "standard": "4px",
    "reduced": "0px"
  },
  {
    "path": "motion.distance.sm",
    "cssVar": "--eds-motion-distance-sm",
    "type": "dimension",
    "standard": "8px",
    "reduced": "0px"
  },
  {
    "path": "motion.distance.md",
    "cssVar": "--eds-motion-distance-md",
    "type": "dimension",
    "standard": "16px",
    "reduced": "0px"
  },
  {
    "path": "motion.distance.lg",
    "cssVar": "--eds-motion-distance-lg",
    "type": "dimension",
    "standard": "24px",
    "reduced": "0px"
  },
  {
    "path": "motion.scale.press",
    "cssVar": "--eds-motion-scale-press",
    "type": "number",
    "standard": "0.97",
    "reduced": "1"
  },
  {
    "path": "motion.scale.hover",
    "cssVar": "--eds-motion-scale-hover",
    "type": "number",
    "standard": "1.02",
    "reduced": "1"
  },
  {
    "path": "motion.scale.enter",
    "cssVar": "--eds-motion-scale-enter",
    "type": "number",
    "standard": "0.96",
    "reduced": "1"
  },
  {
    "path": "motion.scale.exit",
    "cssVar": "--eds-motion-scale-exit",
    "type": "number",
    "standard": "0.98",
    "reduced": "1"
  },
  {
    "path": "motion.opacity.hidden",
    "cssVar": "--eds-motion-opacity-hidden",
    "type": "number",
    "standard": "0",
    "reduced": "0"
  },
  {
    "path": "motion.opacity.dim",
    "cssVar": "--eds-motion-opacity-dim",
    "type": "number",
    "standard": "0.4",
    "reduced": "0.4"
  },
  {
    "path": "motion.opacity.visible",
    "cssVar": "--eds-motion-opacity-visible",
    "type": "number",
    "standard": "1",
    "reduced": "1"
  },
  {
    "path": "motion.rotation.quarter",
    "cssVar": "--eds-motion-rotation-quarter",
    "type": "dimension",
    "standard": "90deg",
    "reduced": "90deg"
  },
  {
    "path": "motion.rotation.half",
    "cssVar": "--eds-motion-rotation-half",
    "type": "dimension",
    "standard": "180deg",
    "reduced": "180deg"
  },
  {
    "path": "motion.rotation.full",
    "cssVar": "--eds-motion-rotation-full",
    "type": "dimension",
    "standard": "360deg",
    "reduced": "360deg"
  },
  {
    "path": "motion.semantic.state-duration",
    "cssVar": "--eds-motion-semantic-state-duration",
    "type": "duration",
    "standard": "100ms",
    "reduced": "100ms",
    "alias": "motion.duration.fast",
    "description": "Hover, press and selection feedback."
  },
  {
    "path": "motion.semantic.state-easing",
    "cssVar": "--eds-motion-semantic-state-easing",
    "type": "cubicBezier",
    "standard": "cubic-bezier(0.2, 0, 0, 1)",
    "reduced": "cubic-bezier(0.2, 0, 0, 1)",
    "alias": "motion.easing.standard"
  },
  {
    "path": "motion.semantic.enter-duration",
    "cssVar": "--eds-motion-semantic-enter-duration",
    "type": "duration",
    "standard": "200ms",
    "reduced": "100ms",
    "alias": "motion.duration.base",
    "description": "Entrances of overlays and content."
  },
  {
    "path": "motion.semantic.enter-easing",
    "cssVar": "--eds-motion-semantic-enter-easing",
    "type": "cubicBezier",
    "standard": "cubic-bezier(0.05, 0.7, 0.1, 1)",
    "reduced": "cubic-bezier(0.05, 0.7, 0.1, 1)",
    "alias": "motion.easing.decelerate"
  },
  {
    "path": "motion.semantic.exit-duration",
    "cssVar": "--eds-motion-semantic-exit-duration",
    "type": "duration",
    "standard": "100ms",
    "reduced": "100ms",
    "alias": "motion.duration.fast",
    "description": "Exits are faster than entrances."
  },
  {
    "path": "motion.semantic.exit-easing",
    "cssVar": "--eds-motion-semantic-exit-easing",
    "type": "cubicBezier",
    "standard": "cubic-bezier(0.3, 0, 0.8, 0.15)",
    "reduced": "cubic-bezier(0.3, 0, 0.8, 0.15)",
    "alias": "motion.easing.accelerate"
  },
  {
    "path": "motion.semantic.expressive-duration",
    "cssVar": "--eds-motion-semantic-expressive-duration",
    "type": "duration",
    "standard": "300ms",
    "reduced": "100ms",
    "alias": "motion.duration.slow",
    "description": "Expressive motion: celebrations, onboarding, empty states."
  },
  {
    "path": "motion.semantic.expressive-easing",
    "cssVar": "--eds-motion-semantic-expressive-easing",
    "type": "cubicBezier",
    "standard": "cubic-bezier(0.3, 0, 0, 1.2)",
    "reduced": "cubic-bezier(0.3, 0, 0, 1.2)",
    "alias": "motion.easing.emphasized"
  },
  {
    "path": "motion.semantic.overlay-offset",
    "cssVar": "--eds-motion-semantic-overlay-offset",
    "type": "dimension",
    "standard": "8px",
    "reduced": "0px",
    "alias": "motion.distance.sm"
  },
  {
    "path": "motion.semantic.overlay-scale",
    "cssVar": "--eds-motion-semantic-overlay-scale",
    "type": "number",
    "standard": "0.96",
    "reduced": "1",
    "alias": "motion.scale.enter"
  },
  {
    "path": "motion.semantic.press-scale",
    "cssVar": "--eds-motion-semantic-press-scale",
    "type": "number",
    "standard": "0.97",
    "reduced": "1",
    "alias": "motion.scale.press"
  },
  {
    "path": "motion.semantic.list-stagger",
    "cssVar": "--eds-motion-semantic-list-stagger",
    "type": "duration",
    "standard": "40ms",
    "reduced": "0ms",
    "alias": "motion.stagger.base"
  },
  {
    "path": "motion.semantic.spring-stiffness",
    "cssVar": "--eds-motion-semantic-spring-stiffness",
    "type": "number",
    "standard": "300",
    "reduced": "300",
    "alias": "motion.spring.default.stiffness"
  },
  {
    "path": "motion.semantic.spring-damping",
    "cssVar": "--eds-motion-semantic-spring-damping",
    "type": "number",
    "standard": "30",
    "reduced": "30",
    "alias": "motion.spring.default.damping"
  },
  {
    "path": "motion.semantic.spring-mass",
    "cssVar": "--eds-motion-semantic-spring-mass",
    "type": "number",
    "standard": "1",
    "reduced": "1",
    "alias": "motion.spring.default.mass"
  },
  {
    "path": "motion.semantic.chart-duration",
    "cssVar": "--eds-motion-semantic-chart-duration",
    "type": "duration",
    "standard": "450ms",
    "reduced": "100ms",
    "alias": "motion.duration.slower"
  },
  {
    "path": "motion.semantic.tooltip-delay",
    "cssVar": "--eds-motion-semantic-tooltip-delay",
    "type": "duration",
    "standard": "300ms",
    "reduced": "300ms",
    "alias": "motion.delay.medium"
  },
  {
    "path": "motion.semantic.spatial-duration",
    "cssVar": "--eds-motion-semantic-spatial-duration",
    "type": "duration",
    "standard": "200ms",
    "reduced": "0.01ms",
    "alias": "motion.duration.base",
    "description": "Movement that carries state (switch thumb, tab indicator, sidebar width). Instant under reduced motion; the end state is still applied."
  },
  {
    "path": "component.button.press-scale",
    "cssVar": "--eds-component-button-press-scale",
    "type": "number",
    "standard": "0.97",
    "reduced": "1",
    "alias": "motion.semantic.press-scale"
  },
  {
    "path": "component.checkbox.mark-scale",
    "cssVar": "--eds-component-checkbox-mark-scale",
    "type": "number",
    "standard": "0.5",
    "reduced": "1"
  },
  {
    "path": "component.switch.thumb-duration",
    "cssVar": "--eds-component-switch-thumb-duration",
    "type": "duration",
    "standard": "200ms",
    "reduced": "0.01ms",
    "alias": "motion.semantic.spatial-duration"
  },
  {
    "path": "component.menu.enter-duration",
    "cssVar": "--eds-component-menu-enter-duration",
    "type": "duration",
    "standard": "200ms",
    "reduced": "100ms",
    "alias": "motion.semantic.enter-duration"
  },
  {
    "path": "component.menu.exit-duration",
    "cssVar": "--eds-component-menu-exit-duration",
    "type": "duration",
    "standard": "100ms",
    "reduced": "100ms",
    "alias": "motion.semantic.exit-duration"
  },
  {
    "path": "component.menu.enter-offset",
    "cssVar": "--eds-component-menu-enter-offset",
    "type": "dimension",
    "standard": "4px",
    "reduced": "0px",
    "alias": "motion.distance.xs"
  },
  {
    "path": "component.modal.enter-duration",
    "cssVar": "--eds-component-modal-enter-duration",
    "type": "duration",
    "standard": "200ms",
    "reduced": "100ms",
    "alias": "motion.semantic.enter-duration"
  },
  {
    "path": "component.modal.exit-duration",
    "cssVar": "--eds-component-modal-exit-duration",
    "type": "duration",
    "standard": "100ms",
    "reduced": "100ms",
    "alias": "motion.semantic.exit-duration"
  },
  {
    "path": "component.modal.enter-offset",
    "cssVar": "--eds-component-modal-enter-offset",
    "type": "dimension",
    "standard": "8px",
    "reduced": "0px",
    "alias": "motion.semantic.overlay-offset"
  },
  {
    "path": "component.modal.enter-scale",
    "cssVar": "--eds-component-modal-enter-scale",
    "type": "number",
    "standard": "0.96",
    "reduced": "1",
    "alias": "motion.semantic.overlay-scale"
  },
  {
    "path": "component.tooltip.delay",
    "cssVar": "--eds-component-tooltip-delay",
    "type": "duration",
    "standard": "300ms",
    "reduced": "300ms",
    "alias": "motion.semantic.tooltip-delay"
  },
  {
    "path": "component.tooltip.enter-duration",
    "cssVar": "--eds-component-tooltip-enter-duration",
    "type": "duration",
    "standard": "100ms",
    "reduced": "100ms",
    "alias": "motion.duration.fast"
  },
  {
    "path": "component.card.hover-lift",
    "cssVar": "--eds-component-card-hover-lift",
    "type": "dimension",
    "standard": "4px",
    "reduced": "0px",
    "alias": "motion.distance.xs"
  },
  {
    "path": "component.card.hover-duration",
    "cssVar": "--eds-component-card-hover-duration",
    "type": "duration",
    "standard": "100ms",
    "reduced": "100ms",
    "alias": "motion.duration.fast"
  },
  {
    "path": "component.table.row-duration",
    "cssVar": "--eds-component-table-row-duration",
    "type": "duration",
    "standard": "100ms",
    "reduced": "100ms",
    "alias": "motion.duration.fast"
  },
  {
    "path": "component.popover.enter-duration",
    "cssVar": "--eds-component-popover-enter-duration",
    "type": "duration",
    "standard": "200ms",
    "reduced": "100ms",
    "alias": "motion.semantic.enter-duration"
  },
  {
    "path": "component.popover.exit-duration",
    "cssVar": "--eds-component-popover-exit-duration",
    "type": "duration",
    "standard": "100ms",
    "reduced": "100ms",
    "alias": "motion.semantic.exit-duration"
  },
  {
    "path": "component.popover.enter-offset",
    "cssVar": "--eds-component-popover-enter-offset",
    "type": "dimension",
    "standard": "4px",
    "reduced": "0px",
    "alias": "motion.distance.xs"
  },
  {
    "path": "component.accordion.duration",
    "cssVar": "--eds-component-accordion-duration",
    "type": "duration",
    "standard": "200ms",
    "reduced": "100ms",
    "alias": "motion.duration.base"
  },
  {
    "path": "component.accordion.icon-rotation",
    "cssVar": "--eds-component-accordion-icon-rotation",
    "type": "dimension",
    "standard": "180deg",
    "reduced": "180deg",
    "alias": "motion.rotation.half"
  },
  {
    "path": "component.accordion.icon-duration",
    "cssVar": "--eds-component-accordion-icon-duration",
    "type": "duration",
    "standard": "200ms",
    "reduced": "0.01ms",
    "alias": "motion.semantic.spatial-duration"
  },
  {
    "path": "component.tabs.indicator-duration",
    "cssVar": "--eds-component-tabs-indicator-duration",
    "type": "duration",
    "standard": "200ms",
    "reduced": "0.01ms",
    "alias": "motion.semantic.spatial-duration"
  },
  {
    "path": "component.drawer.enter-duration",
    "cssVar": "--eds-component-drawer-enter-duration",
    "type": "duration",
    "standard": "200ms",
    "reduced": "100ms",
    "alias": "motion.semantic.enter-duration"
  },
  {
    "path": "component.drawer.exit-duration",
    "cssVar": "--eds-component-drawer-exit-duration",
    "type": "duration",
    "standard": "100ms",
    "reduced": "100ms",
    "alias": "motion.semantic.exit-duration"
  },
  {
    "path": "component.drawer.enter-offset",
    "cssVar": "--eds-component-drawer-enter-offset",
    "type": "dimension",
    "standard": "100%",
    "reduced": "0%"
  },
  {
    "path": "component.toast.enter-duration",
    "cssVar": "--eds-component-toast-enter-duration",
    "type": "duration",
    "standard": "200ms",
    "reduced": "100ms",
    "alias": "motion.semantic.enter-duration"
  },
  {
    "path": "component.toast.exit-duration",
    "cssVar": "--eds-component-toast-exit-duration",
    "type": "duration",
    "standard": "100ms",
    "reduced": "100ms",
    "alias": "motion.semantic.exit-duration"
  },
  {
    "path": "component.toast.enter-offset",
    "cssVar": "--eds-component-toast-enter-offset",
    "type": "dimension",
    "standard": "16px",
    "reduced": "0px",
    "alias": "motion.distance.md"
  },
  {
    "path": "component.toast.auto-dismiss",
    "cssVar": "--eds-component-toast-auto-dismiss",
    "type": "duration",
    "standard": "6000ms",
    "reduced": "6000ms",
    "description": "Default auto-dismiss delay. Pauses on hover and focus."
  },
  {
    "path": "component.progress.duration",
    "cssVar": "--eds-component-progress-duration",
    "type": "duration",
    "standard": "300ms",
    "reduced": "0.01ms",
    "alias": "motion.duration.slow"
  },
  {
    "path": "component.command-palette.enter-duration",
    "cssVar": "--eds-component-command-palette-enter-duration",
    "type": "duration",
    "standard": "200ms",
    "reduced": "100ms",
    "alias": "motion.semantic.enter-duration"
  },
  {
    "path": "component.command-palette.exit-duration",
    "cssVar": "--eds-component-command-palette-exit-duration",
    "type": "duration",
    "standard": "100ms",
    "reduced": "100ms",
    "alias": "motion.semantic.exit-duration"
  },
  {
    "path": "component.command-palette.item-stagger",
    "cssVar": "--eds-component-command-palette-item-stagger",
    "type": "duration",
    "standard": "20ms",
    "reduced": "0ms",
    "alias": "motion.stagger.tight"
  },
  {
    "path": "component.sidebar.duration",
    "cssVar": "--eds-component-sidebar-duration",
    "type": "duration",
    "standard": "200ms",
    "reduced": "0.01ms",
    "alias": "motion.semantic.spatial-duration"
  },
  {
    "path": "component.chart.draw-duration",
    "cssVar": "--eds-component-chart-draw-duration",
    "type": "duration",
    "standard": "450ms",
    "reduced": "100ms",
    "alias": "motion.semantic.chart-duration"
  },
  {
    "path": "component.chart.stagger",
    "cssVar": "--eds-component-chart-stagger",
    "type": "duration",
    "standard": "40ms",
    "reduced": "0ms",
    "alias": "motion.stagger.base"
  },
  {
    "path": "component.skeleton.shimmer-duration",
    "cssVar": "--eds-component-skeleton-shimmer-duration",
    "type": "duration",
    "standard": "1400ms",
    "reduced": "1400ms"
  },
  {
    "path": "component.radio.mark-scale",
    "cssVar": "--eds-component-radio-mark-scale",
    "type": "number",
    "standard": "0.4",
    "reduced": "1"
  }
];
export interface MotionPatternRow { id: string; name: string; tier: 'productive' | 'expressive'; components: string[]; trigger: string; communicates: string; properties: string[]; tokens: Record<string, string>; reduced: string; implementation: string; figma: { transition: string; trigger: string; notes: string } }
export const motionPatterns: MotionPatternRow[] = [
  {
    "id": "state-feedback",
    "name": "Hover and press feedback",
    "tier": "productive",
    "components": [
      "Button",
      "IconButton",
      "Menu item",
      "Tab",
      "Pagination"
    ],
    "trigger": "hover, press",
    "communicates": "The control is interactive and responding.",
    "properties": [
      "background-color",
      "border-color",
      "transform: scale (press only)"
    ],
    "tokens": {
      "duration": "motion.semantic.state-duration",
      "easing": "motion.semantic.state-easing",
      "scale": "component.button.press-scale"
    },
    "figma": {
      "transition": "SMART_ANIMATE",
      "trigger": "While pressing",
      "notes": "Variant Default → Pressed with Smart Animate."
    },
    "reduced": "Colour change only; no scale.",
    "implementation": "src/styles/motion.css (CSS)"
  },
  {
    "id": "icon-morph",
    "name": "Animated icon",
    "tier": "productive",
    "components": [
      "AnimatedIcon",
      "Accordion"
    ],
    "trigger": "state change",
    "communicates": "A binary state changed (open/closed, menu/close).",
    "properties": [
      "transform: rotate"
    ],
    "tokens": {
      "duration": "component.accordion.icon-duration",
      "easing": "motion.semantic.state-easing",
      "rotation": "motion.rotation.half"
    },
    "figma": {
      "transition": "SMART_ANIMATE",
      "trigger": "On click",
      "notes": "Rotate the chevron layer 180° between variants."
    },
    "reduced": "The end state (rotated or swapped icon) is applied instantly so the state stays visible.",
    "implementation": "src/components/AnimatedIcon.tsx (CSS)"
  },
  {
    "id": "choice-select",
    "name": "Checkbox and radio selection",
    "tier": "productive",
    "components": [
      "Checkbox",
      "RadioButton"
    ],
    "trigger": "change",
    "communicates": "The choice was registered.",
    "properties": [
      "transform: scale",
      "opacity"
    ],
    "tokens": {
      "duration": "motion.duration.fast",
      "easing": "motion.easing.decelerate",
      "scale": "component.checkbox.mark-scale",
      "radioScale": "component.radio.mark-scale"
    },
    "figma": {
      "transition": "SMART_ANIMATE",
      "trigger": "On click",
      "notes": "Unchecked → Checked variant."
    },
    "reduced": "Mark appears without scaling.",
    "implementation": "src/styles/motion.css (CSS)"
  },
  {
    "id": "switch-toggle",
    "name": "Switch toggle",
    "tier": "productive",
    "components": [
      "Switch"
    ],
    "trigger": "toggle",
    "communicates": "Setting applied immediately; the thumb travels between positions.",
    "properties": [
      "transform: translateX",
      "background-color"
    ],
    "tokens": {
      "duration": "component.switch.thumb-duration",
      "easing": "motion.semantic.state-easing"
    },
    "figma": {
      "transition": "SMART_ANIMATE",
      "trigger": "On click",
      "notes": "Off → On variant."
    },
    "reduced": "Thumb jumps; track colour still changes.",
    "implementation": "src/styles/forms.css (CSS)"
  },
  {
    "id": "field-validation",
    "name": "Field focus and validation",
    "tier": "productive",
    "components": [
      "TextField",
      "TextArea",
      "Select"
    ],
    "trigger": "focus, error",
    "communicates": "Focus location; error appeared next to the field (never colour or motion alone).",
    "properties": [
      "border-color",
      "opacity",
      "transform: translateY"
    ],
    "tokens": {
      "duration": "motion.semantic.enter-duration",
      "easing": "motion.semantic.enter-easing",
      "offset": "motion.distance.xs"
    },
    "figma": {
      "transition": "DISSOLVE",
      "trigger": "On change",
      "notes": "Error message layer dissolves in under the field."
    },
    "reduced": "Message appears with an opacity fade only.",
    "implementation": "src/styles/motion.css (CSS)"
  },
  {
    "id": "menu-reveal",
    "name": "Menu and select reveal",
    "tier": "productive",
    "components": [
      "Dropdown",
      "ActionMenu"
    ],
    "trigger": "open, close",
    "communicates": "The menu belongs to its trigger.",
    "properties": [
      "opacity",
      "transform: translateY, scale"
    ],
    "tokens": {
      "duration": "component.menu.enter-duration",
      "exitDuration": "component.menu.exit-duration",
      "easing": "motion.semantic.enter-easing",
      "offset": "component.menu.enter-offset",
      "scale": "motion.scale.enter"
    },
    "figma": {
      "transition": "SMART_ANIMATE",
      "trigger": "On click",
      "notes": "Menu frame moves in from -4 px with opacity 0 → 1."
    },
    "reduced": "Opacity fade only.",
    "implementation": "src/components/Dropdown.tsx (Motion AnimatePresence)"
  },
  {
    "id": "expand-collapse",
    "name": "Expandable content",
    "tier": "productive",
    "components": [
      "Accordion",
      "Collapsible"
    ],
    "trigger": "toggle",
    "communicates": "Content grew or shrank below its header; siblings reflow.",
    "properties": [
      "height: auto",
      "opacity"
    ],
    "tokens": {
      "duration": "component.accordion.duration",
      "easing": "motion.semantic.state-easing",
      "rotation": "component.accordion.icon-rotation"
    },
    "figma": {
      "transition": "SMART_ANIMATE",
      "trigger": "On click",
      "notes": "Auto-layout frame expands; Smart Animate resizes siblings."
    },
    "reduced": "Panel opens instantly.",
    "implementation": "src/components/Accordion.tsx (Motion height: auto)"
  },
  {
    "id": "tab-indicator",
    "name": "Tab indicator",
    "tier": "productive",
    "components": [
      "Tabs"
    ],
    "trigger": "selection",
    "communicates": "Selection moved from one tab to another.",
    "properties": [
      "transform: translateX, scaleX"
    ],
    "tokens": {
      "duration": "component.tabs.indicator-duration",
      "easing": "motion.semantic.state-easing"
    },
    "figma": {
      "transition": "SMART_ANIMATE",
      "trigger": "On click",
      "notes": "Indicator rectangle moves and resizes between tab variants."
    },
    "reduced": "Indicator jumps.",
    "implementation": "src/components/Tabs.tsx (CSS transform, measured with ResizeObserver)"
  },
  {
    "id": "dialog-transition",
    "name": "Dialog and modal",
    "tier": "productive",
    "components": [
      "Modal",
      "Dialog"
    ],
    "trigger": "open, close",
    "communicates": "A layer opened above the page; focus moved into it.",
    "properties": [
      "opacity",
      "transform: translateY, scale",
      "backdrop opacity"
    ],
    "tokens": {
      "duration": "component.modal.enter-duration",
      "exitDuration": "component.modal.exit-duration",
      "easing": "motion.semantic.enter-easing",
      "offset": "component.modal.enter-offset",
      "scale": "component.modal.enter-scale"
    },
    "figma": {
      "transition": "MOVE_IN",
      "trigger": "On click",
      "notes": "Overlay: Move in from bottom 8 px, dissolve backdrop."
    },
    "reduced": "Opacity only; focus handling unchanged.",
    "implementation": "src/styles/motion.css (CSS @starting-style on native dialog)"
  },
  {
    "id": "drawer-slide",
    "name": "Drawer",
    "tier": "productive",
    "components": [
      "Drawer"
    ],
    "trigger": "open, close",
    "communicates": "A side panel slid in from its edge.",
    "properties": [
      "transform: translateX",
      "backdrop opacity"
    ],
    "tokens": {
      "duration": "component.drawer.enter-duration",
      "exitDuration": "component.drawer.exit-duration",
      "easing": "motion.easing.decelerate",
      "offset": "component.drawer.enter-offset"
    },
    "figma": {
      "transition": "MOVE_IN",
      "trigger": "On click",
      "notes": "Move in from the right edge."
    },
    "reduced": "Opacity only.",
    "implementation": "src/components/Drawer.tsx (CSS on native dialog)"
  },
  {
    "id": "tooltip-reveal",
    "name": "Tooltip",
    "tier": "productive",
    "components": [
      "Tooltip"
    ],
    "trigger": "hover (delayed), focus (immediate)",
    "communicates": "Supplementary help for the focused control.",
    "properties": [
      "opacity"
    ],
    "tokens": {
      "duration": "component.tooltip.enter-duration",
      "delay": "component.tooltip.delay",
      "easing": "motion.semantic.state-easing"
    },
    "figma": {
      "transition": "DISSOLVE",
      "trigger": "While hovering",
      "notes": "After delay 300 ms."
    },
    "reduced": "Same: opacity only.",
    "implementation": "src/styles/motion.css (CSS)"
  },
  {
    "id": "popover-reveal",
    "name": "Popover",
    "tier": "productive",
    "components": [
      "Popover"
    ],
    "trigger": "open, close",
    "communicates": "Anchored rich content opened.",
    "properties": [
      "opacity",
      "transform: translateY, scale"
    ],
    "tokens": {
      "duration": "component.popover.enter-duration",
      "exitDuration": "component.popover.exit-duration",
      "easing": "motion.semantic.enter-easing",
      "offset": "component.popover.enter-offset"
    },
    "figma": {
      "transition": "SMART_ANIMATE",
      "trigger": "On click",
      "notes": "As menu reveal."
    },
    "reduced": "Opacity only.",
    "implementation": "src/components/Popover.tsx (Motion AnimatePresence)"
  },
  {
    "id": "toast",
    "name": "Toast notification",
    "tier": "expressive",
    "components": [
      "Toast"
    ],
    "trigger": "event",
    "communicates": "Something happened that is not tied to the focused control. Announced by a live region.",
    "properties": [
      "opacity",
      "transform: translateY",
      "layout reflow of the stack"
    ],
    "tokens": {
      "duration": "component.toast.enter-duration",
      "exitDuration": "component.toast.exit-duration",
      "easing": "motion.semantic.enter-easing",
      "offset": "component.toast.enter-offset",
      "spring": "motion.spring.default"
    },
    "figma": {
      "transition": "MOVE_IN",
      "trigger": "After delay",
      "notes": "Move in from the bottom; auto-dismiss after 6 s unless hovered or focused."
    },
    "reduced": "Fade only; stack reflows instantly.",
    "implementation": "src/components/Toast.tsx (Motion AnimatePresence + layout)"
  },
  {
    "id": "progress",
    "name": "Progress and loading",
    "tier": "productive",
    "components": [
      "Progress",
      "Spinner",
      "Skeleton",
      "Button (loading)"
    ],
    "trigger": "value change, loading",
    "communicates": "Work is under way; value (never motion alone) states the amount.",
    "properties": [
      "transform: scaleX",
      "opacity",
      "rotate (spinner)",
      "background-position (skeleton)"
    ],
    "tokens": {
      "duration": "component.progress.duration",
      "easing": "motion.semantic.state-easing",
      "shimmer": "component.skeleton.shimmer-duration"
    },
    "figma": {
      "transition": "SMART_ANIMATE",
      "trigger": "After delay",
      "notes": "Bar fill width changes between variants."
    },
    "reduced": "Spinner pulses; skeleton is static; bar updates without easing.",
    "implementation": "src/components/Progress.tsx, src/styles/feedback.css"
  },
  {
    "id": "card-hover",
    "name": "Card hover lift",
    "tier": "productive",
    "components": [
      "Card"
    ],
    "trigger": "hover (interactive cards only)",
    "communicates": "The card is a link or button.",
    "properties": [
      "transform: translateY",
      "box-shadow"
    ],
    "tokens": {
      "duration": "component.card.hover-duration",
      "easing": "motion.semantic.state-easing",
      "offset": "component.card.hover-lift"
    },
    "figma": {
      "transition": "SMART_ANIMATE",
      "trigger": "While hovering",
      "notes": "Raise -4 px and swap shadow Elevation/md."
    },
    "reduced": "Shadow change only.",
    "implementation": "src/styles/motion.css (CSS)"
  },
  {
    "id": "table-row",
    "name": "Table rows",
    "tier": "productive",
    "components": [
      "Table"
    ],
    "trigger": "hover",
    "communicates": "Row under the pointer.",
    "properties": [
      "background-color"
    ],
    "tokens": {
      "duration": "component.table.row-duration",
      "easing": "motion.semantic.state-easing"
    },
    "figma": {
      "transition": "SMART_ANIMATE",
      "trigger": "While hovering",
      "notes": "Row background Default → Hover."
    },
    "reduced": "Changes apply instantly.",
    "implementation": "src/styles/motion.css (CSS)"
  },
  {
    "id": "chart-draw",
    "name": "Chart entrance",
    "tier": "expressive",
    "components": [
      "BarChart",
      "LineChart"
    ],
    "trigger": "mount, data change",
    "communicates": "Data series and their relative size. The data table alternative is never animated.",
    "properties": [
      "transform: scaleY (bars)",
      "stroke-dashoffset (lines)"
    ],
    "tokens": {
      "duration": "component.chart.draw-duration",
      "easing": "motion.easing.decelerate",
      "stagger": "component.chart.stagger"
    },
    "figma": {
      "transition": "SMART_ANIMATE",
      "trigger": "After delay",
      "notes": "Bars grow from baseline with 40 ms stagger."
    },
    "reduced": "Final state is rendered immediately.",
    "implementation": "src/components/Chart.tsx (Motion)"
  },
  {
    "id": "sidebar-collapse",
    "name": "Sidebar and navigation",
    "tier": "productive",
    "components": [
      "Sidebar"
    ],
    "trigger": "collapse, expand",
    "communicates": "Navigation width changed; labels hidden or shown.",
    "properties": [
      "width",
      "opacity (labels)"
    ],
    "tokens": {
      "duration": "component.sidebar.duration",
      "easing": "motion.easing.standard"
    },
    "figma": {
      "transition": "SMART_ANIMATE",
      "trigger": "On click",
      "notes": "Expanded → Collapsed variants."
    },
    "reduced": "Width changes instantly.",
    "implementation": "src/components/Sidebar.tsx (CSS width transition; documented layout exception)"
  },
  {
    "id": "command-palette",
    "name": "Command palette",
    "tier": "productive",
    "components": [
      "CommandPalette"
    ],
    "trigger": "open, filter",
    "communicates": "Palette opened; results updated.",
    "properties": [
      "opacity",
      "transform: translateY, scale",
      "list item layout"
    ],
    "tokens": {
      "duration": "component.command-palette.enter-duration",
      "exitDuration": "component.command-palette.exit-duration",
      "easing": "motion.semantic.enter-easing",
      "stagger": "component.command-palette.item-stagger"
    },
    "figma": {
      "transition": "MOVE_IN",
      "trigger": "On key press",
      "notes": "Key: ⌘K. Overlay from top."
    },
    "reduced": "Opacity only; results reorder instantly.",
    "implementation": "src/components/CommandPalette.tsx (native dialog + Motion list)"
  },
  {
    "id": "theme-transition",
    "name": "Theme transition",
    "tier": "expressive",
    "components": [
      "Theme switcher"
    ],
    "trigger": "theme change",
    "communicates": "The whole interface changed theme.",
    "properties": [
      "cross-fade of the page (View Transitions API)"
    ],
    "tokens": {
      "duration": "motion.duration.slow",
      "easing": "motion.easing.standard"
    },
    "figma": {
      "transition": "DISSOLVE",
      "trigger": "On click",
      "notes": "Dissolve between Light and Dark mode frames."
    },
    "reduced": "Theme switches instantly.",
    "implementation": "src/motion/theme.ts (View Transitions API, no-op fallback)"
  },
  {
    "id": "drag-reorder",
    "name": "Drag to reorder",
    "tier": "productive",
    "components": [
      "SortableList"
    ],
    "trigger": "drag, keyboard move",
    "communicates": "Item lifted, position changed. A keyboard alternative always exists.",
    "properties": [
      "transform: translate, scale",
      "layout of siblings"
    ],
    "tokens": {
      "spring": "motion.spring.default",
      "scale": "motion.scale.hover"
    },
    "figma": {
      "transition": "SMART_ANIMATE",
      "trigger": "While dragging",
      "notes": "Smart Animate list items; use 'Drag' trigger."
    },
    "reduced": "Items follow the pointer; siblings jump.",
    "implementation": "src/components/SortableList.tsx (Motion Reorder, lazy-loaded)"
  },
  {
    "id": "status-feedback",
    "name": "Success and error feedback",
    "tier": "productive",
    "components": [
      "TextField error",
      "Select error",
      "Toast"
    ],
    "trigger": "outcome",
    "communicates": "Outcome of an action; text and icon carry the meaning.",
    "properties": [
      "opacity",
      "transform: translateY"
    ],
    "tokens": {
      "duration": "motion.semantic.enter-duration",
      "easing": "motion.semantic.enter-easing",
      "offset": "motion.distance.xs"
    },
    "figma": {
      "transition": "DISSOLVE",
      "trigger": "After delay",
      "notes": "Success and error use the same transition; no shake or bounce."
    },
    "reduced": "Opacity only.",
    "implementation": "src/styles/motion.css (CSS)"
  }
];
export const discouragedPatterns: { pattern: string; why: string; instead: string }[] = [
  {
    "pattern": "Looping decorative animation beside task content",
    "why": "WCAG 2.2.2: anything moving for more than 5 s needs a pause control; it competes with the task.",
    "instead": "Static content, or a user-started animation."
  },
  {
    "pattern": "Bounce or shake on validation errors",
    "why": "Penalises users with vestibular disorders and conveys nothing text does not.",
    "instead": "Inline message with icon and text, fade only."
  },
  {
    "pattern": "Productive transitions longer than 300 ms",
    "why": "Feels slow in repeated workflows.",
    "instead": "Use state-duration or enter-duration."
  },
  {
    "pattern": "Animating width, height, top or left on large or frequent elements",
    "why": "Triggers layout; drops frames on mid-range mobile.",
    "instead": "Transform and opacity. Height: auto is allowed for Accordion only."
  },
  {
    "pattern": "Blocking input until an animation finishes",
    "why": "Essential actions must not wait.",
    "instead": "Make animations interruptible; state changes apply immediately."
  },
  {
    "pattern": "Flashing more than three times per second",
    "why": "WCAG 2.3.1 seizure risk.",
    "instead": "Single fades."
  },
  {
    "pattern": "Parallax and scroll-jacking in product UI",
    "why": "Motion-triggered discomfort and unpredictable scrolling.",
    "instead": "Marketing pages only, kept outside this package."
  },
  {
    "pattern": "Hard-coded durations and easings",
    "why": "Bypasses reduced-motion tokens and review.",
    "instead": "Use motion tokens."
  }
];
