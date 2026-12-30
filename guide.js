/**
 * Copyright 2026 xx8897 and contributors
 * Licensed under the Apache License, Version 2.0
 * @canary: keycheck-keyboard-tester-xx8897-patent-protected
 */

const LAYOUTS = {
  '60': {
    id: '60',
    label: '60% (61鍵)',
    badge: '60% ・ 61 鍵',
    keys: '61\u00a0鍵',
    widthPct: '約 29\u00a0cm（省下 35% 寬度）',
    hasFRow: false,
    hasArrow: false,
    hasNumpad: false,
    missing: '拿掉 F1~F12 列、方向鍵與右側數字區',
    fRowNote: '60% (61鍵) 沒有實體 F1~F12 排與方向鍵，需按 Fn + 數字 1~＝ 觸發 F1~F12（例如 Fn + 5 = F5）。',
    fit: '桌面極小、常帶出門、打字或純射擊遊戲玩家',
    models: 'RK61、Wooting 60HE',
  },
  '65': {
    id: '65',
    label: '65% (68鍵)',
    badge: '65% ・ 68 鍵',
    keys: '68\u00a0鍵',
    widthPct: '約 31\u00a0cm（省下 30% 寬度）',
    hasFRow: false,
    hasArrow: true,
    hasNumpad: false,
    missing: '拿掉 F1~F12 列與數字區（保留獨立方向鍵）',
    fRowNote: '65% (68鍵) 同樣沒有實體 F1~F12 排（按 Fn + 數字鍵觸發），但保留了獨立方向鍵與右排功能鍵，日常文書比 61 鍵順手很多。',
    fit: '想要極致小巧可愛，但不能沒有方向鍵的人',
    models: '洛斐小翹 68、達爾優小方糖 Z68、狼蛛 F65',
  },
  '75': {
    id: '75',
    label: '75% (80鍵+旋鈕)',
    badge: '75% ・ 80 鍵 + 旋鈕',
    keys: '80\u00a0鍵\u00a0+\u00a0旋鈕',
    widthPct: '約 32.5\u00a0cm（省下 27% 寬度）',
    hasFRow: true,
    hasArrow: true,
    hasNumpad: false,
    missing: '保留 F1~F12 與方向鍵，僅拿掉數字小鍵盤',
    fRowNote: '',
    fit: '目前銷量與顏值王！兼顧獨立 F 列、旋鈕與桌面空間',
    models: '狼蛛 F75、邁從 G75 Pro、WOB Rainy75、LEOBOG Hi75',
  },
  '80': {
    id: '80',
    label: '80% (87鍵 TKL)',
    badge: '80% TKL ・ 87 鍵',
    keys: '87\u00a0鍵 (TKL)',
    widthPct: '約 36\u00a0cm（省下 20% 寬度）',
    hasFRow: true,
    hasArrow: true,
    hasNumpad: false,
    missing: '僅拿掉右側數字小鍵盤，其餘按鍵位置 100% 標準',
    fRowNote: '',
    fit: '習慣傳統標準間距與盲打手感、不需要數字小鍵盤的使用者',
    models: '狼蛛 F87 Pro、邁從 K87、Crush80',
  },
  '98': {
    id: '98',
    label: '98% (99鍵)',
    badge: '98% ・ 99 鍵',
    keys: '99\u00a0鍵',
    widthPct: '約 38.5\u00a0cm（比傳統全尺寸窄 6\u00a0cm）',
    hasFRow: true,
    hasArrow: true,
    hasNumpad: true,
    missing: '保留完整數字小鍵盤！僅將中間六宮格濃縮精簡',
    fRowNote: '',
    fit: '常打數字／Excel 報表，又嫌傳統大鍵盤太佔位的人',
    models: '狼蛛 F99、VGN S99、洛斐小翹 100',
  },
  '100': {
    id: '100',
    label: '100% (104鍵)',
    badge: '100% 全尺寸 ・ 104 鍵',
    keys: '104\u00a0/\u00a0108\u00a0鍵',
    widthPct: '約 44.5\u00a0cm（標準全尺寸）',
    hasFRow: true,
    hasArrow: true,
    hasNumpad: true,
    missing: '完全無刪減（主鍵區 + 六宮格 + 方向鍵 + 數字區）',
    fRowNote: '',
    fit: '桌面夠寬敞、不想改變任何傳統辦公室按鍵位置的人',
    models: '狼蛛 F108、Keychron K10、羅技 G512',
  },
};

