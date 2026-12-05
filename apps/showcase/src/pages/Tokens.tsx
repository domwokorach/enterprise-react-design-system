import { useDeferredValue, useMemo, useState } from 'react';
import { IconButton, Select, Table, TextField, type TableColumn } from '@/index';
import { tokenList, type TokenRecord, type TokenTier } from '@/tokens';
import { PageHeader, copyText } from '../components';

const types = ['all', ...Array.from(new Set(tokenList.map((t) => t.type)))];

export function TokensPage() {
  const [query, setQuery] = useState('');
  const [tier, setTier] = useState<'all' | TokenTier>('all');
  const [type, setType] = useState('all');
  const [msg, setMsg] = useState('');
  const q = useDeferredValue(query).trim().toLowerCase();

  const rows = useMemo(
    () =>
      tokenList.filter(
        (t) => (tier === 'all' || t.tier === tier) && (type === 'all' || t.type === type) && (!q || `${t.path} ${t.cssVar} ${t.light} ${t.dark} ${t.alias ?? ''}`.toLowerCase().includes(q)),
      ),
    [q, tier, type],
  );

  const columns: TableColumn<TokenRecord>[] = [
    { key: 'path', header: 'Token', rowHeader: true, sortable: true, cell: (t) => <code>{t.path}</code> },
    { key: 'tier', header: 'Tier', sortable: true },
    { key: 'type', header: 'Type' },
    {
      key: 'cssVar',
      header: 'CSS variable',
      cell: (t) => (
        <span className="token-var">
          <code>{t.cssVar}</code>
          <IconButton icon="copy" size="sm" label={`Copy ${t.cssVar}`} onClick={async () => setMsg((await copyText(`var(${t.cssVar})`)) ? `Copied var(${t.cssVar})` : 'Copy failed')} />
        </span>
      ),
    },
    { key: 'light', header: 'Light', cell: (t) => <ValueCell token={t} value={t.light} /> },
    { key: 'dark', header: 'Dark', cell: (t) => <ValueCell token={t} value={t.dark} /> },
    { key: 'alias', header: 'Alias of', cell: (t) => (t.alias ? <code>{t.alias}</code> : '—') },
  ];

  return (
    <>
      <PageHeader title="Token inspector" description="Search every design token. Values are generated from tokens/design.tokens.json." />
      <div className="toolbar" role="search" aria-label="Tokens">
        <TextField label="Search tokens" type="search" placeholder="e.g. action, space-4, #006fba" value={query} onChange={(e) => setQuery(e.target.value)} className="toolbar-search" />
        <Select
          label="Tier"
          options={[
            { value: 'all', label: 'All tiers' },
            { value: 'primitive', label: 'Primitive' },
            { value: 'semantic', label: 'Semantic' },
            { value: 'component', label: 'Component' },
          ]}
          value={tier}
          onChange={(e) => setTier(e.target.value as 'all' | TokenTier)}
          className="toolbar-select"
        />
        <Select label="Type" options={types.map((t) => ({ value: t, label: t === 'all' ? 'All types' : t }))} value={type} onChange={(e) => setType(e.target.value)} className="toolbar-select" />
      </div>
      <p role="status" className="result-count">
        {rows.length} of {tokenList.length} tokens{msg ? ` · ${msg}` : ''}
      </p>
      <Table caption="Design tokens" captionHidden columns={columns} rows={rows} getRowKey={(t) => t.path} dense emptyMessage="No tokens match the current filters." />
    </>
  );
}

function ValueCell({ token, value }: { token: TokenRecord; value: string }) {
  return (
    <span className="token-value">
      {token.type === 'color' && <span className="token-chip" style={{ background: value }} aria-hidden="true" />}
      <code>{value}</code>
    </span>
  );
}
