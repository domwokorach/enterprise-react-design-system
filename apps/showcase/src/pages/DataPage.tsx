import { useState } from 'react';
import { BarChart, Button, Card, CardBody, CardHeader, CircularProgress, LineChart, Progress, Table, Typography, type TableColumn } from '@/index';
import { PageHeader, Section } from '../components';
import { months } from '../animated';

interface Region {
  id: string;
  region: string;
  revenue: number;
  growth: number;
  target: number;
}
const regions: Region[] = [
  { id: 'emea', region: 'EMEA', revenue: 482, growth: 12, target: 90 },
  { id: 'amer', region: 'Americas', revenue: 611, growth: 8, target: 74 },
  { id: 'apac', region: 'APAC', revenue: 274, growth: 21, target: 58 },
  { id: 'latam', region: 'LATAM', revenue: 119, growth: -3, target: 41 },
];
const columns: TableColumn<Region>[] = [
  { key: 'region', header: 'Region', rowHeader: true, sortable: true },
  { key: 'revenue', header: 'Revenue (£k)', align: 'end', sortable: true },
  { key: 'growth', header: 'Growth', align: 'end', sortable: true, cell: (r) => `${r.growth > 0 ? '+' : ''}${r.growth}%` },
  { key: 'target', header: 'Target', cell: (r) => <Progress label={`${r.region} target`} hideLabel value={r.target} showValue /> },
];

export function DataPage() {
  const [seed, setSeed] = useState(0);
  const vary = (v: number, i: number) => Math.round(v * (1 + Math.sin(seed * 1.7 + i) * 0.15));
  const base = [42, 58, 35, 71, 64, 88];
  return (
    <>
      <PageHeader
        title="Data visualisation"
        description="Charts animate on entrance and on data change; every chart has a data-table alternative and series are distinguished by more than colour."
        actions={<Button onClick={() => setSeed((s) => s + 1)}>Update data</Button>}
      />
      <ul className="stat-grid" aria-label="Key figures">
        {[
          { l: 'Revenue', v: '£1.49m' },
          { l: 'Active seats', v: '24,310' },
          { l: 'Churn', v: '1.8%' },
        ].map((s) => (
          <li key={s.l}>
            <Card elevation="raised">
              <CardBody>
                <Typography variant="body-sm" tone="muted" as="div">
                  {s.l}
                </Typography>
                <Typography variant="heading-4xl" as="div">
                  {s.v}
                </Typography>
              </CardBody>
            </Card>
          </li>
        ))}
        <li>
          <Card elevation="raised">
            <CardBody>
              <div className="demo-row">
                <CircularProgress label="Quarter target" value={vary(72, 9)} size={56} />
                <Typography variant="body-md">Quarter target</Typography>
              </div>
            </CardBody>
          </Card>
        </li>
      </ul>
      <div className="demo-grid-2">
        <Card>
          <CardHeader title="Monthly active users" />
          <CardBody>
            <BarChart title="Active users (thousands)" data={base.map((v, i) => ({ label: months[i] ?? '', value: vary(v, i) }))} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Revenue by plan" />
          <CardBody>
            <LineChart
              title="Revenue (£k)"
              labels={months}
              valueFormat={(n) => `£${n}k`}
              series={[
                { name: 'Team', data: base.map((v, i) => vary(v, i)) },
                { name: 'Enterprise', data: base.map((v, i) => vary(v * 0.6, i + 3)) },
              ]}
            />
          </CardBody>
        </Card>
      </div>
      <Section title="Regional performance" description="A table with in-cell progress (each bar is a named progressbar).">
        <Table caption="Regional performance" columns={columns} rows={regions} getRowKey={(r) => r.id} defaultSort={{ key: 'revenue', direction: 'descending' }} />
      </Section>
    </>
  );
}
