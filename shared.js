/**
 * Copyright 2026 xx8897 and contributors
 * Licensed under the Apache License, Version 2.0
 * @canary: keycheck-keyboard-tester-xx8897-patent-protected
 */

import { SITE_CONFIG, isProductionHost } from './site-config.js';

export const THEME_STORAGE_KEY = 'hakobo-keycheck-theme';
export const THEME_CYCLE = ['system', 'light', 'dark'];

const THEME_LABELS = Object.freeze({
  system: '系統',
  light: '淺色',
  dark: '深色',
});

const THEME_ICONS = Object.freeze({
  system:
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
  light:
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
  dark:
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z"/></svg>',
});

function getDefaultStorage() {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

/**
 * 安全讀取使用者儲存的主題偏好；隱私模式或封鎖儲存時退回 'system'。
 * @param {Pick<Storage, 'getItem'> | null} [storage]
 * @returns {'system' | 'light' | 'dark'}
 */
export function readStoredTheme(storage = getDefaultStorage()) {
  if (!storage || typeof storage.getItem !== 'function') return 'system';
  try {
    const value = storage.getItem(THEME_STORAGE_KEY);
    return value === 'light' || value === 'dark' || value === 'system' ? value : 'system';
  } catch {
    return 'system';
  }
}

/**
 * 安全寫入主題偏好；選回 'system' 時移除鍵值。
 * @param {'system' | 'light' | 'dark'} theme
 * @param {Pick<Storage, 'setItem' | 'removeItem'> | null} [storage]
 */
export function writeStoredTheme(theme, storage = getDefaultStorage()) {
  if (!storage) return;
  try {
    if (theme === 'light' || theme === 'dark') {
      storage.setItem(THEME_STORAGE_KEY, theme);
    } else {
      storage.removeItem(THEME_STORAGE_KEY);
    }
  } catch {
    // 隱私模式或 storage 滿額時靜默略過，不中斷介面切換
  }
}

/**
 * 依 system → light → dark → system 順序循環下一個主題。
 * @param {string} current
 * @returns {'system' | 'light' | 'dark'}
 */
export function nextTheme(current) {
  const index = THEME_CYCLE.indexOf(current);
  if (index === -1) return 'light';
  return THEME_CYCLE[(index + 1) % THEME_CYCLE.length];
}

/**
 * 同步更新 <html> 的 data-theme 與 <meta name="color-scheme">，讓表單與捲軸零色差。
 * @param {'system' | 'light' | 'dark'} theme
 * @param {HTMLElement} [root]
 * @param {HTMLMetaElement | null} [metaEl]
 */
export function applyTheme(
  theme,
  root = typeof document !== 'undefined' ? document.documentElement : undefined,
  metaEl = typeof document !== 'undefined' ? document.querySelector('meta[name="color-scheme"]') : null
) {
  const normalized = theme === 'light' || theme === 'dark' ? theme : 'system';
  if (root) {
    if (normalized === 'system') {
      if (typeof root.removeAttribute === 'function') {
        root.removeAttribute('data-theme');
      } else if (root.dataset) {
        delete root.dataset.theme;
      }
    } else if (typeof root.setAttribute === 'function') {
      root.setAttribute('data-theme', normalized);
    } else if (root.dataset) {
      root.dataset.theme = normalized;
    }
  }
  if (metaEl && typeof metaEl.setAttribute === 'function') {
    metaEl.setAttribute('content', normalized === 'system' ? 'light dark' : normalized);
  }
}

/**
 * 僅對非 #event-log-body 內的 <img> 節點啟動軟防護，避免影響文字選取與按鍵日誌操作。
 * @param {{ tagName?: string, closest?: (selector: string) => unknown } | null} target
 * @returns {boolean}
 */
export function shouldBlockImageEvent(target) {
  if (!target || typeof target.tagName !== 'string') return false;
  if (target.tagName.toUpperCase() !== 'IMG') return false;
  if (typeof target.closest === 'function' && target.closest('#event-log-body')) {
    return false;
  }
  return true;
}

function getSystemResolvedTheme() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return '淺色';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? '深色' : '淺色';
}

function updateThemeButton(button, theme) {
  if (!button) return;
  const next = nextTheme(theme);
  const label = THEME_LABELS[theme] ?? THEME_LABELS.system;
  const nextLabel = THEME_LABELS[next] ?? THEME_LABELS.light;
  const resolvedNote = theme === 'system' ? `（目前解析為${getSystemResolvedTheme()}）` : '';

  button.dataset.themeMode = theme;
  button.innerHTML = `${THEME_ICONS[theme] ?? THEME_ICONS.system}<span class="theme-toggle-text">${label}</span>`;
  button.setAttribute('aria-label', `色彩主題：${label}${resolvedNote}，點擊切換至${nextLabel}`);
  button.setAttribute('title', `色彩主題：${label}${resolvedNote}（點擊切換至${nextLabel}）`);
}

function initImageGuard() {
  const guard = (event) => {
    if (shouldBlockImageEvent(event.target)) {
      event.preventDefault();
    }
  };
  document.addEventListener('contextmenu', guard);
  document.addEventListener('dragstart', guard);
}

function initBrandFooter() {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initOptionalAnalytics() {
  const measurementId = SITE_CONFIG.gaMeasurementId.trim();
  if (!measurementId) return;
  if (!isProductionHost(window.location.hostname)) return;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  gtag('js', new Date());
  gtag('config', measurementId, { anonymize_ip: true });
}

let shellInitialized = false;

/**
 * 瀏覽器端初始化共用外殼（主題切換鈕、跨分頁同步、圖片軟防護、頁尾年份與可選分析）。
 */
export function initSharedShell() {
  if (shellInitialized || typeof document === 'undefined' || typeof window === 'undefined') {
    return;
  }
  shellInitialized = true;

  let currentTheme = readStoredTheme();
  applyTheme(currentTheme);

  const toggleBtn = document.getElementById('theme-toggle');
  updateThemeButton(toggleBtn, currentTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      currentTheme = nextTheme(currentTheme);
      writeStoredTheme(currentTheme);
      applyTheme(currentTheme);
      updateThemeButton(toggleBtn, currentTheme);
      // 立即釋放焦點，避免使用者隨後按 Space 測試空白鍵時誤觸主題切換
      toggleBtn.blur();
    });
  }

  if (typeof window.matchMedia === 'function') {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = () => {
      if (currentTheme === 'system') {
        updateThemeButton(toggleBtn, currentTheme);
      }
    };
    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', onSystemChange);
    }
  }

  window.addEventListener('storage', (event) => {
    if (event.key !== THEME_STORAGE_KEY && event.key !== null) return;
    currentTheme = readStoredTheme();
    applyTheme(currentTheme);
    updateThemeButton(toggleBtn, currentTheme);
  });

  initImageGuard();
  initBrandFooter();
  initOptionalAnalytics();
}

if (typeof document !== 'undefined') {
  initSharedShell();
}