const THEMES = {
  ice: {
    id: 'ice',
    label: '冰脈藍拼色',
    caseBg: '#eef4fa',
    caseStroke: '#c7d5e5',
    plateBg: '#dce7f3',
    alphaBg: '#ffffff',
    alphaText: '#234473',
    modBg: '#7aa4d6',
    modText: '#ffffff',
    accentBg: '#255394',
    accentText: '#ffffff',
    knobBg: '#d4dde8',
    knobRing: '#5a7fb3',
    rgb: false,
    metallic: false,
    roundness: 5,
  },
  cream: {
    id: 'cream',
    label: '復古奶油風',
    caseBg: '#f3ead8',
    caseStroke: '#d6c8af',
    plateBg: '#e4d7be',
    alphaBg: '#fbf6ec',
    alphaText: '#554231',
    modBg: '#ddd0b7',
    modText: '#554231',
    accentBg: '#bd6d46',
    accentText: '#fffaf2',
    knobBg: '#d6a86e',
    knobRing: '#8f6534',
    rgb: false,
    metallic: false,
    roundness: 8,
  },
  metal: {
    id: 'metal',
    label: '極簡鋁合金',
    caseBg: '#cfd4dc',
    caseStroke: '#969ead',
    plateBg: '#aeb5c0',
    alphaBg: '#f4f5f7',
    alphaText: '#22262e',
    modBg: '#505664',
    modText: '#f4f5f7',
    accentBg: '#1e222a',
    accentText: '#f4f5f7',
    knobBg: '#e2e6ec',
    knobRing: '#505664',
    rgb: false,
    metallic: true,
    roundness: 4,
  },
  sakura: {
    id: 'sakura',
    label: '櫻花粉方糖',
    caseBg: '#fce4ec',
    caseStroke: '#f0b6c9',
    plateBg: '#f8cddb',
    alphaBg: '#fff7fa',
    alphaText: '#9c3e5e',
    modBg: '#f29eb9',
    modText: '#ffffff',
    accentBg: '#de5b85',
    accentText: '#ffffff',
    knobBg: '#fff0f5',
    knobRing: '#de5b85',
    rgb: false,
    metallic: false,
    roundness: 10,
  },
  rgb: {
    id: 'rgb',
    label: '暗夜電競 RGB',
    caseBg: '#1c1f26',
    caseStroke: '#383f4d',
    plateBg: '#12141a',
    alphaBg: '#272b36',
    alphaText: '#82e9fb',
    modBg: '#1f232c',
    modText: '#cf9cf2',
    accentBg: '#e84866',
    accentText: '#ffffff',
    knobBg: '#2f3542',
    knobRing: '#00e6c7',
    rgb: true,
    metallic: false,
    roundness: 4,
  },
};

