const test = require('node:test');
const assert = require('node:assert/strict');
const { readFile } = require('node:fs/promises');
const { resolve } = require('node:path');
const sharp = require('sharp');
const { icons, render } = require('../scripts/icons.cjs');

const publicRoot = resolve(__dirname, '../public');
const read = path => readFile(resolve(publicRoot, '.' + path));
const pages = ['/index.html', '/privacy/karlstenskassen/index.html'];

test('the icons are opaque squares of the right size, rendered from the current logo', async () => {
  for (const [name, size] of Object.entries(icons)) {
    const file = await read('/' + name);
    const { format, width, height, hasAlpha } = await sharp(file).metadata();
    assert.deepEqual({ format, width, height, hasAlpha }, { format: 'png', width: size, height: size, hasAlpha: false }, name);
    const [actual, expected] = await Promise.all([file, await render(size)].map(png => sharp(png).raw().toBuffer()));
    // Allow for rounding on other processors.
    assert.ok(actual.every((value, i) => Math.abs(value - expected[i]) <= 2), name + ' is outdated: run npm run icons');
  }
});

test('the manifest names the site, keeps opening it in the browser and has working icons', async () => {
  const manifest = JSON.parse(await read('/manifest.webmanifest'));
  assert.equal(manifest.short_name, 'luccelito');
  assert.equal(manifest.start_url, '/');
  assert.equal(manifest.display, 'browser');
  const html = String(await read('/index.html'));
  assert.ok(html.includes(`<meta name="theme-color" content="${manifest.theme_color}">`));
  for (const { src, sizes } of manifest.icons) assert.equal(sizes, `${icons[src.slice(1)]}x${icons[src.slice(1)]}`, src);
  for (const size of ['192x192', '512x512']) assert.ok(manifest.icons.some(icon => icon.sizes === size && !icon.purpose));
  assert.ok(manifest.icons.some(icon => icon.purpose === 'maskable'));
});

test('every page has the icons, and only the homepage opens as the site', async () => {
  for (const page of pages) {
    const html = String(await read(page));
    for (const [, path] of html.matchAll(/<link\b[^>]*\bhref="(\/[^"]+)"/g)) assert.ok((await read(path)).length, path);
    assert.match(html, /<link rel="apple-touch-icon" href="\/apple-touch-icon\.png">/);
    assert.equal(html.includes('rel="manifest"'), page === '/index.html');
  }
});
