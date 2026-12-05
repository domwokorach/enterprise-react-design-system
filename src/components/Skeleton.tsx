import type { CSSProperties, HTMLAttributes } from 'react';
import { cx } from '../internal/utils.js';

export interface SkeletonProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  variant?: 'text' | 'rect' | 'circle';
  width?: number | string;
  height?: number | string;
  /** Number of text lines (variant="text"). The last line is shorter. */
  lines?: number;
}

/**
 * Placeholder for content that is loading. Purely decorative (hidden from assistive technology):
 * announce loading state with a Spinner or `aria-busy` on the region being loaded.
 */
export function Skeleton({ variant = 'text', width, height, lines = 1, className, style, ...rest }: SkeletonProps) {
  const dims: CSSProperties = { ...style, ...(width !== undefined && { width }), ...(height !== undefined && { height }) };
  if (variant === 'text' && lines > 1) {
    return (
      <span {...rest} aria-hidden="true" className={cx('eds-skeleton-lines', className)} style={style}>
        {Array.from({ length: lines }, (_, i) => (
          <span key={i} className="eds-skeleton eds-skeleton--text" style={i === lines - 1 ? { width: '60%' } : undefined} />
        ))}
      </span>
    );
  }
  return <span {...rest} aria-hidden="true" className={cx('eds-skeleton', `eds-skeleton--${variant}`, className)} style={dims} />;
}