const PHOTOS = {
  '75-vs-87': {
    src: './assets/compare-75-vs-87.jpg',
    title: '75% 冰脈藍旋鈕款（80鍵+旋鈕） vs 80% 鋁合金（87鍵）',
    alt: '75% 冰脈藍旋鈕款與 80% 87鍵全鋁銀灰款對比實拍圖',
    caption:
      '左緣對齊實拍：上方 75% 配列只比標準 87 鍵窄一點點，但右上角多了實用的金屬音量旋鈕，保留獨立 F1~F12 與方向鍵。下方為 CNC 鋁合金 87 鍵金屬外殼質感示意。',
  },
  '98-cream': {
    src: './assets/retro-98-cream.jpg',
    title: '98% 緊湊全功能（99鍵）× 復古奶油焦糖抹茶風',
    alt: '98% 99鍵復古奶油焦糖抹茶風鍵盤實拍圖',
    caption:
      '把數字小鍵盤緊貼主鍵區與方向鍵排列，既能單手盲打數字報表，機身寬度也比傳統 104 鍵窄了約 6 公分；奶油象牙底色配焦糖與抹茶綠跳色，很適合溫暖木質桌面。',
  },
  '65-vs-104': {
    src: './assets/compare-65-vs-104.jpg',
    title: '65% 櫻花粉方糖（68鍵） vs 100% 暗夜黑透 RGB（104鍵）',
    alt: '65% 68鍵櫻花粉款與 100% 104鍵黑透 RGB 款對比實拍圖',
    caption:
      '大小兩極對照：上方 65%（68 鍵）省掉最上方 F1~F12 排（改按 Fn + 數字觸發），換取輕巧便攜體積；下方為毫不刪減的 104 鍵全尺寸與黑透 RGB 燈效。',
  },
};

const UNIT = 36;
const GAP = 3;

let currentLayout = '80';
let currentTheme = 'ice';

const dom = {
  layoutTablist: document.getElementById('layout-tablist'),
  themeTablist: document.getElementById('theme-tablist'),
  summaryPill: document.getElementById('active-summary-pill'),
  svg: document.getElementById('kb-svg'),
  callout: document.getElementById('f-row-callout'),
  calloutText: document.getElementById('f-row-callout-text'),
  specGrid: document.getElementById('spec-grid'),
  tableBody: document.getElementById('compare-table-body'),
  dialog: document.getElementById('lightbox-dialog'),
  dialogTitle: document.getElementById('lightbox-title'),
  dialogImg: document.getElementById('lightbox-img'),
  dialogCaption: document.getElementById('lightbox-caption'),
  dialogClose: document.getElementById('lightbox-close'),
};

