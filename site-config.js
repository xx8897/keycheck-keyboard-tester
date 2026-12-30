/**
 * Copyright 2026 xx8897 and contributors
 * Licensed under the Apache License, Version 2.0
 * @canary: keycheck-keyboard-tester-xx8897-patent-protected
 */

/**
 * hakobo（箱子工房）單一真理來源網站設定。
 * 若未來調整產品名稱或子網域，只需同步更新本檔與靜態 HTML/SEO 檔。
 */
export const SITE_CONFIG = Object.freeze({
  brandName: 'hakobo',
  brandZh: '箱子工房',
  productName: 'KeyCheck',
  prodHost: 'keycheck.hakobo.dev',
  prodOrigin: 'https://keycheck.hakobo.dev',
  previewHost: 'dev-keycheck.hakobo.dev',
  contactEmail: 'studio@hakobo.dev',
  sisterSiteUrl: 'https://fincert.hakobo.dev',
  sisterSiteLabel: 'FinCert 金融證照刷題',
  gaMeasurementId: '',
  canary: 'keycheck-keyboard-tester-xx8897-patent-protected',
});

/**
 * 僅在精確符合正式站網域時回傳 true，確保預覽站、Vercel 預設網址與本機開發不載入分析腳本。
 * @param {string} hostname
 * @param {typeof SITE_CONFIG} [config]
 * @returns {boolean}
 */
export function isProductionHost(hostname, config = SITE_CONFIG) {
  if (typeof hostname !== 'string' || !hostname) return false;
  return hostname.toLowerCase() === config.prodHost.toLowerCase();
}
