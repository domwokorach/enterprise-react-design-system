import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AnimatedIcon } from './index.js';

describe('AnimatedIcon', () => {
  it('rotates a single glyph and exposes the active state to CSS', () => {
    const { container, rerender } = render(<AnimatedIcon name="chevron-down" active={false} />);
    const icon = container.querySelector('svg')!;
    expect(icon).toHaveClass('eds-animated-icon');
    expect(icon).not.toHaveAttribute('data-active');
    rerender(<AnimatedIcon name="chevron-down" active />);
    expect(container.querySelector('svg')).toHaveAttribute('data-active', 'true');
  });

  it('cross-fades between two glyphs and sizes the wrapper from pixel or named sizes', () => {
    const { container, rerender } = render(<AnimatedIcon name="menu" activeName="close" active={false} size={18} />);
    const wrapper = container.firstElementChild as HTMLElement;
    expect(wrapper).toHaveClass('eds-animated-icon-swap');
    expect(wrapper.style.width).toBe('18px');
    expect(container.querySelectorAll('svg')).toHaveLength(2);
    rerender(<AnimatedIcon name="menu" activeName="close" active size="lg" />);
    expect((container.firstElementChild as HTMLElement).style.width).toBe('24px');
    expect(wrapper).toHaveAttribute('data-active', 'true');
  });

  it('names only the glyph that is currently showing', () => {
    const { rerender } = render(<AnimatedIcon name="menu" activeName="close" active={false} label="Menu" />);
    expect(screen.getAllByRole('img')).toHaveLength(1);
    expect(screen.getByRole('img', { name: 'Menu' })).toHaveClass('eds-animated-icon-from');
    rerender(<AnimatedIcon name="menu" activeName="close" active label="Close" />);
    expect(screen.getByRole('img', { name: 'Close' })).toHaveClass('eds-animated-icon-to');
  });
});
