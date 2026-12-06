import { useState, type ReactNode } from 'react';
import { ActionMenu, Avatar, Button, Icon, Label, Message, Modal, ModalFrame, Surface, Switch, TextField, type IconName, type Tone } from '@/index';
import { PageHeader } from '../components';

const galleryIcons: IconName[] = [
  'alert-circle',
  'archive',
  'bell',
  'message',
  'clipboard',
  'document',
  'file',
  'copy',
  'folder',
  'people',
  'home',
  'info',
  'mail',
  'lock',
  'logout',
  'help',
  'user',
  'tag',
  'thumb',
  'trash',
  'edit',
  'settings',
  'move',
  'search',
];
const tones: Tone[] = ['neutral', 'info', 'positive', 'negative', 'warning'];
const headers = ['Message Header', 'Info theme', 'Positive theme', 'Negative theme', 'Warning theme'];
const options = ['Email notifications', 'Workspace updates', 'High contrast preference'];

function Block({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={`gallery-section ${className ?? ''}`} aria-label={title}>
      <h2 aria-hidden="true">{title}</h2>
      {children}
    </section>
  );
}

export function Gallery() {
  const [selected, setSelected] = useState('Sign');
  const [open, setOpen] = useState(false);
  const [flags, setFlags] = useState([true, false, false]);
  const [draft, setDraft] = useState(flags);
  const [status, setStatus] = useState('');
  const [preview, setPreview] = useState(true);

  const toggle = (values: boolean[], i: number, v: boolean) => values.map((x, j) => (j === i ? v : x));
  const begin = () => {
    setDraft([...flags]);
    setOpen(true);
  };
  const settings = (values: boolean[], set: (v: boolean[]) => void) => (
    <div className="settings-list">
      {options.map((label, i) => (
        <div className="settings-row" key={label}>
          <span aria-hidden="true">{label}</span>
          <Switch label={label} hideLabel checked={!!values[i]} onChange={(v) => set(toggle(values, i, v))} />
        </div>
      ))}
    </div>
  );

  return (
    <>
      <PageHeader title="Gallery" description="The reference screenshot rebuilt from live components." />
      <div className="gallery-canvas">
        <div className="gallery">
          <div className="gallery-left">
            <div className="gallery-top">
              <Block title="Icons">
                <div className="icon-grid">
                  {galleryIcons.map((name) => (
                    <span key={name} title={name}>
                      <Icon name={name} label={name} />
                    </span>
                  ))}
                </div>
              </Block>
              <Block title="Buttons">
                <div className="button-grid">
                  <Button onClick={() => setStatus('Action selected')}>Action</Button>
                  <Button variant="subtle" onClick={() => setStatus('Secondary action selected')}>
                    Action
                  </Button>
                  <Button disabled>Action</Button>
                  <Button variant="primary" onClick={begin}>
                    Action
                  </Button>
                  <Button variant="primary" onClick={() => setStatus('Primary action selected')}>
                    Action
                  </Button>
                  <Button variant="primary" disabled>
                    Action
                  </Button>
                </div>
              </Block>
            </div>
            <Block title="Forms">
              <div className="stack">
                <TextField label="Form field" placeholder="Placeholder text" />
                <TextField label="Form field with help" placeholder="Placeholder text" helperText="Form field helper text" />
                <TextField label="Required form field" required placeholder="Placeholder text" error="Form field helper text" />
              </div>
            </Block>
            <Block title="Colors">
              <div className="palette-stack">
                {['neutral', 'blue', 'green'].map((p) => (
                  <div className="palette" key={p} role="img" aria-label={`${p} palette, ten steps from light to dark`}>
                    {Array.from({ length: 10 }, (_, i) => (
                      <span key={i} title={`${p}-${(i + 1) * 100}`} style={{ background: `var(--eds-color-${p}-${(i + 1) * 100})` }} />
                    ))}
                  </div>
                ))}
              </div>
            </Block>
            <div className="gallery-bottom">
              <Block title="Menus">
                <ActionMenu
                  heading="Menu Heading"
                  items={(['Logout', 'Support', 'Edit', 'Move', 'Sign', 'Delete'] as const).map((label, i) => ({
                    label,
                    icon: ({ Logout: 'logout', Support: 'settings', Edit: 'edit', Move: 'move', Sign: 'edit', Delete: 'trash' } as const)[label],
                    disabled: label === 'Edit',
                    selected: label === selected,
                    separatorBefore: i === 2,
                    onSelect: () => {
                      setSelected(label);
                      setStatus(`${label} selected`);
                    },
                  }))}
                />
              </Block>
              <Block title="Surfaces">
                <div className="stack">
                  <Surface className="sample-surface" />
                  <Surface subtle className="sample-surface" />
                </div>
              </Block>
            </div>
          </div>
          <div className="gallery-mid">
            <Block title="Messages">
              <div className="stack">
                {tones.map((tone, i) => (
                  <Message key={tone} tone={tone} heading={headers[i]!}>
                    Oh snap! Change a few things up and try submitting again.
                  </Message>
                ))}
              </div>
            </Block>
          </div>
          <div className="gallery-small">
            <Block title="Avatars">
              <div className="avatar-grid">
                <Avatar name="PDF document" initials="PDF" />
                <Avatar name="Jamie Morgan" tone="blue" />
                <Avatar name="Lee Patel" tone="pale" />
                <Avatar name="Messages" icon="message" />
                <Avatar name="Document" icon="file" tone="blue" />
                <Avatar name="Account" icon="user" tone="pale" />
              </div>
            </Block>
            <Block title="Labels">
              <div className="label-stack">
                {(['blue', 'green', 'purple'] as const).flatMap((tone) =>
                  (['solid', 'soft'] as const).map((appearance) => (
                    <Label key={tone + appearance} tone={tone} appearance={appearance} dot={tone !== 'blue' && appearance === 'solid' ? 'hollow' : 'filled'} count={616}>
                      Label
                    </Label>
                  )),
                )}
              </div>
            </Block>
          </div>
          <div className="gallery-right">
            <Block title="Typography">
              <div className="type-samples">
                <div className="display">Display XL</div>
                <div className="headings">
                  <div className="h4xl">Heading 4xL</div>
                  <div className="h3xl">Heading 3xL</div>
                  <div className="h2xl">Heading 2xL</div>
                  <div className="hxl">Heading xl</div>
                </div>
                <div className="body-samples">
                  <div>Body lg San Francisco 12345</div>
                  <div>Body md San Francisco 12345</div>
                  <div>Body sm San Francisco 12345</div>
                </div>
              </div>
            </Block>
          </div>
          <div className="gallery-modal">
            <Block title="Modal">
              {preview ? (
                <div className="eds-modal-preview" role="group" aria-labelledby="preview-title">
                  <ModalFrame
                    title="Super modal title"
                    titleId="preview-title"
                    onClose={() => setPreview(false)}
                    footer={
                      <>
                        <Button onClick={() => setPreview(false)}>Cancel</Button>
                        <Button variant="primary" onClick={begin}>
                          Apply
                        </Button>
                      </>
                    }
                  >
                    <p>Experience the new look and enhanced abilities. Configure the settings for your workspace.</p>
                    {settings(flags, setFlags)}
                  </ModalFrame>
                </div>
              ) : (
                <Button onClick={() => setPreview(true)}>Show modal preview</Button>
              )}
              <div className="dialog-launch">
                <Button variant="primary" onClick={begin}>
                  Open modal
                </Button>
              </div>
            </Block>
          </div>
        </div>
      </div>
      <div role="status" className="eds-sr-only">
        {status}
      </div>
      <Modal
        open={open}
        title="Super modal title"
        onClose={() => setOpen(false)}
        footer={
          <>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button
              variant="primary"
              onClick={() => {
                setFlags(draft);
                setStatus('Settings applied');
                setOpen(false);
              }}
            >
              Apply
            </Button>
          </>
        }
      >
        <p>Configure the settings for your workspace.</p>
        {settings(draft, setDraft)}
      </Modal>
    </>
  );
}
