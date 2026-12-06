import { forwardRef, useEffect, useRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '@/utils/cx';
import { useFieldIds } from '@/hooks/useFieldIds';
import { Icon } from '@/icons/Icon';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: ReactNode;
  description?: string;
  error?: string;
  /** Mixed state, e.g. a "select all" box with some children checked. Overrides the visual check. */
  indeterminate?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, description, error, indeterminate = false, id, className, 'aria-describedby': describedBy, ...rest },
  ref,
) {
  const ids = useFieldIds(id, { helperText: description, error, 'aria-describedby': describedBy });
  const inner = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    if (inner.current) inner.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return (
    <div className={cx('eds-choice', error && 'eds-choice--error', className)}>
      <input
        {...rest}
        id={ids.fieldId}
        type="checkbox"
        ref={(el) => {
          inner.current = el;
          if (typeof ref === 'function') ref(el);
          else if (ref) ref.current = el;
        }}
        className="eds-choice-input eds-checkbox"
        aria-invalid={error ? true : undefined}
        aria-describedby={ids.describedby}
      />
      <label htmlFor={ids.fieldId} className="eds-choice-label">
        {label}
      </label>
      {description && (
        <span id={ids.helpId} className="eds-choice-description">
          {description}
        </span>
      )}
      {error && (
        <span id={ids.errorId} className="eds-field-error eds-choice-description" aria-live="polite">
          <Icon name="alert-circle" size={14} />
          <span>
            <span className="eds-sr-only">Error: </span>
            {error}
          </span>
        </span>
      )}
    </div>
  );
});
