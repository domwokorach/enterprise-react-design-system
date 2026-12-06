import { cx } from '@/utils/cx';
import { iconSizes, type IconProps } from './Icon.types.js';

/** Renders one path. Shared by `Icon` and the generated icon components so both behave identically. */
export function IconBase({ d, size = 16, tone = 'inherit', label, className, ...rest }: Omit<IconProps, 'name'> & { d: string }) {
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true as const, focusable: false as const };
  const px = typeof size === 'number' ? size : iconSizes[size];
  return (
    <svg
      {...rest}
      {...a11y}
      className={cx('eds-icon', tone !== 'inherit' && `eds-icon--${tone}`, className)}
      width={px}
      height={px}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}
