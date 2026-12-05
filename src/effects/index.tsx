// Optional marketing / showcase effects. Not imported by the core entry point; consumers opt in with
// `@domwokorach/enterprise-react-design-system/effects` (ideally via React.lazy). Original implementations of common
// patterns (shimmer button, marquee, number ticker, spotlight card, border beam, grid and dot patterns, bento grid);
// no third-party source or assets are bundled. Every effect has a static reduced-motion alternative.
import { animate } from 'motion/react';
import { useEffect, useRef, useState, type ButtonHTMLAttributes, type CSSProperties, type HTMLAttributes, type PointerEvent, type ReactNode } from 'react';
import { cx } from '@/utils/cx';
import { useMotion } from '@/motion';

/** Button with a light sweep. Static (no sweep) when motion is reduced or paused. */
export function ShimmerButton({ className, children, type = 'button', ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button {...rest} type={type} className={cx('eds-fx-shimmer-button', className)}>
      <span className="eds-fx-shimmer-sweep" aria-hidden="true" />
      <span className="eds-fx-shimmer-label">{children}</span>
    </button>
  );
}

export interface MarqueeProps extends HTMLAttributes<HTMLDivElement> {
  /** Seconds for one full loop. */
  duration?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
}

/** Endless horizontal scroll. Reduced motion shows the items as a wrapping static list (WCAG 2.2.2). */
export function Marquee({ duration = 30, reverse, pauseOnHover = true, className, children, style, ...rest }: MarqueeProps) {
  return (
    <div
      {...rest}
      className={cx('eds-fx-marquee', pauseOnHover && 'eds-fx-marquee--pause', reverse && 'eds-fx-marquee--reverse', className)}
      style={{ '--eds-fx-marquee-duration': `${duration}s`, ...style } as CSSProperties}
    >
      <div className="eds-fx-marquee-track">{children}</div>
      <div className="eds-fx-marquee-track" aria-hidden="true">
        {children}
      </div>
    </div>
  );
}

export interface NumberTickerProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  value: number;
  from?: number;
  /** Seconds. */
  duration?: number;
  locale?: string;
  format?: Intl.NumberFormatOptions;
}

/** Counts from `from` to `value` once, when first on screen. The final value is always in the accessible name. */
export function NumberTicker({ value, from = 0, duration = 1.2, locale, format, className, ...rest }: NumberTickerProps) {
  const { reduced, paused } = useMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const fmt = (n: number) => new Intl.NumberFormat(locale, format).format(n);
  const [shown, setShown] = useState(() => fmt(reduced ? value : from));
  useEffect(() => {
    if (reduced || paused) {
      setShown(fmt(value));
      return;
    }
    const el = ref.current;
    if (!el) return;
    let controls: { stop: () => void } | undefined;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      io.disconnect();
      controls = animate(from, value, { duration, ease: [0.2, 0, 0, 1], onUpdate: (n) => setShown(fmt(n)), onComplete: () => setShown(fmt(value)) });
    });
    io.observe(el);
    return () => {
      io.disconnect();
      controls?.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, from, duration, reduced, paused, locale]);
  return (
    <span {...rest} ref={ref} className={cx('eds-fx-ticker', className)} aria-label={fmt(value)} role="img">
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}

/** Card whose highlight follows the pointer. Without a pointer (keyboard, touch, reduced motion) it is a plain card. */
export function SpotlightCard({ className, children, onPointerMove, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--eds-fx-x', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--eds-fx-y', `${e.clientY - r.top}px`);
  };
  return (
    <div {...rest} className={cx('eds-fx-spotlight', className)} onPointerMove={move}>
      {children}
    </div>
  );
}

/** Animated gradient border on any rounded container (a rotating conic gradient; static when reduced). */
export function AnimatedBorder({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div {...rest} className={cx('eds-fx-border', className)}>
      <div className="eds-fx-border-inner">{children}</div>
    </div>
  );
}

/** Accent gradient text that slowly drifts; static when reduced. */
export function AnimatedGradientText({ className, ...rest }: HTMLAttributes<HTMLSpanElement>) {
  return <span {...rest} className={cx('eds-fx-gradient-text', className)} />;
}

/** Decorative backdrop patterns. Always `aria-hidden`. */
export function GridPattern({ size = 32, className, style, ...rest }: { size?: number } & HTMLAttributes<HTMLDivElement>) {
  return <div {...rest} aria-hidden="true" className={cx('eds-fx-pattern', 'eds-fx-grid', className)} style={{ '--eds-fx-size': `${size}px`, ...style } as CSSProperties} />;
}
export function DotPattern({ size = 20, className, style, ...rest }: { size?: number } & HTMLAttributes<HTMLDivElement>) {
  return <div {...rest} aria-hidden="true" className={cx('eds-fx-pattern', 'eds-fx-dots', className)} style={{ '--eds-fx-size': `${size}px`, ...style } as CSSProperties} />;
}

export function BentoGrid({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div {...rest} className={cx('eds-fx-bento', className)} />;
}
export interface BentoCardProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: ReactNode;
  /** Grid columns spanned at the wide breakpoint (1-3). */
  span?: 1 | 2 | 3;
}
export function BentoCard({ title, description, span = 1, className, children, ...rest }: BentoCardProps) {
  return (
    <SpotlightCard {...rest} className={cx('eds-fx-bento-card', `eds-fx-span-${span}`, className)}>
      {children}
      <h3 className="eds-fx-bento-title">{title}</h3>
      {description && <p className="eds-fx-bento-desc">{description}</p>}
    </SpotlightCard>
  );
}
