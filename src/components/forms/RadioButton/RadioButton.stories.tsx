import type { Meta, StoryObj } from '@storybook/react';
import { RadioButton, RadioGroup } from './index.js';
const meta = {
  title: 'Components/RadioButton',
  component: RadioGroup,
  tags: ['autodocs'],
  args: { legend: 'Delivery speed', children: null },
  parameters: { docs: { description: { component: 'Native radios in a `<fieldset>`. Arrow keys move and select; Tab enters/leaves the group.' } } },
} satisfies Meta<typeof RadioGroup>;
export default meta;
type Story = StoryObj<typeof meta>;
const options = (
  <>
    <RadioButton value="standard" label="Standard" description="3–5 days" />
    <RadioButton value="express" label="Express" description="Next day" />
    <RadioButton value="pickup" label="Collect" disabled />
  </>
);
export const Default: Story = { args: { defaultValue: 'standard', children: options } };
export const Horizontal: Story = { args: { orientation: 'horizontal', children: options } };
export const Error: Story = { args: { required: true, error: 'Choose a delivery speed.', children: options } };
