import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeViolations } from '@tests/fixtures/axe';
import { TextArea } from './index.js';

describe('TextArea', () => {
  it('is labelled, accepts input and forwards onChange', async () => {
    const onChange = vi.fn();
    render(<TextArea label="Notes" onChange={onChange} />);
    const field = screen.getByRole('textbox', { name: 'Notes' });
    await userEvent.type(field, 'hi');
    expect(field).toHaveValue('hi');
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it('links helper and error text and marks the field invalid', async () => {
    const { container } = render(<TextArea label="Bio" helperText="Short" error="Too long" />);
    const field = screen.getByRole('textbox', { name: 'Bio' });
    expect(field).toHaveAttribute('aria-invalid', 'true');
    expect(field.getAttribute('aria-describedby')).toBeTruthy();
    expect(screen.getByText('Too long')).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });

  it('supports disabled state', () => {
    render(<TextArea label="Locked" disabled />);
    expect(screen.getByRole('textbox')).toBeDisabled();
  });
});
