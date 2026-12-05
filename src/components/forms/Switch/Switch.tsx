import { forwardRef, useId, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from '@/utils/cx';
import { useControllableState } from '@/hooks/useControllableState';

export interface SwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'role' | 'children'> {
  /** Visible label; also the accessible name. */
  label: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  /** Hide the label visually (it remains the accessible name). */
  hideLabel?: boolean;
  labelPosition?: 'start' | 'end';
  /** Stretch to the container width with the label and switch at opposite edges. */
  fullWidth?: boolean;
}

/** On/off setting that takes effect immediately. Native button with `role="switch"`: Space and Enter toggle. */
export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  { label, checked, defaultChecked = false, onChange, hideLabel = false, labelPosition = 'end', fullWidth = false, id, className, disabled, onClick, ...rest },
  ref,
) {
  const generated = useId();
  const switchId = id ?? generated;
  const [on, setOn] = useControllableState(checked, defaultChecked, onChange);
  return (
    <span className={cx('eds-switch-field', fullWidth && 'eds-switch-field--full', labelPosition === 'start' && 'eds-switch-field--reverse', className)}>
      <button
        {...rest}
        ref={ref}
        id={switchId}
        type="button"
        role="switch"
        aria-checked={on}
        disabled={disabled}
        className="eds-switch"
        onClick={(e) => {
          onClick?.(e);
          if (!e.defaultPrevented) setOn(!on);
        }}
      >
        <span className="eds-switch-thumb" aria-hidden="true" />
      </button>
      <label htmlFor={switchId} className={cx('eds-switch-label', hideLabel && 'eds-sr-only', disabled && 'eds-switch-label--disabled')}>
        {label}
      </label>
    </span>
  );
});
