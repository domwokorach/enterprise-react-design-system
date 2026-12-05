import { useEffect, useId, useRef, useState } from 'react';
import { m } from 'motion/react';
import { cx } from '@/utils/cx';
import { MotionScope, useMotion } from '@/motion/MotionProvider';
import { Button } from '@/components/actions/Button';

export interface ChartDatum {
  label: string;
  value: number;
}

const MARGIN = { top: 12, right: 12, bottom: 28, left: 44 };
const SERIES_COLORS = ['var(--eds-color-semantic-action)', 'var(--eds-color-semantic-green-solid)', 'var(--eds-color-semantic-purple-solid)', 'var(--eds-color-semantic-negative-solid)'];
/** Series are told apart by dash pattern as well as colour (WCAG 1.4.1). */
const DASHES = [undefined, '7 4', '2 4', '10 4 2 4'];

function useElementWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setWidth(el.clientWidth);
    const ro = new ResizeObserver(([entry]) => entry && setWidth(Math.round(entry.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

/** 1/2/5 × 10ⁿ tick step so the axis ends on a round number. */
function niceScale(max: number, ticks = 4) {
  const raw = (max || 1) / ticks;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = ([1, 2, 5, 10].find((s) => s * mag >= raw) ?? 10) * mag;
  return { step, max: step * Math.ceil((max || 1) / step) };
}

interface FrameProps {
  title: string;
  description?: string;
  height: number;
  className?: string;
  headers: string[];
  rows: (string | number)[][];
  legend?: { name: string; color: string; dash?: string | undefined }[];
  render: (size: { width: number; height: number; plotW: number; plotH: number; ticks: number[]; yMax: number }) => React.ReactNode;
  format: (n: number) => string;
  yMax: number;
}

function ChartFrame({ title, description, height, className, headers, rows, legend, render, format, yMax }: FrameProps) {
  const id = useId();
  const [ref, width] = useElementWidth<HTMLDivElement>();
  const [table, setTable] = useState(false);
  const { step, max } = niceScale(yMax);
  const ticks = Array.from({ length: Math.round(max / step) + 1 }, (_, i) => i * step);
  const plotW = Math.max(width - MARGIN.left - MARGIN.right, 0);
  const plotH = height - MARGIN.top - MARGIN.bottom;
  return (
    <figure className={cx('eds-chart', className)} aria-labelledby={`${id}-title`}>
      <figcaption className="eds-chart-head">
        <span id={`${id}-title`} className="eds-chart-title">
          {title}
        </span>
        <Button size="sm" variant="ghost" aria-expanded={table} aria-controls={`${id}-table`} onClick={() => setTable(!table)}>
          {table ? 'Hide data table' : 'View as table'}
        </Button>
      </figcaption>
      {description && (
        <p id={`${id}-desc`} className="eds-chart-description">
          {description}
        </p>
      )}
      {legend && legend.length > 1 && (
        <ul className="eds-chart-legend" aria-label="Legend">
          {legend.map((l) => (
            <li key={l.name}>
              <svg width="28" height="10" aria-hidden="true">
                <line x1="1" x2="27" y1="5" y2="5" stroke={l.color} strokeWidth="3" strokeDasharray={l.dash} strokeLinecap="round" />
              </svg>
              {l.name}
            </li>
          ))}
        </ul>
      )}
      <div ref={ref} className="eds-chart-plot">
        {width > 0 && (
          <svg width={width} height={height} role="img" aria-labelledby={`${id}-title`} aria-describedby={description ? `${id}-desc` : undefined} focusable="false">
            <g transform={`translate(${MARGIN.left} ${MARGIN.top})`}>
              {ticks.map((t) => {
                const y = plotH - (t / max) * plotH;
                return (
                  <g key={t}>
                    <line className="eds-chart-grid" x1={0} x2={plotW} y1={y} y2={y} />
                    <text className="eds-chart-tick" x={-8} y={y} textAnchor="end" dominantBaseline="middle">
                      {format(t)}
                    </text>
                  </g>
                );
              })}
              {render({ width, height, plotW, plotH, ticks, yMax: max })}
            </g>
          </svg>
        )}
      </div>
      <div id={`${id}-table`} hidden={!table} className="eds-chart-table">
        <table className="eds-table eds-table--dense">
          <caption className="eds-sr-only">{title}</caption>
          <thead>
            <tr>
              {headers.map((h) => (
                <th key={h} scope="col">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={String(r[0])}>
                {r.map((c, i) =>
                  i === 0 ? (
                    <th key={i} scope="row">
                      {c}
                    </th>
                  ) : (
                    <td key={i}>{c}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

export interface BarChartProps {
  data: ChartDatum[];
  title: string;
  description?: string;
  height?: number;
  valueFormat?: (value: number) => string;
  className?: string;
}

/** Single-series bar chart. Bars grow from the baseline with a stagger; the data table alternative is never animated. */
export function BarChart({ data, title, description, height = 260, valueFormat = (n) => String(n), className }: BarChartProps) {
  const { reduced, tokens, presets } = useMotion();
  const c = tokens.component.chart;
  const yMax = Math.max(...data.map((d) => d.value), 0);
  return (
    <MotionScope>
      <ChartFrame
        title={title}
        description={description}
        height={height}
        className={className}
        format={valueFormat}
        yMax={yMax}
        headers={['Category', 'Value']}
        rows={data.map((d) => [d.label, valueFormat(d.value)])}
        render={({ plotW, plotH, yMax: max }) => {
          const band = plotW / Math.max(data.length, 1);
          const bw = Math.min(band * 0.6, 56);
          return (
            <>
              <line className="eds-chart-axis" x1={0} x2={plotW} y1={plotH} y2={plotH} />
              {data.map((d, i) => {
                const h = (d.value / max) * plotH;
                const x = band * i + (band - bw) / 2;
                return (
                  <g key={d.label}>
                    <m.rect
                      className="eds-chart-bar"
                      x={x}
                      width={bw}
                      rx={3}
                      initial={reduced ? false : { y: plotH, height: 0 }}
                      animate={{ y: plotH - h, height: h }}
                      transition={reduced ? { duration: 0 } : { duration: c.drawDuration, delay: i * c.stagger, ease: presets.enter.ease }}
                    />
                    <text className="eds-chart-tick" x={band * i + band / 2} y={plotH + 18} textAnchor="middle">
                      {d.label}
                    </text>
                  </g>
                );
              })}
            </>
          );
        }}
      />
    </MotionScope>
  );
}

export interface LineSeries {
  name: string;
  data: number[];
}
export interface LineChartProps {
  series: LineSeries[];
  /** One label per data point. */
  labels: string[];
  title: string;
  description?: string;
  height?: number;
  valueFormat?: (value: number) => string;
  className?: string;
}

/** Multi-series line chart: lines draw in on mount and morph when data changes. Series differ by dash pattern as well as colour. */
export function LineChart({ series, labels, title, description, height = 260, valueFormat = (n) => String(n), className }: LineChartProps) {
  const { reduced, tokens, presets } = useMotion();
  const c = tokens.component.chart;
  const yMax = Math.max(...series.flatMap((s) => s.data), 0);
  const legend = series.map((s, i) => ({ name: s.name, color: SERIES_COLORS[i % SERIES_COLORS.length] ?? '', dash: DASHES[i % DASHES.length] }));
  return (
    <MotionScope>
      <ChartFrame
        title={title}
        description={description}
        height={height}
        className={className}
        format={valueFormat}
        yMax={yMax}
        legend={legend}
        headers={['Period', ...series.map((s) => s.name)]}
        rows={labels.map((l, i) => [l, ...series.map((s) => valueFormat(s.data[i] ?? 0))])}
        render={({ plotW, plotH, yMax: max }) => {
          const n = Math.max(labels.length - 1, 1);
          const pt = (v: number, i: number) => [(plotW * i) / n, plotH - (v / max) * plotH] as const;
          return (
            <>
              <line className="eds-chart-axis" x1={0} x2={plotW} y1={plotH} y2={plotH} />
              {labels.map((l, i) => (
                <text key={l} className="eds-chart-tick" x={(plotW * i) / n} y={plotH + 18} textAnchor={i === 0 ? 'start' : i === labels.length - 1 ? 'end' : 'middle'}>
                  {l}
                </text>
              ))}
              {series.map((s, si) => {
                const d = s.data.map((v, i) => `${i === 0 ? 'M' : 'L'}${pt(v, i).join(' ')}`).join(' ');
                return (
                  <m.path
                    key={s.name}
                    className="eds-chart-line"
                    fill="none"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    stroke={SERIES_COLORS[si % SERIES_COLORS.length]}
                    strokeDasharray={DASHES[si % DASHES.length]}
                    initial={reduced ? false : { pathLength: 0, d }}
                    animate={{ pathLength: 1, d }}
                    transition={reduced ? { duration: 0 } : { duration: c.drawDuration, delay: si * c.stagger, ease: presets.enter.ease }}
                  />
                );
              })}
            </>
          );
        }}
      />
    </MotionScope>
  );
}
