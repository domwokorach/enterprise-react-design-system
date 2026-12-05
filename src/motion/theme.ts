/**
 * Run a theme change inside a View Transition so the page cross-fades instead of flashing.
 * `update` must change the DOM synchronously (for example set `data-theme` on the document element).
 * Falls back to calling `update` directly when the API is missing or motion is reduced.
 */
export function transitionTheme(update: () => void): Promise<void> {
  const root = document.documentElement;
  const reduced = root.getAttribute('data-motion') === 'reduced'
    || (root.getAttribute('data-motion') !== 'full' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const start = (document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } }).startViewTransition;
  if (reduced || typeof start !== 'function') {
    update();
    return Promise.resolve();
  }
  return start.call(document, update).finished.catch(() => undefined);
}
