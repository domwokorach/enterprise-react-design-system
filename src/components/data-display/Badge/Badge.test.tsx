import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Badge } from './index.js';
import { Label } from '../Label/index.js';

describe('Badge and Label', () => {
  it('renders Badge content with tone, variant and size classes and passes through attributes', () => {
    render(
      <Badge tone="positive" variant="solid" size="sm" data-testid="badge" title="Healthy">
        Active
      </Badge>,
    );
    const el = screen.getByTestId('badge');
    expect(el).toHaveTextContent('Active');
    expect(el).toHaveAttribute('title', 'Healthy');
    expect(el.className).toMatch(/eds-badge/);
  });

  it('renders Label content and an optional count', () => {
    render(
      <Label tone="green" count={3} data-testid="label">
        Inbox
      </Label>,
    );
    const el = screen.getByTestId('label');
    expect(el).toHaveTextContent('Inbox');
    expect(el).toHaveTextContent('3');
  });
});
