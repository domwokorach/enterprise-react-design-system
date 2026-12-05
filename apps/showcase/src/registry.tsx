import { useState, type ReactNode } from 'react';
import {
  ActionMenu,
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Checkbox,
  Dialog,
  Dropdown,
  Icon,
  IconButton,
  iconNames,
  Label,
  Message,
  Modal,
  Pagination,
  RadioButton,
  RadioGroup,
  Select,
  Skeleton,
  Spinner,
  Surface,
  Switch,
  Tab,
  TabList,
  TabPanel,
  Table,
  Tabs,
  TextArea,
  TextField,
  Tooltip,
  Typography,
  type TableColumn,
  type Tone,
} from '@/index';
import { advancedEntries } from './registry-advanced';

export type Category = 'Actions' | 'Forms' | 'Feedback' | 'Display' | 'Overlays' | 'Navigation' | 'Data';

export interface ComponentEntry {
  id: string;
  name: string;
  category: Category;
  keywords: string[];
  description: string;
  /** Public sub-exports, shown in the overview table. */
  exports: string[];
  Demo: () => JSX.Element;
}

const row = (children: ReactNode) => <div className="demo-row">{children}</div>;
const tones: Tone[] = ['neutral', 'info', 'positive', 'negative', 'warning'];

export interface Person {
  id: string;
  name: string;
  role: string;
  status: 'Active' | 'Pending' | 'Suspended';
  seats: number;
}
export const people: Person[] = [
  { id: '1', name: 'Amara Okafor', role: 'Design lead', status: 'Active', seats: 12 },
  { id: '2', name: 'Bruno Silva', role: 'Engineer', status: 'Pending', seats: 4 },
  { id: '3', name: 'Chloe Martin', role: 'Product manager', status: 'Active', seats: 9 },
  { id: '4', name: 'Dev Patel', role: 'Accessibility specialist', status: 'Suspended', seats: 2 },
];
const statusTone = { Active: 'positive', Pending: 'warning', Suspended: 'negative' } as const;
const personColumns: TableColumn<Person>[] = [
  { key: 'name', header: 'Name', sortable: true, rowHeader: true },
  { key: 'role', header: 'Role', sortable: true },
  { key: 'status', header: 'Status', cell: (p) => <Badge tone={statusTone[p.status]}>{p.status}</Badge> },
  { key: 'seats', header: 'Seats', align: 'end', sortable: true, sortValue: (p) => p.seats },
];

function ButtonDemo() {
  const [loading, setLoading] = useState(false);
  return (
    <>
      {row(
        <>
          <Button>Secondary</Button>
          <Button variant="primary">Primary</Button>
          <Button variant="subtle">Subtle</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
        </>,
      )}
      {row(
        <>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button icon="plus" variant="primary">
            With icon
          </Button>
          <IconButton icon="settings" label="Settings" variant="secondary" />
          <Button
            variant="primary"
            loading={loading}
            onClick={() => {
              setLoading(true);
              setTimeout(() => setLoading(false), 1500);
            }}
          >
            {loading ? 'Saving' : 'Save changes'}
          </Button>
        </>,
      )}
    </>
  );
}

function IconDemo() {
  return (
    <div className="icon-wall">
      {iconNames.map((n) => (
        <span key={n} title={n}>
          <Icon name={n} size={20} label={n} />
        </span>
      ))}
    </div>
  );
}

function TextFieldDemo() {
  const [v, setV] = useState('');
  const error = v.length > 0 && v.length < 3 ? 'Enter at least 3 characters.' : undefined;
  return (
    <div className="demo-stack">
      <TextField label="Form field" placeholder="Placeholder text" />
      <TextField label="With helper" placeholder="Placeholder text" helperText="Form field helper text" />
      <TextField label="Live validation" required value={v} onChange={(e) => setV(e.target.value)} error={error} helperText={error ? undefined : 'Type fewer than 3 characters to see the error.'} />
      <TextField label="Disabled" disabled defaultValue="Read only value" />
    </div>
  );
}

