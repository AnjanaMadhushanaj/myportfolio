import { test } from 'node:test';
import assert from 'node:assert/strict';
import { publicProjectDocumentation } from '../src/lib/public-docs.mjs';

test('omits personal sections while keeping technical documentation', () => {
  const source = '# Project\nOverview.\n## Authors\nPerson name\nstudent@example.com\n### Student details\nITBIN-2313-0040\n## Setup\nRun the app.\n## Authoritative sources\nKeep these sources.';
  const result = publicProjectDocumentation(source);
  assert.doesNotMatch(result, /Person name|student@example.com|ITBIN|Student details|## Authors/);
  assert.match(result, /Run the app/);
  assert.match(result, /Authoritative sources/);
});

test('redacts inline email addresses, student identifiers and phone numbers', () => {
  const result = publicProjectDocumentation('Maintainer: demo@example.com\nReference ITBIN-2313-0040\nCall +94 77 123 4567');
  assert.doesNotMatch(result, /demo@example.com|ITBIN-2313-0040|77 123 4567/);
});

test('does not let a code heading inside a hidden attribution section end that section', () => {
  const result = publicProjectDocumentation('## Contact\n```text\n# Internal\nPrivate person\n```\n## Architecture\nPublic design.');
  assert.doesNotMatch(result, /Private person|Internal/);
  assert.match(result, /Public design/);
});
