import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '@tests/fixtures/axe';
import { CircularProgress, Progress } from './index.js';

describe('Progress', () => {
  it('exposes a determinate value to assistive technology', () => {
    render(<Progress label="Upload" value={40} showValue />);
    const bar = screen.getByRole('progressbar', { name: 'Upload' });
    expect(bar).toHaveAttribute('aria-valuenow', '40');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
    expect(bar).toHaveAttribute('aria-valuetext', '40%');
  });

  it('clamps out-of-range values', () => {
    render(<Progress label="Over" value={250} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');
  });

  it('is indeterminate without a value and omits aria-valuenow', () => {
    render(<Progress label="Working" />);
    const bar = screen.getByRole('progressbar');
    expect(bar).not.toHaveAttribute('aria-valuenow');
    expect(bar).toHaveAttribute('aria-valuetext', 'In progress');
  });

  it('renders CircularProgress with a name and no axe violations', async () => {
    const { container } = render(<CircularProgress label="Storage" value={25} />);
    expect(screen.getByRole('progressbar', { name: 'Storage' })).toHaveAttribute('aria-valuetext', '25%');
    await expectNoAxeViolations(container);
  });
});
