import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { MotionProvider, motionTokens, reducedMotionTokens, standardPresets, reducedPresets, useMotion } from './index.js';
import { mockMatchMedia } from '@tests/fixtures/vitest.setup';

function Probe() {
  const m = useMotion();
  return (
    <div>
      <span data-testid="state">{m.reduced ? 'reduced' : 'full'}</span>
      <span data-testid="paused">{String(m.paused)}</span>
      <button onClick={() => m.setPreference('reduced')}>reduce</button>
      <button onClick={() => m.setPreference('full')}>full</button>
      <button onClick={() => m.setPaused(!m.paused)}>pause</button>
    </div>
  );
}

describe('motion tokens and presets', () => {
  it('reduced tokens never exceed standard durations', () => {
    for (const [k, v] of Object.entries(reducedMotionTokens)) {
      const std = (motionTokens as Record<string, unknown>)[k];
      if (typeof v === 'number' && typeof std === 'number') expect(v, k).toBeLessThanOrEqual(std);
    }
  });
  it('exposes the same preset keys for standard and reduced motion', () => {
    expect(Object.keys(reducedPresets).sort()).toEqual(Object.keys(standardPresets).sort());
  });
});

describe('MotionProvider', () => {
  it('follows the operating-system preference by default', () => {
    mockMatchMedia((q) => q.includes('prefers-reduced-motion'));
    render(
      <MotionProvider>
        <Probe />
      </MotionProvider>,
    );
    expect(screen.getByTestId('state')).toHaveTextContent('reduced');
  });

  it('lets the application override the system setting and be interrupted back', async () => {
    mockMatchMedia((q) => q.includes('prefers-reduced-motion'));
    render(
      <MotionProvider>
        <Probe />
      </MotionProvider>,
    );
    await userEvent.click(screen.getByText('full'));
    expect(screen.getByTestId('state')).toHaveTextContent('full');
    await userEvent.click(screen.getByText('reduce'));
    expect(screen.getByTestId('state')).toHaveTextContent('reduced');
  });

  it('pauses and resumes continuous animation', async () => {
    mockMatchMedia();
    render(
      <MotionProvider>
        <Probe />
      </MotionProvider>,
    );
    await userEvent.click(screen.getByText('pause'));
    expect(screen.getByTestId('paused')).toHaveTextContent('true');
    await act(async () => {
      await userEvent.click(screen.getByText('pause'));
    });
    expect(screen.getByTestId('paused')).toHaveTextContent('false');
  });

  it('reacts to a live change of the system preference', () => {
    let listener: ((e: { matches: boolean }) => void) | undefined;
    let reduce = false;
    vi.stubGlobal('matchMedia', (query: string) => ({
      get matches() {
        return reduce && query.includes('reduce');
      },
      media: query,
      addEventListener: (_: string, l: (e: { matches: boolean }) => void) => {
        listener = l;
      },
      removeEventListener: () => {},
    }));
    render(
      <MotionProvider>
        <Probe />
      </MotionProvider>,
    );
    expect(screen.getByTestId('state')).toHaveTextContent('full');
    reduce = true;
    act(() => listener?.({ matches: true }));
    expect(screen.getByTestId('state')).toHaveTextContent('reduced');
  });
});
