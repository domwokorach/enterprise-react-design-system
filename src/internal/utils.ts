import { useCallback, useId, useRef, useState } from 'react';

export type ClassValue = string | false | null | undefined;

/** Join class names, dropping falsy values. */
export const cx = (...values: ClassValue[]): string => values.filter(Boolean).join(' ');

/**
 * State that is either controlled (`value` provided) or uncontrolled (`defaultValue`).
 * Returns the current value and a setter that also notifies `onChange`.
 */
export function useControllableState<T>(value: T | undefined, defaultValue: T, onChange?: (next: T) => void) {
  const [inner, setInner] = useState(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? value : inner;
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const set = useCallback(
    (next: T) => {
      if (!controlled) setInner(next);
      onChangeRef.current?.(next);
    },
    [controlled],
  );
  return [current, set] as const;
}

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

export const isDisabledEvent = (el: Element | null) => !!el && (el as HTMLButtonElement).disabled;

/** Move focus among focusable items by key; returns true when the key was handled. */
export function rovingKey(event: { key: string; preventDefault(): void }, items: HTMLElement[], current: number, orientation: 'horizontal' | 'vertical' | 'both' = 'vertical') {
  const prev = orientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp';
  const next = orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown';
  let index = -1;
  const n = items.length;
  const both = orientation === 'both';
  if (event.key === next || (both && event.key === 'ArrowRight')) index = (current + 1) % n;
  else if (event.key === prev || (both && event.key === 'ArrowLeft')) index = (current - 1 + n) % n;
  else if (event.key === 'Home') index = 0;
  else if (event.key === 'End') index = n - 1;
  if (index < 0) return false;
  event.preventDefault();
  items[index]?.focus();
  return true;
}
