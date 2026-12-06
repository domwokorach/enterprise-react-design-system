import { useId, type ReactNode } from 'react';
import { MotionConfig, m } from 'motion/react';
import { MotionScope, motionTokens } from '@/index';

export type EasingName = keyof typeof motionTokens.easing;
export interface LabState {
  mode: 'tween' | 'spring';
  /** ms */
  duration: number;
  /** ms */
  delay: number;
  easing: EasingName;
  stiffness: number;
  damping: number;
  mass: number;
  /** Starting scale (animates to 1). */
  scale: number;
  /** Starting opacity (animates to 1). */
  opacity: number;
  /** Starting offsets in px (animate to 0). */
  x: number;
  y: number;
  /** Starting rotation in degrees (animates to 0). */
  rotate: number;
  /** ms between items. */
  stagger: number;
  count: number;
}

const t = motionTokens;
export const defaultLab: LabState = {
  mode: 'tween',
  duration: t.duration.base * 1000,
  delay: 0,
  easing: 'decelerate',
  stiffness: t.spring.default.stiffness,
  damping: t.spring.default.damping,
  mass: t.spring.default.mass,
  scale: t.scale.enter,
  opacity: 0,
  x: 0,
  y: t.distance.md,
  rotate: 0,
  stagger: t.stagger.base * 1000,
  count: 4,
};

const bezier = (name: EasingName) => [...t.easing[name]] as [number, number, number, number];

/** Motion for React transition for the lab state, with the item's index applied to the delay. */
export function labTransition(s: LabState, index = 0) {
  const delay = (s.delay + index * s.stagger) / 1000;
  return s.mode === 'spring' ? { type: 'spring' as const, stiffness: s.stiffness, damping: s.damping, mass: s.mass, delay } : { duration: s.duration / 1000, ease: bezier(s.easing), delay };
}

/** The animation under test. `runKey` replays it; `reduced` applies Motion's reduced-motion behaviour (transforms are skipped, opacity remains); otherwise it follows the user's settings. */
export function MotionPreview({ state, runKey = 0, reduced = false }: { state: LabState; runKey?: number; reduced?: boolean }) {
  return (
    <MotionScope>
      <MotionConfig reducedMotion={reduced ? 'always' : 'user'}>
        <div className="lab-stage" data-testid="lab-stage">
          {Array.from({ length: state.count }, (_, i) => (
            <m.div
              key={`${runKey}-${i}-${state.count}`}
              className="lab-box"
              data-testid="lab-box"
              initial={{ opacity: state.opacity, scale: state.scale, x: state.x, y: state.y, rotate: state.rotate }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0, rotate: 0 }}
              transition={labTransition(state, i)}
            />
          ))}
        </div>
      </MotionConfig>
    </MotionScope>
  );
}

/** Damped spring response from 0 to 1 sampled until it settles (±0.5 %). */
export function springCurve({ stiffness, damping, mass }: Pick<LabState, 'stiffness' | 'damping' | 'mass'>) {
  const dt = 1 / 240;
  let x = 0;
  let v = 0;
  const points: [number, number][] = [[0, 0]];
  let settled = 0;
  let time = 0;
  for (let i = 1; i < 240 * 4; i++) {
    const a = (-stiffness * (x - 1) - damping * v) / mass;
    v += a * dt;
    x += v * dt;
    time = i * dt;
    points.push([time, x]);
    if (Math.abs(x - 1) < 0.005 && Math.abs(v) < 0.01) {
      settled++;
      if (settled > 12) break;
    } else settled = 0;
  }
  return { points, settle: time };
}

/** Progress-over-time plot for the current easing or spring. */
export function MotionCurve({ state }: { state: LabState }) {
  const id = useId();
  const W = 240;
  const H = 120;
  let pts: [number, number][];
  let label: string;
  if (state.mode === 'spring') {
    const { points, settle } = springCurve(state);
    pts = points.map(([x, y]) => [x / settle, y]);
    label = `Spring settles in about ${Math.round(settle * 1000)} ms`;
  } else {
    const [x1, y1, x2, y2] = t.easing[state.easing];
    pts = Array.from({ length: 41 }, (_, i) => {
      const u = i / 40;
      const o = 1 - u;
      return [3 * o * o * u * x1 + 3 * o * u * u * x2 + u ** 3, 3 * o * o * u * y1 + 3 * o * u * u * y2 + u ** 3] as [number, number];
    });
    label = `cubic-bezier(${t.easing[state.easing].join(', ')}) over ${state.duration} ms`;
  }
  const ys = pts.map((p) => p[1]);
  const top = Math.max(1, ...ys);
  const bottom = Math.min(0, ...ys);
  const sx = (x: number) => 8 + x * (W - 16);
  const sy = (y: number) => H - 8 - ((y - bottom) / (top - bottom)) * (H - 16);
  return (
    <figure className="lab-curve">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={id} width="100%">
        <title id={id}>{label}</title>
        <line className="eds-chart-grid" x1={8} x2={W - 8} y1={sy(1)} y2={sy(1)} />
        <line className="eds-chart-axis" x1={8} x2={W - 8} y1={sy(0)} y2={sy(0)} />
        <polyline fill="none" stroke="var(--eds-color-semantic-action)" strokeWidth={2.5} strokeLinejoin="round" points={pts.map(([x, y]) => `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(' ')} />
      </svg>
      <figcaption>{label}</figcaption>
    </figure>
  );
}

const n = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(2).replace(/0+$/, ''));
/** Copyable Motion for React code for the current lab state. */
export function labCode(s: LabState): string {
  const tr =
    s.mode === 'spring'
      ? `{ type: 'spring', stiffness: ${s.stiffness}, damping: ${s.damping}, mass: ${n(s.mass)}${s.delay ? `, delay: ${n(s.delay / 1000)}` : ''} }`
      : `{ duration: ${n(s.duration / 1000)}, ease: [${bezier(s.easing).join(', ')}]${s.delay ? `, delay: ${n(s.delay / 1000)}` : ''} }`;
  return `// Prefer tokens: motionTokens.duration, motionTokens.easing, motionTokens.spring (src/motion/tokens.ts)
<m.div
  initial={{ opacity: ${n(s.opacity)}, scale: ${n(s.scale)}, x: ${s.x}, y: ${s.y}, rotate: ${s.rotate} }}
  animate={{ opacity: 1, scale: 1, x: 0, y: 0, rotate: 0 }}
  transition={${tr}}
/>${s.stagger && s.count > 1 ? `\n// stagger: delay each item by index * ${n(s.stagger / 1000)}s` : ''}`;
}

export function RangeField({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange,
  disabled,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (v: number) => void;
  disabled?: boolean;
}) {
  const id = useId();
  return (
    <div className="range-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} disabled={disabled} onChange={(e) => onChange(Number(e.target.value))} aria-valuetext={`${n(value)}${unit}`} />
      <output htmlFor={id}>
        {n(value)}
        {unit}
      </output>
    </div>
  );
}

export function LabFrame({ children }: { children: ReactNode }) {
  return <div className="lab-frame">{children}</div>;
}
