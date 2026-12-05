import { useMemo, useState } from 'react';
import { Badge, Button, Checkbox, Select, Table, motionTokens, useMotion, type TableColumn } from '@/index';
import { motionTokenRows, type MotionTokenRow } from '@stories/motion/motion-data.generated';
import { PageHeader, Section, copyText } from '../components';
import { MotionCurve, MotionPreview, RangeField, defaultLab, labCode, type EasingName, type LabState } from '../motion/MotionLab';

const t = motionTokens;
const presets: { name: string; state: Partial<LabState> }[] = [
  { name: 'Enter', state: { mode: 'tween', duration: t.semantic.enterDuration * 1000, easing: 'decelerate' } },
  { name: 'Exit', state: { mode: 'tween', duration: t.semantic.exitDuration * 1000, easing: 'accelerate', opacity: 1, y: 0, scale: 1 } },
  { name: 'Spring: soft', state: { mode: 'spring', ...t.spring.soft } },
  { name: 'Spring: default', state: { mode: 'spring', ...t.spring.default } },
  { name: 'Spring: snappy', state: { mode: 'spring', ...t.spring.snappy } },
  { name: 'Spring: bouncy', state: { mode: 'spring', ...t.spring.bouncy } },
];
const easings = Object.keys(t.easing) as EasingName[];

const columns: TableColumn<MotionTokenRow>[] = [
  { key: 'path', header: 'Token', rowHeader: true, sortable: true, cell: (r) => <code>{r.path}</code> },
  { key: 'standard', header: 'Standard', cell: (r) => <code>{r.standard}</code> },
  { key: 'reduced', header: 'Reduced', cell: (r) => (r.standard === r.reduced ? <span className="eds-type--muted">same</span> : <code>{r.reduced}</code>) },
  { key: 'cssVar', header: 'CSS variable', cell: (r) => <code>{r.cssVar}</code> },
];

export function MotionPage() {
  const [lab, setLab] = useState<LabState>(defaultLab);
  const [runKey, setRunKey] = useState(0);
  const [copied, setCopied] = useState('');
  const { reduced, preference, setPreference } = useMotion();
  const set = <K extends keyof LabState>(k: K, v: LabState[K]) => setLab((s) => ({ ...s, [k]: v }));
  const code = useMemo(() => labCode(lab), [lab]);
  const replay = () => setRunKey((k) => k + 1);
  return (
    <>
      <PageHeader
        title="Motion playground"
        description="Tune duration, easing, spring, distance, scale, opacity, rotation and stagger, replay the result and copy the code. Defaults are the motion tokens."
      />
      <div className="lab-layout">
        <form
          className="lab-controls"
          aria-label="Animation controls"
          onSubmit={(e) => {
            e.preventDefault();
            replay();
          }}
        >
          <fieldset>
            <legend>Preset</legend>
            <div className="demo-row">
              {presets.map((p) => (
                <Button
                  key={p.name}
                  size="sm"
                  onClick={() => {
                    setLab((s) => ({ ...s, ...p.state }));
                    replay();
                  }}
                >
                  {p.name}
                </Button>
              ))}
            </div>
          </fieldset>
          <Select
            label="Type"
            options={[
              { value: 'tween', label: 'Tween (duration and easing)' },
              { value: 'spring', label: 'Spring (physics)' },
            ]}
            value={lab.mode}
            onChange={(e) => set('mode', e.target.value as LabState['mode'])}
          />
          {lab.mode === 'tween' ? (
            <fieldset>
              <legend>Timing</legend>
              <RangeField label="Duration" value={lab.duration} min={0} max={1500} step={10} unit=" ms" onChange={(v) => set('duration', v)} />
              <Select
                label="Easing"
                options={easings.map((e) => ({ value: e, label: `${e}  [${t.easing[e].join(', ')}]` }))}
                value={lab.easing}
                onChange={(e) => set('easing', e.target.value as EasingName)}
              />
            </fieldset>
          ) : (
            <fieldset>
              <legend>Spring</legend>
              <RangeField label="Stiffness" value={lab.stiffness} min={20} max={800} onChange={(v) => set('stiffness', v)} />
              <RangeField label="Damping" value={lab.damping} min={1} max={80} onChange={(v) => set('damping', v)} />
              <RangeField label="Mass" value={lab.mass} min={0.2} max={4} step={0.1} onChange={(v) => set('mass', v)} />
            </fieldset>
          )}
          <fieldset>
            <legend>Sequence</legend>
            <RangeField label="Delay" value={lab.delay} min={0} max={1000} step={10} unit=" ms" onChange={(v) => set('delay', v)} />
            <RangeField label="Stagger" value={lab.stagger} min={0} max={200} step={5} unit=" ms" onChange={(v) => set('stagger', v)} />
            <RangeField label="Items" value={lab.count} min={1} max={8} onChange={(v) => set('count', v)} />
          </fieldset>
          <fieldset>
            <legend>From values (animate to rest)</legend>
            <RangeField label="Scale" value={lab.scale} min={0} max={2} step={0.01} onChange={(v) => set('scale', v)} />
            <RangeField label="Opacity" value={lab.opacity} min={0} max={1} step={0.05} onChange={(v) => set('opacity', v)} />
            <RangeField label="Translate X" value={lab.x} min={-120} max={120} unit=" px" onChange={(v) => set('x', v)} />
            <RangeField label="Translate Y" value={lab.y} min={-120} max={120} unit=" px" onChange={(v) => set('y', v)} />
            <RangeField label="Rotation" value={lab.rotate} min={-360} max={360} unit="°" onChange={(v) => set('rotate', v)} />
          </fieldset>
          <Checkbox
            label="Reduced motion"
            description="Application-level preference: transforms are skipped, opacity still animates."
            checked={reduced}
            onChange={(e) => setPreference(e.target.checked ? 'reduced' : 'full')}
          />
          {preference !== 'system' && (
            <Button variant="ghost" size="sm" onClick={() => setPreference('system')}>
              Follow system setting
            </Button>
          )}
          <div className="demo-row">
            <Button variant="primary" type="submit" icon="arrow-up">
              Replay
            </Button>
            <Button
              onClick={() => {
                setLab(defaultLab);
                replay();
              }}
            >
              Reset
            </Button>
          </div>
        </form>
        <div className="lab-output">
          <MotionPreview state={lab} runKey={runKey} reduced={reduced} />
          <MotionCurve state={lab} />
          <section aria-labelledby="lab-code">
            <div className="code-head">
              <h2 id="lab-code" className="demo-section-title">
                Code
              </h2>
              <Button
                size="sm"
                icon="copy"
                onClick={async () => {
                  setCopied((await copyText(code)) ? 'Copied' : 'Copy failed');
                }}
              >
                Copy
              </Button>
            </div>
            {/* Scrollable region: focusable so keyboard users can scroll it. */}
            {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
            <pre className="code-block" tabIndex={0} aria-label="Generated code">
              <code>{code}</code>
            </pre>
            <p role="status" className="demo-note">
              {copied}
            </p>
          </section>
        </div>
      </div>
      <Section title="Motion tokens" id="motion-token-reference" description='Generated from the canonical token file. Reduced values apply with prefers-reduced-motion or data-motion="reduced".'>
        <p className="result-count">
          <Badge tone="info" variant="soft">
            {motionTokenRows.length} tokens
          </Badge>
        </p>
        <Table caption="Motion tokens" captionHidden columns={columns} rows={motionTokenRows} getRowKey={(r) => r.path} dense />
      </Section>
    </>
  );
}
