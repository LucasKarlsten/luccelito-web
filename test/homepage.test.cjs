const test = require('node:test');
const assert = require('node:assert/strict');
const { readFile } = require('node:fs/promises');
const { resolve } = require('node:path');

const publicRoot = resolve(__dirname, '../public');
const homepage = readFile(resolve(publicRoot, 'index.html'), 'utf8');
const siteUrl = 'https://luccelito.com/';

test('ships the assets linked from the homepage head', async () => {
  const head = (await homepage).match(/<head>([\s\S]*?)<\/head>/i)?.[1];
  assert.ok(head);
  const localLinks = [...head.matchAll(/<link\b[^>]*\bhref="(\/[^"]+)"/g)].map(([, path]) => path);
  assert.ok(localLinks.includes('/styles.css'), 'stylesheet must be linked');
  assert.ok(localLinks.includes('/favicon.svg'), 'favicon must be linked');
  for (const path of localLinks) {
    const { pathname, origin } = new URL(path, siteUrl);
    assert.equal(origin, new URL(siteUrl).origin);
    assert.ok((await readFile(resolve(publicRoot, '.' + pathname))).length > 0, path + ' must not be empty');
  }
});

test('the canonical URL matches sharing metadata', async () => {
  const html = await homepage;
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const sharedUrl = html.match(/<meta property="og:url" content="([^"]+)"/)?.[1];
  assert.equal(canonical, siteUrl);
  assert.equal(sharedUrl, canonical);
  assert.match(html, /<meta property="og:title" content="[^"]+"/);
  assert.match(html, /<meta property="og:description" content="[^"]+"/);
});

test('the project links and access labels stay on the correct cards', async () => {
  const cards = [...(await homepage).matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g)].map(([, card]) => card);
  const glyph = cards.find(card => card.includes('<h3>Glyph Studio</h3>'));
  const kassen = cards.find(card => card.includes('<h3>KarlstensKassen</h3>'));
  assert.ok(glyph && kassen, 'both project cards must exist');
  assert.match(glyph, /href="https:\/\/glyph\.luccelito\.com"/);
  assert.match(glyph, /href="https:\/\/github\.com\/LucasKarlsten\/GlyphStudio"/);
  assert.match(glyph, />Public</);
  assert.match(kassen, /href="https:\/\/kassen\.luccelito\.com"/);
  assert.match(kassen, />Family access only</);
  assert.doesNotMatch(kassen, /github\.com/, 'do not advertise the private repository');
});
