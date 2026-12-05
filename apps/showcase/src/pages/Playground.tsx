import { useState, type ReactNode } from 'react';
import { Alert, Avatar, Badge, Button, IconButton, Label, Message, Select, Spinner, Switch, TextField, Typography, iconNames, type IconName } from '@/index';
import { PageHeader, copyText } from '../components';

type Value = string | boolean | number;
type Values = Record<string, Value>;

interface Control {
  key: string;
  label: string;
  type: 'select' | 'boolean' | 'text';
  options?: string[];
  default: Value;
}
interface Entry {
  id: string;
  name: string;
  controls: Control[];
  render: (v: Values) => ReactNode;
  /** JSX tag name. */ tag: string;
  /** Prop that holds children text, if any. */ children?: string;
}

const sel = (key: string, options: string[], d: string): Control => ({ key, label: key, type: 'select', options, default: d });
const bool = (key: string, d = false): Control => ({ key, label: key, type: 'boolean', default: d });
const text = (key: string, d: string): Control => ({ key, label: key, type: 'text', default: d });
const icon = (key: string): Control => sel(key, ['', ...iconNames], '');

const entries: Entry[] = [
  {
    id: 'button',
    name: 'Button',
    tag: 'Button',
    children: 'children',
    controls: [
      text('children', 'Save changes'),
      sel('variant', ['secondary', 'primary', 'subtle', 'danger', 'ghost'], 'secondary'),
      sel('size', ['sm', 'md', 'lg'], 'md'),
      icon('icon'),
      bool('disabled'),
      bool('loading'),
      bool('fullWidth'),
    ],
    render: (v) => (
      <Button variant={v.variant as 'primary'} size={v.size as 'md'} icon={(v.icon || undefined) as IconName | undefined} disabled={!!v.disabled} loading={!!v.loading} fullWidth={!!v.fullWidth}>
        {String(v.children)}
      </Button>
    ),
  },
  {
    id: 'iconbutton',
    name: 'IconButton',
    tag: 'IconButton',
    controls: [icon('icon'), text('label', 'Settings'), sel('variant', ['ghost', 'secondary', 'subtle', 'primary'], 'ghost'), sel('size', ['sm', 'md', 'lg'], 'md'), bool('disabled')],
    render: (v) => <IconButton icon={(v.icon || 'settings') as IconName} label={String(v.label)} variant={v.variant as 'ghost'} size={v.size as 'md'} disabled={!!v.disabled} />,
  },
  {
    id: 'badge',
    name: 'Badge',
    tag: 'Badge',
    children: 'children',
    controls: [
      text('children', 'Active'),
      sel('tone', ['neutral', 'info', 'positive', 'negative', 'warning', 'purple'], 'positive'),
      sel('variant', ['soft', 'solid', 'outline'], 'soft'),
      sel('size', ['sm', 'md'], 'md'),
    ],
    render: (v) => (
      <Badge tone={v.tone as 'info'} variant={v.variant as 'soft'} size={v.size as 'md'}>
        {String(v.children)}
      </Badge>
    ),
  },
  {
    id: 'message',
    name: 'Message',
    tag: 'Message',
    children: 'children',
    controls: [
      text('heading', 'Info theme'),
      text('children', 'Oh snap! Change a few things up and try submitting again.'),
      sel('tone', ['neutral', 'info', 'positive', 'negative', 'warning'], 'info'),
    ],
    render: (v) => (
      <Message tone={v.tone as 'info'} heading={String(v.heading)}>
        {String(v.children)}
      </Message>
    ),
  },
  {
    id: 'alert',
    name: 'Alert',
    tag: 'Alert',
    children: 'children',
    controls: [text('title', 'Heads up'), text('children', 'Something needs your attention.'), sel('tone', ['neutral', 'info', 'positive', 'negative', 'warning'], 'warning')],
    render: (v) => (
      <Alert tone={v.tone as 'info'} title={String(v.title)}>
        {String(v.children)}
      </Alert>
    ),
  },
  {
    id: 'textfield',
    name: 'TextField',
    tag: 'TextField',
    controls: [
      text('label', 'Email'),
      text('placeholder', 'name@example.com'),
      text('helperText', 'We never share your email.'),
      text('error', ''),
      sel('size', ['sm', 'md', 'lg'], 'md'),
      bool('required'),
      bool('disabled'),
    ],
    render: (v) => (
      <TextField
        label={String(v.label)}
        placeholder={String(v.placeholder)}
        helperText={String(v.helperText) || undefined}
        error={String(v.error) || undefined}
        size={v.size as 'md'}
        required={!!v.required}
        disabled={!!v.disabled}
      />
    ),
  },
  {
    id: 'switch',
    name: 'Switch',
    tag: 'Switch',
    controls: [text('label', 'Email notifications'), bool('disabled'), bool('hideLabel'), sel('labelPosition', ['end', 'start'], 'end')],
    render: (v) => <Switch label={String(v.label)} disabled={!!v.disabled} hideLabel={!!v.hideLabel} labelPosition={v.labelPosition as 'end'} />,
  },
  {
    id: 'avatar',
    name: 'Avatar',
    tag: 'Avatar',
    controls: [text('name', 'Jamie Morgan'), sel('tone', ['neutral', 'blue', 'pale'], 'blue'), sel('size', ['sm', 'md', 'lg'], 'lg'), icon('icon')],
    render: (v) => <Avatar name={String(v.name)} tone={v.tone as 'blue'} size={v.size as 'lg'} icon={(v.icon || undefined) as IconName | undefined} />,
  },
  {
    id: 'label',
    name: 'Label',
    tag: 'Label',
    children: 'children',
    controls: [text('children', 'Label'), sel('tone', ['blue', 'green', 'purple'], 'blue'), sel('appearance', ['solid', 'soft'], 'solid'), sel('dot', ['filled', 'hollow'], 'filled')],
    render: (v) => (
      <Label tone={v.tone as 'blue'} appearance={v.appearance as 'solid'} dot={v.dot as 'filled'} count={616}>
        {String(v.children)}
      </Label>
    ),
  },
  {
    id: 'spinner',
    name: 'Spinner',
    tag: 'Spinner',
    controls: [sel('size', ['sm', 'md', 'lg'], 'md'), text('label', 'Loading')],
    render: (v) => <Spinner size={v.size as 'md'} label={String(v.label)} />,
  },
  {
    id: 'typography',
    name: 'Typography',
    tag: 'Typography',
    children: 'children',
    controls: [
      text('children', 'The quick brown fox'),
      sel('variant', ['display', 'heading-4xl', 'heading-3xl', 'heading-2xl', 'heading-xl', 'body-lg', 'body-md', 'body-sm', 'caption'], 'heading-2xl'),
      sel('tone', ['default', 'muted', 'info', 'positive', 'negative', 'warning'], 'default'),
      bool('truncate'),
    ],
    render: (v) => (
      <Typography as="div" variant={v.variant as 'body-md'} tone={v.tone as 'default'} truncate={!!v.truncate}>
        {String(v.children)}
      </Typography>
    ),
  },
];

