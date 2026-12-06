import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Button, Typography } from '@/index';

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

/** A code sample with a copy action. The result is announced politely, and the button label reverts after a moment. */
export function CodeBlock({ code, label = 'code', language = 'tsx' }: { code: string; label?: string; language?: string }) {
  const [copied, setCopied] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <div className="code-sample">
      <div className="code-sample-bar">
        <span className="code-sample-lang">{language}</span>
        <Button
          size="sm"
          variant="ghost"
          icon={copied === 'copied' ? 'check' : 'copy'}
          onClick={async () => {
            setCopied((await copyText(code)) ? 'copied' : 'failed');
            clearTimeout(timer.current);
            timer.current = setTimeout(() => setCopied('idle'), 2000);
          }}
        >
          {copied === 'copied' ? 'Copied' : copied === 'failed' ? 'Copy failed' : `Copy ${label}`}
        </Button>
      </div>
      <pre className="code-block" aria-label={`${label} example`}>
        <code>{code}</code>
      </pre>
      <span role="status" className="eds-sr-only">
        {copied === 'copied' ? `Copied ${label}` : copied === 'failed' ? 'Copy failed. Select the code and copy it manually.' : ''}
      </span>
    </div>
  );
}
