// Generated from tokens/design.tokens.json; do not edit.
export type TokenTier = 'primitive' | 'semantic' | 'component';

export interface TokenRecord {
  /** Dot path in tokens/design.tokens.json. */
  readonly path: string;
  readonly tier: TokenTier;
  readonly type: string;
  /** CSS custom property that exposes the token. */
  readonly cssVar: string;
  /** Resolved CSS value in the light theme. */
  readonly light: string;
  /** Resolved CSS value in the dark theme. */
  readonly dark: string;
  /** Path of the token this one aliases, if any. */
  readonly alias?: string;
  readonly description?: string;
}

/** Every token with resolved light/dark values. */
export const tokenList: readonly TokenRecord[] = [
  {
    "path": "color.neutral.0",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-neutral-0",
    "light": "#ffffff",
    "dark": "#ffffff"
  },
  {
    "path": "color.neutral.100",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-neutral-100",
    "light": "#f7f8fa",
    "dark": "#f7f8fa"
  },
  {
    "path": "color.neutral.200",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-neutral-200",
    "light": "#f1f2f4",
    "dark": "#f1f2f4"
  },
  {
    "path": "color.neutral.300",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-neutral-300",
    "light": "#e3e5e8",
    "dark": "#e3e5e8"
  },
  {
    "path": "color.neutral.400",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-neutral-400",
    "light": "#cdd1d8",
    "dark": "#cdd1d8"
  },
  {
    "path": "color.neutral.500",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-neutral-500",
    "light": "#9da4af",
    "dark": "#9da4af"
  },
  {
    "path": "color.neutral.600",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-neutral-600",
    "light": "#6d7785",
    "dark": "#6d7785"
  },
  {
    "path": "color.neutral.700",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-neutral-700",
    "light": "#4b5563",
    "dark": "#4b5563"
  },
  {
    "path": "color.neutral.800",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-neutral-800",
    "light": "#303b49",
    "dark": "#303b49"
  },
  {
    "path": "color.neutral.900",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-neutral-900",
    "light": "#1d2836",
    "dark": "#1d2836"
  },
  {
    "path": "color.neutral.1000",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-neutral-1000",
    "light": "#111827",
    "dark": "#111827"
  },
  {
    "path": "color.blue.0",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-blue-0",
    "light": "#ffffff",
    "dark": "#ffffff"
  },
  {
    "path": "color.blue.100",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-blue-100",
    "light": "#e5f5fc",
    "dark": "#e5f5fc"
  },
  {
    "path": "color.blue.200",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-blue-200",
    "light": "#b7e3fa",
    "dark": "#b7e3fa"
  },
  {
    "path": "color.blue.300",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-blue-300",
    "light": "#8bd0f8",
    "dark": "#8bd0f8"
  },
  {
    "path": "color.blue.400",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-blue-400",
    "light": "#5bb9f3",
    "dark": "#5bb9f3"
  },
  {
    "path": "color.blue.500",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-blue-500",
    "light": "#2d9fec",
    "dark": "#2d9fec"
  },
  {
    "path": "color.blue.600",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-blue-600",
    "light": "#008fe8",
    "dark": "#008fe8"
  },
  {
    "path": "color.blue.700",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-blue-700",
    "light": "#0076c7",
    "dark": "#0076c7"
  },
  {
    "path": "color.blue.800",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-blue-800",
    "light": "#005fa3",
    "dark": "#005fa3"
  },
  {
    "path": "color.blue.900",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-blue-900",
    "light": "#004b83",
    "dark": "#004b83"
  },
  {
    "path": "color.blue.1000",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-blue-1000",
    "light": "#003968",
    "dark": "#003968"
  },
  {
    "path": "color.green.0",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-green-0",
    "light": "#ffffff",
    "dark": "#ffffff"
  },
  {
    "path": "color.green.100",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-green-100",
    "light": "#ebfaef",
    "dark": "#ebfaef"
  },
  {
    "path": "color.green.200",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-green-200",
    "light": "#c5efd0",
    "dark": "#c5efd0"
  },
  {
    "path": "color.green.300",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-green-300",
    "light": "#a2e9b4",
    "dark": "#a2e9b4"
  },
  {
    "path": "color.green.400",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-green-400",
    "light": "#7fda93",
    "dark": "#7fda93"
  },
  {
    "path": "color.green.500",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-green-500",
    "light": "#54cb72",
    "dark": "#54cb72"
  },
  {
    "path": "color.green.600",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-green-600",
    "light": "#31b956",
    "dark": "#31b956"
  },
  {
    "path": "color.green.700",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-green-700",
    "light": "#159641",
    "dark": "#159641"
  },
  {
    "path": "color.green.800",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-green-800",
    "light": "#117638",
    "dark": "#117638"
  },
  {
    "path": "color.green.900",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-green-900",
    "light": "#125a32",
    "dark": "#125a32"
  },
  {
    "path": "color.green.1000",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-green-1000",
    "light": "#10472b",
    "dark": "#10472b"
  },
  {
    "path": "color.red.100",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-red-100",
    "light": "#fcebec",
    "dark": "#fcebec"
  },
  {
    "path": "color.red.200",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-red-200",
    "light": "#f7cdd0",
    "dark": "#f7cdd0"
  },
  {
    "path": "color.red.300",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-red-300",
    "light": "#efa6ab",
    "dark": "#efa6ab"
  },
  {
    "path": "color.red.400",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-red-400",
    "light": "#e57a82",
    "dark": "#e57a82"
  },
  {
    "path": "color.red.500",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-red-500",
    "light": "#d9525c",
    "dark": "#d9525c"
  },
  {
    "path": "color.red.600",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-red-600",
    "light": "#c8333d",
    "dark": "#c8333d"
  },
  {
    "path": "color.red.700",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-red-700",
    "light": "#a82a33",
    "dark": "#a82a33"
  },
  {
    "path": "color.red.800",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-red-800",
    "light": "#90262c",
    "dark": "#90262c"
  },
  {
    "path": "color.red.900",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-red-900",
    "light": "#741f24",
    "dark": "#741f24"
  },
  {
    "path": "color.red.1000",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-red-1000",
    "light": "#5a181c",
    "dark": "#5a181c"
  },
  {
    "path": "color.yellow.100",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-yellow-100",
    "light": "#fff9e6",
    "dark": "#fff9e6"
  },
  {
    "path": "color.yellow.200",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-yellow-200",
    "light": "#ffefb8",
    "dark": "#ffefb8"
  },
  {
    "path": "color.yellow.300",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-yellow-300",
    "light": "#fde182",
    "dark": "#fde182"
  },
  {
    "path": "color.yellow.400",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-yellow-400",
    "light": "#f7cd4a",
    "dark": "#f7cd4a"
  },
  {
    "path": "color.yellow.500",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-yellow-500",
    "light": "#eab520",
    "dark": "#eab520"
  },
  {
    "path": "color.yellow.600",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-yellow-600",
    "light": "#d19a0c",
    "dark": "#d19a0c"
  },
  {
    "path": "color.yellow.700",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-yellow-700",
    "light": "#9a6f0b",
    "dark": "#9a6f0b"
  },
  {
    "path": "color.yellow.800",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-yellow-800",
    "light": "#79520a",
    "dark": "#79520a"
  },
  {
    "path": "color.yellow.900",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-yellow-900",
    "light": "#5c3f0a",
    "dark": "#5c3f0a"
  },
  {
    "path": "color.yellow.1000",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-yellow-1000",
    "light": "#473109",
    "dark": "#473109"
  },
  {
    "path": "color.purple.100",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-purple-100",
    "light": "#f8ecfb",
    "dark": "#f8ecfb"
  },
  {
    "path": "color.purple.200",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-purple-200",
    "light": "#eed2f5",
    "dark": "#eed2f5"
  },
  {
    "path": "color.purple.300",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-purple-300",
    "light": "#dfb0ec",
    "dark": "#dfb0ec"
  },
  {
    "path": "color.purple.400",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-purple-400",
    "light": "#cb86dd",
    "dark": "#cb86dd"
  },
  {
    "path": "color.purple.500",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-purple-500",
    "light": "#b35ccb",
    "dark": "#b35ccb"
  },
  {
    "path": "color.purple.600",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-purple-600",
    "light": "#9030a5",
    "dark": "#9030a5"
  },
  {
    "path": "color.purple.700",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-purple-700",
    "light": "#7a2a8c",
    "dark": "#7a2a8c"
  },
  {
    "path": "color.purple.800",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-purple-800",
    "light": "#632374",
    "dark": "#632374"
  },
  {
    "path": "color.purple.900",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-purple-900",
    "light": "#4d1c5a",
    "dark": "#4d1c5a"
  },
  {
    "path": "color.purple.1000",
    "tier": "primitive",
    "type": "color",
    "cssVar": "--eds-color-purple-1000",
    "light": "#3a1544",
    "dark": "#3a1544"
  },
  {
    "path": "color.semantic.text",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-text",
    "light": "#111827",
    "dark": "#f1f2f4",
    "alias": "color.neutral.1000",
    "description": "Default body text."
  },
  {
    "path": "color.semantic.muted",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-muted",
    "light": "#525d6a",
    "dark": "#aab2bd",
    "description": "Secondary text, placeholders and helper text."
  },
  {
    "path": "color.semantic.surface",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-surface",
    "light": "#ffffff",
    "dark": "#111827",
    "alias": "color.neutral.0",
    "description": "Default page and component surface."
  },
  {
    "path": "color.semantic.subtle",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-subtle",
    "light": "#f7f8fa",
    "dark": "#1d2836",
    "alias": "color.neutral.100",
    "description": "Slightly offset surface."
  },
  {
    "path": "color.semantic.border",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-border",
    "light": "#858d98",
    "dark": "#7c8695",
    "description": "Border of interactive controls (>= 3:1 against surface)."
  },
  {
    "path": "color.semantic.action",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-action",
    "light": "#006fba",
    "dark": "#4fb1f2",
    "description": "Primary interactive colour: filled buttons, links, selected states."
  },
  {
    "path": "color.semantic.action-hover",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-action-hover",
    "light": "#005b99",
    "dark": "#6bbff6"
  },
  {
    "path": "color.semantic.action-pressed",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-action-pressed",
    "light": "#004b83",
    "dark": "#96d0f9"
  },
  {
    "path": "color.semantic.on-action",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-on-action",
    "light": "#ffffff",
    "dark": "#111827",
    "alias": "color.neutral.0",
    "description": "Text/icon on action fills."
  },
  {
    "path": "color.semantic.focus",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-focus",
    "light": "#0076c7",
    "dark": "#7cc6f7",
    "description": "Keyboard focus indicator."
  },
  {
    "path": "color.semantic.info-bg",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-info-bg",
    "light": "#e5f5fc",
    "dark": "#0d2b3e"
  },
  {
    "path": "color.semantic.info-border",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-info-border",
    "light": "#83bedf",
    "dark": "#2b78a3"
  },
  {
    "path": "color.semantic.info-text",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-info-text",
    "light": "#064c77",
    "dark": "#b4e0f9"
  },
  {
    "path": "color.semantic.positive-bg",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-positive-bg",
    "light": "#ebfaef",
    "dark": "#0f2e1d"
  },
  {
    "path": "color.semantic.positive-border",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-positive-border",
    "light": "#89c89b",
    "dark": "#2c8a50"
  },
  {
    "path": "color.semantic.positive-text",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-positive-text",
    "light": "#125a32",
    "dark": "#b6ebc6"
  },
  {
    "path": "color.semantic.negative-bg",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-negative-bg",
    "light": "#fcebec",
    "dark": "#3a1519"
  },
  {
    "path": "color.semantic.negative-border",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-negative-border",
    "light": "#d9989c",
    "dark": "#b2434c"
  },
  {
    "path": "color.semantic.negative-text",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-negative-text",
    "light": "#90262c",
    "dark": "#f6bcc0"
  },
  {
    "path": "color.semantic.warning-bg",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-warning-bg",
    "light": "#fff9e6",
    "dark": "#32270a"
  },
  {
    "path": "color.semantic.warning-border",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-warning-border",
    "light": "#e2c66c",
    "dark": "#a67c14"
  },
  {
    "path": "color.semantic.warning-text",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-warning-text",
    "light": "#79520a",
    "dark": "#f6d98a"
  },
  {
    "path": "color.semantic.purple-bg",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-purple-bg",
    "light": "#eed2f5",
    "dark": "#3a1a45"
  },
  {
    "path": "color.semantic.purple-text",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-purple-text",
    "light": "#632374",
    "dark": "#ebc6f5"
  },
  {
    "path": "color.semantic.purple-solid",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-purple-solid",
    "light": "#9030a5",
    "dark": "#9030a5"
  },
  {
    "path": "color.semantic.green-solid",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-green-solid",
    "light": "#167b3c",
    "dark": "#167b3c"
  },
  {
    "path": "color.semantic.on-solid",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-on-solid",
    "light": "#ffffff",
    "dark": "#ffffff",
    "alias": "color.neutral.0",
    "description": "Text/icon on solid status fills (labels, solid badges)."
  },
  {
    "path": "color.semantic.surface-raised",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-surface-raised",
    "light": "#ffffff",
    "dark": "#1d2836",
    "alias": "color.neutral.0",
    "description": "Raised surfaces: menus, modals, cards."
  },
  {
    "path": "color.semantic.surface-muted",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-surface-muted",
    "light": "#f1f2f4",
    "dark": "#1d2836",
    "alias": "color.neutral.200",
    "description": "Muted surface: subtle Surface, table stripes."
  },
  {
    "path": "color.semantic.surface-strong",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-surface-strong",
    "light": "#e3e5e8",
    "dark": "#303b49",
    "alias": "color.neutral.300",
    "description": "Strong surface: modal footer, subtle button."
  },
  {
    "path": "color.semantic.hover",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-hover",
    "light": "#f1f2f4",
    "dark": "#303b49",
    "alias": "color.neutral.200",
    "description": "Hover background for neutral controls and menu items."
  },
  {
    "path": "color.semantic.divider",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-divider",
    "light": "#e3e5e8",
    "dark": "#303b49",
    "alias": "color.neutral.300",
    "description": "Hairline dividers."
  },
  {
    "path": "color.semantic.outline",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-outline",
    "light": "#cdd1d8",
    "dark": "#4b5563",
    "alias": "color.neutral.400",
    "description": "Decorative container borders (not required for control identification)."
  },
  {
    "path": "color.semantic.overlay",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-overlay",
    "light": "rgb(17 24 39 / 0.5)",
    "dark": "rgb(0 0 0 / 0.65)",
    "description": "Modal backdrop."
  },
  {
    "path": "color.semantic.negative-solid",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-negative-solid",
    "light": "#b3262f",
    "dark": "#f08a92",
    "description": "Destructive action fill."
  },
  {
    "path": "color.semantic.negative-solid-hover",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-negative-solid-hover",
    "light": "#8f1f26",
    "dark": "#f5a6ac",
    "description": "Destructive action hover fill."
  },
  {
    "path": "color.semantic.on-negative",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-on-negative",
    "light": "#ffffff",
    "dark": "#111827",
    "alias": "color.neutral.0",
    "description": "Text/icon on negative-solid."
  },
  {
    "path": "color.semantic.skeleton",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-skeleton",
    "light": "#e3e5e8",
    "dark": "#303b49",
    "alias": "color.neutral.300",
    "description": "Skeleton base."
  },
  {
    "path": "color.semantic.skeleton-highlight",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-skeleton-highlight",
    "light": "#f1f2f4",
    "dark": "#4b5563",
    "alias": "color.neutral.200",
    "description": "Skeleton shimmer highlight."
  },
  {
    "path": "color.semantic.tooltip-bg",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-tooltip-bg",
    "light": "#1d2836",
    "dark": "#f1f2f4",
    "alias": "color.neutral.900",
    "description": "Tooltip background."
  },
  {
    "path": "color.semantic.tooltip-text",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-tooltip-text",
    "light": "#ffffff",
    "dark": "#111827",
    "alias": "color.neutral.0",
    "description": "Tooltip text."
  },
  {
    "path": "color.semantic.selected-bg",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-selected-bg",
    "light": "#e5f5fc",
    "dark": "#0d2b3e",
    "alias": "color.blue.100",
    "description": "Selected row / active item background."
  },
  {
    "path": "color.semantic.blue-soft-bg",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-blue-soft-bg",
    "light": "#b7e3fa",
    "dark": "#0f3a57",
    "alias": "color.blue.200",
    "description": "Soft blue label/badge background."
  },
  {
    "path": "color.semantic.blue-soft-text",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-blue-soft-text",
    "light": "#004b83",
    "dark": "#b7e3fa",
    "alias": "color.blue.900",
    "description": "Soft blue label/badge text."
  },
  {
    "path": "color.semantic.green-soft-bg",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-green-soft-bg",
    "light": "#c5efd0",
    "dark": "#12402a",
    "alias": "color.green.200",
    "description": "Soft green label/badge background."
  },
  {
    "path": "color.semantic.green-soft-text",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-green-soft-text",
    "light": "#125a32",
    "dark": "#c5efd0",
    "alias": "color.green.900",
    "description": "Soft green label/badge text."
  },
  {
    "path": "color.semantic.control-off",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-control-off",
    "light": "#6d7785",
    "dark": "#9da4af",
    "alias": "color.neutral.600",
    "description": "Switch track when off (>= 3:1 against surface)."
  },
  {
    "path": "color.semantic.control-thumb",
    "tier": "semantic",
    "type": "color",
    "cssVar": "--eds-color-semantic-control-thumb",
    "light": "#ffffff",
    "dark": "#111827",
    "alias": "color.neutral.0",
    "description": "Switch thumb."
  },
  {
    "path": "space.0",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-space-0",
    "light": "0px",
    "dark": "0px"
  },
  {
    "path": "space.1",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-space-1",
    "light": "4px",
    "dark": "4px"
  },
  {
    "path": "space.2",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-space-2",
    "light": "8px",
    "dark": "8px"
  },
  {
    "path": "space.3",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-space-3",
    "light": "12px",
    "dark": "12px"
  },
  {
    "path": "space.4",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-space-4",
    "light": "16px",
    "dark": "16px"
  },
  {
    "path": "space.5",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-space-5",
    "light": "20px",
    "dark": "20px"
  },
  {
    "path": "space.6",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-space-6",
    "light": "24px",
    "dark": "24px"
  },
  {
    "path": "space.7",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-space-7",
    "light": "32px",
    "dark": "32px"
  },
  {
    "path": "space.8",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-space-8",
    "light": "40px",
    "dark": "40px"
  },
  {
    "path": "space.9",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-space-9",
    "light": "48px",
    "dark": "48px"
  },
  {
    "path": "space.10",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-space-10",
    "light": "64px",
    "dark": "64px"
  },
  {
    "path": "radius.sm",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-radius-sm",
    "light": "2px",
    "dark": "2px"
  },
  {
    "path": "radius.md",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-radius-md",
    "light": "4px",
    "dark": "4px"
  },
  {
    "path": "radius.lg",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-radius-lg",
    "light": "8px",
    "dark": "8px"
  },
  {
    "path": "radius.none",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-radius-none",
    "light": "0px",
    "dark": "0px"
  },
  {
    "path": "radius.full",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-radius-full",
    "light": "9999px",
    "dark": "9999px"
  },
  {
    "path": "font.family.sans",
    "tier": "primitive",
    "type": "fontFamily",
    "cssVar": "--eds-font-family-sans",
    "light": "-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "dark": "-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "description": "UI text. Platform system fonts (San Francisco on Apple devices), as in the reference."
  },
  {
    "path": "font.family.mono",
    "tier": "primitive",
    "type": "fontFamily",
    "cssVar": "--eds-font-family-mono",
    "light": "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
    "dark": "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
  },
  {
    "path": "font.size.xs",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-font-size-xs",
    "light": "11px",
    "dark": "11px"
  },
  {
    "path": "font.size.sm",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-font-size-sm",
    "light": "12px",
    "dark": "12px"
  },
  {
    "path": "font.size.md",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-font-size-md",
    "light": "14px",
    "dark": "14px"
  },
  {
    "path": "font.size.lg",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-font-size-lg",
    "light": "16px",
    "dark": "16px"
  },
  {
    "path": "font.size.xl",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-font-size-xl",
    "light": "18px",
    "dark": "18px"
  },
  {
    "path": "font.size.2xl",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-font-size-2xl",
    "light": "22px",
    "dark": "22px"
  },
  {
    "path": "font.size.3xl",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-font-size-3xl",
    "light": "28px",
    "dark": "28px"
  },
  {
    "path": "font.size.4xl",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-font-size-4xl",
    "light": "34px",
    "dark": "34px"
  },
  {
    "path": "font.size.display",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-font-size-display",
    "light": "64px",
    "dark": "64px"
  },
  {
    "path": "font.weight.regular",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-font-weight-regular",
    "light": "400",
    "dark": "400"
  },
  {
    "path": "font.weight.medium",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-font-weight-medium",
    "light": "500",
    "dark": "500"
  },
  {
    "path": "font.weight.semibold",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-font-weight-semibold",
    "light": "600",
    "dark": "600"
  },
  {
    "path": "font.weight.bold",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-font-weight-bold",
    "light": "700",
    "dark": "700"
  },
  {
    "path": "font.line-height.tight",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-font-line-height-tight",
    "light": "1.2",
    "dark": "1.2"
  },
  {
    "path": "font.line-height.normal",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-font-line-height-normal",
    "light": "1.45",
    "dark": "1.45"
  },
  {
    "path": "font.line-height.relaxed",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-font-line-height-relaxed",
    "light": "1.6",
    "dark": "1.6"
  },
  {
    "path": "shadow.sm",
    "tier": "semantic",
    "type": "shadow",
    "cssVar": "--eds-shadow-sm",
    "light": "0px 1px 2px 0px rgb(17 24 39 / 0.12)",
    "dark": "0px 1px 2px 0px rgb(0 0 0 / 0.5)"
  },
  {
    "path": "shadow.md",
    "tier": "semantic",
    "type": "shadow",
    "cssVar": "--eds-shadow-md",
    "light": "0px 2px 5px 0px rgb(17 24 39 / 0.12)",
    "dark": "0px 2px 5px 0px rgb(0 0 0 / 0.5)"
  },
  {
    "path": "shadow.lg",
    "tier": "semantic",
    "type": "shadow",
    "cssVar": "--eds-shadow-lg",
    "light": "0px 5px 16px 0px rgb(17 24 39 / 0.16)",
    "dark": "0px 5px 16px 0px rgb(0 0 0 / 0.6)"
  },
  {
    "path": "opacity.disabled",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-opacity-disabled",
    "light": "0.5",
    "dark": "0.5"
  },
  {
    "path": "opacity.hover",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-opacity-hover",
    "light": "0.08",
    "dark": "0.08"
  },
  {
    "path": "opacity.pressed",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-opacity-pressed",
    "light": "0.16",
    "dark": "0.16"
  },
  {
    "path": "breakpoint.sm",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-breakpoint-sm",
    "light": "480px",
    "dark": "480px"
  },
  {
    "path": "breakpoint.md",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-breakpoint-md",
    "light": "768px",
    "dark": "768px"
  },
  {
    "path": "breakpoint.lg",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-breakpoint-lg",
    "light": "1024px",
    "dark": "1024px"
  },
  {
    "path": "breakpoint.xl",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-breakpoint-xl",
    "light": "1280px",
    "dark": "1280px"
  },
  {
    "path": "motion.duration.instant",
    "tier": "primitive",
    "type": "duration",
    "cssVar": "--eds-motion-duration-instant",
    "light": "50ms",
    "dark": "50ms",
    "description": "Micro-feedback: colour and opacity changes."
  },
  {
    "path": "motion.duration.fast",
    "tier": "primitive",
    "type": "duration",
    "cssVar": "--eds-motion-duration-fast",
    "light": "100ms",
    "dark": "100ms"
  },
  {
    "path": "motion.duration.base",
    "tier": "primitive",
    "type": "duration",
    "cssVar": "--eds-motion-duration-base",
    "light": "200ms",
    "dark": "200ms"
  },
  {
    "path": "motion.duration.slow",
    "tier": "primitive",
    "type": "duration",
    "cssVar": "--eds-motion-duration-slow",
    "light": "300ms",
    "dark": "300ms"
  },
  {
    "path": "motion.duration.slower",
    "tier": "primitive",
    "type": "duration",
    "cssVar": "--eds-motion-duration-slower",
    "light": "450ms",
    "dark": "450ms",
    "description": "Large spatial changes and chart draws."
  },
  {
    "path": "motion.duration.slowest",
    "tier": "primitive",
    "type": "duration",
    "cssVar": "--eds-motion-duration-slowest",
    "light": "700ms",
    "dark": "700ms",
    "description": "Expressive sequences only."
  },
  {
    "path": "motion.easing.standard",
    "tier": "primitive",
    "type": "cubicBezier",
    "cssVar": "--eds-motion-easing-standard",
    "light": "cubic-bezier(0.2, 0, 0, 1)",
    "dark": "cubic-bezier(0.2, 0, 0, 1)"
  },
  {
    "path": "motion.easing.emphasized",
    "tier": "primitive",
    "type": "cubicBezier",
    "cssVar": "--eds-motion-easing-emphasized",
    "light": "cubic-bezier(0.3, 0, 0, 1.2)",
    "dark": "cubic-bezier(0.3, 0, 0, 1.2)"
  },
  {
    "path": "motion.easing.decelerate",
    "tier": "primitive",
    "type": "cubicBezier",
    "cssVar": "--eds-motion-easing-decelerate",
    "light": "cubic-bezier(0.05, 0.7, 0.1, 1)",
    "dark": "cubic-bezier(0.05, 0.7, 0.1, 1)",
    "description": "Entrances: arrive quickly, settle gently."
  },
  {
    "path": "motion.easing.accelerate",
    "tier": "primitive",
    "type": "cubicBezier",
    "cssVar": "--eds-motion-easing-accelerate",
    "light": "cubic-bezier(0.3, 0, 0.8, 0.15)",
    "dark": "cubic-bezier(0.3, 0, 0.8, 0.15)",
    "description": "Exits: leave slowly, finish quickly."
  },
  {
    "path": "motion.easing.linear",
    "tier": "primitive",
    "type": "cubicBezier",
    "cssVar": "--eds-motion-easing-linear",
    "light": "cubic-bezier(0, 0, 1, 1)",
    "dark": "cubic-bezier(0, 0, 1, 1)",
    "description": "Continuous loops only."
  },
  {
    "path": "motion.spring.soft.stiffness",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-spring-soft-stiffness",
    "light": "170",
    "dark": "170"
  },
  {
    "path": "motion.spring.soft.damping",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-spring-soft-damping",
    "light": "26",
    "dark": "26"
  },
  {
    "path": "motion.spring.soft.mass",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-spring-soft-mass",
    "light": "1",
    "dark": "1"
  },
  {
    "path": "motion.spring.default.stiffness",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-spring-default-stiffness",
    "light": "300",
    "dark": "300"
  },
  {
    "path": "motion.spring.default.damping",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-spring-default-damping",
    "light": "30",
    "dark": "30"
  },
  {
    "path": "motion.spring.default.mass",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-spring-default-mass",
    "light": "1",
    "dark": "1"
  },
  {
    "path": "motion.spring.snappy.stiffness",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-spring-snappy-stiffness",
    "light": "500",
    "dark": "500"
  },
  {
    "path": "motion.spring.snappy.damping",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-spring-snappy-damping",
    "light": "35",
    "dark": "35"
  },
  {
    "path": "motion.spring.snappy.mass",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-spring-snappy-mass",
    "light": "1",
    "dark": "1"
  },
  {
    "path": "motion.spring.bouncy.stiffness",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-spring-bouncy-stiffness",
    "light": "400",
    "dark": "400"
  },
  {
    "path": "motion.spring.bouncy.damping",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-spring-bouncy-damping",
    "light": "18",
    "dark": "18"
  },
  {
    "path": "motion.spring.bouncy.mass",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-spring-bouncy-mass",
    "light": "1",
    "dark": "1"
  },
  {
    "path": "motion.delay.none",
    "tier": "primitive",
    "type": "duration",
    "cssVar": "--eds-motion-delay-none",
    "light": "0ms",
    "dark": "0ms"
  },
  {
    "path": "motion.delay.short",
    "tier": "primitive",
    "type": "duration",
    "cssVar": "--eds-motion-delay-short",
    "light": "100ms",
    "dark": "100ms"
  },
  {
    "path": "motion.delay.medium",
    "tier": "primitive",
    "type": "duration",
    "cssVar": "--eds-motion-delay-medium",
    "light": "300ms",
    "dark": "300ms"
  },
  {
    "path": "motion.delay.long",
    "tier": "primitive",
    "type": "duration",
    "cssVar": "--eds-motion-delay-long",
    "light": "500ms",
    "dark": "500ms"
  },
  {
    "path": "motion.stagger.tight",
    "tier": "primitive",
    "type": "duration",
    "cssVar": "--eds-motion-stagger-tight",
    "light": "20ms",
    "dark": "20ms"
  },
  {
    "path": "motion.stagger.base",
    "tier": "primitive",
    "type": "duration",
    "cssVar": "--eds-motion-stagger-base",
    "light": "40ms",
    "dark": "40ms"
  },
  {
    "path": "motion.stagger.loose",
    "tier": "primitive",
    "type": "duration",
    "cssVar": "--eds-motion-stagger-loose",
    "light": "80ms",
    "dark": "80ms"
  },
  {
    "path": "motion.distance.xs",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-motion-distance-xs",
    "light": "4px",
    "dark": "4px"
  },
  {
    "path": "motion.distance.sm",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-motion-distance-sm",
    "light": "8px",
    "dark": "8px"
  },
  {
    "path": "motion.distance.md",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-motion-distance-md",
    "light": "16px",
    "dark": "16px"
  },
  {
    "path": "motion.distance.lg",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-motion-distance-lg",
    "light": "24px",
    "dark": "24px"
  },
  {
    "path": "motion.scale.press",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-scale-press",
    "light": "0.97",
    "dark": "0.97"
  },
  {
    "path": "motion.scale.hover",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-scale-hover",
    "light": "1.02",
    "dark": "1.02"
  },
  {
    "path": "motion.scale.enter",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-scale-enter",
    "light": "0.96",
    "dark": "0.96"
  },
  {
    "path": "motion.scale.exit",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-scale-exit",
    "light": "0.98",
    "dark": "0.98"
  },
  {
    "path": "motion.opacity.hidden",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-opacity-hidden",
    "light": "0",
    "dark": "0"
  },
  {
    "path": "motion.opacity.dim",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-opacity-dim",
    "light": "0.4",
    "dark": "0.4"
  },
  {
    "path": "motion.opacity.visible",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-opacity-visible",
    "light": "1",
    "dark": "1"
  },
  {
    "path": "motion.rotation.quarter",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-motion-rotation-quarter",
    "light": "90deg",
    "dark": "90deg"
  },
  {
    "path": "motion.rotation.half",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-motion-rotation-half",
    "light": "180deg",
    "dark": "180deg"
  },
  {
    "path": "motion.rotation.full",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-motion-rotation-full",
    "light": "360deg",
    "dark": "360deg"
  },
  {
    "path": "motion.semantic.state-duration",
    "tier": "primitive",
    "type": "duration",
    "cssVar": "--eds-motion-semantic-state-duration",
    "light": "100ms",
    "dark": "100ms",
    "alias": "motion.duration.fast",
    "description": "Hover, press and selection feedback."
  },
  {
    "path": "motion.semantic.state-easing",
    "tier": "primitive",
    "type": "cubicBezier",
    "cssVar": "--eds-motion-semantic-state-easing",
    "light": "cubic-bezier(0.2, 0, 0, 1)",
    "dark": "cubic-bezier(0.2, 0, 0, 1)",
    "alias": "motion.easing.standard"
  },
  {
    "path": "motion.semantic.enter-duration",
    "tier": "primitive",
    "type": "duration",
    "cssVar": "--eds-motion-semantic-enter-duration",
    "light": "200ms",
    "dark": "200ms",
    "alias": "motion.duration.base",
    "description": "Entrances of overlays and content."
  },
  {
    "path": "motion.semantic.enter-easing",
    "tier": "primitive",
    "type": "cubicBezier",
    "cssVar": "--eds-motion-semantic-enter-easing",
    "light": "cubic-bezier(0.05, 0.7, 0.1, 1)",
    "dark": "cubic-bezier(0.05, 0.7, 0.1, 1)",
    "alias": "motion.easing.decelerate"
  },
  {
    "path": "motion.semantic.exit-duration",
    "tier": "primitive",
    "type": "duration",
    "cssVar": "--eds-motion-semantic-exit-duration",
    "light": "100ms",
    "dark": "100ms",
    "alias": "motion.duration.fast",
    "description": "Exits are faster than entrances."
  },
  {
    "path": "motion.semantic.exit-easing",
    "tier": "primitive",
    "type": "cubicBezier",
    "cssVar": "--eds-motion-semantic-exit-easing",
    "light": "cubic-bezier(0.3, 0, 0.8, 0.15)",
    "dark": "cubic-bezier(0.3, 0, 0.8, 0.15)",
    "alias": "motion.easing.accelerate"
  },
  {
    "path": "motion.semantic.expressive-duration",
    "tier": "primitive",
    "type": "duration",
    "cssVar": "--eds-motion-semantic-expressive-duration",
    "light": "300ms",
    "dark": "300ms",
    "alias": "motion.duration.slow",
    "description": "Expressive motion: celebrations, onboarding, empty states."
  },
  {
    "path": "motion.semantic.expressive-easing",
    "tier": "primitive",
    "type": "cubicBezier",
    "cssVar": "--eds-motion-semantic-expressive-easing",
    "light": "cubic-bezier(0.3, 0, 0, 1.2)",
    "dark": "cubic-bezier(0.3, 0, 0, 1.2)",
    "alias": "motion.easing.emphasized"
  },
  {
    "path": "motion.semantic.overlay-offset",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-motion-semantic-overlay-offset",
    "light": "8px",
    "dark": "8px",
    "alias": "motion.distance.sm"
  },
  {
    "path": "motion.semantic.overlay-scale",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-semantic-overlay-scale",
    "light": "0.96",
    "dark": "0.96",
    "alias": "motion.scale.enter"
  },
  {
    "path": "motion.semantic.press-scale",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-semantic-press-scale",
    "light": "0.97",
    "dark": "0.97",
    "alias": "motion.scale.press"
  },
  {
    "path": "motion.semantic.list-stagger",
    "tier": "primitive",
    "type": "duration",
    "cssVar": "--eds-motion-semantic-list-stagger",
    "light": "40ms",
    "dark": "40ms",
    "alias": "motion.stagger.base"
  },
  {
    "path": "motion.semantic.spring-stiffness",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-semantic-spring-stiffness",
    "light": "300",
    "dark": "300",
    "alias": "motion.spring.default.stiffness"
  },
  {
    "path": "motion.semantic.spring-damping",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-semantic-spring-damping",
    "light": "30",
    "dark": "30",
    "alias": "motion.spring.default.damping"
  },
  {
    "path": "motion.semantic.spring-mass",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-motion-semantic-spring-mass",
    "light": "1",
    "dark": "1",
    "alias": "motion.spring.default.mass"
  },
  {
    "path": "motion.semantic.chart-duration",
    "tier": "primitive",
    "type": "duration",
    "cssVar": "--eds-motion-semantic-chart-duration",
    "light": "450ms",
    "dark": "450ms",
    "alias": "motion.duration.slower"
  },
  {
    "path": "motion.semantic.tooltip-delay",
    "tier": "primitive",
    "type": "duration",
    "cssVar": "--eds-motion-semantic-tooltip-delay",
    "light": "300ms",
    "dark": "300ms",
    "alias": "motion.delay.medium"
  },
  {
    "path": "motion.semantic.spatial-duration",
    "tier": "primitive",
    "type": "duration",
    "cssVar": "--eds-motion-semantic-spatial-duration",
    "light": "200ms",
    "dark": "200ms",
    "alias": "motion.duration.base",
    "description": "Movement that carries state (switch thumb, tab indicator, sidebar width). Instant under reduced motion; the end state is still applied."
  },
  {
    "path": "z.sticky",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-z-sticky",
    "light": "100",
    "dark": "100"
  },
  {
    "path": "z.dropdown",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-z-dropdown",
    "light": "1000",
    "dark": "1000"
  },
  {
    "path": "z.tooltip",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-z-tooltip",
    "light": "1100",
    "dark": "1100"
  },
  {
    "path": "z.toast",
    "tier": "primitive",
    "type": "number",
    "cssVar": "--eds-z-toast",
    "light": "1300",
    "dark": "1300"
  },
  {
    "path": "size.target-min",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-size-target-min",
    "light": "24px",
    "dark": "24px",
    "description": "WCAG 2.2 SC 2.5.8 minimum target size."
  },
  {
    "path": "size.target-comfortable",
    "tier": "primitive",
    "type": "dimension",
    "cssVar": "--eds-size-target-comfortable",
    "light": "44px",
    "dark": "44px"
  },
  {
    "path": "component.button.height-sm",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-button-height-sm",
    "light": "28px",
    "dark": "28px"
  },
  {
    "path": "component.button.height-md",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-button-height-md",
    "light": "34px",
    "dark": "34px"
  },
  {
    "path": "component.button.height-lg",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-button-height-lg",
    "light": "44px",
    "dark": "44px"
  },
  {
    "path": "component.button.padding-x-sm",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-button-padding-x-sm",
    "light": "8px",
    "dark": "8px",
    "alias": "space.2"
  },
  {
    "path": "component.button.padding-x-md",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-button-padding-x-md",
    "light": "12px",
    "dark": "12px",
    "alias": "space.3"
  },
  {
    "path": "component.button.padding-x-lg",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-button-padding-x-lg",
    "light": "16px",
    "dark": "16px",
    "alias": "space.4"
  },
  {
    "path": "component.button.gap",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-button-gap",
    "light": "6px",
    "dark": "6px"
  },
  {
    "path": "component.button.radius",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-button-radius",
    "light": "2px",
    "dark": "2px",
    "alias": "radius.sm"
  },
  {
    "path": "component.button.press-scale",
    "tier": "component",
    "type": "number",
    "cssVar": "--eds-component-button-press-scale",
    "light": "0.97",
    "dark": "0.97",
    "alias": "motion.semantic.press-scale"
  },
  {
    "path": "component.field.height",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-field-height",
    "light": "36px",
    "dark": "36px"
  },
  {
    "path": "component.field.padding-x",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-field-padding-x",
    "light": "10px",
    "dark": "10px"
  },
  {
    "path": "component.field.radius",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-field-radius",
    "light": "2px",
    "dark": "2px",
    "alias": "radius.sm"
  },
  {
    "path": "component.field.gap",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-field-gap",
    "light": "5px",
    "dark": "5px"
  },
  {
    "path": "component.checkbox.size",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-checkbox-size",
    "light": "18px",
    "dark": "18px"
  },
  {
    "path": "component.checkbox.radius",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-checkbox-radius",
    "light": "2px",
    "dark": "2px",
    "alias": "radius.sm"
  },
  {
    "path": "component.checkbox.mark-scale",
    "tier": "component",
    "type": "number",
    "cssVar": "--eds-component-checkbox-mark-scale",
    "light": "0.5",
    "dark": "0.5"
  },
  {
    "path": "component.switch.width",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-switch-width",
    "light": "38px",
    "dark": "38px"
  },
  {
    "path": "component.switch.height",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-switch-height",
    "light": "24px",
    "dark": "24px"
  },
  {
    "path": "component.switch.thumb-size",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-switch-thumb-size",
    "light": "18px",
    "dark": "18px"
  },
  {
    "path": "component.switch.thumb-duration",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-switch-thumb-duration",
    "light": "200ms",
    "dark": "200ms",
    "alias": "motion.semantic.spatial-duration"
  },
  {
    "path": "component.avatar.size-sm",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-avatar-size-sm",
    "light": "24px",
    "dark": "24px"
  },
  {
    "path": "component.avatar.size-md",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-avatar-size-md",
    "light": "30px",
    "dark": "30px"
  },
  {
    "path": "component.avatar.size-lg",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-avatar-size-lg",
    "light": "40px",
    "dark": "40px"
  },
  {
    "path": "component.message.padding",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-message-padding",
    "light": "14px",
    "dark": "14px"
  },
  {
    "path": "component.message.radius",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-message-radius",
    "light": "2px",
    "dark": "2px",
    "alias": "radius.sm"
  },
  {
    "path": "component.menu.width",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-menu-width",
    "light": "220px",
    "dark": "220px"
  },
  {
    "path": "component.menu.item-height",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-menu-item-height",
    "light": "32px",
    "dark": "32px"
  },
  {
    "path": "component.menu.enter-duration",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-menu-enter-duration",
    "light": "200ms",
    "dark": "200ms",
    "alias": "motion.semantic.enter-duration"
  },
  {
    "path": "component.menu.exit-duration",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-menu-exit-duration",
    "light": "100ms",
    "dark": "100ms",
    "alias": "motion.semantic.exit-duration"
  },
  {
    "path": "component.menu.enter-offset",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-menu-enter-offset",
    "light": "4px",
    "dark": "4px",
    "alias": "motion.distance.xs"
  },
  {
    "path": "component.modal.width",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-modal-width",
    "light": "620px",
    "dark": "620px"
  },
  {
    "path": "component.modal.radius",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-modal-radius",
    "light": "2px",
    "dark": "2px",
    "alias": "radius.sm"
  },
  {
    "path": "component.modal.enter-duration",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-modal-enter-duration",
    "light": "200ms",
    "dark": "200ms",
    "alias": "motion.semantic.enter-duration"
  },
  {
    "path": "component.modal.exit-duration",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-modal-exit-duration",
    "light": "100ms",
    "dark": "100ms",
    "alias": "motion.semantic.exit-duration"
  },
  {
    "path": "component.modal.enter-offset",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-modal-enter-offset",
    "light": "8px",
    "dark": "8px",
    "alias": "motion.semantic.overlay-offset"
  },
  {
    "path": "component.modal.enter-scale",
    "tier": "component",
    "type": "number",
    "cssVar": "--eds-component-modal-enter-scale",
    "light": "0.96",
    "dark": "0.96",
    "alias": "motion.semantic.overlay-scale"
  },
  {
    "path": "component.tooltip.max-width",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-tooltip-max-width",
    "light": "280px",
    "dark": "280px"
  },
  {
    "path": "component.tooltip.radius",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-tooltip-radius",
    "light": "4px",
    "dark": "4px",
    "alias": "radius.md"
  },
  {
    "path": "component.tooltip.delay",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-tooltip-delay",
    "light": "300ms",
    "dark": "300ms",
    "alias": "motion.semantic.tooltip-delay"
  },
  {
    "path": "component.tooltip.enter-duration",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-tooltip-enter-duration",
    "light": "100ms",
    "dark": "100ms",
    "alias": "motion.duration.fast"
  },
  {
    "path": "component.card.padding",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-card-padding",
    "light": "16px",
    "dark": "16px",
    "alias": "space.4"
  },
  {
    "path": "component.card.radius",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-card-radius",
    "light": "4px",
    "dark": "4px",
    "alias": "radius.md"
  },
  {
    "path": "component.card.hover-lift",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-card-hover-lift",
    "light": "4px",
    "dark": "4px",
    "alias": "motion.distance.xs"
  },
  {
    "path": "component.card.hover-duration",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-card-hover-duration",
    "light": "100ms",
    "dark": "100ms",
    "alias": "motion.duration.fast"
  },
  {
    "path": "component.table.cell-padding-x",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-table-cell-padding-x",
    "light": "16px",
    "dark": "16px",
    "alias": "space.4"
  },
  {
    "path": "component.table.cell-padding-y",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-table-cell-padding-y",
    "light": "12px",
    "dark": "12px",
    "alias": "space.3"
  },
  {
    "path": "component.table.row-duration",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-table-row-duration",
    "light": "100ms",
    "dark": "100ms",
    "alias": "motion.duration.fast"
  },
  {
    "path": "component.popover.width",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-popover-width",
    "light": "320px",
    "dark": "320px"
  },
  {
    "path": "component.popover.enter-duration",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-popover-enter-duration",
    "light": "200ms",
    "dark": "200ms",
    "alias": "motion.semantic.enter-duration"
  },
  {
    "path": "component.popover.exit-duration",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-popover-exit-duration",
    "light": "100ms",
    "dark": "100ms",
    "alias": "motion.semantic.exit-duration"
  },
  {
    "path": "component.popover.enter-offset",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-popover-enter-offset",
    "light": "4px",
    "dark": "4px",
    "alias": "motion.distance.xs"
  },
  {
    "path": "component.accordion.duration",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-accordion-duration",
    "light": "200ms",
    "dark": "200ms",
    "alias": "motion.duration.base"
  },
  {
    "path": "component.accordion.icon-rotation",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-accordion-icon-rotation",
    "light": "180deg",
    "dark": "180deg",
    "alias": "motion.rotation.half"
  },
  {
    "path": "component.accordion.icon-duration",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-accordion-icon-duration",
    "light": "200ms",
    "dark": "200ms",
    "alias": "motion.semantic.spatial-duration"
  },
  {
    "path": "component.tabs.indicator-duration",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-tabs-indicator-duration",
    "light": "200ms",
    "dark": "200ms",
    "alias": "motion.semantic.spatial-duration"
  },
  {
    "path": "component.drawer.width",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-drawer-width",
    "light": "420px",
    "dark": "420px"
  },
  {
    "path": "component.drawer.enter-duration",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-drawer-enter-duration",
    "light": "200ms",
    "dark": "200ms",
    "alias": "motion.semantic.enter-duration"
  },
  {
    "path": "component.drawer.exit-duration",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-drawer-exit-duration",
    "light": "100ms",
    "dark": "100ms",
    "alias": "motion.semantic.exit-duration"
  },
  {
    "path": "component.drawer.enter-offset",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-drawer-enter-offset",
    "light": "100%",
    "dark": "100%"
  },
  {
    "path": "component.toast.width",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-toast-width",
    "light": "380px",
    "dark": "380px"
  },
  {
    "path": "component.toast.enter-duration",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-toast-enter-duration",
    "light": "200ms",
    "dark": "200ms",
    "alias": "motion.semantic.enter-duration"
  },
  {
    "path": "component.toast.exit-duration",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-toast-exit-duration",
    "light": "100ms",
    "dark": "100ms",
    "alias": "motion.semantic.exit-duration"
  },
  {
    "path": "component.toast.enter-offset",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-toast-enter-offset",
    "light": "16px",
    "dark": "16px",
    "alias": "motion.distance.md"
  },
  {
    "path": "component.toast.auto-dismiss",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-toast-auto-dismiss",
    "light": "6000ms",
    "dark": "6000ms",
    "description": "Default auto-dismiss delay. Pauses on hover and focus."
  },
  {
    "path": "component.progress.height",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-progress-height",
    "light": "8px",
    "dark": "8px"
  },
  {
    "path": "component.progress.duration",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-progress-duration",
    "light": "300ms",
    "dark": "300ms",
    "alias": "motion.duration.slow"
  },
  {
    "path": "component.command-palette.width",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-command-palette-width",
    "light": "640px",
    "dark": "640px"
  },
  {
    "path": "component.command-palette.enter-duration",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-command-palette-enter-duration",
    "light": "200ms",
    "dark": "200ms",
    "alias": "motion.semantic.enter-duration"
  },
  {
    "path": "component.command-palette.exit-duration",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-command-palette-exit-duration",
    "light": "100ms",
    "dark": "100ms",
    "alias": "motion.semantic.exit-duration"
  },
  {
    "path": "component.command-palette.item-stagger",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-command-palette-item-stagger",
    "light": "20ms",
    "dark": "20ms",
    "alias": "motion.stagger.tight"
  },
  {
    "path": "component.sidebar.width",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-sidebar-width",
    "light": "264px",
    "dark": "264px"
  },
  {
    "path": "component.sidebar.collapsed-width",
    "tier": "component",
    "type": "dimension",
    "cssVar": "--eds-component-sidebar-collapsed-width",
    "light": "64px",
    "dark": "64px"
  },
  {
    "path": "component.sidebar.duration",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-sidebar-duration",
    "light": "200ms",
    "dark": "200ms",
    "alias": "motion.semantic.spatial-duration"
  },
  {
    "path": "component.chart.draw-duration",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-chart-draw-duration",
    "light": "450ms",
    "dark": "450ms",
    "alias": "motion.semantic.chart-duration"
  },
  {
    "path": "component.chart.stagger",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-chart-stagger",
    "light": "40ms",
    "dark": "40ms",
    "alias": "motion.stagger.base"
  },
  {
    "path": "component.skeleton.shimmer-duration",
    "tier": "component",
    "type": "duration",
    "cssVar": "--eds-component-skeleton-shimmer-duration",
    "light": "1400ms",
    "dark": "1400ms"
  },
  {
    "path": "component.radio.mark-scale",
    "tier": "component",
    "type": "number",
    "cssVar": "--eds-component-radio-mark-scale",
    "light": "0.4",
    "dark": "0.4"
  },
  {
    "path": "type.display",
    "tier": "semantic",
    "type": "typography",
    "cssVar": "--eds-type-display",
    "light": "700 64px/1.2 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "dark": "700 64px/1.2 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "description": "Display XL"
  },
  {
    "path": "type.heading-4xl",
    "tier": "semantic",
    "type": "typography",
    "cssVar": "--eds-type-heading-4xl",
    "light": "700 34px/1.2 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "dark": "700 34px/1.2 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "description": "Heading 4xL"
  },
  {
    "path": "type.heading-3xl",
    "tier": "semantic",
    "type": "typography",
    "cssVar": "--eds-type-heading-3xl",
    "light": "700 28px/1.2 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "dark": "700 28px/1.2 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "description": "Heading 3xL"
  },
  {
    "path": "type.heading-2xl",
    "tier": "semantic",
    "type": "typography",
    "cssVar": "--eds-type-heading-2xl",
    "light": "700 22px/1.2 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "dark": "700 22px/1.2 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "description": "Heading 2xL"
  },
  {
    "path": "type.heading-xl",
    "tier": "semantic",
    "type": "typography",
    "cssVar": "--eds-type-heading-xl",
    "light": "700 18px/1.2 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "dark": "700 18px/1.2 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "description": "Heading xl"
  },
  {
    "path": "type.body-lg",
    "tier": "semantic",
    "type": "typography",
    "cssVar": "--eds-type-body-lg",
    "light": "400 16px/1.45 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "dark": "400 16px/1.45 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "description": "Body lg"
  },
  {
    "path": "type.body-md",
    "tier": "semantic",
    "type": "typography",
    "cssVar": "--eds-type-body-md",
    "light": "400 14px/1.45 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "dark": "400 14px/1.45 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "description": "Body md"
  },
  {
    "path": "type.body-sm",
    "tier": "semantic",
    "type": "typography",
    "cssVar": "--eds-type-body-sm",
    "light": "400 12px/1.45 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "dark": "400 12px/1.45 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "description": "Body sm"
  },
  {
    "path": "type.caption",
    "tier": "semantic",
    "type": "typography",
    "cssVar": "--eds-type-caption",
    "light": "400 11px/1.45 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "dark": "400 11px/1.45 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "description": "Caption"
  }
];

