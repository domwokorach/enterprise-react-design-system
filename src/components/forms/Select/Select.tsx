import { forwardRef, type SelectHTMLAttributes } from 'react';
import { cx } from '@/utils/cx';
import { useFieldIds } from '@/hooks/useFieldIds';
import { Icon } from '@/icons/Icon';
import { Field, type FieldChromeProps } from '@/components/forms/TextField';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends FieldChromeProps, Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size' | 'children'> {
  options: SelectOption[];
  /** Adds a disabled, empty first option that prompts the user to choose. */
  placeholder?: string;
  size?: 'sm' | 'md' | 'lg';
}

/** Styled native `<select>`: full platform keyboard, mobile and assistive technology support. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, helperText, error, hideLabel, id, required, className, options, placeholder, size = 'md', 'aria-describedby': describedBy, defaultValue, value, ...rest },
  ref,
) {
  const ids = useFieldIds(id, { helperText, error, 'aria-describedby': describedBy });
  const initial = value === undefined ? (defaultValue ?? (placeholder ? '' : undefined)) : undefined;
  return (
    <Field {...ids} label={label} helperText={helperText} error={error} hideLabel={hideLabel} required={required} className={className}>
      <span className="eds-select-wrap">
        <select
          {...rest}
          id={ids.fieldId}
          ref={ref}
          required={required}
          {...(value !== undefined ? { value } : { defaultValue: initial })}
          className={cx('eds-control', 'eds-select', `eds-control--${size}`)}
          aria-invalid={error ? true : rest['aria-invalid']}
          aria-describedby={ids.describedby}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((o) => (
            <option key={o.value} value={o.value} disabled={o.disabled}>
              {o.label}
            </option>
          ))}
        </select>
        <Icon name="chevron-down" className="eds-select-icon" />
      </span>
    </Field>
  );
});
