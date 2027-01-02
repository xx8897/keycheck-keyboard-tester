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
  assert.equal(SITE_CONFIG.authorSiteUrl, 'https://hakobo.dev');
  assert.equal(SITE_CONFIG.authorSiteLabel, 'hakobo.dev');
  assert.equal('sisterSiteUrl' in SITE_CONFIG, false);
  assert.equal('sisterSiteLabel' in SITE_CONFIG, false);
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

const CANARY = '@canary: keycheck-keyboard-tester-xx8897-patent-protected';

const APP_REQUIRED_IDS = [
  'layout-select',
  'prevent-default-toggle',
  'sound-toggle',
  'reset-btn',
  'tested-count',
  'total-count',
  'tested-progress',
  'active-kro',
  'max-kro',
  'chatter-card',
  'chatter-count',
  'chatter-status',
  'last-key-label',
  'last-key-code',
  'keyboard-container',
  'chatter-badge',
  'chatter-list',
  'clear-log-btn',
  'event-log-body',
];

const GUIDE_REQUIRED_IDS = [
  'active-summary-pill',
  'layout-tablist',
  'theme-tablist',
  'kb-svg',
  'kb-svg-title',
  'f-row-callout',
  'f-row-callout-text',
  'spec-grid',
  'compare-table-body',
  'lightbox-dialog',
  'lightbox-title',
  'lightbox-close',
  'lightbox-img',
  'lightbox-caption',
];

for (const page of ['index.html', 'guide.html']) {
  test(`${page} satisfies shared hakobo shell, anti-FOUC, favicon, and SEO contracts`, () => {
    const html = readText(page);
    assert.ok(html.includes(CANARY), `${page} missing @canary header`);
    assert.ok(html.includes('href="./shared.css"'), `${page} missing shared.css`);
    assert.ok(html.includes('src="./shared.js"'), `${page} missing shared.js`);

    // Anti-FOUC inline script must appear before first stylesheet link
    const firstStyleIdx = html.indexOf('<link rel="stylesheet"');
    const inlineScriptIdx = html.indexOf('hakobo-keycheck-theme');
    assert.ok(firstStyleIdx > 0 && inlineScriptIdx > 0 && inlineScriptIdx < firstStyleIdx);

    // Favicon suite & manifest
    assert.match(html, /<link[^>]+rel="icon"[^>]+type="image\/svg\+xml"[^>]+href="\.\/assets\/icon\.svg"/);
    assert.ok(html.includes('./assets/favicon-32x32.png'));
    assert.ok(html.includes('./assets/apple-touch-icon.png'));
    assert.ok(html.includes('./assets/favicon.ico'));
    assert.ok(html.includes('./site.webmanifest'));

    // SEO & OG metadata
    assert.ok(html.includes('<link rel="canonical"'));
    assert.ok(html.includes('<meta property="og:image"'));
    assert.ok(html.includes('<meta property="og:url"'));
    assert.ok(!html.includes('rel="expect"'), `${page} must not use blocking rel="expect"`);

    // Symmetrical nav & footer shell
    assert.ok(html.includes('id="theme-toggle"'));
    assert.match(html, /<nav[^>]+class="[^"]*page-tabs[^"]*"[^>]+aria-label="頁面切換"/);
    assert.ok(html.includes('aria-current="page"'));
    assert.doesNotMatch(html, /<nav[^>]+role="tablist"/);
    assert.ok(html.includes('class="site-footer"'));
    assert.ok(html.includes('hakobo'));
    assert.ok(html.includes('studio@hakobo.dev'));
    assert.ok(html.includes('https://hakobo.dev'));
    assert.ok(!html.includes('fincert.hakobo.dev'), `${page} must not link to sister sites`);
  });
}

test('index.html preserves all app.js IDs and applies A2/A10 accessibility upgrades', () => {
  const html = readText('index.html');
  for (const id of APP_REQUIRED_IDS) {
    assert.ok(html.includes(`id="${id}"`), `index.html missing required ID: ${id}`);
  }
  assert.match(html, /id="total-count">\s*86\s*</);
  assert.ok(html.includes('layout-tkl'));
  assert.match(html, /id="chatter-status"[^>]*role="status"[^>]*aria-live="polite"/);
  assert.ok(html.includes('<th scope="col">'));
  assert.ok(html.includes('<caption'));
  assert.ok(!html.includes('⌨️'));
});

test('guide.html preserves all guide.js IDs and applies A4/A5/A6 upgrades', () => {
  const html = readText('guide.html');
  for (const id of GUIDE_REQUIRED_IDS) {
    assert.ok(html.includes(`id="${id}"`), `guide.html missing required ID: ${id}`);
  }
  assert.ok(!html.includes('loading="lazy"'), 'guide.html must not lazy-load its 3 local photos');
  assert.ok(!html.includes('fetchpriority="low"'), 'guide.html must not mix fetchpriority="low"');
  assert.match(html, /id="lightbox-img"[^>]*>/);
  assert.doesNotMatch(html, /id="lightbox-img"[^>]*\bsrc=""/);
  assert.ok(html.includes('<caption'));
  assert.match(html, /class="table-wrap[^"]*"[^>]*tabindex="0"[^>]*role="region"/);
  assert.doesNotMatch(html, /class="[^"]*\btable-wrap\b[^"]*\bscroll-fade-x\b[^"]*"/);
  assert.doesNotMatch(html, /class="[^"]*\bscroll-fade-x\b[^"]*\btable-wrap\b[^"]*"/);
});

