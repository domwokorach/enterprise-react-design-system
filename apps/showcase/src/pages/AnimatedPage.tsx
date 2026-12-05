import { useState } from 'react';
import {
  Badge,
  Button,
  Card,
  CardBody,
  CardHeader,
  Checkbox,
  Dropdown,
  Modal,
  RadioButton,
  RadioGroup,
  Skeleton,
  Spinner,
  Switch,
  Tab,
  TabList,
  TabPanel,
  Table,
  Tabs,
  TextField,
  Tooltip,
  IconButton,
  type TableColumn,
} from '@/index';
import { animatedCoverage, type AnimatedCoverage } from '../animatedCoverage';
import { PageHeader, Section } from '../components';
import { AccordionDemo, AnimatedIconDemo, ChartsDemo, CommandDemo, DrawerDemo, PopoverDemo, ProgressDemo, SidebarDemo, SortableDemo, ToastDemo } from '../animated';
import { people, type Person } from '../registry';

const cols: TableColumn<Person>[] = [
  { key: 'name', header: 'Name', rowHeader: true, sortable: true },
  { key: 'role', header: 'Role', sortable: true },
  { key: 'seats', header: 'Seats', align: 'end', sortable: true },
];

function FieldDemo() {
  const [v, setV] = useState('');
  const error = v.length > 0 && !v.includes('@') ? 'Enter an email address, for example name@company.com' : undefined;
  return <TextField label="Email" value={v} onChange={(e) => setV(e.target.value)} error={error} helperText="Type something without @ to see the error enter." />;
}

function ModalDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <Modal
        open={open}
        title="Entrance and exit"
        description="Opacity, offset and scale from tokens. Escape or the backdrop closes it immediately."
        onClose={() => setOpen(false)}
        footer={
          <Button variant="primary" onClick={() => setOpen(false)}>
            Done
          </Button>
        }
      >
        <p>Focus returns to the button as soon as the dialog closes; the exit animation does not delay it.</p>
      </Modal>
    </>
  );
}

function LoadingDemo() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="demo-row">
      <Button
        variant="primary"
        loading={loading}
        onClick={() => {
          setLoading(true);
          setTimeout(() => setLoading(false), 1600);
        }}
      >
        {loading ? 'Saving' : 'Save'}
      </Button>
      <Spinner label="Loading" />
      <div style={{ width: 200 }}>
        <Skeleton lines={3} />
      </div>
    </div>
  );
}

const Block = ({ id, title, description, children }: { id: string; title: string; description: string; children: React.ReactNode }) => (
  <Section id={id} title={title} description={description}>
    {children}
  </Section>
);

const coverageColumns: TableColumn<AnimatedCoverage>[] = [
  { key: 'requested', header: 'Component', rowHeader: true, sortable: true },
  {
    key: 'status',
    header: 'Where it lives',
    sortable: true,
    cell: (c) => (
      <Badge tone={c.status === 'core' ? 'positive' : c.status === 'effects' ? 'purple' : 'neutral'} variant="soft">
        {c.status === 'core' ? 'Core' : c.status === 'effects' ? 'Optional effects' : 'Not provided'}
      </Badge>
    ),
  },
  { key: 'exports', header: 'Exports', cell: (c) => (c.exports.length ? c.exports.map((e) => <code key={e}>{e} </code>) : 'None') },
  { key: 'note', header: 'Notes' },
];

