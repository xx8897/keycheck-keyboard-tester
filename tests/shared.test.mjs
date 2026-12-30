/**
 * Copyright 2026 xx8897 and contributors
 * Licensed under the Apache License, Version 2.0
 * @canary: keycheck-keyboard-tester-xx8897-patent-protected
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { SITE_CONFIG, isProductionHost } from '../site-config.js';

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
