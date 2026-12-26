// Renders the home screen icons from public/favicon.svg. Run with `npm run icons` after changing it.
const { readFile, writeFile } = require('node:fs/promises');
const { resolve } = require('node:path');
const sharp = require('sharp');

const publicRoot = resolve(__dirname, '../public');
const icons = { 'apple-touch-icon.png': 180, 'icon-192.png': 192, 'icon-512.png': 512 };

// Phones cut out their own shape, so the background fills the square without the rounded border.
async function render(size) {
  const svg = await readFile(resolve(publicRoot, 'favicon.svg'), 'utf8');
  const square = svg.replace(/<rect\b[^>]*\bfill="([^"]+)"[^>]*\/>/, '<rect width="64" height="64" fill="$1"/>');
  if (square === svg) throw Error('No background found in favicon.svg');
  return sharp(Buffer.from(square), { density: 72 * size / 64 }).resize(size, size).removeAlpha().png({ compressionLevel: 9 }).toBuffer();
}

module.exports = { icons, render };
if (require.main === module) (async () => {
  for (const [name, size] of Object.entries(icons)) await writeFile(resolve(publicRoot, name), await render(size));
})();
