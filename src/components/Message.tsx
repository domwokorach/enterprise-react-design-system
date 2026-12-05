import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../internal/utils.js';
import { Icon, type IconName } from './Icon.js';

export type Tone = 'neutral' | 'info' | 'positive' | 'negative' | 'warning';

export const toneIcons: Record<Tone, IconName> = { neutral: 'message', info: 'info', positive: 'thumb', negative: 'warning', warning: 'alert-circle' };

export interface MessageProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  tone?: Tone;
  heading: ReactNode;
  children: ReactNode;
  /** Announce to assistive technology (`alert` for negative, `status` otherwise). Use only for messages that appear in response to user action. */
  announce?: boolean;
}

/** Inline contextual message with a heading, icon and body. */
export function Message({ tone = 'neutral', heading, children, announce = false, className, ...rest }: MessageProps) {
  return (
    <div {...rest} className={cx('eds-message', `eds-message--${tone}`, className)} role={announce ? (tone === 'negative' ? 'alert' : 'status') : undefined}>
      <Icon name={toneIcons[tone]} />
      <div>
        <strong className="eds-message-heading">{heading}</strong>
        <div className="eds-message-body">{children}</div>
      </div>
    </div>
  );
}
