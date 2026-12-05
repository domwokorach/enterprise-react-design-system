import { create } from 'storybook/theming';

/** Shared by the manager (sidebar chrome). Paths are relative to the Storybook root; static files come from apps/showcase/public. */
export const BRAND_TITLE = 'Enterprise Design System';
export const BRAND_URL = 'https://github.com/domwokorach/enterprise-react-design-system';

const base = {
  brandTitle: BRAND_TITLE,
  brandUrl: BRAND_URL,
  brandTarget: '_blank',
  fontBase: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  appBorderRadius: 6,
} as const;

export const lightTheme = create({
  ...base,
  base: 'light',
  brandImage: 'brand/logo-light.png',
  colorPrimary: '#0078D4',
  colorSecondary: '#0078D4',
});

export const darkTheme = create({
  ...base,
  base: 'dark',
  brandImage: 'brand/logo-dark.png',
  colorPrimary: '#4DA3FF',
  colorSecondary: '#4DA3FF',
});
