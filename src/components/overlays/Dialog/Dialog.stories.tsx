import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Dialog } from './index.js';
import { Button } from '@/index';
const meta = { title: 'Components/Dialog', component: Dialog, tags: ['autodocs'] } satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;
const base = { open: false, title: '', description: '', onConfirm: () => undefined, onCancel: () => undefined };
const Template = ({ danger }: { danger?: boolean }) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant={danger ? 'danger' : 'primary'} onClick={() => setOpen(true)}>
        {danger ? 'Delete…' : 'Publish…'}
      </Button>
      <Dialog
        open={open}
        tone={danger ? 'danger' : 'default'}
        title={danger ? 'Delete this project?' : 'Publish changes?'}
        description={danger ? 'This cannot be undone.' : 'Everyone with the link will see the update.'}
        confirmLabel={danger ? 'Delete' : 'Publish'}
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
};
export const Confirm: Story = { args: base, render: () => <Template /> };
export const Destructive: Story = { args: base, render: () => <Template danger /> };
