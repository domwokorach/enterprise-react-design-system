import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeViolations } from '@tests/fixtures/axe';
import { Sidebar } from './index.js';

const items = [
  { id: 'home', label: 'Home', icon: 'home' as const, href: '#/', current: true },
  { id: 'files', label: 'Files', icon: 'folder' as const, onSelect: vi.fn() },
];

describe('Sidebar', () => {
  it('names the navigation landmark and marks the current page', async () => {
    const { container } = render(<Sidebar label="Main" items={items} />);
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
    await expectNoAxeViolations(container);
  });

  it('collapses and expands and reports the change', async () => {
    const onCollapsedChange = vi.fn();
    render(<Sidebar label="Main" items={items} onCollapsedChange={onCollapsedChange} />);
    const toggle = screen.getByRole('button', { name: 'Collapse sidebar' });
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(toggle);
    expect(screen.getByRole('button', { name: 'Expand sidebar' })).toHaveAttribute('aria-expanded', 'false');
    expect(onCollapsedChange).toHaveBeenCalledWith(true);
  });

  it('calls onSelect for button items', async () => {
    render(<Sidebar label="Main" items={items} />);
    await userEvent.click(screen.getByRole('button', { name: 'Files' }));
    expect(items[1]!.onSelect).toHaveBeenCalledTimes(1);
  });
});