/** Build the JSX for the current props, omitting values equal to the control default. */
export function toJsx(entry: Entry, values: Values): string {
  const props = entry.controls
    .filter((c) => c.key !== entry.children && values[c.key] !== c.default && values[c.key] !== '')
    .map((c) => {
      const v = values[c.key];
      if (typeof v === 'boolean') return v ? c.key : `${c.key}={false}`;
      return `${c.key}="${v}"`;
    });
  const required = entry.controls
    .filter((c) => c.type === 'text' && c.key !== entry.children && !props.some((p) => p.startsWith(`${c.key}=`)) && ['label', 'name', 'heading'].includes(c.key))
    .map((c) => `${c.key}="${values[c.key]}"`);
  const attrs = [...required, ...props];
  const open = `<${entry.tag}${attrs.length ? ' ' + attrs.join(' ') : ''}`;
  return entry.children ? `${open}>${values[entry.children]}</${entry.tag}>` : `${open} />`;
}

const defaults = (e: Entry): Values => Object.fromEntries(e.controls.map((c) => [c.key, c.default]));

export function Playground() {
  const [id, setId] = useState(entries[0]!.id);
  const entry = entries.find((e) => e.id === id)!;
  const [all, setAll] = useState<Record<string, Values>>(() => Object.fromEntries(entries.map((e) => [e.id, defaults(e)])));
  const [copied, setCopied] = useState('');
  const values = all[id]!;
  const set = (key: string, v: Value) => setAll({ ...all, [id]: { ...values, [key]: v } });
  const code = toJsx(entry, values);

  return (
    <>
      <PageHeader title="Playground" description="Choose a component, change its props and copy the JSX." />
      <div className="playground">
        <section aria-labelledby="pg-controls" className="playground-controls">
          <h2 id="pg-controls" className="demo-section-title">
            Controls
          </h2>
          <div className="demo-stack">
            <Select label="Component" options={entries.map((e) => ({ value: e.id, label: e.name }))} value={id} onChange={(e) => setId(e.target.value)} />
            {entry.controls.map((c) => {
              const v = values[c.key]!;
              if (c.type === 'boolean') return <Switch key={`${id}-${c.key}`} label={c.label} checked={!!v} onChange={(x) => set(c.key, x)} />;
              if (c.type === 'select')
                return (
                  <Select
                    key={`${id}-${c.key}`}
                    label={c.label}
                    size="sm"
                    options={c.options!.map((o) => ({ value: o, label: o || '(none)' }))}
                    value={String(v)}
                    onChange={(e) => set(c.key, e.target.value)}
                  />
                );
              return <TextField key={`${id}-${c.key}`} label={c.label} size="sm" value={String(v)} onChange={(e) => set(c.key, e.target.value)} />;
            })}
          </div>
        </section>
        <div className="playground-output">
          <section aria-labelledby="pg-preview">
            <h2 id="pg-preview" className="demo-section-title">
              Preview
            </h2>
            <div className="playground-preview" data-testid="playground-preview">
              {entry.render(values)}
            </div>
          </section>
          <section aria-labelledby="pg-code">
            <div className="code-head">
              <h2 id="pg-code" className="demo-section-title">
                JSX
              </h2>
              <Button
                size="sm"
                icon="copy"
                onClick={async () => {
                  setCopied((await copyText(code)) ? 'Copied to clipboard' : 'Copy failed: select the code manually');
                }}
              >
                Copy
              </Button>
            </div>
            {/* Scrollable region must be keyboard focusable (axe: scrollable-region-focusable). */}
            {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
            <pre className="code-block" tabIndex={0} aria-label="Generated JSX">
              <code data-testid="playground-code">{code}</code>
            </pre>
            <p role="status" className="demo-note">
              {copied}
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
