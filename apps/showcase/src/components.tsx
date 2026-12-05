import type { ReactNode } from 'react';
import { Typography } from '@/index';

/** Shared page heading. The h1 receives focus after route changes. */
export function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="page-header">
      <div>
        <h1 id="page-title" tabIndex={-1} className="page-title">
          {title}
        </h1>
        {description && (
          <Typography variant="body-lg" tone="muted" className="page-description">
            {description}
          </Typography>
        )}
      </div>
      {actions}
    </div>
  );
}

export function Section({ title, id, description, children }: { title: string; id?: string; description?: string; children: ReactNode }) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section id={id} aria-labelledby={headingId} className="demo-section">
      <h2 id={headingId} className="demo-section-title">
        {title}
      </h2>
      {description && <p className="demo-section-desc">{description}</p>}
      {children}
    </section>
  );
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
