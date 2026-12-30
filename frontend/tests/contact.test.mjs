import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateContact, contactDraftUrl, CONTACT_EMAIL, deliverContact, contactErrorMessage } from '../src/lib/contact.ts';

const valid = { name: 'Portfolio visitor', email: 'visitor@example.com', subject: 'Internship inquiry', message: 'I would like to discuss an internship opportunity.' };

test('contact validation trims fields while preserving message paragraphs', () => {
  const result = validateContact({ ...valid, name: '  Visitor  ', message: ' Hello there.\n\nA second paragraph. ' });
  assert.equal(result.ok, true);
  assert.equal(result.value.name, 'Visitor');
  assert.equal(result.value.message, 'Hello there.\n\nA second paragraph.');
});

test('contact validation rejects missing, malformed and oversized inputs', () => {
  for (const input of [null, {}, { ...valid, email: 'invalid' }, { ...valid, email: 42 }, { ...valid, message: 'short' }, { ...valid, message: 'x'.repeat(5001) }, { ...valid, subject: 'x'.repeat(161) }, { ...valid, subject: 'Hello\r\nBcc: other@example.com' }]) {
    assert.equal(validateContact(input).ok, false);
  }
});

test('email fallback always addresses the owner and encodes visitor content', () => {
  const url = new URL(contactDraftUrl({ ...valid, subject: 'Hello & next steps?', message: 'First line\nSecond line & details' }));
  assert.equal(url.protocol, 'mailto:');
  assert.equal(url.pathname, CONTACT_EMAIL);
  assert.equal(url.searchParams.get('subject'), 'Hello & next steps?');
  assert.match(url.searchParams.get('body'), /Second line & details/);
  assert.equal(url.searchParams.has('bcc'), false);
});

test('delivery maps the existing EmailJS template fields and fixes the recipient', async () => {
  let parameters;
  await deliverContact(valid, async input => { parameters = input; return { status: 200 }; });
  assert.equal(parameters.to_email, CONTACT_EMAIL);
  assert.equal(parameters.reply_to, valid.email);
  assert.equal(parameters.message, valid.message);
  assert.equal(parameters.from_name, valid.name);
});

test('delivery failures never produce success or expose provider details', async () => {
  await assert.rejects(deliverContact(valid, async () => ({ status: 503 })));
  await assert.rejects(deliverContact(valid, async () => { throw new Error('Provider failure'); }));
  assert.match(contactErrorMessage({ status: 429 }), /wait/);
  assert.doesNotMatch(contactErrorMessage({ text: 'private provider detail' }), /private provider detail/);
});
