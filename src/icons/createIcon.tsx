import { IconBase } from './IconBase.js';
import type { NamedIconProps } from './Icon.types.js';

/** Builds a standalone icon component bound to one glyph, so importing it does not pull in the whole set. */
export function createIcon(name: string, d: string) {
  function NamedIcon(props: NamedIconProps) {
    return <IconBase d={d} {...props} />;
  }
  NamedIcon.displayName = `${name}Icon`;
  return NamedIcon;
}
