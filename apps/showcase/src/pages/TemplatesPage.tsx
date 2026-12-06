import { useState } from 'react';
import {
  Accordion,
  AccordionItem,
  Avatar,
  Badge,
  BarChart,
  Button,
  Card,
  CardBody,
  CardHeader,
  Sidebar,
  Switch,
  Table,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  TextField,
  Select,
  Typography,
  useToast,
  type TableColumn,
} from '@/index';
import { PageHeader } from '../components';
import { people, type Person } from '../registry';

const cols: TableColumn<Person>[] = [
  {
    key: 'name',
    header: 'Name',
    rowHeader: true,
    sortable: true,
    cell: (p) => (
      <span className="demo-row">
        <Avatar name={p.name} size="sm" />
        {p.name}
      </span>
    ),
  },
  { key: 'role', header: 'Role' },
  { key: 'status', header: 'Status', cell: (p) => <Badge tone={p.status === 'Active' ? 'positive' : p.status === 'Pending' ? 'warning' : 'negative'}>{p.status}</Badge> },
];

function AnalyticsTemplate() {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className="template-frame">
      <Sidebar
        label="Template navigation"
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        header="Acme"
        items={[
          { id: 'o', label: 'Overview', icon: 'home', current: true },
          { id: 'r', label: 'Reports', icon: 'document' },
          { id: 't', label: 'Team', icon: 'people' },
        ]}
      />
      <div className="template-main">
        <Typography variant="heading-2xl" as="h3">
          Overview
        </Typography>
        <ul className="stat-grid" aria-label="Summary">
          {[
            ['Revenue', '£1.49m'],
            ['Seats', '24,310'],
            ['Churn', '1.8%'],
          ].map(([l, v]) => (
            <li key={l}>
              <Card>
                <CardBody>
                  <Typography variant="body-sm" tone="muted" as="div">
                    {l}
                  </Typography>
                  <Typography variant="heading-3xl" as="div">
                    {v}
                  </Typography>
                </CardBody>
              </Card>
            </li>
          ))}
        </ul>
        <div className="demo-grid-2">
          <Card>
            <CardHeader title="Signups" />
            <CardBody>
              <BarChart title="Signups per month" height={200} data={['Jan', 'Feb', 'Mar', 'Apr'].map((label, i) => ({ label, value: [30, 52, 41, 66][i] ?? 0 }))} />
            </CardBody>
          </Card>
          <Card>
            <CardHeader title="Team" />
            <CardBody>
              <Table caption="Team" captionHidden dense columns={cols} rows={people} getRowKey={(p) => p.id} />
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}

function SettingsTemplate() {
  const { toast } = useToast();
  return (
    <form
      className="template-settings"
      onSubmit={(e) => {
        e.preventDefault();
        toast({ tone: 'positive', title: 'Settings saved' });
      }}
    >
      <Typography variant="heading-2xl" as="h3">
        Workspace settings
      </Typography>
      <Tabs defaultValue="general">
        <TabList aria-label="Settings sections">
          <Tab value="general">General</Tab>
          <Tab value="notify">Notifications</Tab>
        </TabList>
        <TabPanel value="general">
          <div className="demo-stack">
            <TextField label="Workspace name" defaultValue="Acme" />
            <Select
              label="Region"
              options={[
                { value: 'eu', label: 'Europe' },
                { value: 'us', label: 'United States' },
              ]}
            />
          </div>
        </TabPanel>
        <TabPanel value="notify">
          <div className="demo-stack">
            <Switch label="Email digests" fullWidth defaultChecked />
            <Switch label="Mobile push" fullWidth />
          </div>
        </TabPanel>
      </Tabs>
      <Accordion defaultValue={['danger']}>
        <AccordionItem value="advanced" title="Advanced">
          Data retention, audit export and API tokens.
        </AccordionItem>
        <AccordionItem value="danger" title="Danger zone">
          Deleting the workspace cannot be undone.
        </AccordionItem>
      </Accordion>
      <div className="form-actions">
        <Button variant="primary" type="submit">
          Save changes
        </Button>
        <Button type="reset">Discard</Button>
      </div>
    </form>
  );
}

export function TemplatesPage() {
  return (
    <>
      <PageHeader
        title="Page templates"
        description="Starting points assembled only from library components: an analytics dashboard with collapsible navigation and a settings page that confirms with a toast."
      />
      <Tabs defaultValue="analytics">
        <TabList aria-label="Templates">
          <Tab value="analytics">Analytics dashboard</Tab>
          <Tab value="settings">Settings</Tab>
        </TabList>
        <TabPanel value="analytics">
          <AnalyticsTemplate />
        </TabPanel>
        <TabPanel value="settings">
          <SettingsTemplate />
        </TabPanel>
      </Tabs>
    </>
  );
}
