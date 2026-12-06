import { useState } from 'react';
import { Alert, Badge, Card, CardBody, CardHeader, Message, Pagination, Tab, TabList, TabPanel, Table, Tabs, Typography, iconNames, type TableColumn } from '@/index';
import { tokenList } from '@/tokens';
import { PageHeader } from '../components';
import { registry, type ComponentEntry } from '../registry';

const columns: TableColumn<ComponentEntry>[] = [
  {
    key: 'name',
    header: 'Component',
    rowHeader: true,
    sortable: true,
    cell: (c) => (
      <a href={`#/components`} onClick={() => sessionStorageSet(c.id)}>
        {c.name}
      </a>
    ),
  },
  { key: 'category', header: 'Category', sortable: true },
  { key: 'exports', header: 'Exports', cell: (c) => c.exports.join(', ') },
  { key: 'status', header: 'Status', cell: () => <Badge tone="positive">Stable</Badge> },
];
function sessionStorageSet(id: string) {
  try {
    sessionStorage.setItem('eds-focus-component', id);
  } catch {
    /* ignore */
  }
}

const PAGE_SIZE = 6;

export function Dashboard() {
  const [page, setPage] = useState(1);
  const [alert, setAlert] = useState(true);
  const rows = registry.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const stats = [
    { label: 'Components', value: registry.length, note: 'React, strict TypeScript' },
    { label: 'Design tokens', value: tokenList.length, note: 'Primitive, semantic, component' },
    { label: 'Themes', value: 2, note: 'Light and dark, plus system' },
    { label: 'Icons', value: iconNames.length, note: 'Inherit currentColor' },
  ];
  return (
    <>
      <PageHeader title="Enterprise design system" description="Accessible, token-driven React components. Everything on this page is rendered by the library." />
      {alert && (
        <Alert tone="info" title="Showcase" onDismiss={() => setAlert(false)}>
          Use the theme selector in the header to switch between light, dark and system themes.
        </Alert>
      )}
      <ul className="stat-grid" aria-label="Design system statistics">
        {stats.map((s) => (
          <li key={s.label}>
            <Card elevation="raised">
              <CardBody>
                <Typography variant="body-sm" tone="muted" as="div">
                  {s.label}
                </Typography>
                <Typography variant="heading-4xl" as="div">
                  {s.value}
                </Typography>
                <Typography variant="body-sm" tone="muted" as="div">
                  {s.note}
                </Typography>
              </CardBody>
            </Card>
          </li>
        ))}
      </ul>
      <div className="dash-grid">
        <Card>
          <CardHeader title="Component inventory" subtitle="Sort the columns or page through the list." headingLevel={2} />
          <CardBody>
            <Table caption="Components in the library" captionHidden columns={columns} rows={rows} getRowKey={(c) => c.id} dense />
            <div className="dash-pager">
              <Pagination page={page} pageCount={Math.ceil(registry.length / PAGE_SIZE)} onPageChange={setPage} label="Component inventory pages" />
            </div>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Quality gates" headingLevel={2} />
          <CardBody>
            <Tabs defaultValue="a11y">
              <TabList aria-label="Quality gates">
                <Tab value="a11y">Accessibility</Tab>
                <Tab value="tokens">Tokens</Tab>
                <Tab value="visual">Visual</Tab>
              </TabList>
              <TabPanel value="a11y">axe-core runs against every route in both themes. Manual checks are listed in the accessibility docs.</TabPanel>
              <TabPanel value="tokens">Semantic colour pairs are contrast-checked in both themes whenever tokens are generated.</TabPanel>
              <TabPanel value="visual">Playwright screenshots compare each route, theme and viewport against reviewed baselines.</TabPanel>
            </Tabs>
            <Message tone="warning" heading="Not a certification">
              Automated tests catch a subset of WCAG issues. See the manual checklist.
            </Message>
          </CardBody>
        </Card>
      </div>
    </>
  );
}
