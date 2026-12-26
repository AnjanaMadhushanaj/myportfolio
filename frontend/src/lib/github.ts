import { cache } from 'react';
import snapshot from '@/data/github-snapshot.json';
import { GITHUB_USER, publicProjects, type Repository } from './project-utils';
import { featuredProjects } from './project-presentation';

const snapshotRepos = snapshot.repos as Repository[];
const snapshotReadmes: Record<string, string> = snapshot.readmes;
const headers = () => ({
  Accept: 'application/vnd.github+json',
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
});

export const getRepositories = cache(async () => {
  try {
    const repos: Repository[] = [];
    for (let page = 1; ; page++) {
      const response = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed&type=owner&page=${page}`, {
        headers: headers(), next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) throw new Error(`GitHub ${response.status}`);
      const batch: Repository[] = await response.json();
      if (!Array.isArray(batch)) throw new Error('Invalid repository response');
      repos.push(...batch);
      if (batch.length < 100) break;
    }
    // Resolve explicitly selected projects even when the cached list predates publication.
    await Promise.all(featuredProjects.filter(name => !repos.some(repo => repo.name === name)).map(async name => {
      const response = await fetch(`https://api.github.com/repos/${GITHUB_USER}/${encodeURIComponent(name)}`, {
        headers: headers(), next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) return;
      const repo: Repository = await response.json();
      if (!repo.private && repo.name === name) repos.push(repo);
    }));
    return { repos: publicProjects(repos), fallback: false, fetchedAt: new Date().toISOString() };
  } catch {
    return { repos: publicProjects(snapshotRepos), fallback: true, fetchedAt: snapshot.fetchedAt };
  }
});

export const getReadme = cache(async (name: string) => {
  try {
    const response = await fetch(`https://api.github.com/repos/${GITHUB_USER}/${encodeURIComponent(name)}/readme`, {
      headers: { ...headers(), Accept: 'application/vnd.github.raw+json' },
      next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000),
    });
    if (response.status === 404) return '';
    if (!response.ok) throw new Error('README unavailable');
    return await response.text();
  } catch { return snapshotReadmes[name] || ''; }
});

export function getSnapshotReadme(name: string) {
  return snapshotReadmes[name] || '';
}
