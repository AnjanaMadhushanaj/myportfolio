import { Fragment, type ReactNode } from 'react';
import { safeWebUrl, type Repository } from '@/lib/project-utils';

// Render a safe Markdown subset. Repository HTML is never injected into the DOM.
function resolveLink(value: string, base: string) {
  if (value.startsWith('#')) return value;
  try { return safeWebUrl(new URL(value, base).href); } catch { return undefined; }
}

function inline(text: string, base: string): ReactNode {
  const pieces = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^\s)]+\))/g);
  return pieces.map((part, index) => {
    if (part.startsWith('`')) return <code key={index}>{part.slice(1, -1)}</code>;
    if (part.startsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
    const match = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (match) {
      const href = resolveLink(match[2], base);
      return href ? <a key={index} href={href} target="_blank" rel="noopener noreferrer">{match[1]}</a> : match[1];
    }
    return part;
  });
}

export default function ProjectReadme({ content, repo }: { content: string; repo: Repository }) {
  const base = `${repo.html_url}/blob/${repo.default_branch}/`;
  const lines = content.replace(/\r/g, '').split('\n');
  const blocks: ReactNode[] = [];
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    if (!line.trim()) continue;
    if (/^\s*```/.test(line)) {
      const code: string[] = [];
      for (index++; index < lines.length && !/^\s*```/.test(lines[index]); index++) code.push(lines[index]);
      blocks.push(<pre key={index}><code>{code.join('\n')}</code></pre>); continue;
    }
    const clean = line.replace(/<[^>]*>/g, '').trim();
    if (!clean || /^[-*_]{3,}$/.test(clean) || /^!\[/.test(clean)) continue;
    const heading = /^(#{1,6})\s+(.+)/.exec(clean);
    if (heading) {
      blocks.push(heading[1].length <= 2 ? <h2 key={index}>{inline(heading[2], base)}</h2> : <h3 key={index}>{inline(heading[2], base)}</h3>); continue;
    }
    if (/^\s*[-*+]\s/.test(clean)) {
      const items: ReactNode[] = [];
      do { items.push(<li key={index}>{inline(lines[index].replace(/^\s*[-*+]\s/, '').replace(/<[^>]*>/g, ''), base)}</li>); index++; } while (index < lines.length && /^\s*[-*+]\s/.test(lines[index]));
      index--; blocks.push(<ul key={index}>{items}</ul>); continue;
    }
    if (/^\d+\.\s/.test(clean)) {
      const items: ReactNode[] = [];
      do { items.push(<li key={index}>{inline(lines[index].replace(/^\d+\.\s/, '').replace(/<[^>]*>/g, ''), base)}</li>); index++; } while (index < lines.length && /^\d+\.\s/.test(lines[index]));
      index--; blocks.push(<ol key={index}>{items}</ol>); continue;
    }
    blocks.push(<p key={index}>{inline(clean, base)}</p>);
  }
  return <div className="readme">{blocks.map((block, index) => <Fragment key={index}>{block}</Fragment>)}</div>;
}
