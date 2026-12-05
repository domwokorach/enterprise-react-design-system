import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Switch } from './index.js';

describe('Switch', () => {
  it('toggles with click, Space and Enter and reports the next value', async () => {
    const onChange = vi.fn();
    render(<Switch label="Notifications" onChange={onChange} />);
    const s = screen.getByRole('switch', { name: 'Notifications' });
    expect(s).toHaveAttribute('aria-checked', 'false');
    await userEvent.click(s);
    expect(s).toHaveAttribute('aria-checked', 'true');
    s.focus();
    await userEvent.keyboard(' ');
    expect(s).toHaveAttribute('aria-checked', 'false');
    await userEvent.keyboard('{Enter}');
    expect(onChange.mock.calls.map((c) => c[0])).toEqual([true, false, true]);
  });

  it('stays controlled when `checked` is provided', async () => {
    render(<Switch label="Controlled" checked={false} />);
    const s = screen.getByRole('switch');
    await userEvent.click(s);
    expect(s).toHaveAttribute('aria-checked', 'false');
  });
});
