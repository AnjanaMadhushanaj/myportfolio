'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import type { Repository } from '@/lib/project-utils';
import { projectTitle } from '@/lib/project-utils';
import selectedProjects from '@/data/selected-projects.json';
import { featuredProjects, projectDisplayNames } from '@/lib/project-presentation';

const descriptions = new Map(selectedProjects.map(project => [project[0], project]));
const featured = featuredProjects;
const filters = ['Featured', 'DevOps', 'ML & AI', 'Web', 'All projects'];

function coverCategory(repo: Repository) {
  return descriptions.get(repo.name)?.[2] || (repo.language === 'Python' ? 'ML & AI' : repo.topics.some(topic => /devops|docker|kubernetes/.test(topic)) ? 'DevOps' : 'Web');
}

function Cover({ image, title }: { image?: string; title: string }) {
  const [failed, setFailed] = useState(false);
  return <div className="selected-cover">{image && !failed ? <Image src={image} alt={`${title} original project screenshot`} fill unoptimized sizes="(max-width: 850px) 90vw, 30vw" loading="lazy" onError={() => setFailed(true)} /> : <p className="screenshot-unavailable">Project screenshot unavailable.</p>}</div>;
}

export default function SelectedProjects({ repos, images, fallback }: { repos: Repository[]; images: Record<string, string | undefined>; fallback: boolean }) {
  const [filter, setFilter] = useState('Featured');
  const [query, setQuery] = useState('');
  const isFeatured = filter === 'Featured';
  const matches = repos.filter(repo => (isFeatured ? featured.includes(repo.name) : filter === 'All projects' || coverCategory(repo) === filter) && `${repo.name} ${repo.description || ''} ${descriptions.get(repo.name)?.join(' ') || ''}`.toLowerCase().includes(query.toLowerCase()));
  if (isFeatured) matches.sort((a, b) => featured.indexOf(a.name) - featured.indexOf(b.name));
  return <section className="wrap block" id="projects">
    <div className="sectionhead"><h2>Projects<span>.</span></h2><a className="textlink" href="https://github.com/AnjanaMadhushanaj?tab=repositories" target="_blank" rel="noopener noreferrer">GitHub profile</a></div>
    <div className="project-controls"><div id="filters" className="switch" role="group" aria-label="Filter projects">{filters.map(label => <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}</button>)}</div><input className="selected-search" aria-label="Search projects" type="search" placeholder="Search projects" value={query} onChange={event => setQuery(event.target.value)} /></div>
    <div id="gallery" className={isFeatured ? 'featured' : 'catalog'} aria-live="polite">
      {matches.map(repo => {
        const copy = descriptions.get(repo.name);
        const title = projectDisplayNames[repo.name] || copy?.[1] || projectTitle(repo.name);
        const stack = copy?.[5] || [repo.language, ...repo.topics].filter(Boolean).slice(0, 4).join(' · ');
        const description = (isFeatured ? copy?.[4] || copy?.[3] : copy?.[3]) || repo.description || `Explore the source and documentation for ${title}.`;
        return isFeatured ? <article key={repo.id}>
          <Link href={`/projects/${encodeURIComponent(repo.name)}`} aria-label={`View ${title} details`}><Cover image={images[repo.name]} title={title} /></Link>
          <div className="cardbody"><div className="meta">{stack}</div><h3><Link href={`/projects/${encodeURIComponent(repo.name)}`}>{title}</Link></h3><p>{description}</p><div className="dest"><a className="source" target="_blank" rel="noopener noreferrer" href={repo.html_url}><i className="tech" aria-hidden="true">&#xea29;</i> Repository</a><Link className="textlink" href={`/projects/${encodeURIComponent(repo.name)}`}>Full details</Link></div></div>
        </article> : <article key={repo.id}><div><h3><Link href={`/projects/${encodeURIComponent(repo.name)}`}>{title}</Link></h3><div className="meta">{stack}</div></div><p>{description}</p><Link className="textlink" href={`/projects/${encodeURIComponent(repo.name)}`}>Full details</Link></article>;
      })}
    </div>
    {matches.length === 0 && <p className="selected-empty">No matching projects. Try another category or search.</p>}
    <p className="selected-sync">{fallback ? 'Showing saved public projects while GitHub is unavailable.' : 'Public projects sync with GitHub automatically. Updates appear after the hourly cache refresh.'}</p>
  </section>;
}
