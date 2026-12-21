import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

test('PWA manifest and offline shell assets are present and served from root paths', () => {
  const root = process.cwd();
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'public/manifest.webmanifest'), 'utf8')) as {
    start_url: string;
    scope: string;
    icons: { src: string; sizes: string }[];
  };
  assert.equal(manifest.start_url, '/');
  assert.equal(manifest.scope, '/');
  assert.ok(manifest.icons.length > 0);
  for (const icon of manifest.icons) {
    assert.ok(icon.src.startsWith('/'));
    assert.ok(fs.existsSync(path.join(root, 'public', icon.src.slice(1))), `Missing PWA icon ${icon.src}`);
  }

  const serviceWorker = fs.readFileSync(path.join(root, 'public/sw.js'), 'utf8');
  assert.match(serviceWorker, /request\.mode === 'navigate'/);
  assert.match(serviceWorker, /cache\.match\('\/index\.html'\)/);
  assert.match(serviceWorker, /url\.origin !== self\.location\.origin/);
  assert.match(fs.readFileSync(path.join(root, 'index.html'), 'utf8'), /rel="manifest"/);
});