function buildKeys(type) {
  const keys = [];
  const yOffset = type === '60' || type === '65' ? 46 : 16;
  const mainY = type === '60' || type === '65' ? 46 : type === '75' ? 56 : 62;

  if (type === '75') {
    keys.push({ x: 0, y: yOffset, w: 1, kind: 'accent', label: 'ESC' });
    for (let i = 0; i < 12; i += 1) {
      const kind = i >= 4 && i < 8 ? 'mod' : 'alpha';
      keys.push({
        x: 1 + i,
        y: yOffset,
        w: 1,
        kind,
        label: i === 0 ? 'F1' : i === 11 ? 'F12' : '',
      });
    }
    keys.push({ x: 13, y: yOffset, w: 1, kind: 'mod', label: 'DEL' });
    keys.push({ x: 14.15, y: yOffset, w: 1, kind: 'knob' });
  } else if (type === '80' || type === '100') {
    keys.push({ x: 0, y: yOffset, w: 1, kind: 'accent', label: 'ESC' });
    for (let g = 0; g < 3; g += 1) {
      const startX = 2 + g * 4.5;
      for (let i = 0; i < 4; i += 1) {
        keys.push({
          x: startX + i,
          y: yOffset,
          w: 1,
          kind: g === 1 ? 'mod' : 'alpha',
          label: g === 0 && i === 0 ? 'F1' : g === 2 && i === 3 ? 'F12' : '',
        });
      }
    }
    for (let i = 0; i < 3; i += 1) {
      keys.push({ x: 15.4 + i, y: yOffset, w: 1, kind: 'mod', label: '' });
    }
  } else if (type === '98') {
    keys.push({ x: 0, y: yOffset, w: 1, kind: 'accent', label: 'ESC' });
    for (let i = 0; i < 12; i += 1) {
      keys.push({
        x: 1.25 + i * 1.02,
        y: yOffset,
        w: 1,
        kind: i >= 4 && i < 8 ? 'mod' : 'alpha',
        label: i === 0 ? 'F1' : i === 11 ? 'F12' : '',
      });
    }
    for (let i = 0; i < 4; i += 1) {
      keys.push({ x: 14.55 + i, y: yOffset, w: 1, kind: 'mod', label: '' });
    }
  }

  // Main Row 1 (` 1..0 - = Backspace)
  const isCompactNoF = type === '60' || type === '65';
  keys.push({
    x: 0,
    y: mainY,
    w: 1,
    kind: isCompactNoF ? 'accent' : 'mod',
    label: isCompactNoF ? 'ESC' : '',
  });
  for (let i = 0; i < 12; i += 1) {
    let label = '';
    if (i === 0) label = '1';
    else if (i === 4) label = '5';
    else if (i === 9) label = '0';
    keys.push({
      x: 1 + i,
      y: mainY,
      w: 1,
      kind: 'alpha',
      label,
      fnHint: isCompactNoF && i < 12,
    });
  }
  keys.push({ x: 13, y: mainY, w: 2, kind: 'mod', label: '←' });

  // Row 2
  const r2Y = mainY + UNIT;
  keys.push({ x: 0, y: r2Y, w: 1.5, kind: 'mod', label: 'TAB' });
  for (let i = 0; i < 12; i += 1) {
    keys.push({ x: 1.5 + i, y: r2Y, w: 1, kind: 'alpha', label: i === 0 ? 'Q' : '' });
  }
  keys.push({ x: 13.5, y: r2Y, w: 1.5, kind: 'mod', label: '' });

  // Row 3
  const r3Y = mainY + UNIT * 2;
  keys.push({ x: 0, y: r3Y, w: 1.75, kind: 'mod', label: 'CAPS' });
  for (let i = 0; i < 11; i += 1) {
    keys.push({ x: 1.75 + i, y: r3Y, w: 1, kind: 'alpha', label: i === 0 ? 'A' : '' });
  }
  keys.push({ x: 12.75, y: r3Y, w: 2.25, kind: 'accent', label: 'ENTER' });

  // Row 4
  const r4Y = mainY + UNIT * 3;
  keys.push({ x: 0, y: r4Y, w: 2.25, kind: 'mod', label: 'SHIFT' });
  for (let i = 0; i < 10; i += 1) {
    keys.push({ x: 2.25 + i, y: r4Y, w: 1, kind: 'alpha', label: i === 0 ? 'Z' : '' });
  }
  if (type === '65' || type === '75' || type === '98') {
    keys.push({ x: 12.25, y: r4Y, w: 1.75, kind: 'mod', label: '' });
  } else {
    keys.push({ x: 12.25, y: r4Y, w: 2.75, kind: 'mod', label: 'SHIFT' });
  }

  // Row 5
  const r5Y = mainY + UNIT * 4;
  if (type === '60' || type === '80' || type === '100') {
    keys.push({ x: 0, y: r5Y, w: 1.25, kind: 'mod', label: '' });
    keys.push({ x: 1.25, y: r5Y, w: 1.25, kind: 'mod', label: '' });
    keys.push({ x: 2.5, y: r5Y, w: 1.25, kind: 'mod', label: '' });
    keys.push({ x: 3.75, y: r5Y, w: 6.25, kind: 'accent', label: 'SPACE' });
    keys.push({ x: 10, y: r5Y, w: 1.25, kind: 'mod', label: '' });
    keys.push({ x: 11.25, y: r5Y, w: 1.25, kind: 'mod', label: isCompactNoF ? 'Fn' : '' });
    keys.push({ x: 12.5, y: r5Y, w: 1.25, kind: 'mod', label: '' });
    keys.push({ x: 13.75, y: r5Y, w: 1.25, kind: 'mod', label: '' });
  } else {
    keys.push({ x: 0, y: r5Y, w: 1.25, kind: 'mod', label: '' });
    keys.push({ x: 1.25, y: r5Y, w: 1.25, kind: 'mod', label: '' });
    keys.push({ x: 2.5, y: r5Y, w: 1.25, kind: 'mod', label: '' });
    keys.push({ x: 3.75, y: r5Y, w: 6.25, kind: 'accent', label: 'SPACE' });
    keys.push({ x: 10, y: r5Y, w: 1, kind: 'mod', label: '' });
    keys.push({ x: 11, y: r5Y, w: 1, kind: 'mod', label: 'Fn' });
    keys.push({ x: 12, y: r5Y, w: 1, kind: 'mod', label: '' });
  }

  // Right extensions
  if (type === '65') {
    for (let r = 0; r < 4; r += 1) {
      keys.push({ x: 15, y: mainY + UNIT * r, w: 1, kind: 'mod', label: '' });
    }
    keys.push({ x: 14, y: r4Y, w: 1, kind: 'accent', label: '↑' });
    keys.push({ x: 13, y: r5Y, w: 1, kind: 'accent', label: '←' });
    keys.push({ x: 14, y: r5Y, w: 1, kind: 'accent', label: '↓' });
    keys.push({ x: 15, y: r5Y, w: 1, kind: 'accent', label: '→' });
  } else if (type === '75') {
    for (let r = 0; r < 3; r += 1) {
      keys.push({ x: 15.15, y: mainY + UNIT * r, w: 1, kind: 'mod', label: '' });
    }
    keys.push({ x: 14.15, y: r4Y, w: 1, kind: 'accent', label: '↑' });
    keys.push({ x: 13.15, y: r5Y, w: 1, kind: 'accent', label: '←' });
    keys.push({ x: 14.15, y: r5Y, w: 1, kind: 'accent', label: '↓' });
    keys.push({ x: 15.15, y: r5Y, w: 1, kind: 'accent', label: '→' });
  } else if (type === '80' || type === '100') {
    for (let r = 0; r < 2; r += 1) {
      for (let c = 0; c < 3; c += 1) {
        keys.push({ x: 15.4 + c, y: mainY + UNIT * r, w: 1, kind: 'mod', label: '' });
      }
    }
    keys.push({ x: 16.4, y: r4Y, w: 1, kind: 'accent', label: '↑' });
    keys.push({ x: 15.4, y: r5Y, w: 1, kind: 'accent', label: '←' });
    keys.push({ x: 16.4, y: r5Y, w: 1, kind: 'accent', label: '↓' });
    keys.push({ x: 17.4, y: r5Y, w: 1, kind: 'accent', label: '→' });

    if (type === '100') {
      const numX = 18.8;
      for (let c = 0; c < 4; c += 1) {
        keys.push({ x: numX + c, y: mainY, w: 1, kind: 'mod', label: c === 0 ? 'NUM' : '' });
      }
      for (let r = 1; r <= 3; r += 1) {
        for (let c = 0; c < 3; c += 1) {
          keys.push({
            x: numX + c,
            y: mainY + UNIT * r,
            w: 1,
            kind: 'alpha',
            label: r === 2 && c === 1 ? '5' : '',
          });
        }
      }
      keys.push({ x: numX + 3, y: mainY + UNIT, w: 1, h: 2, kind: 'mod', label: '+' });
      keys.push({ x: numX, y: r5Y, w: 2, kind: 'alpha', label: '0' });
      keys.push({ x: numX + 2, y: r5Y, w: 1, kind: 'alpha', label: '.' });
      keys.push({ x: numX + 3, y: r4Y, w: 1, h: 2, kind: 'accent', label: 'ENT' });
    }
  } else if (type === '98') {
    keys.push({ x: 14.15, y: r4Y + 4, w: 1, kind: 'accent', label: '↑' });
    keys.push({ x: 13.15, y: r5Y + 4, w: 1, kind: 'accent', label: '←' });
    keys.push({ x: 14.15, y: r5Y + 4, w: 1, kind: 'accent', label: '↓' });
    keys.push({ x: 15.15, y: r5Y + 4, w: 1, kind: 'accent', label: '→' });

    const numX = 15.55;
    for (let c = 0; c < 4; c += 1) {
      keys.push({ x: numX + c, y: mainY, w: 1, kind: 'mod', label: '' });
    }
    for (let r = 1; r <= 3; r += 1) {
      for (let c = 0; c < 3; c += 1) {
        keys.push({
          x: numX + c,
          y: mainY + UNIT * r,
          w: 1,
          kind: 'alpha',
          label: r === 2 && c === 1 ? '5' : '',
        });
      }
    }
    keys.push({ x: numX + 3, y: mainY + UNIT, w: 1, h: 2, kind: 'mod', label: '+' });
    keys.push({ x: numX + 1, y: r5Y, w: 1, kind: 'alpha', label: '0' });
    keys.push({ x: numX + 2, y: r5Y, w: 1, kind: 'alpha', label: '.' });
    keys.push({ x: numX + 3, y: r4Y, w: 1, h: 2, kind: 'accent', label: 'ENT' });
  }

  const maxUnitX =
    type === '60'
      ? 15
      : type === '65'
        ? 16
        : type === '75'
          ? 16.15
          : type === '80'
            ? 18.4
            : type === '98'
              ? 19.55
              : 22.8;

  return { keys, maxUnitX, topY: yOffset, bottomY: r5Y + UNIT + (type === '98' ? 4 : 0) };
}

