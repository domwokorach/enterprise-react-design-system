import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cx } from '@/utils/cx';
import { Icon, type IconName } from '@/icons/Icon';
import { Spinner } from '@/components/feedback/Spinner';

export type ButtonVariant = 'primary' | 'secondary' | 'subtle' | 'danger' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual emphasis. Use one `primary` button per view. */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Icon shown before the label. */
  icon?: IconName;
  /** Icon shown after the label. */
  iconEnd?: IconName;
  /** Shows a spinner, sets `aria-busy` and ignores clicks. */
  loading?: boolean;
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'secondary', size = 'md', icon, iconEnd, loading = false, fullWidth = false, className, children, type = 'button', disabled, onClick, ...rest },
  ref,
) {
  return (
    <button
      {...rest}
      ref={ref}
      type={type}
      disabled={disabled}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      onClick={loading ? undefined : onClick}
      className={cx('eds-button', `eds-button--${variant}`, `eds-button--${size}`, fullWidth && 'eds-button--full', loading && 'eds-button--loading', className)}
    >
      {loading ? <Spinner size="sm" label="Loading" /> : icon && <Icon name={icon} />}
      {children}
      {iconEnd && !loading && <Icon name={iconEnd} />}
    </button>
  );
});

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label'> {
  icon: IconName;
  /** Required accessible name; also used as the native tooltip. */
  label: string;
  variant?: 'secondary' | 'subtle' | 'ghost' | 'primary';
  size?: ButtonSize;
}

/** Square icon-only button. `label` is mandatory because there is no visible text. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton({ icon, label, variant = 'ghost', size = 'md', className, type = 'button', ...rest }, ref) {
  return (
    <button {...rest} ref={ref} type={type} aria-label={label} title={label} className={cx('eds-button', 'eds-button--icon', `eds-button--${variant}`, `eds-button--${size}`, className)}>
      <Icon name={icon} />
    </button>
  );
});
