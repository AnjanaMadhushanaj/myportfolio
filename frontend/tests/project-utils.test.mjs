import { test } from 'node:test';
import assert from 'node:assert/strict';
import { publicProjects, safeWebUrl, readmeImage, projectCategory } from '../src/lib/project-utils.ts';

const repo = { id: 1, name: 'example', private: false, fork: false, archived: false, pushed_at: '2026-12-01T00:00:00Z', default_branch: 'main', topics: [], language: 'TypeScript' };

test('excludes private repos, forks, archives and the profile README while sorting by activity', () => {
  const repos = [repo, { ...repo, id: 2, name: 'new-project', pushed_at: '2026-12-02T00:00:00Z' }, { ...repo, name: 'private', private: true }, { ...repo, name: 'fork', fork: true }, { ...repo, name: 'archive', archived: true }, { ...repo, name: 'AnjanaMadhushanaj' }];
  assert.deepEqual(publicProjects(repos).map(r => r.name), ['new-project', 'example']);
});

test('rejects executable and malformed URLs', () => {
  for (const url of ['javascript:alert(1)', 'data:text/html,hello', 'file:///etc/passwd', 'not a URL', null]) assert.equal(safeWebUrl(url), undefined);
  assert.equal(safeWebUrl('https://example.com/demo'), 'https://example.com/demo');
});

test('includes the owner-selected public CeyGreen fork without admitting private projects', () => {
  assert.equal(publicProjects([{ ...repo, name: 'CeyGreen', fork: true }]).length, 1);
  assert.equal(publicProjects([{ ...repo, name: 'CeyGreen', fork: true, private: true }]).length, 0);
});

test('selects actual README screenshots over badges and resolves relative paths', () => {
  assert.equal(readmeImage('![Build](https://img.shields.io/badge/passing-green)\n![Screenshot](docs/screen.png)', repo), 'https://raw.githubusercontent.com/AnjanaMadhushanaj/example/main/docs/screen.png');
  assert.equal(readmeImage('<img src="https://github.com/AnjanaMadhushanaj/example/blob/main/docs/screen.png" />', repo), 'https://raw.githubusercontent.com/AnjanaMadhushanaj/example/main/docs/screen.png');
});

test('rejects unsafe screenshot schemes and unknown tracking hosts', () => {
  assert.equal(readmeImage('![Test](javascript:alert)\n![Test](https://tracking.invalid/image.png)', repo), undefined);
});

test('categorizes new repositories from language and topics without a hardcoded project list', () => {
  assert.equal(projectCategory({ ...repo, language: 'Python' }), 'AI & ML');
  assert.equal(projectCategory({ ...repo, topics: ['kubernetes'] }), 'DevOps');
  assert.equal(projectCategory(repo), 'Development');
});
