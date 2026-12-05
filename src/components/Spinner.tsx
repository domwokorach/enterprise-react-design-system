import type { HTMLAttributes } from 'react';
import { cx } from '../internal/utils.js';

export interface SpinnerProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  size?: 'sm' | 'md' | 'lg';
  /** Accessible status text announced to screen readers. */
  label?: string;
}

/** Indeterminate progress indicator. Rotation is replaced by a pulse under `prefers-reduced-motion`. */
export function Spinner({ size = 'md', label = 'Loading', className, ...rest }: SpinnerProps) {
  return (
    <span {...rest} role="status" className={cx('eds-spinner', `eds-spinner--${size}`, className)}>
      <span className="eds-spinner-ring" aria-hidden="true" />
      <span className="eds-sr-only">{label}</span>
    </span>
  );
}
