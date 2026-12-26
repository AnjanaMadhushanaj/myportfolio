'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Github, Search, Star } from 'lucide-react';
import { projectCategory, projectTitle, type Repository } from '@/lib/project-utils';
import ProjectImage from './ProjectImage';

export default function ProjectExplorer({ repos, images, fallback, fetchedAt }: { repos: Repository[]; images: Record<string, string | undefined>; fallback: boolean; fetchedAt: string }) {
  const [filter, setFilter] = useState('All work');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const matches = useMemo(() => repos.filter(repo => (filter === 'All work' || projectCategory(repo) === filter) && `${repo.name} ${repo.description || ''} ${repo.language || ''} ${repo.topics.join(' ')}`.toLowerCase().includes(query.toLowerCase())), [repos, filter, query]);
  const visible = expanded ? matches : matches.slice(0, 6);
  return <section id="projects" className="portfolio-section">
    <div className="section-label"><span>02 / SELECTED WORK</span><span className="section-line" /></div>
    <div className="section-heading"><div><h2>Ideas, shipped<span className="accent">.</span></h2><p>A collection of experiments, applications and things I&apos;ve built.</p></div><a href="https://github.com/AnjanaMadhushanaj?tab=repositories" target="_blank" rel="noopener noreferrer" className="text-link">All repositories <ArrowUpRight size={16} /></a></div>
    <div className="project-toolbar"><div className="project-filters" aria-label="Filter projects">{['All work', 'Development', 'AI & ML', 'DevOps'].map(label => <button key={label} aria-pressed={filter === label} onClick={() => { setFilter(label); setExpanded(false); }} className={filter === label ? 'selected' : ''}>{label}</button>)}</div><label className="project-search"><Search size={15} /><input aria-label="Search projects" placeholder="Find a project..." value={query} onChange={e => { setQuery(e.target.value); setExpanded(false); }} /></label></div>
    <div className="project-grid" aria-live="polite">{visible.map((repo, index) => <Link href={`/projects/${encodeURIComponent(repo.name)}`} className="project-card" key={repo.id}>
      <ProjectImage src={images[repo.name]} title={projectTitle(repo.name)} language={repo.language} />
      <div className="project-body"><div className="project-meta"><span>{projectCategory(repo)}</span><span>0{index + 1}</span></div><h3>{projectTitle(repo.name)}</h3><p>{repo.description || `Explore the source code, documentation and development of ${projectTitle(repo.name)}.`}</p><div className="project-topics">{[repo.language, ...repo.topics].filter(Boolean).slice(0, 3).map(topic => <span key={topic}>{topic}</span>)}</div><div className="project-card-bottom"><span>Explore project <ArrowUpRight size={15} /></span><span><Github size={14} />{repo.stargazers_count > 0 && <><Star size={12} />{repo.stargazers_count}</>}</span></div></div>
    </Link>)}</div>
    {matches.length === 0 && <div className="empty-projects">No projects match that search. Try a different name or category.</div>}
    {!expanded && matches.length > 6 && <button className="button-secondary load-projects" onClick={() => setExpanded(true)}>View all {matches.length} projects <ArrowUpRight size={16} /></button>}
    <div className="sync-note"><span className={fallback ? 'snapshot-dot' : 'status-dot'} />{fallback ? `Showing saved public projects from ${new Date(fetchedAt).toLocaleDateString('en-GB', { timeZone: 'UTC' })}. GitHub is temporarily unavailable.` : 'Connected to GitHub · Public projects refresh hourly when you visit.'}</div>
  </section>;
}
