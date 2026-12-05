import type { HTMLAttributes } from 'react';
import { cx } from '../internal/utils.js';
import type { Tone } from './Message.js';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone | 'purple';
  variant?: 'soft' | 'solid' | 'outline';
  size?: 'sm' | 'md';
}

/** Small status or count pill. Always include meaningful text; colour alone is not enough. */
export function Badge({ tone = 'neutral', variant = 'soft', size = 'md', className, ...rest }: BadgeProps) {
  return <span {...rest} className={cx('eds-badge', `eds-badge--${tone}`, `eds-badge--${variant}`, `eds-badge--${size}`, className)} />;
}