function renderTabs(container, items, activeId, isTheme, onSelect) {
  container.innerHTML = '';
  const values = Object.values(items);

  values.forEach((item) => {
    const selected = item.id === activeId;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tab-btn';
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', selected ? 'true' : 'false');
    btn.tabIndex = selected ? 0 : -1;
    btn.dataset.id = item.id;

    if (isTheme) {
      const swatch = document.createElement('span');
      swatch.className = 'theme-swatch';
      swatch.setAttribute('aria-hidden', 'true');
      swatch.style.backgroundColor = item.accentBg;
      btn.appendChild(swatch);
    }

    const text = document.createElement('span');
    text.textContent = item.label;
    btn.appendChild(text);

    btn.addEventListener('click', () => {
      onSelect(item.id);
    });

    container.appendChild(btn);
    if (selected) {
      requestAnimationFrame(() => {
        const targetLeft = btn.offsetLeft - container.offsetLeft - 12;
        if (targetLeft > 0 || container.scrollLeft > 0) {
          container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'auto' });
        }
      });
    }
  });
}

function wireTablistKeyboard(container, onSelect) {
  container.addEventListener('keydown', (event) => {
    const tabs = Array.from(container.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;
    const currentIndex = tabs.indexOf(document.activeElement);
    if (currentIndex === -1) return;

    let nextIndex = null;
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = tabs.length - 1;

    if (nextIndex === null) return;
    event.preventDefault();
    const target = tabs[nextIndex];
    onSelect(target.dataset.id);
    // Focus after re-render
    const updated = container.querySelector(`[data-id="${target.dataset.id}"]`);
    if (updated) {
      updated.focus();
      updated.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  });
}

function renderSvg() {
  const theme = THEMES[currentTheme];
  const { keys, maxUnitX, topY, bottomY } = buildKeys(currentLayout);

  const fullWidthPx = 22.8 * UNIT + 28;
  const caseWidthPx = maxUnitX * UNIT + 28;
  const caseX = 16;
  const caseY = topY - 12;
  const caseH = bottomY - topY + 24;

  const defs = `
    <defs>
      <linearGradient id="rgbGlow" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#ff3366" stop-opacity="0.68"/>
        <stop offset="35%" stop-color="#ffcc00" stop-opacity="0.68"/>
        <stop offset="70%" stop-color="#00f5d4" stop-opacity="0.68"/>
        <stop offset="100%" stop-color="#9b5de5" stop-opacity="0.68"/>
      </linearGradient>
      <linearGradient id="metalSheen" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#e3e7ee"/>
        <stop offset="50%" stop-color="#c6ccd6"/>
        <stop offset="100%" stop-color="#aeb6c3"/>
      </linearGradient>
    </defs>
  `;

  let ghostRef = '';
  if (currentLayout !== '100') {
    const savedX = caseX + caseWidthPx + 6;
    const savedW = fullWidthPx - caseWidthPx - 6;
    ghostRef = `
      <rect x="${caseX}" y="4" width="${fullWidthPx}" height="238" rx="14"
        fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-dasharray="5,5" stroke-width="1.5" />
      <text x="${savedX + savedW / 2}" y="128" text-anchor="middle"
        fill="currentColor" fill-opacity="0.65" font-size="13" font-weight="600">
        ← 省下的滑鼠空間 →
      </text>
    `;
  }

  const caseFill = theme.metallic ? 'url(#metalSheen)' : theme.caseBg;
  const bodySvg = `
    <rect x="${caseX}" y="${caseY + 3}" width="${caseWidthPx}" height="${caseH}" rx="14" fill="rgba(0,0,0,0.16)" />
    <rect x="${caseX}" y="${caseY}" width="${caseWidthPx}" height="${caseH}" rx="14"
      fill="${caseFill}" stroke="${theme.caseStroke}" stroke-width="2" />
    <rect x="${caseX + 10}" y="${caseY + 8}" width="${caseWidthPx - 20}" height="${caseH - 16}" rx="8"
      fill="${theme.rgb ? 'url(#rgbGlow)' : theme.plateBg}" />
  `;

  const keysSvg = keys
    .map((k) => {
      const kx = caseX + 14 + k.x * UNIT + GAP / 2;
      const ky = k.y + GAP / 2;
      const kw = k.w * UNIT - GAP;
      const kh = (k.h || 1) * UNIT - GAP;

      if (k.kind === 'knob') {
        const cx = kx + kw / 2;
        const cy = ky + kh / 2;
        const r = kw / 2 - 1;
        return `
          <circle cx="${cx}" cy="${cy + 1.5}" r="${r}" fill="rgba(0,0,0,0.24)" />
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="${theme.knobBg}" stroke="${theme.knobRing}" stroke-width="2.5" />
          <circle cx="${cx}" cy="${cy}" r="${r * 0.55}" fill="none" stroke="${theme.knobRing}" stroke-opacity="0.45" stroke-width="1.5" />
        `;
      }

      const bg = k.kind === 'accent' ? theme.accentBg : k.kind === 'mod' ? theme.modBg : theme.alphaBg;
      const fg = k.kind === 'accent' ? theme.accentText : k.kind === 'mod' ? theme.modText : theme.alphaText;
      const rx = theme.roundness;
      const fnBorder = k.fnHint
        ? `<rect x="${kx}" y="${ky}" width="${kw}" height="${kh - 1.5}" rx="${rx}" fill="none" stroke="${theme.accentBg}" stroke-width="1.6" stroke-dasharray="3,2" />`
        : '';

      return `
        <g>
          <rect x="${kx}" y="${ky + 2}" width="${kw}" height="${kh}" rx="${rx}" fill="rgba(0,0,0,0.2)" />
          <rect x="${kx}" y="${ky}" width="${kw}" height="${kh - 1.5}" rx="${rx}" fill="${bg}" />
          ${fnBorder}
          ${
            k.label
              ? `<text x="${kx + kw / 2}" y="${ky + kh / 2 + 4}" text-anchor="middle" fill="${fg}" font-size="11.5" font-weight="600">${k.label}</text>`
              : ''
          }
        </g>
      `;
    })
    .join('');

  dom.svg.innerHTML = `${defs}${ghostRef}${bodySvg}${keysSvg}`;
}

function renderSpecAndTable() {
  const layout = LAYOUTS[currentLayout];
  dom.summaryPill.textContent = layout.badge;

  if (layout.fRowNote) {
    dom.callout.hidden = false;
    dom.calloutText.textContent = layout.fRowNote;
  } else {
    dom.callout.hidden = true;
  }

  dom.specGrid.innerHTML = `
    <div class="spec-card">
      <span class="spec-label">實際按鍵數與桌面寬度</span>
      <span class="spec-value">${layout.keys} ｜ ${layout.widthPct}</span>
    </div>
    <div class="spec-card">
      <span class="spec-label">與傳統大鍵盤的版面差異</span>
      <span class="spec-value">${layout.missing}</span>
    </div>
    <div class="spec-card">
      <span class="spec-label">平價高顏值代表型號</span>
      <span class="spec-value">${layout.models}</span>
    </div>
  `;

  dom.tableBody.innerHTML = Object.values(LAYOUTS)
    .map((item) => {
      const highlighted = item.id === currentLayout;
      return `
        <tr class="${highlighted ? 'is-highlighted' : ''}">
          <th scope="row">${item.label}</th>
          <td>${item.keys}</td>
          <td class="${item.hasFRow ? 'status-yes' : 'status-no'}">${item.hasFRow ? '有（獨立一排）' : '無（Fn + 數字）'}</td>
          <td class="${item.hasArrow ? 'status-yes' : 'status-no'}">${item.hasArrow ? '有' : '無（Fn 組合）'}</td>
          <td class="${item.hasNumpad ? 'status-yes' : 'status-no'}">${item.hasNumpad ? '有（完整保留）' : '無'}</td>
          <td>${item.widthPct}</td>
          <td>${item.fit}</td>
          <td>
            <button type="button" class="btn-outline" data-table-preview="${item.id}">
              ${highlighted ? '預覽中' : '預覽配列'}
            </button>
          </td>
        </tr>
      `;
    })
    .join('');

  dom.tableBody.querySelectorAll('[data-table-preview]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectLayout(btn.dataset.tablePreview);
      document.querySelector('.simulator-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function selectLayout(id) {
  if (!LAYOUTS[id]) return;
  currentLayout = id;
  renderAll();
}

function selectTheme(id) {
  if (!THEMES[id]) return;
  currentTheme = id;
  renderAll();
}

function renderAll() {
  renderTabs(dom.layoutTablist, LAYOUTS, currentLayout, false, selectLayout);
  renderTabs(dom.themeTablist, THEMES, currentTheme, true, selectTheme);
  renderSvg();
  renderSpecAndTable();
}

function initInteractions() {
  wireTablistKeyboard(dom.layoutTablist, selectLayout);
  wireTablistKeyboard(dom.themeTablist, selectTheme);

  // Jump buttons inside photo cards
  document.querySelectorAll('[data-jump-layout]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLayout = btn.dataset.jumpLayout;
      const targetTheme = btn.dataset.jumpTheme;
      if (targetLayout && LAYOUTS[targetLayout]) currentLayout = targetLayout;
      if (targetTheme && THEMES[targetTheme]) currentTheme = targetTheme;
      renderAll();
      document.querySelector('.simulator-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Lightbox Dialog
  document.querySelectorAll('.photo-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const photo = PHOTOS[trigger.dataset.photoId];
      if (!photo) return;
      dom.dialogTitle.textContent = photo.title;
      dom.dialogImg.src = photo.src;
      dom.dialogImg.alt = photo.alt;
      dom.dialogCaption.textContent = photo.caption;
      dom.dialog.showModal();
    });
  });

  dom.dialogClose.addEventListener('click', () => {
    dom.dialog.close();
  });

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    let pointerDownOnBackdrop = false;
    dom.dialog.addEventListener('pointerdown', (event) => {
      pointerDownOnBackdrop = event.target === dom.dialog;
    });
    dom.dialog.addEventListener('pointerup', (event) => {
      if (pointerDownOnBackdrop && event.target === dom.dialog) {
        dom.dialog.close();
      }
      pointerDownOnBackdrop = false;
    });
  }

  dom.dialog.addEventListener('close', () => {
    dom.dialogImg.removeAttribute('src');
    dom.dialogImg.alt = '';
  });
}

renderAll();
initInteractions();
