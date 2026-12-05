import type { HTMLAttributes } from 'react';
import { cx } from '../internal/utils.js';

export type TypographyVariant = 'display' | 'heading-4xl' | 'heading-3xl' | 'heading-2xl' | 'heading-xl' | 'body-lg' | 'body-md' | 'body-sm' | 'caption';
export type TypographyTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'label' | 'strong' | 'small';

const defaultTag: Record<TypographyVariant, TypographyTag> = {
  display: 'h1',
  'heading-4xl': 'h2',
  'heading-3xl': 'h3',
  'heading-2xl': 'h4',
  'heading-xl': 'h5',
  'body-lg': 'p',
  'body-md': 'p',
  'body-sm': 'p',
  caption: 'span',
};

export interface TypographyProps extends HTMLAttributes<HTMLElement> {
  /** Type style from the `type.*` tokens. */
  variant?: TypographyVariant;
  /** Element to render. Defaults to a sensible tag, but choose the heading level from document structure, not appearance. */
  as?: TypographyTag;
  tone?: 'default' | 'muted' | 'positive' | 'negative' | 'warning' | 'info';
  /** Truncate to a single line with an ellipsis. */
  truncate?: boolean;
}

export function Typography({ variant = 'body-md', as, tone = 'default', truncate = false, className, ...rest }: TypographyProps) {
  const Tag = (as ?? defaultTag[variant]) as 'p';
  return <Tag {...rest} className={cx('eds-type', `eds-type--${variant}`, tone !== 'default' && `eds-type--${tone}`, truncate && 'eds-type--truncate', className)} />;
}
