import { useRef, useState } from 'react';
import { Button, Dialog, Dropdown, Modal, Select, TextField } from '@/index';
import { PageHeader, Section } from '../components';

export function ModalsPage() {
  const [basic, setBasic] = useState(false);
  const [form, setForm] = useState(false);
  const [long, setLong] = useState(false);
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [sized, setSized] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [info, setInfo] = useState(false);
  const [log, setLog] = useState('');
  const nameRef = useRef<HTMLInputElement>(null);

  return (
    <>
      <PageHeader title="Modals" description="Native dialogs: the page behind becomes inert, focus stays inside, Escape closes and focus returns to the button that opened it." />
      <Section title="Basic modal" id="basic" description="Press Escape, use the close button, click the backdrop or choose an action.">
        <Button variant="primary" onClick={() => setBasic(true)}>
          Open basic modal
        </Button>
        <Modal
          open={basic}
          title="Basic modal"
          description="This modal has a description and two actions."
          onClose={() => setBasic(false)}
          footer={
            <>
              <Button onClick={() => setBasic(false)}>Cancel</Button>
              <Button
                variant="primary"
                onClick={() => {
                  setLog('Basic modal confirmed');
                  setBasic(false);
                }}
              >
                Confirm
              </Button>
            </>
          }
        >
          <p>Focus moved to the first focusable element, the close button. Tab cycles inside the dialog.</p>
        </Modal>
      </Section>
      <Section title="Modal with a form" id="form-modal" description="Initial focus is set to the first field.">
        <Button onClick={() => setForm(true)}>Invite a teammate</Button>
        <Modal
          open={form}
          title="Invite a teammate"
          initialFocusRef={nameRef}
          onClose={() => setForm(false)}
          footer={
            <>
              <Button onClick={() => setForm(false)}>Cancel</Button>
              <Button variant="primary" type="submit" form="invite-form">
                Send invite
              </Button>
            </>
          }
        >
          <form
            id="invite-form"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              setLog('Invite sent');
              setForm(false);
            }}
            className="demo-stack"
          >
            <TextField ref={nameRef} label="Name" autoComplete="off" />
            <TextField label="Email" type="email" autoComplete="off" />
            <Select
              label="Role"
              options={[
                { value: 'viewer', label: 'Viewer' },
                { value: 'editor', label: 'Editor' },
              ]}
            />
            <Dropdown
              items={[
                { id: 'a', label: 'Copy invite link' },
                { id: 'b', label: 'Share by email' },
              ]}
            >
              More options
            </Dropdown>
          </form>
        </Modal>
      </Section>
      <Section title="Sizes" id="sizes">
        <div className="demo-row">
          {(['sm', 'md', 'lg'] as const).map((s) => (
            <Button
              key={s}
              onClick={() => {
                setSize(s);
                setSized(true);
              }}
            >
              Open {s} modal
            </Button>
          ))}
        </div>
        <Modal
          open={sized}
          size={size}
          title={`Size ${size} modal`}
          onClose={() => setSized(false)}
          footer={
            <Button variant="primary" onClick={() => setSized(false)}>
              Done
            </Button>
          }
        >
          <p>Modals are never wider than the viewport, even on a small phone.</p>
        </Modal>
      </Section>
      <Section title="Scrolling content" id="long" description="The dialog scrolls inside its own bounds; the page behind is locked.">
        <Button onClick={() => setLong(true)}>Open long modal</Button>
        <Modal
          open={long}
          title="Terms of use"
          onClose={() => setLong(false)}
          footer={
            <Button variant="primary" onClick={() => setLong(false)}>
              I understand
            </Button>
          }
        >
          {Array.from({ length: 14 }, (_, i) => (
            <p key={i}>Paragraph {i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed auctor, ut labore et dolore magna aliqua, massa tellus dignissim sapien.</p>
          ))}
        </Modal>
      </Section>
      <Section title="Confirmation dialog" id="confirm" description="role=alertdialog. Destructive confirmations focus Cancel first.">
        <div className="demo-row">
          <Button variant="danger" onClick={() => setConfirm(true)}>
            Delete account…
          </Button>
          <Button onClick={() => setInfo(true)}>Publish…</Button>
        </div>
        <Dialog
          open={confirm}
          tone="danger"
          title="Delete your account?"
          description="All of your data will be removed permanently."
          confirmLabel="Delete account"
          onCancel={() => setConfirm(false)}
          onConfirm={() => {
            setLog('Account deleted');
            setConfirm(false);
          }}
        />
        <Dialog
          open={info}
          title="Publish changes?"
          description="Everyone with the link will see the latest version."
          confirmLabel="Publish"
          onCancel={() => setInfo(false)}
          onConfirm={() => {
            setLog('Changes published');
            setInfo(false);
          }}
        />
      </Section>
      <p role="status" className="demo-note">
        {log}
      </p>
    </>
  );
}
