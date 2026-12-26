// Refresh the checked-in public fallback without storing credentials.
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { publicProjectDocumentation } from '../src/lib/public-docs.mjs';
const user = 'AnjanaMadhushanaj';
const repos = JSON.parse(execFileSync('gh', ['api', '--paginate', '--slurp', `users/${user}/repos?per_page=100&sort=pushed&type=owner`], { encoding: 'utf8' })).flat();
const keys = ['id', 'name', 'description', 'html_url', 'homepage', 'language', 'topics', 'stargazers_count', 'forks_count', 'updated_at', 'pushed_at', 'default_branch', 'fork', 'archived', 'private'];
const publicRepos = repos.filter(r => !r.private).map(r => Object.fromEntries(keys.map(k => [k, r[k]])));
const readmes = {};
for (const repo of publicRepos) {
  try {
    readmes[repo.name] = publicProjectDocumentation(execFileSync('gh', ['api', `repos/${user}/${repo.name}/readme`, '-H', 'Accept: application/vnd.github.raw+json'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }));
  } catch { /* A README is optional. */ }
}
mkdirSync(new URL('../src/data/', import.meta.url), { recursive: true });
writeFileSync(new URL('../src/data/github-snapshot.json', import.meta.url), JSON.stringify({ fetchedAt: new Date().toISOString(), repos: publicRepos, readmes }, null, 2) + '\n');
console.log(`Saved ${publicRepos.length} public repositories and ${Object.keys(readmes).length} READMEs.`);
