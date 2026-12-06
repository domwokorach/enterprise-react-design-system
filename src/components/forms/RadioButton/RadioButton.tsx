import { createContext, forwardRef, useContext, useId, type FieldsetHTMLAttributes, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '@/utils/cx';
import { useControllableState } from '@/hooks/useControllableState';
import { useFieldIds } from '@/hooks/useFieldIds';
import { Icon } from '@/icons/Icon';

interface GroupContext {
  name: string;
  value: string | undefined;
  onChange: (value: string) => void;
  disabled: boolean;
  invalid: boolean;
}
const Ctx = createContext<GroupContext | null>(null);

export interface RadioGroupProps extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, 'onChange' | 'defaultValue'> {
  /** Group legend (the accessible name of the group). */
  legend: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  helperText?: string;
  error?: string;
  required?: boolean;
  orientation?: 'vertical' | 'horizontal';
  children: ReactNode;
}

/** Native radio group in a `<fieldset>`. Arrow keys move and select; Tab enters and leaves the group. */
export function RadioGroup({
  legend,
  name,
  value,
  defaultValue,
  onValueChange,
  helperText,
  error,
  required,
  orientation = 'vertical',
  disabled = false,
  className,
  children,
  ...rest
}: RadioGroupProps) {
  const generated = useId();
  const groupName = name ?? generated;
  const [current, setCurrent] = useControllableState<string | undefined>(value, defaultValue, onValueChange as ((v: string | undefined) => void) | undefined);
  const ids = useFieldIds(undefined, { helperText, error });
  return (
    <Ctx.Provider value={{ name: groupName, value: current, onChange: (v) => setCurrent(v), disabled, invalid: !!error }}>
      <fieldset {...rest} disabled={disabled} aria-describedby={ids.describedby} className={cx('eds-fieldset', error && 'eds-fieldset--error', className)}>
        <legend className="eds-field-label">
          {legend}
          {required && <span aria-hidden="true"> *</span>}
        </legend>
        <div className={cx('eds-radio-group', `eds-radio-group--${orientation}`)}>{children}</div>
        {helperText && (
          <span id={ids.helpId} className="eds-field-help">
            {helperText}
          </span>
        )}
        <div aria-live="polite" className="eds-field-error-region">
          {error && (
            <span id={ids.errorId} className="eds-field-error">
              <Icon name="alert-circle" size={14} />
              <span>
                <span className="eds-sr-only">Error: </span>
                {error}
              </span>
            </span>
          )}
        </div>
      </fieldset>
    </Ctx.Provider>
  );
}

export interface RadioButtonProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value'> {
  value: string;
  label: ReactNode;
  description?: string;
}

/** A radio option. Use inside RadioGroup (recommended) or standalone with `name`/`checked`. */
export const RadioButton = forwardRef<HTMLInputElement, RadioButtonProps>(function RadioButton({ value, label, description, id, className, disabled, onChange, checked, name, ...rest }, ref) {
  const group = useContext(Ctx);
  const ids = useFieldIds(id, { helperText: description });
  const grouped = group ? { name: group.name, checked: group.value === value, onChange: () => group.onChange(value) } : { name, checked, onChange };
  return (
    <div className={cx('eds-choice', className)}>
      <input
        {...rest}
        {...grouped}
        id={ids.fieldId}
        ref={ref}
        type="radio"
        value={value}
        disabled={disabled || group?.disabled}
        aria-describedby={ids.describedby}
        className="eds-choice-input eds-radio"
      />
      <label htmlFor={ids.fieldId} className="eds-choice-label">
        {label}
      </label>
      {description && (
        <span id={ids.helpId} className="eds-choice-description">
          {description}
        </span>
      )}
    </div>
  );
});
