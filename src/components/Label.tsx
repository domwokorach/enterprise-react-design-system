import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../internal/utils.js';

export type LabelTone = 'blue' | 'green' | 'purple';

export interface LabelProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  /** Trailing count, e.g. the number of items. */
  count?: number;
  tone?: LabelTone;
  appearance?: 'solid' | 'soft';
  /** `hollow` renders a ring instead of a filled dot. */
  dot?: 'filled' | 'hollow';
}

/** Compact tag with a status dot, as in the reference "Labels" column. Not a form `<label>`. */
export function Label({ children, count, tone = 'blue', appearance = 'solid', dot = 'filled', className, ...rest }: LabelProps) {
  return (
    <span {...rest} className={cx('eds-label', `eds-label--${tone}-${appearance}`, className)}>
      <span className={cx('eds-label-dot', dot === 'hollow' && 'eds-label-dot--hollow')} aria-hidden="true" />
      {children}
      {count !== undefined && <span className="eds-label-count">{count}</span>}
    </span>
  );
}
