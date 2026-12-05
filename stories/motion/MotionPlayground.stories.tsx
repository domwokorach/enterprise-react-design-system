import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Button, motionTokens, useMotion } from '@/index';
import { MotionCurve, MotionPreview, defaultLab, labCode, type EasingName, type LabState } from '../../apps/showcase/src/motion/MotionLab';

type Args = LabState & { reducedMotion: boolean };

const range = (min: number, max: number, step = 1) => ({ control: { type: 'range' as const, min, max, step } });

const meta: Meta<Args> = {
  title: 'Motion Design/Playground',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Interactive controls for duration, delay, easing, spring, scale, opacity, translation, rotation, stagger and reduced motion. Press Replay after changing a control. The initial values are the motion tokens.',
      },
    },
  },
  args: { ...defaultLab, reducedMotion: false },
  argTypes: {
    mode: { control: 'inline-radio', options: ['tween', 'spring'] },
    duration: { ...range(0, 1500, 10), description: 'ms (tween)' },
    delay: { ...range(0, 1000, 10), description: 'ms' },
    easing: { control: 'select', options: Object.keys(motionTokens.easing) as EasingName[] },
    stiffness: range(20, 800),
    damping: range(1, 80),
    mass: range(0.2, 4, 0.1),
    scale: range(0, 2, 0.01),
    opacity: range(0, 1, 0.05),
    x: range(-120, 120),
    y: range(-120, 120),
    rotate: range(-360, 360),
    stagger: { ...range(0, 200, 5), description: 'ms between items' },
    count: range(1, 8),
    reducedMotion: { control: 'boolean', description: 'Skip transform animation (Motion reducedMotion="always")' },
  },
};
export default meta;
type Story = StoryObj<Args>;

function Playground(args: Args) {
  const [run, setRun] = useState(0);
  const { reduced } = useMotion();
  const { reducedMotion, ...state } = args;
  return (
    <div className="demo-stack" style={{ maxWidth: 720 }}>
      <MotionPreview state={state} runKey={run} reduced={reducedMotion || reduced} />
      <div className="demo-row">
        <Button variant="primary" onClick={() => setRun((r) => r + 1)}>
          Replay
        </Button>
      </div>
      <MotionCurve state={state} />
      {/* Scrollable region: focusable so keyboard users can scroll it. */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <pre tabIndex={0} aria-label="Generated code" style={{ margin: 0, padding: 12, overflow: 'auto', background: 'var(--eds-color-semantic-surface-muted)', borderRadius: 4, fontSize: 13 }}>
        <code>{labCode(state)}</code>
      </pre>
    </div>
  );
}

export const Tween: Story = { render: (args) => <Playground {...args} /> };
export const Spring: Story = { args: { mode: 'spring' }, render: (args) => <Playground {...args} /> };
export const StaggeredList: Story = { args: { count: 6, x: -24, y: 0, stagger: 60, scale: 1 }, render: (args) => <Playground {...args} /> };
export const ReducedMotion: Story = { args: { reducedMotion: true, y: 48, scale: 0.6, rotate: 30 }, render: (args) => <Playground {...args} /> };