function TextAreaDemo() {
  return (
    <div className="demo-stack">
      <TextArea label="Comments" placeholder="Share your feedback" helperText="Plain text only." />
      <TextArea label="Description" required error="A description is required." />
    </div>
  );
}

function CheckboxDemo() {
  const [items, setItems] = useState([true, false, false]);
  const all = items.every(Boolean);
  const some = items.some(Boolean);
  return (
    <div className="demo-stack">
      <Checkbox label="Select all" checked={all} indeterminate={some && !all} onChange={(e) => setItems(items.map(() => e.target.checked))} />
      <div className="demo-indent">
        {['Email', 'SMS', 'Push'].map((l, i) => (
          <Checkbox key={l} label={l} checked={items[i]!} onChange={(e) => setItems(items.map((x, j) => (j === i ? e.target.checked : x)))} />
        ))}
      </div>
      <Checkbox label="Accept terms" description="You must accept to continue." error="Accept the terms to continue." />
      <Checkbox label="Disabled option" disabled />
    </div>
  );
}

function RadioDemo() {
  return (
    <div className="demo-grid-2">
      <RadioGroup legend="Delivery speed" defaultValue="standard" helperText="Use arrow keys to change the selection.">
        <RadioButton value="standard" label="Standard" description="3–5 working days" />
        <RadioButton value="express" label="Express" description="Next working day" />
        <RadioButton value="pickup" label="Collect in store" disabled />
      </RadioGroup>
      <RadioGroup legend="Plan" orientation="horizontal" required error="Choose a plan.">
        <RadioButton value="free" label="Free" />
        <RadioButton value="pro" label="Pro" />
      </RadioGroup>
    </div>
  );
}

function SelectDemo() {
  const options = [
    { value: 'uk', label: 'United Kingdom' },
    { value: 'us', label: 'United States' },
    { value: 'ng', label: 'Nigeria' },
    { value: 'br', label: 'Brazil', disabled: true },
  ];
  return (
    <div className="demo-stack">
      <Select label="Country" placeholder="Choose a country" options={options} helperText="Native select: keyboard and mobile friendly." />
      <Select label="Region" required options={options} error="Select a region." defaultValue="" placeholder="Choose a region" />
    </div>
  );
}

function SwitchDemo() {
  return (
    <div className="demo-stack">
      <Switch label="Email notifications" defaultChecked />
      <Switch label="Workspace updates" />
      <Switch label="Disabled switch" disabled />
      <Switch label="Label at the start" labelPosition="start" fullWidth defaultChecked />
    </div>
  );
}

function MessageDemo() {
  return (
    <div className="demo-stack">
      {tones.map((t) => (
        <Message key={t} tone={t} heading={`${t[0]!.toUpperCase()}${t.slice(1)} message`}>
          Oh snap! Change a few things up and try submitting again.
        </Message>
      ))}
    </div>
  );
}

function AlertDemo() {
  const [shown, setShown] = useState(true);
  return (
    <div className="demo-stack">
      {shown && (
        <Alert tone="info" title="Scheduled maintenance" onDismiss={() => setShown(false)} actions={<Button size="sm">View schedule</Button>}>
          The service will be read-only on Saturday from 02:00 to 03:00 UTC.
        </Alert>
      )}
      {!shown && (
        <Button size="sm" onClick={() => setShown(true)}>
          Show the dismissed alert
        </Button>
      )}
      <Alert tone="positive" title="Saved">
        Your changes were saved.
      </Alert>
      <Alert tone="warning">Your trial ends in 3 days.</Alert>
      <Alert tone="negative" title="Payment failed">
        Update your payment method to keep your plan.
      </Alert>
    </div>
  );
}

