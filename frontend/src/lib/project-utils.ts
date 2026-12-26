export const GITHUB_USER = 'AnjanaMadhushanaj';

export interface Repository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  pushed_at: string;
  default_branch: string;
  fork: boolean;
  archived: boolean;
  private: boolean;
}

export function publicProjects(repos: Repository[]) {
  // CeyGreen is an explicitly selected contribution, published as a public fork.
  return repos.filter(r => !r.private && (!r.fork || r.name.toLowerCase() === 'ceygreen') && !r.archived && r.name.toLowerCase() !== GITHUB_USER.toLowerCase())
    .sort((a, b) => Date.parse(b.pushed_at) - Date.parse(a.pushed_at));
}

export function safeWebUrl(value: string | null | undefined): string | undefined {
  if (!value) return;
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.href;
  } catch { /* Invalid links are omitted. */ }
}

export function projectTitle(name: string) {
  return name.replace(/[-_]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

export function projectCategory(repo: Repository) {
  if (repo.topics.some(t => /devops|docker|kubernetes|terraform|ci-cd/.test(t)) || /devops/i.test(repo.name)) return 'DevOps';
  if (repo.language === 'Python' || /ai|agent|xai|prediction/i.test(repo.name)) return 'AI & ML';
  return 'Development';
}

export function readmeImage(readme: string, repo: Repository) {
  const candidates = [...readme.matchAll(/!\[([^\]]*)\]\(([^\s)]+)(?:\s+[^)]*)?\)|<img\b[^>]*src=["']([^"']+)["'][^>]*>/gi)];
  for (const match of candidates) {
    const raw = match[2] || match[3];
    if (!raw || /badge|shields\.io|logo|icon|workflow|coverage|visitor|typing|stats|\.svg(?:\?|$)/i.test(match[0])) continue;
    try {
      const url = new URL(raw, `https://raw.githubusercontent.com/${GITHUB_USER}/${repo.name}/${repo.default_branch}/`);
      if (url.protocol !== 'https:') continue;
      if (url.hostname === 'github.com' && url.pathname.includes('/blob/')) {
        url.hostname = 'raw.githubusercontent.com';
        url.pathname = url.pathname.replace('/blob/', '/');
      }
      if (['raw.githubusercontent.com', 'github.com', 'user-images.githubusercontent.com', 'images.unsplash.com'].includes(url.hostname)) return url.href;
    } catch { /* Try the next README image. */ }
  }
  return undefined;
}
