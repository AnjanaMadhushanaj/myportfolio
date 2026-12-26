import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import { safeWebUrl, type Repository } from '@/lib/project-utils';

export default function ProjectReadme({ content, repo }: { content: string; repo: Repository }) {
  const base = `${repo.html_url}/blob/${repo.default_branch}/`;
  return <div className="readme"><ReactMarkdown
    remarkPlugins={[remarkGfm]}
    rehypePlugins={[rehypeSlug]}
    skipHtml
    urlTransform={value => {
      if (value.startsWith('#')) return value;
      try { return safeWebUrl(new URL(value, base).href) || ''; } catch { return ''; }
    }}
    components={{
      h1: props => <h2 {...props} />,
      a: ({ href, children }) => <a href={href} target={href?.startsWith('#') ? undefined : '_blank'} rel="noopener noreferrer">{children}</a>,
      table: props => <div className="readme-table"><table {...props} /></div>,
      img: ({ alt }) => <span className="readme-image-caption">{alt ? `[${alt}]` : ''}</span>,
    }}
  >{content}</ReactMarkdown></div>;
}
