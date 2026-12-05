/** `auto` follows the active colour theme (`data-theme` or `prefers-color-scheme`); `light` and `dark` pin one variant. */
export type BrandLogoTheme = 'auto' | 'light' | 'dark';

export type BrandLogoSize = 'sm' | 'md' | 'lg';

export interface BrandLogoProps {
  /** Which artwork to show. `light` is the artwork for light surfaces, `dark` the one for dark surfaces. Default `auto`. */
  theme?: BrandLogoTheme;
  /** Height of the logo, from the spacing tokens: `sm` 24px, `md` 40px, `lg` 48px. Default `md`. */
  size?: BrandLogoSize;
  /** Show only the geometric symbol (for a collapsed sidebar). The accessible name does not change. */
  collapsed?: boolean;
  className?: string;
  /** Where the logo links to. Default `#/`, the showcase homepage. Pass `/` for path-based routing. */
  href?: string;
  /** Called on click, before navigation. Call `event.preventDefault()` to navigate with a client-side router instead. */
  onNavigate?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  /** Accessible name of the link. Default `Enterprise Design System home`. */
  label?: string;
  /** Folder that holds the brand files. Default: the app's Vite `BASE_URL` followed by `brand/`. */
  assetBase?: string;
}
