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
