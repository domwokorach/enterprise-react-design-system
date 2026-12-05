import { IconBase } from './IconBase.js';
import { glyphPaths } from './glyphs.generated.js';
import type { IconName, IconProps } from './Icon.types.js';

export type { IconName, IconProps } from './Icon.types.js';

export const iconNames = Object.keys(glyphPaths) as IconName[];

/** 24px line icon that inherits `currentColor`. Decorative unless `label` is set. For tree-shaking, import a named icon such as `SearchIcon`. */
export function Icon({ name, ...rest }: IconProps) {
  return <IconBase d={glyphPaths[name]} {...rest} />;
}
