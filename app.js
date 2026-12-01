/**
 * Copyright 2026 xx8897 and contributors
 * Licensed under the Apache License, Version 2.0
 * @canary: keycheck-keyboard-tester-xx8897-patent-protected
 */

import {
  MAIN_FUNCTION_ROW,
  MAIN_ALPHA_ROWS,
  MAIN_60_TOP_ROW,
  TKL_BOTTOM_ROW,
  NAV_SYSTEM_ROW,
  NAV_EDIT_ROWS,
  NAV_ARROW_ROWS,
  NUMPAD_KEYS,
  LAYOUT_75_ROWS,
} from './keyboard-layouts.js';

const CHATTER_THRESHOLD_MS = 60;
const MAX_LOG_ROWS = 20;

const elements = {
  board: document.getElementById('keyboard-container'),
  layoutSelect: document.getElementById('layout-select'),
  preventToggle: document.getElementById('prevent-default-toggle'),
  soundToggle: document.getElementById('sound-toggle'),
  resetBtn: document.getElementById('reset-btn'),
  clearLogBtn: document.getElementById('clear-log-btn'),
  testedCount: document.getElementById('tested-count'),
  totalCount: document.getElementById('total-count'),
  testedProgress: document.getElementById('tested-progress'),
  activeKro: document.getElementById('active-kro'),
  maxKro: document.getElementById('max-kro'),
  chatterCard: document.getElementById('chatter-card'),
  chatterCount: document.getElementById('chatter-count'),
  chatterStatus: document.getElementById('chatter-status'),
  chatterBadge: document.getElementById('chatter-badge'),
  chatterList: document.getElementById('chatter-list'),
  lastKeyLabel: document.getElementById('last-key-label'),
  lastKeyCode: document.getElementById('last-key-code'),
  logBody: document.getElementById('event-log-body'),
};

const state = {
  layout: 'tkl',
  keyMap: new Map(),
  activeKeys: new Map(), // code -> downTimestamp
  testedKeys: new Set(),
  chatterKeys: new Map(), // code -> { count, minInterval }
  lastDownTime: new Map(), // code -> timestamp
  maxKro: 0,
  logs: [],
  audioCtx: null,
};

function playKeyClick() {
  if (!elements.soundToggle.checked) return;
  try {
    if (!state.audioCtx) {
      state.audioCtx = new AudioContext();
    }
    if (state.audioCtx.state === 'suspended') {
      state.audioCtx.resume();
    }
    const now = state.audioCtx.currentTime;
    const osc = state.audioCtx.createOscillator();
    const gain = state.audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.025);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);
    osc.connect(gain);
    gain.connect(state.audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.03);
  } catch {
    // 忽略音訊 API 權限或環境限制
  }
}

function createKeycapElement(item) {
  if (item.spacer) {
    const spacer = document.createElement('div');
    spacer.className = 'kb-spacer';
    spacer.style.setProperty('--w', String(item.w ?? 1));
    spacer.setAttribute('aria-hidden', 'true');
    return spacer;
  }

  const keyEl = document.createElement('div');
  keyEl.className = 'keycap';
  if (item.tall) keyEl.classList.add('tall-2u');
  if (item.wideNum) keyEl.classList.add('wide-2u-num');
  if (item.hardwareOnly) {
    keyEl.classList.add('is-hardware-only');
    keyEl.title = '此按鍵由鍵盤硬體層處理，不會傳送按鍵訊號給瀏覽器';
  }
  keyEl.style.setProperty('--w', String(item.w ?? 1));
  keyEl.dataset.code = item.code;

  const labelEl = document.createElement('span');
  labelEl.className = 'key-label';
  labelEl.textContent = item.label;
  keyEl.appendChild(labelEl);

  if (item.sub) {
    const subEl = document.createElement('span');
    subEl.className = 'key-sub';
    subEl.textContent = item.sub;
    keyEl.appendChild(subEl);
  }

  const badgeEl = document.createElement('span');
  badgeEl.className = 'key-badge';
  badgeEl.setAttribute('aria-hidden', 'true');
  keyEl.appendChild(badgeEl);

  if (!item.hardwareOnly) {
    state.keyMap.set(item.code, keyEl);
  }
  return keyEl;
}

