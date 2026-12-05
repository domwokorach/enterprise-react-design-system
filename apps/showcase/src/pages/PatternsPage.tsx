import { useState } from 'react';
import { m } from 'motion/react';
import { Badge, Button, Modal, Progress, Spinner, Skeleton, Switch, Table, MotionScope, useMotion, type TableColumn } from '@/index';
import { discouragedPatterns, motionPatterns, type MotionPatternRow } from '@stories/motion/motion-data.generated';
import { PageHeader, Section } from '../components';
import { MotionPreview, defaultLab } from '../motion/MotionLab';
import { AccordionDemo } from '../animated';

const patternColumns: TableColumn<MotionPatternRow>[] = [
  { key: 'name', header: 'Pattern', rowHeader: true, sortable: true },
  {
    key: 'tier',
    header: 'Tier',
    sortable: true,
    cell: (p) => (
      <Badge tone={p.tier === 'productive' ? 'info' : 'purple'} variant="soft">
        {p.tier}
      </Badge>
    ),
  },
  { key: 'components', header: 'Components', cell: (p) => p.components.join(', ') },
  { key: 'communicates', header: 'Communicates' },
  { key: 'reduced', header: 'Reduced-motion alternative' },
];

function Interruptible() {
  const [on, setOn] = useState(false);
  const { presets } = useMotion();
  return (
    <MotionScope>
      <div className="demo-stack">
        <div className="demo-row">
          <Button aria-pressed={on} onClick={() => setOn((v) => !v)}>
            Toggle (click rapidly)
          </Button>
          <span role="status" className="demo-note" style={{ margin: 0 }}>
            State: {on ? 'moved' : 'rest'}. The state changes on the click; the animation follows and can reverse mid-flight.
          </span>
        </div>
        <div className="lab-stage" style={{ justifyContent: 'flex-start', minHeight: 100 }}>
          <m.div className="lab-box" animate={{ x: on ? 240 : 0 }} transition={presets.spring} />
        </div>
      </div>
    </MotionScope>
  );
}

function PauseDemo() {
  const { paused, setPaused } = useMotion();
  return (
    <div className="demo-stack">
      <Switch label="Pause continuous animations" checked={paused} onChange={setPaused} />
      <div className="demo-row">
        <Spinner label="Loading" />
        <div style={{ width: 160 }}>
          <Skeleton lines={2} />
        </div>
        <div style={{ width: 220 }}>
          <Progress label="Syncing" />
        </div>
      </div>
      <p className="demo-note">
        Applies to the spinner ring, skeleton shimmer and indeterminate bar through <code>data-motion-paused</code>. WCAG 2.2.2 requires a way to pause moving content that lasts more than five
        seconds.
      </p>
    </div>
  );
}

function FocusDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <Modal
        open={open}
        title="Focus is never trapped by an animation"
        description="Focus moves in immediately, Tab stays inside, and Escape returns focus to the opener at once."
        onClose={() => setOpen(false)}
        footer={
          <Button variant="primary" onClick={() => setOpen(false)}>
            Close
          </Button>
        }
      >
        <p>Try pressing Tab, Shift+Tab and Escape while the dialog is still animating.</p>
      </Modal>
    </>
  );
}

export function PatternsPage() {
  const { reduced } = useMotion();
  return (
    <>
      <PageHeader title="Design patterns and accessibility" description="Approved motion patterns, the patterns to avoid, and working demonstrations of the accessibility requirements for motion." />
      <Section
        id="approved"
        title="Approved patterns"
        description="Productive motion supports repeated work (150 ms or less to 300 ms). Expressive motion is reserved for moments of feedback and hierarchy."
      >
        <Table caption="Approved motion patterns" captionHidden columns={patternColumns} rows={motionPatterns} getRowKey={(p) => p.id} dense />
      </Section>
      <Section id="discouraged" title="Discouraged patterns">
        <ul className="demo-stack" style={{ margin: 0, paddingInlineStart: 20 }}>
          {discouragedPatterns.map((d) => (
            <li key={d.pattern}>
              <strong>{d.pattern}.</strong> {d.why} <em>Instead:</em> {d.instead}
            </li>
          ))}
        </ul>
      </Section>
      <Section
        id="a11y-reduced"
        title="Reduced motion"
        description={`Currently ${reduced ? 'reduced' : 'full'}. Left: follows your settings. Right: always reduced (transforms skipped, opacity kept).`}
      >
        <div className="demo-grid-2">
          <div>
            <p className="demo-note">Your setting</p>
            <MotionPreview state={{ ...defaultLab, count: 3, y: 40, scale: 0.6, rotate: 20 }} runKey={reduced ? 1 : 0} />
          </div>
          <div>
            <p className="demo-note">Reduced</p>
            <MotionPreview reduced state={{ ...defaultLab, count: 3, y: 40, scale: 0.6, rotate: 20 }} runKey={reduced ? 1 : 0} />
          </div>
        </div>
      </Section>
      <Section id="a11y-interrupt" title="Interruptible animation" description="Nothing waits for an animation to finish.">
        <Interruptible />
      </Section>
      <Section id="a11y-pause" title="Pause control for continuous animation">
        <PauseDemo />
      </Section>
      <Section id="a11y-focus" title="Focus management during transitions">
        <FocusDemo />
      </Section>
      <Section id="a11y-keyboard" title="Keyboard operation while content moves" description="Use Tab, Enter, Space and the arrow keys on the accordion headers while panels animate.">
        <AccordionDemo multiple />
      </Section>
      <Section
        id="a11y-alternatives"
        title="Non-animated alternatives"
        description="Information is never carried by motion alone: progress exposes its value as text and a progressbar role, charts offer a data table, toasts are announced through live regions, and errors use text and an icon."
      >
        <Progress label="Export" value={72} showValue />
      </Section>
      <Section id="a11y-wcag" title="WCAG coverage">
        <ul style={{ margin: 0, paddingInlineStart: 20 }}>
          <li>
            <strong>2.2.2 Pause, Stop, Hide:</strong> pause control; spinner and shimmer stop under reduced motion.
          </li>
          <li>
            <strong>2.3.1 Three Flashes:</strong> no component flashes; the only repeating effects are slow fades and slides.
          </li>
          <li>
            <strong>2.3.3 Animation from Interactions (AAA):</strong> reduced-motion tokens remove travel and scaling.
          </li>
          <li>
            <strong>2.1.1 Keyboard, 2.4.3 Focus Order:</strong> verified by tests/motion.spec.ts during transitions.
          </li>
          <li>
            <strong>2.5.7 Dragging Movements:</strong> sortable lists provide Move up and Move down buttons.
          </li>
        </ul>
      </Section>
    </>
  );
}
