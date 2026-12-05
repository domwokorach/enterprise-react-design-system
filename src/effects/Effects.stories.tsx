import type { Meta, StoryObj } from '@storybook/react';
import { AnimatedBorder, AnimatedGradientText, BentoCard, BentoGrid, DotPattern, GridPattern, Marquee, NumberTicker, ShimmerButton, SpotlightCard } from './index.js';
import '@/styles/effects.css';

const meta = {
  title: 'Marketing Components/Effects',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Optional expressive effects from the separate `./effects` entry point (and `effects.css`). They are not part of the core bundle, each has a static reduced-motion alternative, and none is required by the enterprise components.',
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Buttons: Story = { render: () => <ShimmerButton>Get started</ShimmerButton> };
export const GradientText: Story = {
  render: () => (
    <h2 style={{ fontSize: 40, margin: 0 }}>
      Design at <AnimatedGradientText>enterprise scale</AnimatedGradientText>
    </h2>
  ),
};
export const Ticker: Story = {
  render: () => (
    <p style={{ fontSize: 48, margin: 0 }}>
      <NumberTicker value={128400} locale="en-GB" /> components shipped
    </p>
  ),
};
export const Logos: Story = {
  render: () => (
    <Marquee duration={20}>
      {['Acme', 'Globex', 'Initech', 'Umbrella', 'Hooli'].map((n) => (
        <strong key={n} style={{ padding: '0 24px' }}>
          {n}
        </strong>
      ))}
    </Marquee>
  ),
};
export const Border: Story = { render: () => <AnimatedBorder style={{ maxWidth: 360 }}>Highlighted plan</AnimatedBorder> };
export const Patterns: Story = {
  render: () => (
    <div style={{ position: 'relative', height: 200, overflow: 'hidden', border: '1px solid var(--eds-color-semantic-divider)', borderRadius: 8 }}>
      <GridPattern />
      <DotPattern style={{ opacity: 0.5 }} size={14} />
    </div>
  ),
};
export const Bento: Story = {
  render: () => (
    <BentoGrid>
      <BentoCard title="Tokens" description="One source, many outputs." span={2} />
      <BentoCard title="Accessible" description="React Aria foundation." />
      <BentoCard title="Motion" description="Interruptible and reduced-motion aware." />
      <BentoCard title="Themes" description="Light, dark and brands." span={2} />
    </BentoGrid>
  ),
};
export const Spotlight: Story = { render: () => <SpotlightCard style={{ padding: 32, maxWidth: 360 }}>Move the pointer over this card.</SpotlightCard> };
