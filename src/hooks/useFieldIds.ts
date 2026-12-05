import { useId } from 'react';

export interface FieldMessages {
  helperText?: string | undefined;
  error?: string | undefined;
  'aria-describedby'?: string | undefined;
}

/** Stable ids and the `aria-describedby` value shared by every form control. */
export function useFieldIds(id: string | undefined, { helperText, error, 'aria-describedby': describedBy }: FieldMessages) {
  const generated = useId();
  const fieldId = id ?? generated;
  const helpId = `${fieldId}-help`;
  const errorId = `${fieldId}-error`;
  const describedby = [describedBy, helperText ? helpId : undefined, error ? errorId : undefined].filter(Boolean).join(' ') || undefined;
  return { fieldId, helpId, errorId, describedby };
}
