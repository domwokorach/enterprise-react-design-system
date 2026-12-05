import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { MotionProvider } from '@/index';
import { BentoCard, BentoGrid, DotPattern, GridPattern, Marquee, NumberTicker, ShimmerButton, SpotlightCard } from './index.js';
import { mockMatchMedia } from '@tests/fixtures/vitest.setup';
import { expectNoAxeViolations } from '@tests/fixtures/axe';

describe('effects (optional module)', () => {
  it('NumberTicker exposes the final value to assistive technology and shows it immediately under reduced motion', () => {
    mockMatchMedia((q) => q.includes('prefers-reduced-motion'));
    render(
      <MotionProvider>
        <NumberTicker value={12500} locale="en-GB" />
      </MotionProvider>,
    );
    const t = screen.getByRole('img', { name: '12,500' });
    expect(t).toHaveTextContent('12,500');
  });

  it('NumberTicker starts at `from` and waits for visibility when motion is allowed', () => {
    class IO {
      observe = vi.fn();
      disconnect = vi.fn();
      constructor(_cb: unknown) {}
    }
    vi.stubGlobal('IntersectionObserver', IO);
    render(
      <MotionProvider>
        <NumberTicker value={500} from={10} locale="en-GB" />
      </MotionProvider>,
    );
    expect(screen.getByRole('img', { name: '500' })).toHaveTextContent('10');
  });

  it('Marquee duplicates content for the loop but hides the copy from assistive technology', () => {
    render(
      <Marquee>
        <span>Acme</span>
      </Marquee>,
    );
    const copies = screen.getAllByText('Acme');
    expect(copies).toHaveLength(2);
    expect(copies[1]?.parentElement).toHaveAttribute('aria-hidden', 'true');
  });

  it('decorative patterns are aria-hidden', () => {
    const { container } = render(
      <>
        <GridPattern />
        <DotPattern />
      </>,
    );
    container.querySelectorAll('.eds-fx-pattern').forEach((n) => expect(n).toHaveAttribute('aria-hidden', 'true'));
  });

  it('SpotlightCard tracks the pointer with CSS variables only', () => {
    render(<SpotlightCard data-testid="c">x</SpotlightCard>);
    const c = screen.getByTestId('c');
    fireEvent.pointerMove(c, { clientX: 10, clientY: 20 });
    expect(c.style.getPropertyValue('--eds-fx-x')).toBe('10px');
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <main>
        <ShimmerButton>Get started</ShimmerButton>
        <BentoGrid>
          <BentoCard title="Fast" description="Tokens in, CSS out" span={2} />
        </BentoGrid>
      </main>,
    );
    await expectNoAxeViolations(container);
  });
});
