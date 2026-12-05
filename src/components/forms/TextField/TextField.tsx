import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '@/utils/cx';
import { useFieldIds } from '@/hooks/useFieldIds';
import { Icon } from '@/icons/Icon';

export interface FieldChromeProps {
  label: string;
  helperText?: string;
  /** Error message. Presence marks the control invalid (`aria-invalid`) and is announced politely. */
  error?: string;
  /** Visually hide the label (it stays available to assistive technology). */
  hideLabel?: boolean;
}

interface FieldProps extends FieldChromeProps {
  fieldId: string;
  helpId: string;
  errorId: string;
  required?: boolean | undefined;
  className?: string | undefined;
  children: ReactNode;
}

/** Shared label / control / helper / error layout used by TextField, TextArea and Select. */
export function Field({ label, helperText, error, hideLabel, fieldId, helpId, errorId, required, className, children }: FieldProps) {
  return (
    <div className={cx('eds-field', error && 'eds-field--error', className)}>
      <label htmlFor={fieldId} className={cx('eds-field-label', hideLabel && 'eds-sr-only')}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children}
      {helperText && (
        <span id={helpId} className="eds-field-help">
          {helperText}
        </span>
      )}
      <div aria-live="polite" className="eds-field-error-region">
        {error && (
          <span id={errorId} className="eds-field-error">
            <Icon name="alert-circle" size={14} />
            <span>
              <span className="eds-sr-only">Error: </span>
              {error}
            </span>
          </span>
        )}
      </div>
    </div>
  );
}

export interface TextFieldProps extends FieldChromeProps, Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: 'sm' | 'md' | 'lg';
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, helperText, error, hideLabel, id, required, className, size = 'md', 'aria-describedby': describedBy, ...rest },
  ref,
) {
  const ids = useFieldIds(id, { helperText, error, 'aria-describedby': describedBy });
  return (
    <Field {...ids} label={label} helperText={helperText} error={error} hideLabel={hideLabel} required={required} className={className}>
      <input
        {...rest}
        id={ids.fieldId}
        ref={ref}
        required={required}
        className={cx('eds-control', `eds-control--${size}`)}
        aria-invalid={error ? true : rest['aria-invalid']}
        aria-describedby={ids.describedby}
      />
    </Field>
  );
});
