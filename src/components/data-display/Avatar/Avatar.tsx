import { useState, type HTMLAttributes } from 'react';
import { cx } from '@/utils/cx';
import { Icon, type IconName } from '@/icons/Icon';

export interface AvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Accessible name of the person or object. Required. */
  name: string;
  /** Visible initials; derived from `name` when omitted. */
  initials?: string;
  icon?: IconName;
  /** Image URL. Falls back to initials if it fails to load. */
  src?: string;
  tone?: 'neutral' | 'blue' | 'pale';
  size?: 'sm' | 'md' | 'lg';
}

export function Avatar({ name, initials, icon, src, tone = 'neutral', size = 'md', className, ...rest }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const text =
    initials ??
    name
      .split(/\s+/)
      .slice(0, 2)
      .map((n) => n.charAt(0))
      .join('')
      .toUpperCase();
  return (
    <span {...rest} role="img" aria-label={name} className={cx('eds-avatar', `eds-avatar--${tone}`, `eds-avatar--${size}`, className)}>
      {src && !failed ? <img src={src} alt="" onError={() => setFailed(true)} /> : icon ? <Icon name={icon} size={size === 'lg' ? 20 : 16} /> : <span aria-hidden="true">{text}</span>}
    </span>
  );
}