test('shared.css, styles.css, and guide.css satisfy token, scrollbar, and view-transition rules', () => {
  const sharedCss = readText('shared.css');
  const stylesCss = readText('styles.css');
  const guideCss = readText('guide.css');

  assert.ok(sharedCss.includes(CANARY));
  assert.ok(stylesCss.includes(CANARY));
  assert.ok(guideCss.includes(CANARY));
  assert.ok(sharedCss.includes('max-inline-size: 1320px'));
  assert.ok(sharedCss.includes('#656d76'));
  assert.ok(sharedCss.includes('#7d8590'));
  assert.ok(sharedCss.includes('prefers-contrast: more'));
  assert.ok(sharedCss.includes('@supports not (scrollbar-color: auto)'));
  assert.ok(sharedCss.includes('scrollbar-width: auto'));
  assert.ok(sharedCss.includes('@supports (animation-timeline: scroll())'));
  assert.ok(sharedCss.includes('@view-transition'));
  assert.ok(sharedCss.includes('navigation: none'));
  assert.ok(sharedCss.includes('pointer: coarse'));
  assert.ok(stylesCss.includes('.workspace:has(.layout-full) .keyboard-board'));
  assert.ok(guideCss.includes('overscroll-behavior: contain'));
  assert.ok(guideCss.includes('border-collapse: separate'));

  // @property rules must be declared at top level, outside @supports
  const supportsIdx = sharedCss.indexOf('@supports (animation-timeline: scroll())');
  const propStartIdx = sharedCss.indexOf('@property --fade-start');
  const propEndIdx = sharedCss.indexOf('@property --fade-end');
  assert.ok(supportsIdx > 0 && propStartIdx >= 0 && propStartIdx < supportsIdx);
  assert.ok(propEndIdx >= 0 && propEndIdx < supportsIdx);
});

test('guide.js includes dialog fallback cleanup and accessible row headers with nbsp units', () => {
  const guideJs = readText('guide.js');
  assert.ok(guideJs.includes("'closedBy' in HTMLDialogElement.prototype"));
  assert.ok(guideJs.includes('pointerdown'));
  assert.ok(guideJs.includes('pointerup'));
  assert.ok(guideJs.includes("removeAttribute('src')"));
  assert.ok(guideJs.includes('<th scope="row">'));
  assert.ok(guideJs.includes('\\u00a0'));
});

test('robots.txt blocks AI scrapers and references sitemap', () => {
  const robots = readText('robots.txt');
  assert.ok(robots.includes(`Sitemap: https://${SITE_CONFIG.prodHost}/sitemap.xml`));
  for (const bot of ['GPTBot', 'ClaudeBot', 'anthropic-ai', 'CCBot', 'Bytespider', 'Diffbot', 'omgili']) {
    assert.ok(robots.includes(`User-agent: ${bot}`), `robots.txt missing ${bot}`);
  }
});

test('sitemap.xml contains canonical HTTPS URLs for both pages', () => {
  const sitemap = readText('sitemap.xml');
  assert.ok(sitemap.includes(`<loc>${SITE_CONFIG.prodOrigin}/</loc>`));
  assert.ok(sitemap.includes(`<loc>${SITE_CONFIG.prodOrigin}/guide.html</loc>`));
});

test('vercel.json is valid JSON with cleanUrls false, security headers, and preview noindex', () => {
  const config = JSON.parse(readText('vercel.json'));
  assert.equal(config.cleanUrls, false);
  assert.ok(Array.isArray(config.headers) && config.headers.length >= 2);

  const allHeaderPairs = config.headers.flatMap((rule) => rule.headers || []);
  const hasHeader = (key, valIncludes) =>
    allHeaderPairs.some(
      (h) => h.key.toLowerCase() === key.toLowerCase() && h.value.includes(valIncludes)
    );

  assert.ok(hasHeader('X-Content-Type-Options', 'nosniff'));
  assert.ok(hasHeader('Referrer-Policy', 'strict-origin-when-cross-origin'));

  const noindexRule = config.headers.find((rule) =>
    (rule.headers || []).some(
      (h) => h.key === 'X-Robots-Tag' && h.value === 'noindex, nofollow, noarchive'
    )
  );
  assert.ok(noindexRule, 'vercel.json missing X-Robots-Tag noindex rule');
  assert.ok(Array.isArray(noindexRule.has) && noindexRule.has.length > 0);
  const hostCondition = noindexRule.has.find((cond) => cond.type === 'host');
  assert.ok(hostCondition && typeof hostCondition.value === 'string');
  // Verify the host regex matches preview and vercel.app hosts, not prodHost
  const hostRe = new RegExp(hostCondition.value);
  assert.equal(hostRe.test(SITE_CONFIG.previewHost), true);
  assert.equal(hostRe.test('keycheck-keyboard-tester.vercel.app'), true);
  assert.equal(hostRe.test(SITE_CONFIG.prodHost), false);
});

test('README.md documents hakobo brand, unidirectional author hub, new domains, scripts, and branches', () => {
  const readme = readText('README.md');
  assert.ok(readme.includes('hakobo'));
  assert.ok(readme.includes(SITE_CONFIG.prodHost));
  assert.ok(readme.includes(SITE_CONFIG.previewHost));
  assert.ok(readme.includes('https://hakobo.dev'));
  assert.ok(!readme.includes('fincert.hakobo.dev'), 'README.md must not link to sister sites');
  assert.ok(readme.includes('npm run check'));
  assert.ok(readme.includes('npm test'));
  assert.ok(readme.includes('dev'));
  assert.ok(readme.includes('main'));
  assert.ok(readme.includes('Apache License 2.0'));
});