/** Light theme values grouped by path. */
export const tokens = {
  "color": {
    "neutral": {
      "0": "#ffffff",
      "100": "#f7f8fa",
      "200": "#f1f2f4",
      "300": "#e3e5e8",
      "400": "#cdd1d8",
      "500": "#9da4af",
      "600": "#6d7785",
      "700": "#4b5563",
      "800": "#303b49",
      "900": "#1d2836",
      "1000": "#111827"
    },
    "blue": {
      "0": "#ffffff",
      "100": "#e5f5fc",
      "200": "#b7e3fa",
      "300": "#8bd0f8",
      "400": "#5bb9f3",
      "500": "#2d9fec",
      "600": "#008fe8",
      "700": "#0076c7",
      "800": "#005fa3",
      "900": "#004b83",
      "1000": "#003968"
    },
    "green": {
      "0": "#ffffff",
      "100": "#ebfaef",
      "200": "#c5efd0",
      "300": "#a2e9b4",
      "400": "#7fda93",
      "500": "#54cb72",
      "600": "#31b956",
      "700": "#159641",
      "800": "#117638",
      "900": "#125a32",
      "1000": "#10472b"
    },
    "red": {
      "100": "#fcebec",
      "200": "#f7cdd0",
      "300": "#efa6ab",
      "400": "#e57a82",
      "500": "#d9525c",
      "600": "#c8333d",
      "700": "#a82a33",
      "800": "#90262c",
      "900": "#741f24",
      "1000": "#5a181c"
    },
    "yellow": {
      "100": "#fff9e6",
      "200": "#ffefb8",
      "300": "#fde182",
      "400": "#f7cd4a",
      "500": "#eab520",
      "600": "#d19a0c",
      "700": "#9a6f0b",
      "800": "#79520a",
      "900": "#5c3f0a",
      "1000": "#473109"
    },
    "purple": {
      "100": "#f8ecfb",
      "200": "#eed2f5",
      "300": "#dfb0ec",
      "400": "#cb86dd",
      "500": "#b35ccb",
      "600": "#9030a5",
      "700": "#7a2a8c",
      "800": "#632374",
      "900": "#4d1c5a",
      "1000": "#3a1544"
    },
    "semantic": {
      "text": "#111827",
      "muted": "#525d6a",
      "surface": "#ffffff",
      "subtle": "#f7f8fa",
      "border": "#858d98",
      "action": "#006fba",
      "action-hover": "#005b99",
      "action-pressed": "#004b83",
      "on-action": "#ffffff",
      "focus": "#0076c7",
      "info-bg": "#e5f5fc",
      "info-border": "#83bedf",
      "info-text": "#064c77",
      "positive-bg": "#ebfaef",
      "positive-border": "#89c89b",
      "positive-text": "#125a32",
      "negative-bg": "#fcebec",
      "negative-border": "#d9989c",
      "negative-text": "#90262c",
      "warning-bg": "#fff9e6",
      "warning-border": "#e2c66c",
      "warning-text": "#79520a",
      "purple-bg": "#eed2f5",
      "purple-text": "#632374",
      "purple-solid": "#9030a5",
      "green-solid": "#167b3c",
      "on-solid": "#ffffff",
      "surface-raised": "#ffffff",
      "surface-muted": "#f1f2f4",
      "surface-strong": "#e3e5e8",
      "hover": "#f1f2f4",
      "divider": "#e3e5e8",
      "outline": "#cdd1d8",
      "overlay": "rgb(17 24 39 / 0.5)",
      "negative-solid": "#b3262f",
      "negative-solid-hover": "#8f1f26",
      "on-negative": "#ffffff",
      "skeleton": "#e3e5e8",
      "skeleton-highlight": "#f1f2f4",
      "tooltip-bg": "#1d2836",
      "tooltip-text": "#ffffff",
      "selected-bg": "#e5f5fc",
      "blue-soft-bg": "#b7e3fa",
      "blue-soft-text": "#004b83",
      "green-soft-bg": "#c5efd0",
      "green-soft-text": "#125a32",
      "control-off": "#6d7785",
      "control-thumb": "#ffffff"
    }
  },
  "space": {
    "0": "0px",
    "1": "4px",
    "2": "8px",
    "3": "12px",
    "4": "16px",
    "5": "20px",
    "6": "24px",
    "7": "32px",
    "8": "40px",
    "9": "48px",
    "10": "64px"
  },
  "radius": {
    "sm": "2px",
    "md": "4px",
    "lg": "8px",
    "none": "0px",
    "full": "9999px"
  },
  "font": {
    "family": {
      "sans": "-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      "mono": "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    },
    "size": {
      "xs": "11px",
      "sm": "12px",
      "md": "14px",
      "lg": "16px",
      "xl": "18px",
      "2xl": "22px",
      "3xl": "28px",
      "4xl": "34px",
      "display": "64px"
    },
    "weight": {
      "regular": "400",
      "medium": "500",
      "semibold": "600",
      "bold": "700"
    },
    "line-height": {
      "tight": "1.2",
      "normal": "1.45",
      "relaxed": "1.6"
    }
  },
  "shadow": {
    "sm": "0px 1px 2px 0px rgb(17 24 39 / 0.12)",
    "md": "0px 2px 5px 0px rgb(17 24 39 / 0.12)",
    "lg": "0px 5px 16px 0px rgb(17 24 39 / 0.16)"
  },
  "opacity": {
    "disabled": "0.5",
    "hover": "0.08",
    "pressed": "0.16"
  },
  "breakpoint": {
    "sm": "480px",
    "md": "768px",
    "lg": "1024px",
    "xl": "1280px"
  },
  "motion": {
    "duration": {
      "instant": "50ms",
      "fast": "100ms",
      "base": "200ms",
      "slow": "300ms",
      "slower": "450ms",
      "slowest": "700ms"
    },
    "easing": {
      "standard": "cubic-bezier(0.2, 0, 0, 1)",
      "emphasized": "cubic-bezier(0.3, 0, 0, 1.2)",
      "decelerate": "cubic-bezier(0.05, 0.7, 0.1, 1)",
      "accelerate": "cubic-bezier(0.3, 0, 0.8, 0.15)",
      "linear": "cubic-bezier(0, 0, 1, 1)"
    },
    "spring": {
      "soft": {
        "stiffness": "170",
        "damping": "26",
        "mass": "1"
      },
      "default": {
        "stiffness": "300",
        "damping": "30",
        "mass": "1"
      },
      "snappy": {
        "stiffness": "500",
        "damping": "35",
        "mass": "1"
      },
      "bouncy": {
        "stiffness": "400",
        "damping": "18",
        "mass": "1"
      }
    },
    "delay": {
      "none": "0ms",
      "short": "100ms",
      "medium": "300ms",
      "long": "500ms"
    },
    "stagger": {
      "tight": "20ms",
      "base": "40ms",
      "loose": "80ms"
    },
    "distance": {
      "xs": "4px",
      "sm": "8px",
      "md": "16px",
      "lg": "24px"
    },
    "scale": {
      "press": "0.97",
      "hover": "1.02",
      "enter": "0.96",
      "exit": "0.98"
    },
    "opacity": {
      "hidden": "0",
      "dim": "0.4",
      "visible": "1"
    },
    "rotation": {
      "quarter": "90deg",
      "half": "180deg",
      "full": "360deg"
    },
    "semantic": {
      "state-duration": "100ms",
      "state-easing": "cubic-bezier(0.2, 0, 0, 1)",
      "enter-duration": "200ms",
      "enter-easing": "cubic-bezier(0.05, 0.7, 0.1, 1)",
      "exit-duration": "100ms",
      "exit-easing": "cubic-bezier(0.3, 0, 0.8, 0.15)",
      "expressive-duration": "300ms",
      "expressive-easing": "cubic-bezier(0.3, 0, 0, 1.2)",
      "overlay-offset": "8px",
      "overlay-scale": "0.96",
      "press-scale": "0.97",
      "list-stagger": "40ms",
      "spring-stiffness": "300",
      "spring-damping": "30",
      "spring-mass": "1",
      "chart-duration": "450ms",
      "tooltip-delay": "300ms",
      "spatial-duration": "200ms"
    }
  },
  "z": {
    "sticky": "100",
    "dropdown": "1000",
    "tooltip": "1100",
    "toast": "1300"
  },
  "size": {
    "target-min": "24px",
    "target-comfortable": "44px"
  },
  "component": {
    "button": {
      "height-sm": "28px",
      "height-md": "34px",
      "height-lg": "44px",
      "padding-x-sm": "8px",
      "padding-x-md": "12px",
      "padding-x-lg": "16px",
      "gap": "6px",
      "radius": "2px",
      "press-scale": "0.97"
    },
    "field": {
      "height": "36px",
      "padding-x": "10px",
      "radius": "2px",
      "gap": "5px"
    },
    "checkbox": {
      "size": "18px",
      "radius": "2px",
      "mark-scale": "0.5"
    },
    "switch": {
      "width": "38px",
      "height": "24px",
      "thumb-size": "18px",
      "thumb-duration": "200ms"
    },
    "avatar": {
      "size-sm": "24px",
      "size-md": "30px",
      "size-lg": "40px"
    },
    "message": {
      "padding": "14px",
      "radius": "2px"
    },
    "menu": {
      "width": "220px",
      "item-height": "32px",
      "enter-duration": "200ms",
      "exit-duration": "100ms",
      "enter-offset": "4px"
    },
    "modal": {
      "width": "620px",
      "radius": "2px",
      "enter-duration": "200ms",
      "exit-duration": "100ms",
      "enter-offset": "8px",
      "enter-scale": "0.96"
    },
    "tooltip": {
      "max-width": "280px",
      "radius": "4px",
      "delay": "300ms",
      "enter-duration": "100ms"
    },
    "card": {
      "padding": "16px",
      "radius": "4px",
      "hover-lift": "4px",
      "hover-duration": "100ms"
    },
    "table": {
      "cell-padding-x": "16px",
      "cell-padding-y": "12px",
      "row-duration": "100ms"
    },
    "popover": {
      "width": "320px",
      "enter-duration": "200ms",
      "exit-duration": "100ms",
      "enter-offset": "4px"
    },
    "accordion": {
      "duration": "200ms",
      "icon-rotation": "180deg",
      "icon-duration": "200ms"
    },
    "tabs": {
      "indicator-duration": "200ms"
    },
    "drawer": {
      "width": "420px",
      "enter-duration": "200ms",
      "exit-duration": "100ms",
      "enter-offset": "100%"
    },
    "toast": {
      "width": "380px",
      "enter-duration": "200ms",
      "exit-duration": "100ms",
      "enter-offset": "16px",
      "auto-dismiss": "6000ms"
    },
    "progress": {
      "height": "8px",
      "duration": "300ms"
    },
    "command-palette": {
      "width": "640px",
      "enter-duration": "200ms",
      "exit-duration": "100ms",
      "item-stagger": "20ms"
    },
    "sidebar": {
      "width": "264px",
      "collapsed-width": "64px",
      "duration": "200ms"
    },
    "chart": {
      "draw-duration": "450ms",
      "stagger": "40ms"
    },
    "skeleton": {
      "shimmer-duration": "1400ms"
    },
    "radio": {
      "mark-scale": "0.4"
    }
  },
  "type": {
    "display": "700 64px/1.2 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "heading-4xl": "700 34px/1.2 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "heading-3xl": "700 28px/1.2 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "heading-2xl": "700 22px/1.2 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "heading-xl": "700 18px/1.2 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "body-lg": "400 16px/1.45 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "body-md": "400 14px/1.45 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "body-sm": "400 12px/1.45 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "caption": "400 11px/1.45 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif"
  }
} as const;

