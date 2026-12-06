import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrandLogo } from './index';

const images = (container: HTMLElement) => Array.from(container.querySelectorAll('img'));

describe('BrandLogo', () => {
  it('is a link to the homepage with an accessible name', () => {
    render(<BrandLogo />);
    const link = screen.getByRole('link', { name: 'Enterprise Design System home' });
    expect(link).toHaveAttribute('href', '#/');
  });

  it('accepts a custom name and destination', () => {
    render(<BrandLogo label="Acme home" href="/start" />);
    expect(screen.getByRole('link', { name: 'Acme home' })).toHaveAttribute('href', '/start');
  });

  it('is keyboard reachable and activates with Enter', async () => {
    const onNavigate = vi.fn((e: React.MouseEvent) => e.preventDefault());
    render(<BrandLogo onNavigate={onNavigate} />);
    await userEvent.tab();
    expect(screen.getByRole('link')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(onNavigate).toHaveBeenCalledTimes(1);
  });

  it('keeps the intrinsic ratio and reserves space with width and height', () => {
    const { container } = render(<BrandLogo theme="light" />);
    const [img] = images(container);
    expect(img).toHaveAttribute('width', '800');
    expect(img).toHaveAttribute('height', '256');
    expect(img?.getAttribute('src')).toMatch(/brand\/logo-light\.png$/);
  });

  it('renders both variants for auto theme and one for a pinned theme', () => {
    const auto = render(<BrandLogo />);
    expect(images(auto.container).map((i) => i.dataset.variant)).toEqual(['light', 'dark']);
    auto.unmount();
    const dark = render(<BrandLogo theme="dark" />);
    const [img] = images(dark.container);
    expect(images(dark.container)).toHaveLength(1);
    expect(img?.getAttribute('src')).toMatch(/logo-dark\.png$/);
  });

  it('shows only the square brand icon when collapsed, keeping the accessible name', () => {
    const { container } = render(<BrandLogo collapsed theme="dark" />);
    const [img] = images(container);
    expect(img?.getAttribute('src')).toMatch(/brand-icon-dark\.png$/);
    expect(img).toHaveAttribute('width', '512');
    expect(img).toHaveAttribute('height', '512');
    expect(screen.getByRole('link', { name: 'Enterprise Design System home' })).toHaveAttribute('data-collapsed', 'true');
  });

  it('uses the light icon when collapsed and light', () => {
    const { container } = render(<BrandLogo collapsed theme="light" />);
    expect(images(container)[0]?.getAttribute('src')).toMatch(/brand-icon\.png$/);
  });

  it('builds asset URLs from a custom base, with or without a trailing slash', () => {
    const a = render(<BrandLogo theme="light" assetBase="/repo/brand" />);
    expect(images(a.container)[0]?.getAttribute('src')).toBe('/repo/brand/logo-light.png');
    a.unmount();
    const b = render(<BrandLogo theme="light" assetBase="https://cdn.example/brand/" />);
    expect(images(b.container)[0]?.getAttribute('src')).toBe('https://cdn.example/brand/logo-light.png');
  });

  it('marks images decorative so the link name is not duplicated', () => {
    const { container } = render(<BrandLogo />);
    for (const img of images(container)) expect(img).toHaveAttribute('alt', '');
  });

  it('exposes size and className', () => {
    render(<BrandLogo size="lg" className="extra" />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('data-size', 'lg');
    expect(link).toHaveClass('extra');
  });
});
