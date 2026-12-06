import { forwardRef, type TextareaHTMLAttributes } from 'react';
import { cx } from '@/utils/cx';
import { useFieldIds } from '@/hooks/useFieldIds';
import { Field, type FieldChromeProps } from '@/components/forms/TextField';

export interface TextAreaProps extends FieldChromeProps, TextareaHTMLAttributes<HTMLTextAreaElement> {
  resize?: 'none' | 'vertical';
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { label, helperText, error, hideLabel, id, required, className, rows = 4, resize = 'vertical', 'aria-describedby': describedBy, ...rest },
  ref,
) {
  const ids = useFieldIds(id, { helperText, error, 'aria-describedby': describedBy });
  return (
    <Field {...ids} label={label} helperText={helperText} error={error} hideLabel={hideLabel} required={required} className={className}>
      <textarea
        {...rest}
        id={ids.fieldId}
        ref={ref}
        rows={rows}
        required={required}
        className={cx('eds-control', 'eds-control--textarea', `eds-control--resize-${resize}`)}
        aria-invalid={error ? true : rest['aria-invalid']}
        aria-describedby={ids.describedby}
      />
    </Field>
  );
});
