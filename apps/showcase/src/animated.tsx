import { useEffect, useState } from 'react';
import {
  Accordion,
  AccordionItem,
  AnimatedIcon,
  BarChart,
  Button,
  CircularProgress,
  CommandPalette,
  Drawer,
  LineChart,
  Popover,
  Progress,
  Sidebar,
  SortableList,
  TextField,
  useToast,
  type Command,
  type SortableItem,
  type SidebarItem,
} from '@/index';

const row = (children: React.ReactNode) => <div className="demo-row">{children}</div>;

export function AnimatedIconDemo() {
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState(false);
  return row(
    <>
      <Button variant="secondary" aria-pressed={menu} onClick={() => setMenu(!menu)}>
        <AnimatedIcon name="menu" activeName="close" active={menu} size={18} />
        {menu ? 'Close' : 'Menu'}
      </Button>
      <Button variant="secondary" aria-expanded={open} onClick={() => setOpen(!open)}>
        Details
        <AnimatedIcon name="chevron-down" active={open} />
      </Button>
    </>,
  );
}

const faq = [
  {
    value: 'tokens',
    title: 'Where do motion values come from?',
    body: 'Every duration, easing, spring, distance and scale comes from tokens/design.tokens.json. Edit it, run npm run tokens, and CSS, TypeScript, JSON and Figma specs update together.',
  },
  {
    value: 'reduced',
    title: 'What changes with reduced motion?',
    body: 'Distances collapse to zero, scales to one, stagger to zero and long durations are capped at 100 ms, so content cross-fades instead of travelling.',
  },
  {
    value: 'perf',
    title: 'How is performance protected?',
    body: 'Components animate opacity and transform; the Motion feature bundle loads on demand; budgets are enforced by npm run verify:motion.',
  },
];
export function AccordionDemo({ multiple = false }: { multiple?: boolean }) {
  return (
    <Accordion type={multiple ? 'multiple' : 'single'} defaultValue={['tokens']}>
      {faq.map((f) => (
        <AccordionItem key={f.value} value={f.value} title={f.title}>
          {f.body}
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function ProgressDemo() {
  const [value, setValue] = useState(35);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(
      () =>
        setValue((v) => {
          if (v >= 100) {
            setRunning(false);
            return 100;
          }
          return Math.min(v + 8, 100);
        }),
      500,
    );
    return () => clearInterval(t);
  }, [running]);
  return (
    <div className="demo-stack">
      <Progress label="Uploading report.pdf" value={value} showValue />
      <Progress label="Syncing workspace" tone="positive" />
      <div className="demo-row">
        <CircularProgress label="Storage used" value={value} />
        <Button
          onClick={() => {
            setValue(0);
            setRunning(true);
          }}
          disabled={running}
        >
          {running ? 'Uploading…' : 'Start upload'}
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            setRunning(false);
            setValue(35);
          }}
        >
          Reset
        </Button>
      </div>
    </div>
  );
}

export function ToastDemo() {
  const { toast, dismiss } = useToast();
  return row(
    <>
      <Button onClick={() => toast({ tone: 'positive', title: 'Changes saved', description: 'Your workspace settings were updated.' })}>Success</Button>
      <Button onClick={() => toast({ tone: 'negative', title: 'Upload failed', description: 'report.pdf is larger than 25 MB.' })}>Error</Button>
      <Button onClick={() => toast({ tone: 'info', title: 'Message archived', action: { label: 'Undo', onSelect: () => toast({ tone: 'neutral', title: 'Archive undone' }) } })}>With action</Button>
      <Button variant="ghost" onClick={() => dismiss()}>
        Clear all
      </Button>
    </>,
  );
}

export function DrawerDemo() {
  const [open, setOpen] = useState(false);
  const [side, setSide] = useState<'start' | 'end'>('end');
  return (
    <>
      {row(
        <>
          <Button
            onClick={() => {
              setSide('end');
              setOpen(true);
            }}
          >
            Open from end
          </Button>
          <Button
            onClick={() => {
              setSide('start');
              setOpen(true);
            }}
          >
            Open from start
          </Button>
        </>,
      )}
      <Drawer
        open={open}
        side={side}
        title="Filters"
        description="Narrow the member list."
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
        <div className="demo-stack">
          <TextField label="Name contains" />
          <TextField label="Team" />
        </div>
      </Drawer>
    </>
  );
}

export function PopoverDemo() {
  return row(
    <>
      <Popover trigger="Share" title="Share this report" triggerIcon="mail">
        <div className="demo-stack">
          <TextField label="Email address" type="email" />
          <Button variant="primary" size="sm">
            Send invite
          </Button>
        </div>
      </Popover>
      <Popover trigger="More info" title="About motion tokens" align="end" variant="ghost">
        <p style={{ margin: 0 }}>Motion tokens are authored once and generated for CSS, TypeScript, JSON and Figma.</p>
      </Popover>
    </>,
  );
}

export const demoCommands = (run: (message: string) => void): Command[] => [
  { id: 'new-file', label: 'New document', group: 'Create', icon: 'file', shortcut: 'N', keywords: ['add'], onSelect: () => run('New document') },
  { id: 'invite', label: 'Invite teammate', group: 'People', icon: 'people', onSelect: () => run('Invite teammate') },
  { id: 'settings', label: 'Open settings', group: 'Go to', icon: 'settings', shortcut: 'G S', onSelect: () => run('Open settings') },
  { id: 'billing', label: 'View billing', group: 'Go to', icon: 'document', onSelect: () => run('View billing') },
  { id: 'archive', label: 'Archive project', group: 'Project', icon: 'archive', onSelect: () => run('Archive project') },
  { id: 'delete', label: 'Delete project', group: 'Project', icon: 'trash', disabled: true, onSelect: () => run('Delete project') },
];

export function CommandDemo() {
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState('');
  return (
    <>
      {row(
        <Button onClick={() => setOpen(true)} icon="search">
          Open command palette
        </Button>,
      )}
      <p role="status" className="demo-note">
        {last ? `Ran: ${last}` : 'Nothing run yet. Press Cmd/Ctrl+K anywhere in the portal.'}
      </p>
      <CommandPalette open={open} onClose={() => setOpen(false)} commands={demoCommands(setLast)} />
    </>
  );
}

const navItems = (current: string, set: (id: string) => void): SidebarItem[] => [
  { id: 'home', label: 'Overview', icon: 'home', current: current === 'home', onSelect: () => set('home') },
  { id: 'docs', label: 'Documents', icon: 'folder', current: current === 'docs', onSelect: () => set('docs'), badge: '12' },
  { id: 'team', label: 'Team', icon: 'people', current: current === 'team', onSelect: () => set('team') },
  { id: 'settings', label: 'Settings', icon: 'settings', current: current === 'settings', onSelect: () => set('settings') },
];
export function SidebarDemo() {
  const [current, setCurrent] = useState('home');
  return (
    <div className="demo-sidebar-frame">
      <Sidebar label="Example navigation" items={navItems(current, setCurrent)} header="Workspace" />
      <div className="demo-sidebar-content">
        <p role="status" style={{ margin: 0 }}>
          Current page: <strong>{navItems(current, setCurrent).find((i) => i.current)?.label}</strong>
        </p>
      </div>
    </div>
  );
}

const seed = [42, 58, 35, 71, 64, 88];
export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
export function ChartsDemo() {
  const [data, setData] = useState(seed);
  const [other, setOther] = useState([20, 34, 28, 40, 52, 47]);
  const shuffle = () => {
    setData(seed.map((v) => Math.max(10, Math.round(v + (Math.random() - 0.5) * 40))));
    setOther((o) => o.map((v) => Math.max(5, Math.round(v + (Math.random() - 0.5) * 24))));
  };
  return (
    <div className="demo-stack">
      {row(<Button onClick={shuffle}>Randomise data</Button>)}
      <div className="demo-grid-2">
        <BarChart
          title="Monthly active users (thousands)"
          description="Bars grow from the baseline; the data table has no animation."
          data={data.map((value, i) => ({ label: months[i] ?? '', value }))}
        />
        <LineChart
          title="Revenue by plan (£k)"
          labels={months}
          series={[
            { name: 'Team', data },
            { name: 'Enterprise', data: other },
          ]}
          valueFormat={(n) => `£${n}k`}
        />
      </div>
    </div>
  );
}

export function SortableDemo() {
  const [items, setItems] = useState<SortableItem[]>(['Design review', 'Accessibility audit', 'Token migration', 'Release notes', 'Visual baselines'].map((t) => ({ id: t, text: t, label: t })));
  return <SortableList label="Release checklist order" items={items} onReorder={setItems} />;
}
