import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Tooltip } from './Tooltip.js';

describe('Tooltip', () => {
  beforeEach(() => vi.useFakeTimers({ shouldAdvanceTime: true }));
  afterEach(() => vi.useRealTimers());

  it('describes the trigger, merging an existing aria-describedby', () => {
    render(
      <Tooltip content="Help text">
        <button type="button" aria-describedby="other">
          Go
        </button>
      </Tooltip>,
    );
    const ids = (screen.getByRole('button').getAttribute('aria-describedby') ?? '').split(' ');
    expect(ids).toHaveLength(2);
    expect(ids[0]).toBe('other');
    expect(document.getElementById(ids[1] ?? '')).toHaveTextContent('Help text');
  });

  it('shows immediately on focus and hides on blur', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(
      <Tooltip content="Tip">
        <button type="button">Go</button>
      </Tooltip>,
    );
    await user.tab();
    expect(screen.getByRole('tooltip', { hidden: true })).toHaveAttribute('data-open');
    await user.tab();
    expect(screen.getByRole('tooltip', { hidden: true })).not.toHaveAttribute('data-open');
  });

  it('delays on hover, cancels when the pointer leaves early, and shows after the delay', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(
      <Tooltip content="Tip" delay={300}>
        <button type="button">Go</button>
      </Tooltip>,
    );
    const tip = screen.getByRole('tooltip', { hidden: true });
    await user.hover(screen.getByRole('button'));
    expect(tip).not.toHaveAttribute('data-open');
    await user.unhover(screen.getByRole('button'));
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(tip).not.toHaveAttribute('data-open');
    await user.hover(screen.getByRole('button'));
    act(() => {
      vi.advanceTimersByTime(350);
    });
    expect(tip).toHaveAttribute('data-open');
  });

  it('shows without delay when the delay is zero and dismisses with Escape (WCAG 1.4.13)', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(
      <Tooltip content="Tip" delay={0}>
        <button type="button">Go</button>
      </Tooltip>,
    );
    const tip = screen.getByRole('tooltip', { hidden: true });
    await user.hover(screen.getByRole('button'));
    expect(tip).toHaveAttribute('data-open');
    fireEvent.keyDown(screen.getByRole('button'), { key: 'Escape' });
    expect(tip).not.toHaveAttribute('data-open');
  });
});