export function AnimatedPage() {
  return (
    <>
      <PageHeader title="Animated components" description="Each example uses the motion tokens. Try them with the keyboard, then switch on reduced motion in Theming to compare." />
      <Block id="a-buttons" title="Buttons and icon buttons" description="Colour and a 3 % press scale. Press and hold a button.">
        <div className="demo-row">
          <Button variant="primary">Primary</Button>
          <Button>Secondary</Button>
          <Button variant="danger">Danger</Button>
          <IconButton icon="settings" label="Settings" variant="secondary" />
        </div>
      </Block>
      <Block id="a-icons" title="Animated icons" description="State icons rotate or cross-fade.">
        <AnimatedIconDemo />
      </Block>
      <Block id="a-choices" title="Checkbox, radio and switch" description="Marks scale in; the switch thumb slides.">
        <div className="demo-grid-2">
          <div className="demo-stack">
            <Checkbox label="Email me a summary" />
            <Checkbox label="Select all" description="Indeterminate state" indeterminate />
          </div>
          <RadioGroup legend="Plan" name="plan" defaultValue="team">
            <RadioButton value="free" label="Free" />
            <RadioButton value="team" label="Team" />
            <RadioButton value="ent" label="Enterprise" />
          </RadioGroup>
          <Switch label="Weekly digest" />
        </div>
      </Block>
      <Block id="a-fields" title="Text fields" description="Focus and error states; the message fades in with a 4 px rise.">
        <FieldDemo />
      </Block>
      <Block id="a-menus" title="Dropdown menu and tooltip" description="Menu: opacity, offset and scale from the trigger. Tooltip: delayed fade.">
        <div className="demo-row">
          <Dropdown
            items={[
              { id: 'edit', label: 'Edit', icon: 'edit' },
              { id: 'copy', label: 'Duplicate', icon: 'copy' },
              { id: 'del', label: 'Delete', icon: 'trash', tone: 'danger', separatorBefore: true },
            ]}
          >
            Actions
          </Dropdown>
          <Tooltip content="Appears after 300 ms on hover, immediately on focus">
            <Button>Hover or focus me</Button>
          </Tooltip>
        </div>
      </Block>
      <Block id="a-accordion" title="Accordion and expandable content" description="Height auto and opacity; open several at once.">
        <AccordionDemo multiple />
      </Block>
      <Block id="a-tabs" title="Tabs" description="The indicator slides on the compositor between tabs.">
        <Tabs defaultValue="a">
          <TabList aria-label="Example">
            <Tab value="a">Overview</Tab>
            <Tab value="b">Members</Tab>
            <Tab value="c">Billing</Tab>
          </TabList>
          <TabPanel value="a">Overview content.</TabPanel>
          <TabPanel value="b">Members content.</TabPanel>
          <TabPanel value="c">Billing content.</TabPanel>
        </Tabs>
      </Block>
      <Block id="a-modal" title="Dialogs and modals" description="CSS transitions on the native dialog in the top layer.">
        <ModalDemo />
      </Block>
      <Block id="a-drawer" title="Drawers" description="Slides from the edge; opacity only with reduced motion.">
        <DrawerDemo />
      </Block>
      <Block id="a-popover" title="Popovers" description="Anchored, non-modal, focus managed.">
        <PopoverDemo />
      </Block>
      <Block id="a-toast" title="Toast notifications" description="Stack reflows with layout animation; hover or focus pauses the timer.">
        <ToastDemo />
      </Block>
      <Block id="a-progress" title="Progress indicators" description="Transform-based fill, ring and indeterminate bar.">
        <ProgressDemo />
      </Block>
      <Block id="a-loading" title="Loading indicators and skeletons" description="Spinner, button loading state and shimmer (paused or still under reduced motion).">
        <LoadingDemo />
      </Block>
      <Block id="a-cards" title="Cards" description="Interactive cards lift 4 px on hover and focus.">
        <div className="demo-grid-2">
          <Card interactive elevation="raised">
            <CardHeader title="Interactive card" subtitle="Hover or focus within" />
            <CardBody>
              <a href="#/animated">Open report</a>
            </CardBody>
          </Card>
          <Card elevation="raised">
            <CardHeader title="Static card" subtitle="Does not move" />
            <CardBody>No lift: it is not a target.</CardBody>
          </Card>
        </div>
      </Block>
      <Block id="a-table" title="Data tables" description="Row hover and announced sorting.">
        <Table caption="Team" columns={cols} rows={people} getRowKey={(p) => p.id} />
      </Block>
      <Block id="a-charts" title="Charts" description="Bars grow with a stagger, lines draw and morph.">
        <ChartsDemo />
      </Block>
      <Block id="a-nav" title="Navigation and sidebars" description="Collapse animates width and cross-fades labels.">
        <SidebarDemo />
      </Block>
      <Block id="a-command" title="Command palette" description="Press Cmd/Ctrl+K from anywhere in the portal, or use the button.">
        <CommandDemo />
      </Block>
      <Block id="a-dnd" title="Drag and drop" description="Drag the handle with a pointer, or use the Move buttons. The drag engine loads on demand.">
        <SortableDemo />
      </Block>
      <Block
        id="a-coverage"
        title="Animated component coverage"
        description="Animation is built into the core components, so there is a single implementation of each. Optional decorative effects live in the isolated ./effects entry."
      >
        <Table caption="Animated components and their exports" captionHidden dense columns={coverageColumns} rows={animatedCoverage} getRowKey={(c) => c.requested} />
      </Block>
    </>
  );
}
