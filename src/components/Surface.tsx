import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../internal/utils.js';

export interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  /** Muted background. */
  subtle?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  elevation?: 'flat' | 'raised' | 'overlay';
}

/** Bordered container. The base for Card, Modal and Menu chrome. */
export const Surface = forwardRef<HTMLDivElement, SurfaceProps>(function Surface({ subtle = false, padding = 'md', elevation = 'flat', className, ...rest }, ref) {
  return <div {...rest} ref={ref} className={cx('eds-surface', subtle && 'eds-surface--subtle', `eds-surface--pad-${padding}`, elevation !== 'flat' && `eds-surface--${elevation}`, className)} />;
});