function createRowElement(keys, extraClass = '') {
  const row = document.createElement('div');
  row.className = extraClass ? `kb-row ${extraClass}` : 'kb-row';
  for (const item of keys) {
    row.appendChild(createKeycapElement(item));
  }
  return row;
}

function renderKeyboard() {
  state.keyMap.clear();
  elements.board.replaceChildren();
  elements.board.className = `keyboard-board layout-${state.layout}`;

  // 1. 主鍵區
  const mainBlock = document.createElement('div');
  mainBlock.className = 'kb-main-block';

  if (state.layout === '60') {
    mainBlock.appendChild(createRowElement(MAIN_60_TOP_ROW));
    for (const row of MAIN_ALPHA_ROWS.slice(1)) {
      mainBlock.appendChild(createRowElement(row));
    }
  } else if (state.layout === '75') {
    LAYOUT_75_ROWS.forEach((row, idx) => {
      mainBlock.appendChild(createRowElement(row, idx === 0 ? 'kb-fn-gap' : ''));
    });
  } else {
    mainBlock.appendChild(createRowElement(MAIN_FUNCTION_ROW, 'kb-fn-gap'));
    const alphaRows =
      state.layout === 'tkl'
        ? [...MAIN_ALPHA_ROWS.slice(0, -1), TKL_BOTTOM_ROW]
        : MAIN_ALPHA_ROWS;
    for (const row of alphaRows) {
      mainBlock.appendChild(createRowElement(row));
    }
  }
  elements.board.appendChild(mainBlock);

  // 2. 編輯與方向鍵區 (100% 與 TKL)
  if (state.layout === 'full' || state.layout === 'tkl') {
    const navBlock = document.createElement('div');
    navBlock.className = 'kb-nav-block';
    navBlock.appendChild(createRowElement(NAV_SYSTEM_ROW, 'kb-fn-gap'));
    for (const row of NAV_EDIT_ROWS) {
      navBlock.appendChild(createRowElement(row));
    }
    NAV_ARROW_ROWS.forEach((row, idx) => {
      navBlock.appendChild(createRowElement(row, idx === 0 ? 'kb-nav-arrow-gap' : ''));
    });
    elements.board.appendChild(navBlock);
  }

  // 3. 數字鍵盤區 (僅 100%)
  if (state.layout === 'full') {
    const numpadGrid = document.createElement('div');
    numpadGrid.className = 'kb-numpad-grid';
    for (const item of NUMPAD_KEYS) {
      numpadGrid.appendChild(createKeycapElement(item));
    }
    elements.board.appendChild(numpadGrid);
  }

  syncKeyVisualStates();
  updateStats();
}

function syncKeyVisualStates() {
  for (const [code, el] of state.keyMap.entries()) {
    el.classList.toggle('is-active', state.activeKeys.has(code));
    el.classList.toggle('is-tested', state.testedKeys.has(code));
    el.classList.toggle('is-chatter', state.chatterKeys.has(code));
  }
}

function updateStats() {
  const total = state.keyMap.size;
  let testedInLayout = 0;
  for (const code of state.keyMap.keys()) {
    if (state.testedKeys.has(code)) testedInLayout += 1;
  }

  elements.totalCount.textContent = String(total);
  elements.testedCount.textContent = String(testedInLayout);
  const pct = total > 0 ? Math.round((testedInLayout / total) * 100) : 0;
  elements.testedProgress.style.width = `${pct}%`;

  const currentKro = state.activeKeys.size;
  elements.activeKro.textContent = String(currentKro);
  elements.maxKro.textContent = String(state.maxKro);

  const chatterTotal = state.chatterKeys.size;
  elements.chatterCount.textContent = String(chatterTotal);
  elements.chatterBadge.textContent = String(chatterTotal);
  elements.chatterCard.classList.toggle('has-warning', chatterTotal > 0);
  elements.chatterBadge.classList.toggle('has-warning', chatterTotal > 0);
  elements.chatterStatus.textContent = chatterTotal > 0 ? '發現疑似連擊！' : '目前正常';
}