/** Dark theme values grouped by path. */
export const darkTokens = {
  "color": {
    "neutral": {
      "0": "#ffffff",
      "100": "#f7f8fa",
      "200": "#f1f2f4",
      "300": "#e3e5e8",
      "400": "#cdd1d8",
      "500": "#9da4af",
      "600": "#6d7785",
      "700": "#4b5563",
      "800": "#303b49",
      "900": "#1d2836",
      "1000": "#111827"
    },
    "blue": {
      "0": "#ffffff",
      "100": "#e5f5fc",
      "200": "#b7e3fa",
      "300": "#8bd0f8",
      "400": "#5bb9f3",
      "500": "#2d9fec",
      "600": "#008fe8",
      "700": "#0076c7",
      "800": "#005fa3",
      "900": "#004b83",
      "1000": "#003968"
    },
    "green": {
      "0": "#ffffff",
      "100": "#ebfaef",
      "200": "#c5efd0",
      "300": "#a2e9b4",
      "400": "#7fda93",
      "500": "#54cb72",
      "600": "#31b956",
      "700": "#159641",
      "800": "#117638",
      "900": "#125a32",
      "1000": "#10472b"
    },
    "red": {
      "100": "#fcebec",
      "200": "#f7cdd0",
      "300": "#efa6ab",
      "400": "#e57a82",
      "500": "#d9525c",
      "600": "#c8333d",
      "700": "#a82a33",
      "800": "#90262c",
      "900": "#741f24",
      "1000": "#5a181c"
    },
    "yellow": {
      "100": "#fff9e6",
      "200": "#ffefb8",
      "300": "#fde182",
      "400": "#f7cd4a",
      "500": "#eab520",
      "600": "#d19a0c",
      "700": "#9a6f0b",
      "800": "#79520a",
      "900": "#5c3f0a",
      "1000": "#473109"
    },
    "purple": {
      "100": "#f8ecfb",
      "200": "#eed2f5",
      "300": "#dfb0ec",
      "400": "#cb86dd",
      "500": "#b35ccb",
      "600": "#9030a5",
      "700": "#7a2a8c",
      "800": "#632374",
      "900": "#4d1c5a",
      "1000": "#3a1544"
    },
    "semantic": {
      "text": "#f1f2f4",
      "muted": "#aab2bd",
      "surface": "#111827",
      "subtle": "#1d2836",
      "border": "#7c8695",
      "action": "#4fb1f2",
      "action-hover": "#6bbff6",
      "action-pressed": "#96d0f9",
      "on-action": "#111827",
      "focus": "#7cc6f7",
      "info-bg": "#0d2b3e",
      "info-border": "#2b78a3",
      "info-text": "#b4e0f9",
      "positive-bg": "#0f2e1d",
      "positive-border": "#2c8a50",
      "positive-text": "#b6ebc6",
      "negative-bg": "#3a1519",
      "negative-border": "#b2434c",
      "negative-text": "#f6bcc0",
      "warning-bg": "#32270a",
      "warning-border": "#a67c14",
      "warning-text": "#f6d98a",
      "purple-bg": "#3a1a45",
      "purple-text": "#ebc6f5",
      "purple-solid": "#9030a5",
      "green-solid": "#167b3c",
      "on-solid": "#ffffff",
      "surface-raised": "#1d2836",
      "surface-muted": "#1d2836",
      "surface-strong": "#303b49",
      "hover": "#303b49",
      "divider": "#303b49",
      "outline": "#4b5563",
      "overlay": "rgb(0 0 0 / 0.65)",
      "negative-solid": "#f08a92",
      "negative-solid-hover": "#f5a6ac",
      "on-negative": "#111827",
      "skeleton": "#303b49",
      "skeleton-highlight": "#4b5563",
      "tooltip-bg": "#f1f2f4",
      "tooltip-text": "#111827",
      "selected-bg": "#0d2b3e",
      "blue-soft-bg": "#0f3a57",
      "blue-soft-text": "#b7e3fa",
      "green-soft-bg": "#12402a",
      "green-soft-text": "#c5efd0",
      "control-off": "#9da4af",
      "control-thumb": "#111827"
    }
  },
  "space": {
    "0": "0px",
    "1": "4px",
    "2": "8px",
    "3": "12px",
    "4": "16px",
    "5": "20px",
    "6": "24px",
    "7": "32px",
    "8": "40px",
    "9": "48px",
    "10": "64px"
  },
  "radius": {
    "sm": "2px",
    "md": "4px",
    "lg": "8px",
    "none": "0px",
    "full": "9999px"
  },
  "font": {
    "family": {
      "sans": "-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      "mono": "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    },
    "size": {
      "xs": "11px",
      "sm": "12px",
      "md": "14px",
      "lg": "16px",
      "xl": "18px",
      "2xl": "22px",
      "3xl": "28px",
      "4xl": "34px",
      "display": "64px"
    },
    "weight": {
      "regular": "400",
      "medium": "500",
      "semibold": "600",
      "bold": "700"
    },
    "line-height": {
      "tight": "1.2",
      "normal": "1.45",
      "relaxed": "1.6"
    }
  },
  "shadow": {
    "sm": "0px 1px 2px 0px rgb(0 0 0 / 0.5)",
    "md": "0px 2px 5px 0px rgb(0 0 0 / 0.5)",
    "lg": "0px 5px 16px 0px rgb(0 0 0 / 0.6)"
  },
  "opacity": {
    "disabled": "0.5",
    "hover": "0.08",
    "pressed": "0.16"
  },
  "breakpoint": {
    "sm": "480px",
    "md": "768px",
    "lg": "1024px",
    "xl": "1280px"
  },
  "motion": {
    "duration": {
      "instant": "50ms",
      "fast": "100ms",
      "base": "200ms",
      "slow": "300ms",
      "slower": "450ms",
      "slowest": "700ms"
    },
    "easing": {
      "standard": "cubic-bezier(0.2, 0, 0, 1)",
      "emphasized": "cubic-bezier(0.3, 0, 0, 1.2)",
      "decelerate": "cubic-bezier(0.05, 0.7, 0.1, 1)",
      "accelerate": "cubic-bezier(0.3, 0, 0.8, 0.15)",
      "linear": "cubic-bezier(0, 0, 1, 1)"
    },
    "spring": {
      "soft": {
        "stiffness": "170",
        "damping": "26",
        "mass": "1"
      },
      "default": {
        "stiffness": "300",
        "damping": "30",
        "mass": "1"
      },
      "snappy": {
        "stiffness": "500",
        "damping": "35",
        "mass": "1"
      },
      "bouncy": {
        "stiffness": "400",
        "damping": "18",
        "mass": "1"
      }
    },
    "delay": {
      "none": "0ms",
      "short": "100ms",
      "medium": "300ms",
      "long": "500ms"
    },
    "stagger": {
      "tight": "20ms",
      "base": "40ms",
      "loose": "80ms"
    },
    "distance": {
      "xs": "4px",
      "sm": "8px",
      "md": "16px",
      "lg": "24px"
    },
    "scale": {
      "press": "0.97",
      "hover": "1.02",
      "enter": "0.96",
      "exit": "0.98"
    },
    "opacity": {
      "hidden": "0",
      "dim": "0.4",
      "visible": "1"
    },
    "rotation": {
      "quarter": "90deg",
      "half": "180deg",
      "full": "360deg"
    },
    "semantic": {
      "state-duration": "100ms",
      "state-easing": "cubic-bezier(0.2, 0, 0, 1)",
      "enter-duration": "200ms",
      "enter-easing": "cubic-bezier(0.05, 0.7, 0.1, 1)",
      "exit-duration": "100ms",
      "exit-easing": "cubic-bezier(0.3, 0, 0.8, 0.15)",
      "expressive-duration": "300ms",
      "expressive-easing": "cubic-bezier(0.3, 0, 0, 1.2)",
      "overlay-offset": "8px",
      "overlay-scale": "0.96",
      "press-scale": "0.97",
      "list-stagger": "40ms",
      "spring-stiffness": "300",
      "spring-damping": "30",
      "spring-mass": "1",
      "chart-duration": "450ms",
      "tooltip-delay": "300ms",
      "spatial-duration": "200ms"
    }
  },
  "z": {
    "sticky": "100",
    "dropdown": "1000",
    "tooltip": "1100",
    "toast": "1300"
  },
  "size": {
    "target-min": "24px",
    "target-comfortable": "44px"
  },
  "component": {
    "button": {
      "height-sm": "28px",
      "height-md": "34px",
      "height-lg": "44px",
      "padding-x-sm": "8px",
      "padding-x-md": "12px",
      "padding-x-lg": "16px",
      "gap": "6px",
      "radius": "2px",
      "press-scale": "0.97"
    },
    "field": {
      "height": "36px",
      "padding-x": "10px",
      "radius": "2px",
      "gap": "5px"
    },
    "checkbox": {
      "size": "18px",
      "radius": "2px",
      "mark-scale": "0.5"
    },
    "switch": {
      "width": "38px",
      "height": "24px",
      "thumb-size": "18px",
      "thumb-duration": "200ms"
    },
    "avatar": {
      "size-sm": "24px",
      "size-md": "30px",
      "size-lg": "40px"
    },
    "message": {
      "padding": "14px",
      "radius": "2px"
    },
    "menu": {
      "width": "220px",
      "item-height": "32px",
      "enter-duration": "200ms",
      "exit-duration": "100ms",
      "enter-offset": "4px"
    },
    "modal": {
      "width": "620px",
      "radius": "2px",
      "enter-duration": "200ms",
      "exit-duration": "100ms",
      "enter-offset": "8px",
      "enter-scale": "0.96"
    },
    "tooltip": {
      "max-width": "280px",
      "radius": "4px",
      "delay": "300ms",
      "enter-duration": "100ms"
    },
    "card": {
      "padding": "16px",
      "radius": "4px",
      "hover-lift": "4px",
      "hover-duration": "100ms"
    },
    "table": {
      "cell-padding-x": "16px",
      "cell-padding-y": "12px",
      "row-duration": "100ms"
    },
    "popover": {
      "width": "320px",
      "enter-duration": "200ms",
      "exit-duration": "100ms",
      "enter-offset": "4px"
    },
    "accordion": {
      "duration": "200ms",
      "icon-rotation": "180deg",
      "icon-duration": "200ms"
    },
    "tabs": {
      "indicator-duration": "200ms"
    },
    "drawer": {
      "width": "420px",
      "enter-duration": "200ms",
      "exit-duration": "100ms",
      "enter-offset": "100%"
    },
    "toast": {
      "width": "380px",
      "enter-duration": "200ms",
      "exit-duration": "100ms",
      "enter-offset": "16px",
      "auto-dismiss": "6000ms"
    },
    "progress": {
      "height": "8px",
      "duration": "300ms"
    },
    "command-palette": {
      "width": "640px",
      "enter-duration": "200ms",
      "exit-duration": "100ms",
      "item-stagger": "20ms"
    },
    "sidebar": {
      "width": "264px",
      "collapsed-width": "64px",
      "duration": "200ms"
    },
    "chart": {
      "draw-duration": "450ms",
      "stagger": "40ms"
    },
    "skeleton": {
      "shimmer-duration": "1400ms"
    },
    "radio": {
      "mark-scale": "0.4"
    }
  },
  "type": {
    "display": "700 64px/1.2 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "heading-4xl": "700 34px/1.2 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "heading-3xl": "700 28px/1.2 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "heading-2xl": "700 22px/1.2 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "heading-xl": "700 18px/1.2 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "body-lg": "400 16px/1.45 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "body-md": "400 14px/1.45 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "body-sm": "400 12px/1.45 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
    "caption": "400 11px/1.45 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif"
  }
} as const;

