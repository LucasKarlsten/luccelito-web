const test = require('node:test');
const assert = require('node:assert/strict');
const { readFile } = require('node:fs/promises');
const { resolve } = require('node:path');

const policy = readFile(resolve(__dirname, '../public/privacy/karlstenskassen/index.html'), 'utf8');

test('the policy is served at the URL that KarlstensKassen links to', async () => {
  assert.match(await policy, /<link rel="canonical" href="https:\/\/luccelito\.com\/privacy\/karlstenskassen\/">/);
});

test('the owner has confirmed the controller and contact address', async () => {
  // Deployment depends on this test, so an unfinished policy cannot go live.
  assert.doesNotMatch(await policy, /\[[A-ZÅÄÖ]+\]/, 'replace the placeholders after owner confirmation');
});