function AvatarDemo() {
  return row(
    <>
      <Avatar name="PDF document" initials="PDF" size="sm" />
      <Avatar name="Jamie Morgan" tone="blue" />
      <Avatar name="Lee Patel" tone="pale" size="lg" />
      <Avatar name="Messages" icon="message" />
      <Avatar name="Document" icon="file" tone="blue" />
      <Avatar name="Account" icon="user" tone="pale" />
      <Avatar name="Broken image" src="/does-not-exist.png" tone="pale" />
    </>,
  );
}

function BadgeDemo() {
  return (
    <div className="demo-stack">
      {(['soft', 'solid', 'outline'] as const).map((v) => (
        <div key={v} className="demo-row">
          {[...tones, 'purple' as const].map((t) => (
            <Badge key={t} tone={t} variant={v}>
              {t}
            </Badge>
          ))}
        </div>
      ))}
    </div>
  );
}

function LabelDemo() {
  return (
    <div className="demo-grid-2">
      {(['blue', 'green', 'purple'] as const).flatMap((tone) =>
        (['solid', 'soft'] as const).map((appearance, i) => (
          <Label key={tone + appearance} tone={tone} appearance={appearance} dot={i === 0 && tone !== 'blue' ? 'hollow' : 'filled'} count={616}>
            Label
          </Label>
        )),
      )}
    </div>
  );
}

function SurfaceDemo() {
  return (
    <div className="demo-grid-2">
      <Surface>Default surface</Surface>
      <Surface subtle>Subtle surface</Surface>
      <Surface elevation="raised">Raised</Surface>
      <Surface elevation="overlay" padding="lg">
        Overlay, large padding
      </Surface>
    </div>
  );
}

function CardDemo() {
  return (
    <div className="demo-grid-2">
      <Card elevation="raised">
        <CardHeader
          title="Team plan"
          subtitle="Billed annually"
          headingLevel={3}
          actions={
            <Dropdown
              triggerLabel="Plan options"
              triggerIcon="more"
              variant="ghost"
              align="end"
              items={[
                { id: 'a', label: 'Change plan' },
                { id: 'b', label: 'Cancel', tone: 'danger', separatorBefore: true },
              ]}
            />
          }
        />
        <CardBody>
          <Typography>12 seats, 3 workspaces and priority support.</Typography>
        </CardBody>
        <CardFooter>
          <Button>Manage</Button>
          <Button variant="primary">Upgrade</Button>
        </CardFooter>
      </Card>
      <Card>
        <CardHeader title="Plain card" />
        <CardBody>
          <Skeleton lines={3} />
        </CardBody>
      </Card>
    </div>
  );
}

function TooltipDemo() {
  return row(
    <>
      <Tooltip content="Copies the link to your clipboard">
        <Button icon="copy">Copy link</Button>
      </Tooltip>
      <Tooltip content="Delete item" placement="bottom">
        <IconButton icon="trash" label="Delete" variant="secondary" />
      </Tooltip>
      <Tooltip content="Hover, focus, or press Escape to dismiss" placement="right">
        <Button variant="subtle">Right</Button>
      </Tooltip>
    </>,
  );
}

function ActionMenuDemo() {
  const [sel, setSel] = useState('Sign');
  const items = (['Logout', 'Support', 'Edit', 'Move', 'Sign', 'Delete'] as const).map((label, i) => ({
    label,
    icon: ({ Logout: 'logout', Support: 'settings', Edit: 'edit', Move: 'move', Sign: 'edit', Delete: 'trash' } as const)[label],
    disabled: label === 'Edit',
    selected: label === sel,
    separatorBefore: i === 2,
    onSelect: () => setSel(label),
  }));
  return <ActionMenu heading="Menu Heading" items={items} />;
}

