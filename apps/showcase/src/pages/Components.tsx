import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Badge, Select, TextField } from '@/index';
import { PageHeader } from '../components';
import { registry, type Category } from '../registry';
import { ComponentDocs } from '../componentDocs';

const categories: ('All' | Category)[] = ['All', 'Actions', 'Forms', 'Feedback', 'Display', 'Overlays', 'Navigation', 'Data'];

export function ComponentsPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | Category>('All');
  const deferred = useDeferredValue(query);

  const results = useMemo(() => {
    const q = deferred.trim().toLowerCase();
    return registry.filter((c) => (category === 'All' || c.category === category) && (!q || [c.name, c.category, c.description, ...c.keywords, ...c.exports].join(' ').toLowerCase().includes(q)));
  }, [deferred, category]);

  // Arriving from the overview table: scroll to the requested component.
  useEffect(() => {
    try {
      const id = sessionStorage.getItem('eds-focus-component');
      if (id) {
        sessionStorage.removeItem('eds-focus-component');
        document.getElementById(`component-${id}`)?.scrollIntoView();
      }
    } catch {
      /* ignore */
    }
  }, []);

  return (
    <>
      <PageHeader title="Components" description="Every component with live, keyboard-operable examples." />
      <div className="toolbar" role="search" aria-label="Components">
        <TextField label="Search components" type="search" placeholder="Name, keyword or category" value={query} onChange={(e) => setQuery(e.target.value)} className="toolbar-search" />
        <Select
          label="Category"
          options={categories.map((c) => ({ value: c, label: c }))}
          value={category}
          onChange={(e) => setCategory(e.target.value as 'All' | Category)}
          className="toolbar-select"
        />
      </div>
      <p role="status" className="result-count">
        {results.length} of {registry.length} components
      </p>
      {results.length === 0 ? (
        <p className="empty-state">No components match “{query}”. Try a different keyword such as “menu” or “loading”.</p>
      ) : (
        <div className="component-list">
          {results.map(({ id, name, category: cat, description, exports, Demo }) => (
            <section key={id} id={`component-${id}`} aria-labelledby={`component-${id}-title`} className="component-card">
              <header>
                <h2 id={`component-${id}-title`}>{name}</h2>
                <Badge tone="info" variant="outline" size="sm">
                  {cat}
                </Badge>
              </header>
              <p className="component-desc">{description}</p>
              <p className="component-exports">
                Exports: <code>{exports.join(', ')}</code>
              </p>
              <div className="component-demo">
                <Demo />
              </div>
              <ComponentDocs exports={exports} />
            </section>
          ))}
        </div>
      )}
    </>
  );
}
