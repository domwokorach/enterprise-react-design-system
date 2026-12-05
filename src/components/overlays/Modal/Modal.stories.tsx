import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Modal, ModalFrame } from './index.js';
import { Button, Switch } from '@/index';
const meta = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Built on native `<dialog>`: focus is contained, Escape and backdrop click close it, and focus returns to the opener.' } } },
} satisfies Meta<typeof Modal>;
export default meta;
type Story = StoryObj<typeof meta>;
const Template = ({ size }: { size?: 'sm' | 'md' | 'lg' }) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>
        Open modal
      </Button>
      <Modal
        open={open}
        size={size}
        title="Super modal title"
        description="Experience the new look and enhanced abilities."
        onClose={() => setOpen(false)}
        footer={
          <>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => setOpen(false)}>
              Apply
            </Button>
          </>
        }
      >
        <Switch label="Enable beta features" fullWidth />
      </Modal>
    </>
  );
};
export const Default: Story = { args: { open: false, title: '', onClose: () => undefined }, render: () => <Template /> };
export const Small: Story = { args: Default.args!, render: () => <Template size="sm" /> };
export const StaticPreview: Story = {
  args: Default.args!,
  render: () => (
    <div className="eds-modal-preview" role="group" aria-label="Preview">
      <ModalFrame title="Super modal title" onClose={() => undefined} footer={<Button variant="primary">Apply</Button>}>
        <p>Static preview of the modal layout.</p>
      </ModalFrame>
    </div>
  ),
};
