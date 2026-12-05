import { useMemo, useState } from 'react';
import { Badge, Select, Table, TextField, type TableColumn } from '@/index';
import { PageHeader } from '../components';
import { apiDocs, type ApiProp } from '../api.generated';

const columns: TableColumn<ApiProp>[] = [
  {
    key: 'name',
    header: 'Prop',
    rowHeader: true,
    cell: (p) => (
      <code>
        {p.name}
        {p.required ? '' : '?'}
      </code>
    ),
  },
  { key: 'type', header: 'Type', cell: (p) => <code>{p.type.replace(' | undefined', '')}</code> },
  { key: 'default', header: 'Default', cell: (p) => (p.default ? <code>{p.default}</code> : <span className="eds-type--muted">None</span>) },
  { key: 'description', header: 'Description' },
];

export function ApiPage() {
  const [name, setName] = useState('Button');
  const [query, setQuery] = useState('');
  const matches = useMemo(() => apiDocs.filter((d) => d.name.toLowerCase().includes(query.trim().toLowerCase())), [query]);
  // Keep the selection valid while filtering.
  const shown = matches.find((d) => d.name === name) ?? matches[0];
  return (
    <>
      <PageHeader title="Component API" description="Props, types and defaults generated from the TypeScript source by npm run docs:api." />
      <div className="toolbar" role="search" aria-label="API">
        <TextField label="Filter components" type="search" value={query} onChange={(e) => setQuery(e.target.value)} className="toolbar-search" />
        <Select label="Component" className="toolbar-select" options={matches.map((d) => ({ value: d.name, label: d.name }))} value={shown?.name ?? ''} onChange={(e) => setName(e.target.value)} />
      </div>
      <p role="status" className="result-count">
        {matches.length} of {apiDocs.length} components
      </p>
      {shown && (
        <section aria-labelledby="api-title" id={`api-${shown.name}`}>
          <h2 id="api-title" className="demo-section-title">
            {shown.name}
          </h2>
          {shown.description && <p>{shown.description}</p>}
          {shown.inheritsNativeAttributes && (
            <p>
              <Badge tone="info" variant="soft">
                Native attributes
              </Badge>{' '}
              Also accepts the attributes of the underlying element, and a <code>ref</code> where applicable.
            </p>
          )}
          {shown.props.length === 0 ? (
            <p className="empty-state">No component-specific props.</p>
          ) : (
            <Table caption={`${shown.name} props`} captionHidden dense columns={columns} rows={shown.props} getRowKey={(p) => p.name} />
          )}
        </section>
      )}
    </>
  );
}
