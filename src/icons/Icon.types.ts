import type { SVGAttributes } from 'react';
import type { glyphPaths } from './glyphs.generated.js';

export type IconName = keyof typeof glyphPaths;

/** Named sizes in pixels. Pass a number for anything else. */
export const iconSizes = { sm: 16, md: 20, lg: 24, xl: 32 } as const;
export type IconSizeName = keyof typeof iconSizes;

/** Semantic colour. `inherit` (the default) uses `currentColor`. */
export type IconTone = 'inherit' | 'text' | 'muted' | 'subtle' | 'action' | 'info' | 'positive' | 'negative' | 'warning';

export interface IconProps extends Omit<SVGAttributes<SVGSVGElement>, 'name' | 'children'> {
  name: IconName;
  /** Pixel size (width and height) or a named size. Default 16. */
  size?: number | IconSizeName;
  /** Semantic colour from the design tokens. Default `inherit`. */
  tone?: IconTone;
  /** Accessible name. Omit for decorative icons, which are hidden from assistive technology. */
  label?: string;
}

/** Props of a generated icon component (`SearchIcon`): everything except `name`. */
export type NamedIconProps = Omit<IconProps, 'name'>;
