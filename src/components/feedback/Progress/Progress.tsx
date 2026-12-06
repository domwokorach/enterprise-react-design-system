import { useId, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '@/utils/cx';

export interface ProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'aria-label'> {
  /** Visible and accessible name. */
  label: string;
  /** Current value. Omit for an indeterminate bar. */
  value?: number;
  max?: number;
  /** Show the percentage next to the label. The value is always exposed to assistive technology. */
  showValue?: boolean;
  tone?: 'action' | 'positive' | 'negative';
  hideLabel?: boolean;
}

const clamp = (n: number, max: number) => Math.min(Math.max(n, 0), max);

/**
 * Linear progress. The fill changes with a transform (`scaleX`), never `width`. Indeterminate bars slide, and pulse under
 * reduced motion; pause them with `MotionProvider` (`data-motion-paused`).
 */
export function Progress({ label, value, max = 100, showValue = false, tone = 'action', hideLabel = false, className, style, ...rest }: ProgressProps) {
  const id = useId();
  const determinate = value !== undefined;
  const v = determinate ? clamp(value, max) : 0;
  const pct = Math.round((v / max) * 100);
  return (
    <div
      {...rest}
      className={cx('eds-progress', `eds-progress--${tone}`, !determinate && 'eds-progress--indeterminate', className)}
      style={{ ...style, '--eds-progress-fill': v / max } as CSSProperties}
    >
      <div className="eds-progress-head">
        <span id={id} className={cx('eds-progress-label', hideLabel && 'eds-sr-only')}>
          {label}
        </span>
        {showValue && determinate && <span className="eds-progress-value">{pct}%</span>}
      </div>
      <div
        role="progressbar"
        aria-labelledby={id}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={determinate ? v : undefined}
        aria-valuetext={determinate ? `${pct}%` : 'In progress'}
        className="eds-progress-track"
      >
        <div className="eds-progress-fill" />
      </div>
    </div>
  );
}

export interface CircularProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'aria-label'> {
  label: string;
  value: number;
  max?: number;
  size?: number;
  showValue?: boolean;
}

/** Determinate ring. The stroke animates with a CSS transition. */
export function CircularProgress({ label, value, max = 100, size = 64, showValue = true, className, ...rest }: CircularProgressProps) {
  const v = clamp(value, max);
  const pct = Math.round((v / max) * 100);
  const r = 22;
  const c = 2 * Math.PI * r;
  return (
    <div
      {...rest}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={v}
      aria-valuetext={`${pct}%`}
      className={cx('eds-circular', className)}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 52 52" width={size} height={size} aria-hidden="true" focusable="false">
        <circle className="eds-circular-track" cx="26" cy="26" r={r} fill="none" strokeWidth="5" />
        <circle
          className="eds-circular-fill"
          cx="26"
          cy="26"
          r={r}
          fill="none"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - v / max)}
          transform="rotate(-90 26 26)"
        />
      </svg>
      {showValue && (
        <span className="eds-circular-value" aria-hidden="true">
          {pct}%
        </span>
      )}
    </div>
  );
}
