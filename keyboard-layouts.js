/**
 * Copyright 2026 xx8897 and contributors
 * Licensed under the Apache License, Version 2.0
 * @canary: keycheck-keyboard-tester-xx8897-patent-protected
 */

/**
 * ANSI 標準鍵盤佈局定義 (104 鍵全尺寸 / 87 鍵 TKL / 84 鍵 75% / 61 鍵 60%)
 * 每個按鍵物件包含:
 * - code: KeyboardEvent.code
 * - label: 主鍵帽文字
 * - sub: 副標文字 (可選)
 * - w: 鍵帽寬度倍數 (預設 1u)
 * - spacer: 若為 true 代表間隔空白而非實體按鍵
 */

export const MAIN_FUNCTION_ROW = [
  { code: 'Escape', label: 'Esc' },
  { spacer: true, w: 1 },
  { code: 'F1', label: 'F1' },
  { code: 'F2', label: 'F2' },
  { code: 'F3', label: 'F3' },
  { code: 'F4', label: 'F4' },
  { spacer: true, w: 0.5 },
  { code: 'F5', label: 'F5' },
  { code: 'F6', label: 'F6' },
  { code: 'F7', label: 'F7' },
  { code: 'F8', label: 'F8' },
  { spacer: true, w: 0.5 },
  { code: 'F9', label: 'F9' },
  { code: 'F10', label: 'F10' },
  { code: 'F11', label: 'F11' },
  { code: 'F12', label: 'F12' },
];

export const MAIN_ALPHA_ROWS = [
  [
    { code: 'Backquote', label: '`', sub: '~' },
    { code: 'Digit1', label: '1', sub: '!' },
    { code: 'Digit2', label: '2', sub: '@' },
    { code: 'Digit3', label: '3', sub: '#' },
    { code: 'Digit4', label: '4', sub: '$' },
    { code: 'Digit5', label: '5', sub: '%' },
    { code: 'Digit6', label: '6', sub: '^' },
    { code: 'Digit7', label: '7', sub: '&' },
    { code: 'Digit8', label: '8', sub: '*' },
    { code: 'Digit9', label: '9', sub: '(' },
    { code: 'Digit0', label: '0', sub: ')' },
    { code: 'Minus', label: '-', sub: '_' },
    { code: 'Equal', label: '=', sub: '+' },
    { code: 'Backspace', label: 'Backspace', w: 2 },
  ],
  [
    { code: 'Tab', label: 'Tab', w: 1.5 },
    { code: 'KeyQ', label: 'Q' },
    { code: 'KeyW', label: 'W' },
    { code: 'KeyE', label: 'E' },
    { code: 'KeyR', label: 'R' },
    { code: 'KeyT', label: 'T' },
    { code: 'KeyY', label: 'Y' },
    { code: 'KeyU', label: 'U' },
    { code: 'KeyI', label: 'I' },
    { code: 'KeyO', label: 'O' },
    { code: 'KeyP', label: 'P' },
    { code: 'BracketLeft', label: '[', sub: '{' },
    { code: 'BracketRight', label: ']', sub: '}' },
    { code: 'Backslash', label: '\\', sub: '|', w: 1.5 },
  ],
  [
    { code: 'CapsLock', label: 'Caps Lock', w: 1.75 },
    { code: 'KeyA', label: 'A' },
    { code: 'KeyS', label: 'S' },
    { code: 'KeyD', label: 'D' },
    { code: 'KeyF', label: 'F' },
    { code: 'KeyG', label: 'G' },
    { code: 'KeyH', label: 'H' },
    { code: 'KeyJ', label: 'J' },
    { code: 'KeyK', label: 'K' },
    { code: 'KeyL', label: 'L' },
    { code: 'Semicolon', label: ';', sub: ':' },
    { code: 'Quote', label: "'", sub: '"' },
    { code: 'Enter', label: 'Enter', w: 2.25 },
  ],
  [
    { code: 'ShiftLeft', label: 'Shift', sub: 'Left', w: 2.25 },
    { code: 'KeyZ', label: 'Z' },
    { code: 'KeyX', label: 'X' },
    { code: 'KeyC', label: 'C' },
    { code: 'KeyV', label: 'V' },
    { code: 'KeyB', label: 'B' },
    { code: 'KeyN', label: 'N' },
    { code: 'KeyM', label: 'M' },
    { code: 'Comma', label: ',', sub: '<' },
    { code: 'Period', label: '.', sub: '>' },
    { code: 'Slash', label: '/', sub: '?' },
    { code: 'ShiftRight', label: 'Shift', sub: 'Right', w: 2.75 },
  ],
  [
    { code: 'ControlLeft', label: 'Ctrl', sub: 'L', w: 1.25 },
    { code: 'MetaLeft', label: 'Win', sub: 'L', w: 1.25 },
    { code: 'AltLeft', label: 'Alt', sub: 'L', w: 1.25 },
    { code: 'Space', label: 'Space', w: 6.25 },
    { code: 'AltRight', label: 'Alt', sub: 'R', w: 1.25 },
    { code: 'MetaRight', label: 'Win', sub: 'R', w: 1.25 },
    { code: 'ContextMenu', label: 'Menu', w: 1.25 },
    { code: 'ControlRight', label: 'Ctrl', sub: 'R', w: 1.25 },
  ],
];

