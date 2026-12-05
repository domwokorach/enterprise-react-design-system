import { useCallback, useEffect, useRef, useState, type RefObject, type TransitionEvent } from 'react';

/**
 * Drives a native `<dialog>` from an `open` flag. The dialog is closed immediately (so focus returns to the opener
 * without waiting) while CSS plays the exit transition on the closed-but-still-rendered dialog (`display` and `overlay`
 * transition with `allow-discrete`). `present` stays true until that transition ends so the content does not vanish
 * mid-animation; re-opening during the exit simply reverses it.
 */
export function useNativeDialog(open: boolean, initialFocusRef?: RefObject<HTMLElement | null>) {
  const ref = useRef<HTMLDialogElement>(null);
  const [present, setPresent] = useState(open);
  if (open && !present) setPresent(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // A closing dialog stays rendered for its exit transition but is inert: out of the accessibility tree and tab order.
    el.inert = !open;
    if (open) el.removeAttribute('aria-hidden');
    else el.setAttribute('aria-hidden', 'true');
    if (open && !el.open) {
      el.showModal();
      initialFocusRef?.current?.focus();
    } else if (!open && el.open) el.close();
  }, [open, present, initialFocusRef]);

  // Safety net when no transition runs (unsupported browser, display: none ancestor).
  useEffect(() => {
    if (open || !present) return;
    const timer = setTimeout(() => setPresent(false), 600);
    return () => clearTimeout(timer);
  }, [open, present]);

  const onTransitionEnd = useCallback((e: TransitionEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget && e.propertyName === 'opacity' && !e.currentTarget.open) setPresent(false);
  }, []);

  return { ref, present, onTransitionEnd };
}
