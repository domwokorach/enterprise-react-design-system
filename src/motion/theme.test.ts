import { afterEach, describe, expect, it, vi } from 'vitest';
import { mockMatchMedia } from '@tests/fixtures/vitest.setup';
import { transitionTheme } from './theme.js';

type Doc = { startViewTransition?: unknown };
afterEach(() => {
  delete (document as unknown as Doc).startViewTransition;
  document.documentElement.removeAttribute('data-motion');
});

describe('transitionTheme', () => {
  it('runs the update directly when the View Transitions API is missing', async () => {
    const update = vi.fn();
    await transitionTheme(update);
    expect(update).toHaveBeenCalledOnce();
  });

  it('uses a view transition and waits for it to finish', async () => {
    const update = vi.fn();
    const start = vi.fn((cb: () => void) => {
      cb();
      return { finished: Promise.resolve() };
    });
    (document as unknown as Doc).startViewTransition = start;
    await transitionTheme(update);
    expect(start).toHaveBeenCalledOnce();
    expect(update).toHaveBeenCalledOnce();
  });

  it('swallows an aborted view transition', async () => {
    (document as unknown as Doc).startViewTransition = () => ({ finished: Promise.reject(new Error('skipped')) });
    await expect(transitionTheme(() => {})).resolves.toBeUndefined();
  });

  it('skips the transition when motion is forced to reduced, or the OS prefers reduced motion', async () => {
    const start = vi.fn();
    (document as unknown as Doc).startViewTransition = start;
    const update = vi.fn();
    document.documentElement.setAttribute('data-motion', 'reduced');
    await transitionTheme(update);
    document.documentElement.removeAttribute('data-motion');
    mockMatchMedia((q) => q.includes('prefers-reduced-motion'));
    await transitionTheme(update);
    expect(update).toHaveBeenCalledTimes(2);
    expect(start).not.toHaveBeenCalled();
  });

  it('transitions when motion is forced to full even if the OS prefers reduced motion', async () => {
    mockMatchMedia(() => true);
    document.documentElement.setAttribute('data-motion', 'full');
    const start = vi.fn((cb: () => void) => {
      cb();
      return { finished: Promise.resolve() };
    });
    (document as unknown as Doc).startViewTransition = start;
    await transitionTheme(() => {});
    expect(start).toHaveBeenCalledOnce();
  });
});
