import { useDeferredValue, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Badge, Icon, Select, TextField, iconCatalog, iconCategories, iconSizes, type IconCategory, type IconName, type IconSizeName, type IconTone } from '@/index';
import { CodeBlock, PageHeader, Section } from '../components';

const sizeOptions = (Object.keys(iconSizes) as IconSizeName[]).map((s) => ({ value: s, label: `${s} (${iconSizes[s]} px)` }));
const toneOptions: { value: IconTone; label: string }[] = [
  { value: 'inherit', label: 'Inherit (currentColor)' },
  { value: 'text', label: 'Text' },
  { value: 'muted', label: 'Muted' },
  { value: 'subtle', label: 'Subtle' },
  { value: 'action', label: 'Action' },
  { value: 'info', label: 'Info' },
  { value: 'positive', label: 'Positive' },
  { value: 'negative', label: 'Negative' },
  { value: 'warning', label: 'Warning' },
];

const importExamples = (component: string, name: string, size: IconSizeName, tone: IconTone) => {
  const props = [size !== 'sm' ? `size="${size}"` : '', tone !== 'inherit' ? `tone="${tone}"` : ''].filter(Boolean).join(' ');
  const extra = props ? ` ${props}` : '';
  return {
    named: `import { ${component} } from '@domwokorach/enterprise-react-design-system';\n\n// Decorative (hidden from assistive technology)\n<${component}${extra} />\n\n// Meaningful (announced as an image)\n<${component}${extra} label="${name.replace(/-/g, ' ')}" />`,
    generic: `import { Icon } from '@domwokorach/enterprise-react-design-system';\n\n<Icon name="${name}"${extra} />`,
  };
};

export function IconsPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | IconCategory>('all');
  const [size, setSize] = useState<IconSizeName>('lg');
  const [tone, setTone] = useState<IconTone>('inherit');
  const [selected, setSelected] = useState<string>('search');
  const deferred = useDeferredValue(query);
  const grid = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<string | null>(null);

  const results = useMemo(() => {
    const q = deferred.trim().toLowerCase();
    return iconCatalog.filter((i) => (category === 'all' || i.category === category) && (!q || [i.name, i.component, iconCategories[i.category], ...i.keywords].join(' ').toLowerCase().includes(q)));
  }, [deferred, category]);
  const current = iconCatalog.find((i) => i.name === selected) ?? results[0];
  const rovingName = results.some((r) => r.name === active) ? active : results[0]?.name;
  const examples = current ? importExamples(current.component, current.name, size, tone) : null;

  // Roving tabindex: one tab stop for the grid; arrows move by icon (left/right) or by visual row (up/down).
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const buttons = [...(grid.current?.querySelectorAll<HTMLButtonElement>('button[data-icon]') ?? [])];
    const index = buttons.findIndex((b) => b === document.activeElement);
    if (index < 0) return;
    let next = -1;
    if (e.key === 'ArrowRight') next = Math.min(index + 1, buttons.length - 1);
    else if (e.key === 'ArrowLeft') next = Math.max(index - 1, 0);
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = buttons.length - 1;
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      const from = buttons[index]!.getBoundingClientRect();
      const dir = e.key === 'ArrowDown' ? 1 : -1;
      const candidates = buttons
        .map((b, i) => ({ i, r: b.getBoundingClientRect() }))
        .filter(({ r }) => (dir > 0 ? r.top > from.top + 1 : r.top < from.top - 1))
        .sort((a, b) => (dir > 0 ? a.r.top - b.r.top : b.r.top - a.r.top) || Math.abs(a.r.left - from.left) - Math.abs(b.r.left - from.left));
      next = candidates[0]?.i ?? -1;
    }
    if (next < 0) return;
    e.preventDefault();
    buttons[next]!.focus();
    setActive(buttons[next]!.dataset.icon ?? null);
  };

  return (
    <>
      <PageHeader title="Icons" description={`${iconCatalog.length} line icons in ${Object.keys(iconCategories).length} categories. Search, filter, resize and recolour them, then copy the import.`} />
      <div className="toolbar" role="search" aria-label="Icons">
        <TextField label="Search icons" type="search" placeholder="Name or keyword, e.g. cart or delete" value={query} onChange={(e) => setQuery(e.target.value)} className="toolbar-search" />
        <Select
          label="Category"
          className="toolbar-select"
          options={[{ value: 'all', label: 'All categories' }, ...Object.entries(iconCategories).map(([value, label]) => ({ value, label }))]}
          value={category}
          onChange={(e) => setCategory(e.target.value as 'all' | IconCategory)}
        />
        <Select label="Size" className="toolbar-select" options={sizeOptions} value={size} onChange={(e) => setSize(e.target.value as IconSizeName)} />
        <Select label="Colour" className="toolbar-select" options={toneOptions} value={tone} onChange={(e) => setTone(e.target.value as IconTone)} />
      </div>
      <p role="status" className="result-count">
        {results.length} of {iconCatalog.length} icons
      </p>
      <div className="icon-layout">
        {results.length === 0 ? (
          <p className="empty-state">No icons match “{query}”. Try a broader word such as “arrow”, “file” or “user”.</p>
        ) : (
          <ul className="icon-grid" aria-label="Icons" ref={grid}>
            {results.map((i) => (
              <li key={i.name}>
                <button
                  type="button"
                  data-icon={i.name}
                  className="icon-tile"
                  aria-pressed={current?.name === i.name}
                  tabIndex={rovingName === i.name ? 0 : -1}
                  onClick={() => setSelected(i.name)}
                  onKeyDown={onKeyDown}
                  onFocus={() => setActive(i.name)}
                >
                  <Icon name={i.name as IconName} size={size} tone={tone} />
                  <span className="icon-tile-name">{i.name}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
        {current && examples && (
          <aside className="icon-detail" aria-label={`${current.name} details`}>
            <div className="icon-detail-preview">
              <Icon name={current.name as IconName} size={48} tone={tone} />
            </div>
            <h2 className="icon-detail-name">{current.name}</h2>
            <p className="icon-detail-meta">
              <Badge tone="info" variant="outline" size="sm">
                {iconCategories[current.category]}
              </Badge>{' '}
              <Badge tone="neutral" variant="outline" size="sm">
                {current.source === 'lucide' ? 'Lucide (ISC)' : 'Enterprise set'}
              </Badge>
            </p>
            <CodeBlock code={examples.named} label="named import" />
            <CodeBlock code={examples.generic} label="Icon usage" />
          </aside>
        )}
      </div>
      <Section id="icon-guidance" title="Usage guidance">
        <ul className="reading">
          <li>
            <strong>Decorative:</strong> omit <code>label</code>. The icon is hidden from assistive technology, so the surrounding text or button must carry the name.
          </li>
          <li>
            <strong>Meaningful on its own:</strong> set <code>label</code>; the icon becomes <code>role=&quot;img&quot;</code> with that name. Icon-only buttons should use <code>IconButton</code>,
            which requires a label.
          </li>
          <li>
            <strong>Colour:</strong> icons use <code>currentColor</code> unless you set <code>tone</code>, which maps to semantic text tokens and follows light and dark themes.
          </li>
          <li>
            <strong>Bundle size:</strong> a named import such as <code>SearchIcon</code> includes only its own path. <code>Icon name=…</code> includes the whole set.
          </li>
          <li>
            <strong>Licence:</strong> the Lucide subset is ISC licensed (with MIT for Feather-derived shapes). The notices ship with the package in <code>NOTICE-icons.md</code>.
          </li>
        </ul>
      </Section>
    </>
  );
}
