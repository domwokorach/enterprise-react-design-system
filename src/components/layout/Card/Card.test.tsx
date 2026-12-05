import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '@tests/fixtures/axe';
import { Card, CardBody, CardFooter, CardHeader } from './index.js';
import { Surface } from '../Surface/index.js';

describe('Card and Surface', () => {
  it('renders the requested element and a heading at the requested level', async () => {
    const { container } = render(
      <Card as="article" aria-label="Plan">
        <CardHeader title="Team plan" subtitle="Billed yearly" headingLevel={2} actions={<button type="button">Edit</button>} />
        <CardBody>Body</CardBody>
        <CardFooter>Footer</CardFooter>
      </Card>,
    );
    expect(container.querySelector('article')).not.toBeNull();
    expect(screen.getByRole('heading', { level: 2, name: 'Team plan' })).toBeInTheDocument();
    expect(screen.getByText('Billed yearly')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Edit' })).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });

  it('defaults to a div and merges className', () => {
    const { container } = render(<Card className="extra">x</Card>);
    expect(container.firstElementChild?.tagName).toBe('DIV');
    expect(container.firstElementChild).toHaveClass('extra');
  });

  it('forwards the ref and attributes on Surface', () => {
    let node: HTMLDivElement | null = null;
    render(
      <Surface ref={(n) => (node = n)} padding="lg" elevation="raised" data-testid="s">
        content
      </Surface>,
    );
    expect(node).toBe(screen.getByTestId('s'));
  });
});
