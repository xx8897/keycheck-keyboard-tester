/**
 * Copyright 2026 xx8897 and contributors
 * Licensed under the Apache License, Version 2.0
 * @canary: keycheck-keyboard-tester-xx8897-patent-protected
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_CONFIG, isProductionHost } from '../site-config.js';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readText = (relPath) => fs.readFileSync(path.join(ROOT_DIR, relPath), 'utf8');
const readBytes = (relPath) => fs.readFileSync(path.join(ROOT_DIR, relPath));

function readPngSize(buf) {
  assert.deepEqual([...buf.subarray(0, 8)], [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

test('SITE_CONFIG contains required hakobo brand fields', () => {
  assert.equal(SITE_CONFIG.brandName, 'hakobo');
  assert.equal(SITE_CONFIG.brandZh, '箱子工房');
  assert.equal(SITE_CONFIG.productName, 'KeyCheck');
  assert.equal(SITE_CONFIG.contactEmail, 'studio@hakobo.dev');
  assert.equal(SITE_CONFIG.sisterSiteUrl, 'https://fincert.hakobo.dev');
  assert.match(SITE_CONFIG.prodOrigin, /^https:\/\/[a-z0-9-]+\.hakobo\.dev$/);
  assert.equal(SITE_CONFIG.prodHost, new URL(SITE_CONFIG.prodOrigin).host);
  assert.equal(SITE_CONFIG.previewHost, `dev-${SITE_CONFIG.prodHost}`);
  assert.equal(SITE_CONFIG.gaMeasurementId, '');
  assert.equal(SITE_CONFIG.canary, 'keycheck-keyboard-tester-xx8897-patent-protected');
});

test('isProductionHost only returns true for exact prodHost', () => {
  assert.equal(isProductionHost(SITE_CONFIG.prodHost), true);
  assert.equal(isProductionHost(SITE_CONFIG.previewHost), false);
  assert.equal(isProductionHost('keycheck-keyboard-tester.vercel.app'), false);
  assert.equal(isProductionHost('localhost'), false);
  assert.equal(isProductionHost(''), false);
});

test('assets/icon.svg matches hakobo keycap family geometry contract', () => {
  const svg = readText('assets/icon.svg');
  assert.match(svg, /viewBox="0 0 64 64"/);
  assert.match(svg, /#0969da/i);
  assert.match(svg, /#fbbf24/i);
  assert.match(svg, /#ffffff/i);
  assert.doesNotMatch(svg, /<image\b/i);
});

test('raster favicon suite and og-image have valid headers and dimensions', () => {
  const f32 = readBytes('assets/favicon-32x32.png');
  assert.ok(f32.length > 0);
  assert.deepEqual(readPngSize(f32), { width: 32, height: 32 });

  const apple = readBytes('assets/apple-touch-icon.png');
  assert.ok(apple.length > 0);
  assert.deepEqual(readPngSize(apple), { width: 180, height: 180 });

  const og = readBytes('assets/og-image.png');
  assert.ok(og.length > 0);
  assert.deepEqual(readPngSize(og), { width: 1200, height: 630 });

  const ico = readBytes('assets/favicon.ico');
  assert.ok(ico.length > 22);
  assert.equal(ico.readUInt16LE(0), 0); // reserved
  assert.equal(ico.readUInt16LE(2), 1); // type = icon
  assert.equal(ico.readUInt16LE(4), 2); // 2 images (16x16 & 32x32)
  assert.equal(ico.readUInt8(6), 16);
  assert.equal(ico.readUInt8(7), 16);
  assert.equal(ico.readUInt8(22), 32);
  assert.equal(ico.readUInt8(23), 32);
});

test('site.webmanifest is valid JSON and references existing icons', () => {
  const manifest = JSON.parse(readText('site.webmanifest'));
  assert.ok(manifest.name && manifest.name.includes('KeyCheck'));
  assert.ok(manifest.short_name);
  assert.equal(manifest.theme_color, '#0969da');
  assert.equal(manifest.background_color, '#f3f5f8');
  assert.equal(manifest.display, 'standalone');
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2);
  for (const icon of manifest.icons) {
    const iconPath = path.join(ROOT_DIR, icon.src);
    assert.ok(fs.existsSync(iconPath), `Missing manifest icon: ${icon.src}`);
  }
});

test('shared.js theme helpers handle valid values, invalid values, and SecurityError', async () => {
  const {
    THEME_STORAGE_KEY,
    THEME_CYCLE,
    readStoredTheme,
    writeStoredTheme,
    nextTheme,
    applyTheme,
  } = await import('../shared.js');

  assert.equal(THEME_STORAGE_KEY, 'hakobo-keycheck-theme');
  assert.deepEqual(THEME_CYCLE, ['system', 'light', 'dark']);

  assert.equal(readStoredTheme({ getItem: () => 'light' }), 'light');
  assert.equal(readStoredTheme({ getItem: () => 'dark' }), 'dark');
  assert.equal(readStoredTheme({ getItem: () => 'system' }), 'system');
  assert.equal(readStoredTheme({ getItem: () => 'sepia' }), 'system');
  assert.equal(readStoredTheme({ getItem: () => null }), 'system');
  assert.equal(readStoredTheme(null), 'system');
  assert.equal(
    readStoredTheme({
      getItem: () => {
        const err = new Error('blocked');
        err.name = 'SecurityError';
        throw err;
      },
    }),
    'system'
  );

  const calls = [];
  const memStorage = {
    setItem: (k, v) => calls.push(['set', k, v]),
    removeItem: (k) => calls.push(['remove', k]),
  };
  writeStoredTheme('dark', memStorage);
  writeStoredTheme('light', memStorage);
  writeStoredTheme('system', memStorage);
  assert.deepEqual(calls, [
    ['set', THEME_STORAGE_KEY, 'dark'],
    ['set', THEME_STORAGE_KEY, 'light'],
    ['remove', THEME_STORAGE_KEY],
  ]);

  assert.doesNotThrow(() =>
    writeStoredTheme('dark', {
      setItem: () => {
        throw new Error('SecurityError');
      },
      removeItem: () => {
        throw new Error('SecurityError');
      },
    })
  );

  assert.equal(nextTheme('system'), 'light');
  assert.equal(nextTheme('light'), 'dark');
  assert.equal(nextTheme('dark'), 'system');
  assert.equal(nextTheme('unknown'), 'light');

  // applyTheme updates both data-theme attribute and color-scheme meta content
  const attrs = new Map();
  const fakeRoot = {
    dataset: {},
    setAttribute(name, val) {
      attrs.set(name, val);
      if (name === 'data-theme') this.dataset.theme = val;
    },
    removeAttribute(name) {
      attrs.delete(name);
      if (name === 'data-theme') delete this.dataset.theme;
    },
  };
  const metaAttrs = new Map();
  const fakeMeta = {
    setAttribute(name, val) {
      metaAttrs.set(name, val);
    },
  };

  applyTheme('dark', fakeRoot, fakeMeta);
  assert.equal(fakeRoot.dataset.theme, 'dark');
  assert.equal(metaAttrs.get('content'), 'dark');

  applyTheme('light', fakeRoot, fakeMeta);
  assert.equal(fakeRoot.dataset.theme, 'light');
  assert.equal(metaAttrs.get('content'), 'light');

  applyTheme('system', fakeRoot, fakeMeta);
  assert.equal(fakeRoot.dataset.theme, undefined);
  assert.equal(metaAttrs.get('content'), 'light dark');
});

test('shouldBlockImageEvent only blocks IMG elements outside #event-log-body', async () => {
  const { shouldBlockImageEvent } = await import('../shared.js');

  assert.equal(shouldBlockImageEvent({ tagName: 'IMG', closest: () => null }), true);
  assert.equal(shouldBlockImageEvent({ tagName: 'img', closest: () => null }), true);
  assert.equal(
    shouldBlockImageEvent({
      tagName: 'IMG',
      closest: (sel) => (sel === '#event-log-body' ? {} : null),
    }),
    false
  );
  assert.equal(shouldBlockImageEvent({ tagName: 'CODE', closest: () => null }), false);
  assert.equal(shouldBlockImageEvent({ tagName: 'TD', closest: () => null }), false);
  assert.equal(shouldBlockImageEvent({ tagName: 'BUTTON', closest: () => null }), false);
  assert.equal(shouldBlockImageEvent({ tagName: 'SVG', closest: () => null }), false);
  assert.equal(shouldBlockImageEvent(null), false);
});
