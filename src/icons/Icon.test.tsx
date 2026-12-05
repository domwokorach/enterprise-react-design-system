import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '@tests/fixtures/axe';
import * as api from './index.js';
import { Icon, SearchIcon, iconCatalog, iconCategories, iconNames } from './index.js';

describe('Icon', () => {
  it('is decorative (hidden from assistive technology) without a label', () => {
    const { container } = render(<Icon name="search" />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).not.toHaveAttribute('role');
    expect(svg).toHaveAttribute('focusable', 'false');
  });

  it('exposes an accessible name when labelled', async () => {
    const { container } = render(<Icon name="warning" label="Warning" />);
    expect(screen.getByRole('img', { name: 'Warning' })).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });

  it('supports pixel and named sizes', () => {
    const { container, rerender } = render(<Icon name="plus" size={32} />);
    expect(container.querySelector('svg')).toHaveAttribute('width', '32');
    rerender(<Icon name="plus" size="lg" />);
    expect(container.querySelector('svg')).toHaveAttribute('width', '24');
    rerender(<Icon name="plus" />);
    expect(container.querySelector('svg')).toHaveAttribute('width', '16');
  });

  it('maps semantic tones to a class and leaves the default on currentColor', () => {
    const { container, rerender } = render(<Icon name="check" tone="positive" />);
    expect(container.querySelector('svg')).toHaveClass('eds-icon', 'eds-icon--positive');
    rerender(<Icon name="check" />);
    expect(container.querySelector('svg')?.getAttribute('class')).toBe('eds-icon');
    expect(container.querySelector('svg')).toHaveAttribute('stroke', 'currentColor');
  });

  it('merges className and forwards SVG attributes', () => {
    const { container } = render(<Icon name="home" className="x" data-testid="i" />);
    expect(container.querySelector('svg')).toHaveClass('eds-icon', 'x');
    expect(screen.getByTestId('i')).toBeInTheDocument();
  });
});

describe('icon library', () => {
  it('has a unique, well-formed entry for every icon and a path that renders', () => {
    expect(iconNames.length).toBeGreaterThan(150);
    expect(new Set(iconNames).size).toBe(iconNames.length);
    for (const name of iconNames) {
      const { container, unmount } = render(<Icon name={name} />);
      expect(container.querySelector('path')?.getAttribute('d')).toMatch(/^[Mm][MmLlHhVvCcSsQqTtAaZz0-9 .,-]+$/);
      unmount();
    }
  });

  it('catalogues every icon in exactly one of the thirteen categories', () => {
    expect(Object.keys(iconCategories)).toHaveLength(13);
    expect(iconCatalog.map((i) => i.name).sort()).toEqual([...iconNames].sort());
    for (const key of Object.keys(iconCategories)) expect(iconCatalog.some((i) => i.category === key)).toBe(true);
  });

  it('exports a named component for every icon and each one renders its own glyph', () => {
    for (const { component } of iconCatalog) expect(typeof (api as Record<string, unknown>)[component]).toBe('function');
    const { container } = render(<SearchIcon size="md" tone="muted" label="Search" />);
    const named = container.querySelector('path')?.getAttribute('d');
    const { container: other } = render(<Icon name="search" />);
    expect(named).toBe(other.querySelector('path')?.getAttribute('d'));
    expect(screen.getByRole('img', { name: 'Search' })).toHaveClass('eds-icon--muted');
  });
});
