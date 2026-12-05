import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeViolations } from '@tests/fixtures/axe';
import { Popover } from './Popover.js';

describe('Popover', () => {
  it('opens on click, moves focus inside, and exposes a named dialog', async () => {
    const user = userEvent.setup();
    render(
      <Popover trigger="Filters" title="Filter options">
        <input aria-label="Name" />
      </Popover>,
    );
    const trigger = screen.getByRole('button', { name: /Filters/ });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('dialog', { name: 'Filter options' })).toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toHaveFocus();
    await expectNoAxeViolations(document.body);
  });

  it('focuses the panel itself when it has no focusable content', async () => {
    const user = userEvent.setup();
    render(
      <Popover trigger="Info" title="Details">
        Just text
      </Popover>,
    );
    await user.click(screen.getByRole('button', { name: /Info/ }));
    expect(screen.getByRole('dialog', { name: 'Details' })).toHaveFocus();
  });

  it('closes on Escape and restores focus to the trigger', async () => {
    const user = userEvent.setup();
    render(
      <Popover trigger="Open" title="T">
        <button type="button">Inside</button>
      </Popover>,
    );
    await user.click(screen.getByRole('button', { name: /Open/ }));
    await user.keyboard('{Escape}');
    expect(screen.getByRole('button', { name: /Open/ })).toHaveFocus();
    await vi.waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('closes on an outside pointer press and when focus leaves', async () => {
    const user = userEvent.setup();
    render(
      <>
        <button type="button">Outside</button>
        <Popover trigger="Open" title="T">
          <button type="button">Inside</button>
        </Popover>
      </>,
    );
    await user.click(screen.getByRole('button', { name: /Open/ }));
    await user.click(screen.getByRole('button', { name: 'Outside' }));
    await vi.waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

    await user.click(screen.getByRole('button', { name: /Open/ }));
    act(() => screen.getByRole('button', { name: 'Outside' }).focus());
    await vi.waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('supports controlled use and reports changes', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Popover trigger="Open" title="T" open={false} onOpenChange={onOpenChange}>
        x
      </Popover>,
    );
    await user.click(screen.getByRole('button', { name: /Open/ }));
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('honours defaultOpen and top placement', () => {
    render(
      <Popover trigger="Open" title="T" defaultOpen placement="top" align="end">
        x
      </Popover>,
    );
    expect(screen.getByRole('dialog')).toHaveClass('eds-popover-panel--top', 'eds-popover-panel--end');
  });
});