function DropdownDemo() {
  const [last, setLast] = useState('none');
  return (
    <div className="demo-stack">
      {row(
        <>
          <Dropdown
            items={[
              { id: 'edit', label: 'Edit', icon: 'edit', onSelect: () => setLast('Edit') },
              { id: 'dup', label: 'Duplicate', icon: 'copy', onSelect: () => setLast('Duplicate') },
              { id: 'arch', label: 'Archive', icon: 'archive', disabled: true },
              { id: 'del', label: 'Delete', icon: 'trash', tone: 'danger', separatorBefore: true, onSelect: () => setLast('Delete') },
            ]}
          >
            Actions
          </Dropdown>
          <Dropdown
            variant="primary"
            align="end"
            items={[
              { id: 'a', label: 'New document', onSelect: () => setLast('New document') },
              { id: 'b', label: 'New folder', onSelect: () => setLast('New folder') },
            ]}
          >
            Create
          </Dropdown>
        </>,
      )}
      <p role="status" className="demo-note">
        Last selected: {last}
      </p>
    </div>
  );
}

function ModalDemo() {
  const [open, setOpen] = useState(false);
  const [on, setOn] = useState(false);
  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>
        Open modal
      </Button>
      <Modal
        open={open}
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
        <Switch label="Enable beta features" checked={on} onChange={setOn} fullWidth />
      </Modal>
    </>
  );
}

function DialogDemo() {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  return (
    <>
      <Button
        variant="danger"
        onClick={() => {
          setDone(false);
          setOpen(true);
        }}
      >
        Delete project…
      </Button>
      {done && (
        <p role="status" className="demo-note">
          Project deleted.
        </p>
      )}
      <Dialog
        open={open}
        tone="danger"
        title="Delete this project?"
        description="This permanently deletes the project and its 14 files. This action cannot be undone."
        confirmLabel="Delete project"
        onCancel={() => setOpen(false)}
        onConfirm={() => {
          setOpen(false);
          setDone(true);
        }}
      />
    </>
  );
}

function TabsDemo() {
  return (
    <Tabs defaultValue="overview">
      <TabList aria-label="Account sections">
        <Tab value="overview">Overview</Tab>
        <Tab value="members">Members</Tab>
        <Tab value="billing">Billing</Tab>
        <Tab value="legacy" disabled>
          Legacy
        </Tab>
      </TabList>
      <TabPanel value="overview">Arrow keys move between tabs; Home and End jump to the first and last.</TabPanel>
      <TabPanel value="members">Four members across two teams.</TabPanel>
      <TabPanel value="billing">Next invoice on the 1st.</TabPanel>
    </Tabs>
  );
}

function TableDemo() {
  return <Table caption="Team members" columns={personColumns} rows={people} getRowKey={(p) => p.id} defaultSort={{ key: 'name', direction: 'ascending' }} />;
}

function TypographyDemo() {
  return (
    <div className="demo-stack">
      <Typography variant="display" as="div">
        Display XL
      </Typography>
      <Typography variant="heading-4xl" as="div">
        Heading 4xL
      </Typography>
      <Typography variant="heading-xl" as="div">
        Heading xl
      </Typography>
      <Typography variant="body-lg">Body lg San Francisco 12345</Typography>
      <Typography variant="body-md" tone="muted">
        Body md muted
      </Typography>
      <Typography variant="body-sm" tone="negative">
        Body sm negative
      </Typography>
    </div>
  );
}

function SpinnerDemo() {
  return row(
    <>
      <Spinner size="sm" label="Loading small" />
      <Spinner label="Loading medium" />
      <Spinner size="lg" label="Loading large" />
    </>,
  );
}

function SkeletonDemo() {
  return (
    <div className="demo-stack" aria-busy="true">
      <div className="demo-row">
        <Skeleton variant="circle" />
        <div style={{ flex: 1 }}>
          <Skeleton lines={2} />
        </div>
      </div>
      <Skeleton variant="rect" height={80} />
    </div>
  );
}

function PaginationDemo() {
  const [page, setPage] = useState(5);
  return (
    <div className="demo-stack">
      <Pagination page={page} pageCount={20} onPageChange={setPage} />
      <p role="status" className="demo-note">
        Page {page} of 20
      </p>
    </div>
  );
}

