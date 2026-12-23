const test = require('node:test');
const assert = require('node:assert/strict');
const { readFile } = require('node:fs/promises');
const { resolve } = require('node:path');

const policy = readFile(resolve(__dirname, '../public/privacy/karlstenskassen/index.html'), 'utf8');

test('the policy is served at the URL that KarlstensKassen links to', async () => {
  assert.match(await policy, /<link rel="canonical" href="https:\/\/luccelito\.com\/privacy\/karlstenskassen\/">/);
});

test('the policy names the controller and a contact address', async () => {
  const html = await policy;
  assert.match(html, /<p>Lucas Karlsten ansvarar för personuppgifterna/);
  assert.match(html, /<a href="mailto:privacy@luccelito\.com">privacy@luccelito\.com<\/a>/);
  assert.doesNotMatch(html, /\[[A-ZÅÄÖ]+\]/, 'no placeholders may remain');
});
