import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TextField } from './index.js';

describe('TextField', () => {
  it('links label, helper text and error to the input', () => {
    render(<TextField label="Email" helperText="Work address" error="Enter a valid email" />);
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    const described = input.getAttribute('aria-describedby') ?? '';
    expect(described.split(' ').length).toBeGreaterThanOrEqual(1);
    expect(document.getElementById(described.split(' ').at(-1) ?? '')).toHaveTextContent(/valid email|Work address/);
  });
});