const baseEntries: ComponentEntry[] = [
  {
    id: 'button',
    name: 'Button',
    category: 'Actions',
    keywords: ['action', 'cta', 'submit', 'icon button'],
    description: 'Triggers an action. Five variants, three sizes, icons and a loading state.',
    exports: ['Button', 'IconButton'],
    Demo: ButtonDemo,
  },
  {
    id: 'icon',
    name: 'Icon',
    category: 'Display',
    keywords: ['svg', 'glyph', 'symbol'],
    description: `${iconNames.length} line icons that inherit the current text colour. Decorative unless labelled.`,
    exports: ['Icon', 'iconNames'],
    Demo: IconDemo,
  },
  {
    id: 'textfield',
    name: 'TextField',
    category: 'Forms',
    keywords: ['input', 'text', 'form', 'validation'],
    description: 'Single-line input with label, helper text and accessible error messaging.',
    exports: ['TextField'],
    Demo: TextFieldDemo,
  },
  {
    id: 'textarea',
    name: 'TextArea',
    category: 'Forms',
    keywords: ['multiline', 'comment', 'input'],
    description: 'Multi-line input with the same label, helper and error pattern.',
    exports: ['TextArea'],
    Demo: TextAreaDemo,
  },
  {
    id: 'checkbox',
    name: 'Checkbox',
    category: 'Forms',
    keywords: ['check', 'toggle', 'indeterminate', 'select all'],
    description: 'Native checkbox with description, error and indeterminate state.',
    exports: ['Checkbox'],
    Demo: CheckboxDemo,
  },
  {
    id: 'radiobutton',
    name: 'RadioButton',
    category: 'Forms',
    keywords: ['radio', 'group', 'choice', 'option'],
    description: 'Radio options in a fieldset RadioGroup with arrow-key selection.',
    exports: ['RadioButton', 'RadioGroup'],
    Demo: RadioDemo,
  },
  {
    id: 'select',
    name: 'Select',
    category: 'Forms',
    keywords: ['dropdown', 'picker', 'native'],
    description: 'Styled native select with placeholder and validation.',
    exports: ['Select'],
    Demo: SelectDemo,
  },
  {
    id: 'switch',
    name: 'Switch',
    category: 'Forms',
    keywords: ['toggle', 'on off', 'setting'],
    description: 'Immediate on/off setting, exposed as role="switch".',
    exports: ['Switch'],
    Demo: SwitchDemo,
  },
  {
    id: 'message',
    name: 'Message',
    category: 'Feedback',
    keywords: ['callout', 'notice', 'info', 'inline'],
    description: 'Inline contextual message with five tones.',
    exports: ['Message'],
    Demo: MessageDemo,
  },
  {
    id: 'alert',
    name: 'Alert',
    category: 'Feedback',
    keywords: ['banner', 'toast', 'notification', 'dismiss'],
    description: 'Announced, optionally dismissible feedback with actions.',
    exports: ['Alert'],
    Demo: AlertDemo,
  },
  {
    id: 'avatar',
    name: 'Avatar',
    category: 'Display',
    keywords: ['profile', 'user', 'initials', 'image'],
    description: 'Initials, icon or image with automatic fallback.',
    exports: ['Avatar'],
    Demo: AvatarDemo,
  },
  {
    id: 'badge',
    name: 'Badge',
    category: 'Display',
    keywords: ['status', 'pill', 'count', 'tag'],
    description: 'Compact status or count in soft, solid or outline style.',
    exports: ['Badge'],
    Demo: BadgeDemo,
  },
  {
    id: 'label',
    name: 'Label',
    category: 'Display',
    keywords: ['tag', 'chip', 'category'],
    description: 'Tag with a status dot and optional count, as in the reference.',
    exports: ['Label'],
    Demo: LabelDemo,
  },
  {
    id: 'surface',
    name: 'Surface',
    category: 'Display',
    keywords: ['container', 'box', 'panel', 'elevation'],
    description: 'Bordered container with padding and elevation options.',
    exports: ['Surface'],
    Demo: SurfaceDemo,
  },
  {
    id: 'card',
    name: 'Card',
    category: 'Display',
    keywords: ['panel', 'tile', 'container'],
    description: 'Composable card with header, body and footer.',
    exports: ['Card', 'CardHeader', 'CardBody', 'CardFooter'],
    Demo: CardDemo,
  },
  {
    id: 'tooltip',
    name: 'Tooltip',
    category: 'Overlays',
    keywords: ['hint', 'help', 'hover'],
    description: 'Supplementary text on hover and focus; dismissible with Escape.',
    exports: ['Tooltip'],
    Demo: TooltipDemo,
  },
  {
    id: 'actionmenu',
    name: 'ActionMenu',
    category: 'Navigation',
    keywords: ['menu', 'list', 'actions'],
    description: 'A visible list of actions with a heading, icons and selected state.',
    exports: ['ActionMenu'],
    Demo: ActionMenuDemo,
  },
  {
    id: 'dropdown',
    name: 'Dropdown',
    category: 'Overlays',
    keywords: ['menu button', 'popup', 'menu', 'actions'],
    description: 'Menu button with full keyboard support, type-ahead and focus return.',
    exports: ['Dropdown'],
    Demo: DropdownDemo,
  },
  {
    id: 'modal',
    name: 'Modal',
    category: 'Overlays',
    keywords: ['dialog', 'overlay', 'popup'],
    description: 'Native dialog with focus containment, Escape and backdrop dismissal.',
    exports: ['Modal', 'ModalFrame'],
    Demo: ModalDemo,
  },
  {
    id: 'dialog',
    name: 'Dialog',
    category: 'Overlays',
    keywords: ['confirm', 'alertdialog', 'destructive'],
    description: 'Confirmation dialog for decisions that need an explicit answer.',
    exports: ['Dialog'],
    Demo: DialogDemo,
  },
  {
    id: 'tabs',
    name: 'Tabs',
    category: 'Navigation',
    keywords: ['tablist', 'panel', 'sections'],
    description: 'Composable tabs with roving focus and automatic or manual activation.',
    exports: ['Tabs', 'TabList', 'Tab', 'TabPanel'],
    Demo: TabsDemo,
  },
  {
    id: 'table',
    name: 'Table',
    category: 'Data',
    keywords: ['grid', 'data', 'sort', 'rows'],
    description: 'Semantic data table with announced sorting and scroll region.',
    exports: ['Table'],
    Demo: TableDemo,
  },
  {
    id: 'typography',
    name: 'Typography',
    category: 'Display',
    keywords: ['text', 'heading', 'font', 'type'],
    description: 'Type styles from tokens: display, headings and body sizes.',
    exports: ['Typography'],
    Demo: TypographyDemo,
  },
  {
    id: 'spinner',
    name: 'Spinner',
    category: 'Feedback',
    keywords: ['loading', 'progress', 'busy'],
    description: 'Indeterminate progress with reduced-motion support.',
    exports: ['Spinner'],
    Demo: SpinnerDemo,
  },
  {
    id: 'skeleton',
    name: 'Skeleton',
    category: 'Feedback',
    keywords: ['placeholder', 'loading', 'shimmer'],
    description: 'Decorative loading placeholders for text, circles and blocks.',
    exports: ['Skeleton'],
    Demo: SkeletonDemo,
  },
  {
    id: 'pagination',
    name: 'Pagination',
    category: 'Navigation',
    keywords: ['pages', 'next', 'previous', 'paging'],
    description: 'Page navigation landmark with current-page and collapsed ranges.',
    exports: ['Pagination'],
    Demo: PaginationDemo,
  },
];

export const registry: ComponentEntry[] = [...baseEntries, ...advancedEntries];