function renderChatterList() {
  elements.chatterList.replaceChildren();
  if (state.chatterKeys.size === 0) {
    const li = document.createElement('li');
    li.className = 'empty-hint';
    li.textContent =
      '尚未偵測到按鍵連擊（間隔 < 60ms）。若清潔後水氣未乾或有微塵卡住彈片，快速單擊可能會出現異常連擊。';
    elements.chatterList.appendChild(li);
    return;
  }

  for (const [code, info] of state.chatterKeys.entries()) {
    const li = document.createElement('li');
    li.className = 'chatter-item';

    const left = document.createElement('span');
    left.textContent = `${code}（最短間隔 ${info.minInterval} ms）`;

    const right = document.createElement('strong');
    right.textContent = `觸發 ${info.count} 次`;

    li.append(left, right);
    elements.chatterList.appendChild(li);
  }
}

function pushEventLog(entry) {
  state.logs.unshift(entry);
  if (state.logs.length > MAX_LOG_ROWS) {
    state.logs.length = MAX_LOG_ROWS;
  }
  renderLogs();
}

function renderLogs() {
  elements.logBody.replaceChildren();
  if (state.logs.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 4;
    td.className = 'empty-hint';
    td.textContent = '請直接按下鍵盤任意鍵開始測試…';
    tr.appendChild(td);
    elements.logBody.appendChild(tr);
    return;
  }

  for (const row of state.logs) {
    const tr = document.createElement('tr');

    const codeTd = document.createElement('td');
    codeTd.textContent = row.code;

    const keyTd = document.createElement('td');
    keyTd.textContent = row.keyLabel;

    const holdTd = document.createElement('td');
    holdTd.textContent = row.holdMs != null ? `${row.holdMs} ms` : '按下中';

    const gapTd = document.createElement('td');
    if (row.intervalMs != null) {
      gapTd.textContent = `${row.intervalMs} ms`;
      if (row.intervalMs < CHATTER_THRESHOLD_MS) {
        gapTd.className = 'log-warn';
      }
    } else {
      gapTd.textContent = '—';
    }

    tr.append(codeTd, keyTd, holdTd, gapTd);
    elements.logBody.appendChild(tr);
  }
}

function formatKeyLabel(event) {
  if (event.key === ' ') return 'Space';
  return event.key || event.code;
}

function resolveKeyCode(event) {
  if (event.code && state.keyMap.has(event.code)) {
    return event.code;
  }

  const isRight = event.location === KeyboardEvent.DOM_KEY_LOCATION_RIGHT;
  if (event.key === 'Shift') return isRight ? 'ShiftRight' : 'ShiftLeft';
  if (event.key === 'Control') return isRight ? 'ControlRight' : 'ControlLeft';
  if (event.key === 'Alt') return isRight ? 'AltRight' : 'AltLeft';
  if (event.key === 'Meta') return isRight ? 'MetaRight' : 'MetaLeft';

  return event.code || `Key(${event.key})`;
}