export const TKL_BOTTOM_ROW = [
  { code: 'ControlLeft', label: 'Ctrl', sub: 'L', w: 1.25 },
  { code: 'MetaLeft', label: 'Win', sub: 'L', w: 1.25 },
  { code: 'AltLeft', label: 'Alt', sub: 'L', w: 1.25 },
  { code: 'Space', label: 'Space', w: 6.25 },
  { code: 'AltRight', label: 'Alt', sub: 'R', w: 1.25 },
  { code: 'Fn', label: 'Fn', sub: '硬體鍵', w: 1.25, hardwareOnly: true },
  { code: 'ContextMenu', label: 'Menu', w: 1.25 },
  { code: 'ControlRight', label: 'Ctrl', sub: 'R', w: 1.25 },
];

export const MAIN_60_TOP_ROW = [
  { code: 'Escape', label: 'Esc', sub: '~' },
  ...MAIN_ALPHA_ROWS[0].slice(1),
];

export const NAV_SYSTEM_ROW = [
  { code: 'PrintScreen', label: 'PrtSc' },
  { code: 'ScrollLock', label: 'ScrLk' },
  { code: 'Pause', label: 'Pause' },
];

export const NAV_EDIT_ROWS = [
  [
    { code: 'Insert', label: 'Ins' },
    { code: 'Home', label: 'Home' },
    { code: 'PageUp', label: 'PgUp' },
  ],
  [
    { code: 'Delete', label: 'Del' },
    { code: 'End', label: 'End' },
    { code: 'PageDown', label: 'PgDn' },
  ],
];

export const NAV_ARROW_ROWS = [
  [
    { spacer: true, w: 1 },
    { code: 'ArrowUp', label: '↑' },
    { spacer: true, w: 1 },
  ],
  [
    { code: 'ArrowLeft', label: '←' },
    { code: 'ArrowDown', label: '↓' },
    { code: 'ArrowRight', label: '→' },
  ],
];

/** 數字鍵盤採用 4x5 CSS Grid，支援 2u 垂直鍵 (+, Enter) 與 2u 水平鍵 (0) */
export const NUMPAD_KEYS = [
  { code: 'NumLock', label: 'Num' },
  { code: 'NumpadDivide', label: '/' },
  { code: 'NumpadMultiply', label: '*' },
  { code: 'NumpadSubtract', label: '-' },

  { code: 'Numpad7', label: '7', sub: 'Home' },
  { code: 'Numpad8', label: '8', sub: '↑' },
  { code: 'Numpad9', label: '9', sub: 'PgUp' },
  { code: 'NumpadAdd', label: '+', tall: true },

  { code: 'Numpad4', label: '4', sub: '←' },
  { code: 'Numpad5', label: '5' },
  { code: 'Numpad6', label: '6', sub: '→' },

  { code: 'Numpad1', label: '1', sub: 'End' },
  { code: 'Numpad2', label: '2', sub: '↓' },
  { code: 'Numpad3', label: '3', sub: 'PgDn' },
  { code: 'NumpadEnter', label: 'Enter', tall: true },

  { code: 'Numpad0', label: '0', sub: 'Ins', wideNum: true },
  { code: 'NumpadDecimal', label: '.', sub: 'Del' },
];

/** 75% 緊湊藍牙鍵盤常見佈局 (84 鍵 / 16u 寬，右下含 Fn 與方向鍵) */
export const LAYOUT_75_ROWS = [
  [
    { code: 'Escape', label: 'Esc' },
    { code: 'F1', label: 'F1' },
    { code: 'F2', label: 'F2' },
    { code: 'F3', label: 'F3' },
    { code: 'F4', label: 'F4' },
    { code: 'F5', label: 'F5' },
    { code: 'F6', label: 'F6' },
    { code: 'F7', label: 'F7' },
    { code: 'F8', label: 'F8' },
    { code: 'F9', label: 'F9' },
    { code: 'F10', label: 'F10' },
    { code: 'F11', label: 'F11' },
    { code: 'F12', label: 'F12' },
    { code: 'PrintScreen', label: 'PrtSc' },
    { code: 'Insert', label: 'Ins' },
    { code: 'Delete', label: 'Del' },
  ],
  [
    ...MAIN_ALPHA_ROWS[0],
    { code: 'Home', label: 'Home' },
  ],
  [
    ...MAIN_ALPHA_ROWS[1],
    { code: 'PageUp', label: 'PgUp' },
  ],
  [
    ...MAIN_ALPHA_ROWS[2],
    { code: 'PageDown', label: 'PgDn' },
  ],
  [
    ...MAIN_ALPHA_ROWS[3].slice(0, -1),
    { code: 'ShiftRight', label: 'Shift', sub: 'R', w: 1.75 },
    { code: 'ArrowUp', label: '↑' },
    { code: 'End', label: 'End' },
  ],
  [
    { code: 'ControlLeft', label: 'Ctrl', sub: 'L', w: 1.25 },
    { code: 'MetaLeft', label: 'Win', sub: 'L', w: 1.25 },
    { code: 'AltLeft', label: 'Alt', sub: 'L', w: 1.25 },
    { code: 'Space', label: 'Space', w: 6.25 },
    { code: 'AltRight', label: 'Alt', sub: 'R' },
    { code: 'Fn', label: 'Fn', sub: '硬體鍵', hardwareOnly: true },
    { code: 'ControlRight', label: 'Ctrl', sub: 'R' },
    { code: 'ArrowLeft', label: '←' },
    { code: 'ArrowDown', label: '↓' },
    { code: 'ArrowRight', label: '→' },
  ],
];
