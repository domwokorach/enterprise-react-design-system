import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../../actions/Button/index.js';
import { ToastProvider, useToast } from './index.js';

function Demo() {
  const { toast, dismiss } = useToast();
  return (
    <div className="sb-row">
      <Button onClick={() => toast({ tone: 'positive', title: 'Changes saved', description: 'Your workspace settings were updated.' })}>Success</Button>
      <Button onClick={() => toast({ tone: 'negative', title: 'Upload failed', description: 'report.pdf is larger than 25 MB.' })}>Error</Button>
      <Button onClick={() => toast({ tone: 'info', title: 'Message archived', action: { label: 'Undo', onSelect: () => toast({ tone: 'neutral', title: 'Archive undone' }) } })}>With action</Button>
      <Button variant="ghost" onClick={() => dismiss()}>
        Clear all
      </Button>
    </div>
  );
}

const meta = {
  title: 'Components/Toast',
  component: ToastProvider,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Wrap the app in `ToastProvider`, then call `useToast().toast(...)`. Toasts are announced politely and respect reduced motion.' } } },
} satisfies Meta<typeof ToastProvider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { children: null },
  render: () => (
    <ToastProvider>
      <Demo />
    </ToastProvider>
  ),
};
