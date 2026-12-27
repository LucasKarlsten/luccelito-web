const test = require('node:test');
const assert = require('node:assert/strict');
const { readFile } = require('node:fs/promises');
const { resolve } = require('node:path');

const policy = readFile(resolve(__dirname, '../public/privacy/spork/index.html'), 'utf8');

test('the policy is served at the URL that Spork links to', async () => {
  assert.match(await policy, /<link rel="canonical" href="https:\/\/luccelito\.com\/privacy\/spork\/">/);
});

test('the policy names the controller and a contact address', async () => {
  const html = await policy;
  assert.match(html, /<p>Lucas Karlsten ansvarar för personuppgifterna/);
  assert.match(html, /<a href="mailto:privacy@luccelito\.com">privacy@luccelito\.com<\/a>/);
  assert.doesNotMatch(html, /\[[A-ZÅÄÖ]+\]/, 'no placeholders may remain');
});

test('the policy covers saved choices and how to delete them', async () => {
  const html = await policy;
  assert.match(html, /Valda varor och glutenkontroller<\/strong> finns kvar tills du tar bort dem/);
  assert.match(html, /koppla från Mathem, och då raderas alla direkt/);
  assert.doesNotMatch(html, /fyra bestämda varor/, 'the fixed test search is gone');
});

test('the policy covers lists sent to Mathem', async () => {
  const html = await policy;
  assert.match(html, /Det enda vi ändrar hos Mathem är att skapa listan du har godkänt/);
  assert.match(html, /Listan hos Mathem<\/strong> finns kvar där tills du själv tar bort den/);
  assert.doesNotMatch(html, /ändrar ingenting hos Mathem/);
});

test('the policy says where product images come from', async () => {
  assert.match(await policy, /Bilderna hämtas direkt från Mathems bildserver, images\.mathem\.se\. Den ser då din IP-adress/);
});

test('old policy links redirect to the canonical Spork policy', async () => {
  const redirects = await readFile(resolve(__dirname,'../public/_redirects'),'utf8');
  assert.match(redirects, /^\/privacy\/karlstenskassen\/ \/privacy\/spork\/ 301$/m);
  assert.match(redirects, /^\/privacy\/karlstenskassen \/privacy\/spork\/ 301$/m);
  assert.doesNotMatch(await policy, /KarlstensKassen/);
});
