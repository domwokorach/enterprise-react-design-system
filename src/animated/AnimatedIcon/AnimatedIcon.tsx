import { cx } from '@/utils/cx';
import { Icon, type IconName, type IconProps } from '@/icons/Icon';
import { iconSizes } from '@/icons/Icon.types';

export interface AnimatedIconProps extends Omit<IconProps, 'name'> {
  name: IconName;
  /** Whether the icon is in its active state. */
  active: boolean;
  /** Icon shown when active (for example `menu` → `close`). Omit to rotate `name` by 180° instead. */
  activeName?: IconName;
}

/**
 * Icon that changes with state. With `activeName` the two glyphs cross-fade and turn; without it the icon rotates.
 * CSS only. Under reduced motion the end state is applied instantly, so the state is always visible.
 */
export function AnimatedIcon({ name, activeName, active, className, size = 16, label, ...rest }: AnimatedIconProps) {
  const px = typeof size === 'number' ? size : iconSizes[size];
  if (!activeName) return <Icon {...rest} name={name} size={size} label={label} className={cx('eds-animated-icon', className)} data-active={active || undefined} />;
  return (
    <span className={cx('eds-animated-icon-swap', className)} data-active={active || undefined} style={{ width: px, height: px }}>
      <Icon {...rest} name={name} size={size} label={active ? undefined : label} className="eds-animated-icon-from" />
      <Icon {...rest} name={activeName} size={size} label={active ? label : undefined} className="eds-animated-icon-to" />
    </span>
  );
}
