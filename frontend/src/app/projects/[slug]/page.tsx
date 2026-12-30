import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Github, Star, GitFork, Calendar } from 'lucide-react';
import { getRepositories, getReadme } from '@/lib/github';
import { projectCategory, projectTitle, readmeImage, safeWebUrl } from '@/lib/project-utils';
import SelectedNav from '@/components/selected/SelectedNav';
import { SelectedFooter } from '@/components/selected/SelectedContent';
import ProjectReadme from '@/components/portfolio/ProjectReadme';
import ProjectImage from '@/components/portfolio/ProjectImage';
import { projectScreenshots, projectDisplayNames, publicProjectDocumentation } from '@/lib/project-presentation';
import projectHighlights from '@/data/project-highlights.json';
import '../../selected-design.css';

export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { repos } = await getRepositories();
  const repo = repos.find(repo => repo.name === slug);
  return repo ? { title: projectDisplayNames[repo.name] || projectTitle(repo.name), description: repo.description || `Explore ${projectTitle(repo.name)}.` } : { title: 'Project not found' };
}

export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const { repos, fallback } = await getRepositories();
  const repo = repos.find(repo => repo.name === slug);
  if (!repo) notFound();
  const title = projectDisplayNames[repo.name] || projectTitle(repo.name);
  const rawReadme = await getReadme(repo.name);
  const readme = publicProjectDocumentation(rawReadme);
  const preview = projectScreenshots[repo.name] || readmeImage(rawReadme, repo);
  const live = safeWebUrl(repo.homepage);
  const overview = projectHighlights[repo.name as keyof typeof projectHighlights];
  return <div className="selected-design"><SelectedNav /><main id="content" className="wrap block selected-detail">
    <Link href="/#projects" className="back-link"><ArrowLeft size={15} /> Back to projects</Link>
    <div className="section-label"><span>{projectCategory(repo).toUpperCase()} / PROJECT DETAILS</span><span className="section-line" /></div>
    <h1 className="detail-title">{title}<span className="detail-accent">.</span></h1>
    {repo.description && <p className="detail-description">{repo.description}</p>}
    <div className="detail-actions"><a className="button primary" href={repo.html_url} target="_blank" rel="noopener noreferrer"><Github size={16} /> View source <ArrowUpRight size={15} /></a>{live && <a className="button alt" href={live} target="_blank" rel="noopener noreferrer">Visit project <ArrowUpRight size={15} /></a>}</div>
    <div className="detail-facts">{repo.language && <span>{repo.language}</span>}<span><Star size={13} />{repo.stargazers_count} stars</span><span><GitFork size={13} />{repo.forks_count} forks</span><span><Calendar size={13} />Updated {new Date(repo.pushed_at).toLocaleDateString('en-GB', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric' })}</span>{fallback && <span>Saved repository data</span>}</div>
    {repo.topics.length > 0 && <div className="project-topics" style={{ marginTop: 20 }}>{repo.topics.map(topic => <span key={topic}>{topic}</span>)}</div>}
    {preview && <div className="detail-cover"><ProjectImage src={preview} title={title} language={repo.language} /></div>}
    {overview && <section className="project-overview" aria-labelledby="overview-heading"><h2 id="overview-heading">Project overview<span className="detail-accent">.</span></h2><p>{overview.context}</p><div className="project-topics" aria-label="Project technologies">{overview.stack.map(tech => <span key={tech}>{tech}</span>)}</div><ul>{overview.highlights.map(point => <li key={point}>{point}</li>)}</ul><div className="proof"><span>Explore the implementation</span>{overview.sources.map(([label, path]) => <a className="textlink" key={path} href={`${repo.html_url}/${path}`} target="_blank" rel="noopener noreferrer">{label}</a>)}</div></section>}
    {readme ? <><h2>Inside the project<span className="detail-accent">.</span></h2><ProjectReadme content={readme} repo={repo} /><p className="readme-source">Documentation from the project README. <a href={`${repo.html_url}#readme`} target="_blank" rel="noopener noreferrer">View original documentation ↗</a></p></> : <div className="readme"><h2>Explore the source</h2><p>This repository does not have a published README yet. Browse the source code and repository activity on GitHub.</p></div>}
  </main><SelectedFooter /></div>;
}