function handleKeyDown(event) {
  if (elements.preventToggle.checked) {
    event.preventDefault();
  }

  if (event.repeat) return;

  const now = performance.now();
  const code = resolveKeyCode(event);

  let intervalMs = null;
  if (state.lastDownTime.has(code)) {
    intervalMs = Math.round(now - state.lastDownTime.get(code));
    if (intervalMs < CHATTER_THRESHOLD_MS) {
      const prev = state.chatterKeys.get(code) ?? { count: 0, minInterval: intervalMs };
      state.chatterKeys.set(code, {
        count: prev.count + 1,
        minInterval: Math.min(prev.minInterval, intervalMs),
      });
      renderChatterList();
    }
  }
  state.lastDownTime.set(code, now);

  state.activeKeys.set(code, now);
  state.testedKeys.add(code);

  if (state.activeKeys.size > state.maxKro) {
    state.maxKro = state.activeKeys.size;
  }

  elements.lastKeyLabel.textContent = formatKeyLabel(event);
  elements.lastKeyCode.textContent = code;

  playKeyClick();

  const logEntry = {
    code,
    keyLabel: formatKeyLabel(event),
    holdMs: null,
    intervalMs,
  };
  pushEventLog(logEntry);

  const keyEl = state.keyMap.get(code);
  if (keyEl) {
    keyEl.classList.add('is-active', 'is-tested');
    if (state.chatterKeys.has(code)) {
      keyEl.classList.add('is-chatter');
    }
  }

  updateStats();
}

function handleKeyUp(event) {
  if (elements.preventToggle.checked) {
    event.preventDefault();
  }

  const now = performance.now();
  const code = resolveKeyCode(event);

  // 針對 PrintScreen 等僅觸發 keyup 的按鍵進行補登
  if (!state.testedKeys.has(code)) {
    state.testedKeys.add(code);
    elements.lastKeyLabel.textContent = formatKeyLabel(event);
    elements.lastKeyCode.textContent = code;
    pushEventLog({
      code,
      keyLabel: formatKeyLabel(event),
      holdMs: 0,
      intervalMs: null,
    });
  } else if (state.activeKeys.has(code)) {
    const downAt = state.activeKeys.get(code);
    const holdMs = Math.max(1, Math.round(now - downAt));
    const matchingLog = state.logs.find((l) => l.code === code && l.holdMs === null);
    if (matchingLog) {
      matchingLog.holdMs = holdMs;
      renderLogs();
    }
  }

  state.activeKeys.delete(code);

  const keyEl = state.keyMap.get(code);
  if (keyEl) {
    keyEl.classList.remove('is-active');
    if (state.testedKeys.has(code)) {
      keyEl.classList.add('is-tested');
    }
  }

  updateStats();
}

function releaseAllActiveKeys() {
  if (state.activeKeys.size === 0) return;
  for (const code of state.activeKeys.keys()) {
    const keyEl = state.keyMap.get(code);
    if (keyEl) keyEl.classList.remove('is-active');
  }
  state.activeKeys.clear();
  updateStats();
}

function resetAll() {
  state.activeKeys.clear();
  state.testedKeys.clear();
  state.chatterKeys.clear();
  state.lastDownTime.clear();
  state.maxKro = 0;
  state.logs = [];

  elements.lastKeyLabel.textContent = '—';
  elements.lastKeyCode.textContent = '等待輸入…';

  syncKeyVisualStates();
  renderChatterList();
  renderLogs();
  updateStats();
}

elements.layoutSelect.addEventListener('change', (e) => {
  state.layout = e.target.value;
  renderKeyboard();
  e.target.blur(); // 避免後續空白鍵誤觸發下拉選單
});

elements.preventToggle.addEventListener('change', (e) => {
  e.target.blur();
});

elements.soundToggle.addEventListener('change', (e) => {
  e.target.blur();
});

elements.resetBtn.addEventListener('click', (e) => {
  resetAll();
  e.currentTarget.blur();
});

elements.clearLogBtn.addEventListener('click', (e) => {
  state.logs = [];
  renderLogs();
  e.currentTarget.blur();
});

window.addEventListener('keydown', handleKeyDown);
window.addEventListener('keyup', handleKeyUp);
window.addEventListener('blur', releaseAllActiveKeys);

renderKeyboard();