export const brandList: readonly { readonly id: string; readonly label: string }[] = [
  {
    "id": "enterprise",
    "label": "Enterprise (default)"
  },
  {
    "id": "ocean",
    "label": "Ocean"
  },
  {
    "id": "violet",
    "label": "Violet"
  },
  {
    "id": "ember",
    "label": "Ember"
  }
];

export type TokenPath = "color.neutral.0" | "color.neutral.100" | "color.neutral.200" | "color.neutral.300" | "color.neutral.400" | "color.neutral.500" | "color.neutral.600" | "color.neutral.700" | "color.neutral.800" | "color.neutral.900" | "color.neutral.1000" | "color.blue.0" | "color.blue.100" | "color.blue.200" | "color.blue.300" | "color.blue.400" | "color.blue.500" | "color.blue.600" | "color.blue.700" | "color.blue.800" | "color.blue.900" | "color.blue.1000" | "color.green.0" | "color.green.100" | "color.green.200" | "color.green.300" | "color.green.400" | "color.green.500" | "color.green.600" | "color.green.700" | "color.green.800" | "color.green.900" | "color.green.1000" | "color.red.100" | "color.red.200" | "color.red.300" | "color.red.400" | "color.red.500" | "color.red.600" | "color.red.700" | "color.red.800" | "color.red.900" | "color.red.1000" | "color.yellow.100" | "color.yellow.200" | "color.yellow.300" | "color.yellow.400" | "color.yellow.500" | "color.yellow.600" | "color.yellow.700" | "color.yellow.800" | "color.yellow.900" | "color.yellow.1000" | "color.purple.100" | "color.purple.200" | "color.purple.300" | "color.purple.400" | "color.purple.500" | "color.purple.600" | "color.purple.700" | "color.purple.800" | "color.purple.900" | "color.purple.1000" | "color.semantic.text" | "color.semantic.muted" | "color.semantic.surface" | "color.semantic.subtle" | "color.semantic.border" | "color.semantic.action" | "color.semantic.action-hover" | "color.semantic.action-pressed" | "color.semantic.on-action" | "color.semantic.focus" | "color.semantic.info-bg" | "color.semantic.info-border" | "color.semantic.info-text" | "color.semantic.positive-bg" | "color.semantic.positive-border" | "color.semantic.positive-text" | "color.semantic.negative-bg" | "color.semantic.negative-border" | "color.semantic.negative-text" | "color.semantic.warning-bg" | "color.semantic.warning-border" | "color.semantic.warning-text" | "color.semantic.purple-bg" | "color.semantic.purple-text" | "color.semantic.purple-solid" | "color.semantic.green-solid" | "color.semantic.on-solid" | "color.semantic.surface-raised" | "color.semantic.surface-muted" | "color.semantic.surface-strong" | "color.semantic.hover" | "color.semantic.divider" | "color.semantic.outline" | "color.semantic.overlay" | "color.semantic.negative-solid" | "color.semantic.negative-solid-hover" | "color.semantic.on-negative" | "color.semantic.skeleton" | "color.semantic.skeleton-highlight" | "color.semantic.tooltip-bg" | "color.semantic.tooltip-text" | "color.semantic.selected-bg" | "color.semantic.blue-soft-bg" | "color.semantic.blue-soft-text" | "color.semantic.green-soft-bg" | "color.semantic.green-soft-text" | "color.semantic.control-off" | "color.semantic.control-thumb" | "space.0" | "space.1" | "space.2" | "space.3" | "space.4" | "space.5" | "space.6" | "space.7" | "space.8" | "space.9" | "space.10" | "radius.sm" | "radius.md" | "radius.lg" | "radius.none" | "radius.full" | "font.family.sans" | "font.family.mono" | "font.size.xs" | "font.size.sm" | "font.size.md" | "font.size.lg" | "font.size.xl" | "font.size.2xl" | "font.size.3xl" | "font.size.4xl" | "font.size.display" | "font.weight.regular" | "font.weight.medium" | "font.weight.semibold" | "font.weight.bold" | "font.line-height.tight" | "font.line-height.normal" | "font.line-height.relaxed" | "shadow.sm" | "shadow.md" | "shadow.lg" | "opacity.disabled" | "opacity.hover" | "opacity.pressed" | "breakpoint.sm" | "breakpoint.md" | "breakpoint.lg" | "breakpoint.xl" | "motion.duration.instant" | "motion.duration.fast" | "motion.duration.base" | "motion.duration.slow" | "motion.duration.slower" | "motion.duration.slowest" | "motion.easing.standard" | "motion.easing.emphasized" | "motion.easing.decelerate" | "motion.easing.accelerate" | "motion.easing.linear" | "motion.spring.soft.stiffness" | "motion.spring.soft.damping" | "motion.spring.soft.mass" | "motion.spring.default.stiffness" | "motion.spring.default.damping" | "motion.spring.default.mass" | "motion.spring.snappy.stiffness" | "motion.spring.snappy.damping" | "motion.spring.snappy.mass" | "motion.spring.bouncy.stiffness" | "motion.spring.bouncy.damping" | "motion.spring.bouncy.mass" | "motion.delay.none" | "motion.delay.short" | "motion.delay.medium" | "motion.delay.long" | "motion.stagger.tight" | "motion.stagger.base" | "motion.stagger.loose" | "motion.distance.xs" | "motion.distance.sm" | "motion.distance.md" | "motion.distance.lg" | "motion.scale.press" | "motion.scale.hover" | "motion.scale.enter" | "motion.scale.exit" | "motion.opacity.hidden" | "motion.opacity.dim" | "motion.opacity.visible" | "motion.rotation.quarter" | "motion.rotation.half" | "motion.rotation.full" | "motion.semantic.state-duration" | "motion.semantic.state-easing" | "motion.semantic.enter-duration" | "motion.semantic.enter-easing" | "motion.semantic.exit-duration" | "motion.semantic.exit-easing" | "motion.semantic.expressive-duration" | "motion.semantic.expressive-easing" | "motion.semantic.overlay-offset" | "motion.semantic.overlay-scale" | "motion.semantic.press-scale" | "motion.semantic.list-stagger" | "motion.semantic.spring-stiffness" | "motion.semantic.spring-damping" | "motion.semantic.spring-mass" | "motion.semantic.chart-duration" | "motion.semantic.tooltip-delay" | "motion.semantic.spatial-duration" | "z.sticky" | "z.dropdown" | "z.tooltip" | "z.toast" | "size.target-min" | "size.target-comfortable" | "component.button.height-sm" | "component.button.height-md" | "component.button.height-lg" | "component.button.padding-x-sm" | "component.button.padding-x-md" | "component.button.padding-x-lg" | "component.button.gap" | "component.button.radius" | "component.button.press-scale" | "component.field.height" | "component.field.padding-x" | "component.field.radius" | "component.field.gap" | "component.checkbox.size" | "component.checkbox.radius" | "component.checkbox.mark-scale" | "component.switch.width" | "component.switch.height" | "component.switch.thumb-size" | "component.switch.thumb-duration" | "component.avatar.size-sm" | "component.avatar.size-md" | "component.avatar.size-lg" | "component.message.padding" | "component.message.radius" | "component.menu.width" | "component.menu.item-height" | "component.menu.enter-duration" | "component.menu.exit-duration" | "component.menu.enter-offset" | "component.modal.width" | "component.modal.radius" | "component.modal.enter-duration" | "component.modal.exit-duration" | "component.modal.enter-offset" | "component.modal.enter-scale" | "component.tooltip.max-width" | "component.tooltip.radius" | "component.tooltip.delay" | "component.tooltip.enter-duration" | "component.card.padding" | "component.card.radius" | "component.card.hover-lift" | "component.card.hover-duration" | "component.table.cell-padding-x" | "component.table.cell-padding-y" | "component.table.row-duration" | "component.popover.width" | "component.popover.enter-duration" | "component.popover.exit-duration" | "component.popover.enter-offset" | "component.accordion.duration" | "component.accordion.icon-rotation" | "component.accordion.icon-duration" | "component.tabs.indicator-duration" | "component.drawer.width" | "component.drawer.enter-duration" | "component.drawer.exit-duration" | "component.drawer.enter-offset" | "component.toast.width" | "component.toast.enter-duration" | "component.toast.exit-duration" | "component.toast.enter-offset" | "component.toast.auto-dismiss" | "component.progress.height" | "component.progress.duration" | "component.command-palette.width" | "component.command-palette.enter-duration" | "component.command-palette.exit-duration" | "component.command-palette.item-stagger" | "component.sidebar.width" | "component.sidebar.collapsed-width" | "component.sidebar.duration" | "component.chart.draw-duration" | "component.chart.stagger" | "component.skeleton.shimmer-duration" | "component.radio.mark-scale" | "type.display" | "type.heading-4xl" | "type.heading-3xl" | "type.heading-2xl" | "type.heading-xl" | "type.body-lg" | "type.body-md" | "type.body-sm" | "type.caption";

/** Look up the CSS custom property for a token path, e.g. `var(${cssVar('color.semantic.action')})`. */
export const cssVar = (path: TokenPath): string => '--eds-' + path.replaceAll('.', '-');
