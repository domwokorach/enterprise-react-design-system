import { Fragment, type ReactNode } from 'react';
import changelog from '../../../../CHANGELOG.md?raw';
import { PageHeader } from '../components';

/** Inline `code` and **bold**. The changelog uses nothing else inline. */
function inline(text: string): ReactNode[] {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((part, i) => {
    if (part.startsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>;
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

function render(source: string): ReactNode[] {
  const out: ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length)
      out.push(
        <ul key={`ul-${out.length}`}>
          {list.map((item, i) => (
            <li key={i}>{inline(item)}</li>
          ))}
        </ul>,
      );
    list = [];
  };
  for (const raw of source.split('\n')) {
    const line = raw.trimEnd();
    if (line.startsWith('- ')) list.push(line.slice(2));
    else {
      flush();
      const h2 = /^## (.*)/.exec(line);
      const h3 = /^### (.*)/.exec(line);
      if (h2)
        out.push(
          <h2 key={out.length} className="demo-section-title">
            {h2[1]!.replace(/\[|\]/g, '')}
          </h2>,
        );
      else if (h3) out.push(<h3 key={out.length}>{h3[1]}</h3>);
      else if (line && !line.startsWith('# ')) out.push(<p key={out.length}>{inline(line)}</p>);
    }
  }
  flush();
  return out;
}

export function ChangelogPage() {
  return (
    <>
      <PageHeader title="Changelog" description="Notable changes, newest first. Rendered from CHANGELOG.md in the repository." />
      <div className="reading changelog">{render(changelog)}</div>
    </>
  );
}
