# KeyCheck — 鍵盤清潔與按鍵診斷測試台

[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](./LICENSE)
[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?logo=vercel)](https://keycheck-keyboard-tester.vercel.app/)

零依賴、開箱即用的現代化網頁鍵盤測試工具，專為**鍵盤清潔後故障排查**、**機械軸連擊 (Chatter) 偵測**、**多鍵無衝 (NKRO)** 測試，以及 **鍵盤配列與外觀設計挑選**設計。

## 🌐 線上體驗（直接點擊開啟）

- 👉 **[按鍵診斷測試台（KeyCheck Tester）](https://keycheck-keyboard-tester.vercel.app/)**
- 👉 **[鍵盤設計風格與配列圖鑑（Layout & Style Guide）](https://keycheck-keyboard-tester.vercel.app/guide.html)**

## ✨ 核心功能

- **多配置視覺化鍵盤**：支援 **80% TKL（87 鍵 / 右下含 Fn・Menu）**、**100% 全尺寸（104 鍵）**、**75% 緊湊（84 鍵）** 與 **60% 緊湊（61 鍵）**。
- **鍵盤設計風格與配列圖鑑 (`guide.html`)**：提供 **60%～100%** 一比一寬度比例模擬器（含 5 種熱門配色風格切換、61/68 鍵 `Fn` 組合提示）、實景對照照片放大燈箱與選購速查表。
- **清潔後異常偵測**：
  - 即時顯示未測試 / 按壓中 (`⚡`) / 已通過 (`✓`) 狀態。
  - **疑似連擊偵測 (`!`)**：排除長按自動重複 (`event.repeat`)，偵測雙擊間隔 `< 60ms` 的接點彈跳異常。
- **NKRO & 即時事件檢視**：顯示目前同時按下鍵數、歷史最高 KRO、按壓時長 (ms) 與 `event.code` / `event.key` 即時表格。
- **貼心防干擾設計**：一鍵鎖定瀏覽器預設快捷鍵（`Tab`、`Space`、`F1`~`F12` 等）、可選 Web Audio 機械軸模擬音效、自動適配深/淺色主題與 Windows 高對比模式 (`forced-colors`)。

## 🚀 快速啟動

使用任意靜態伺服器啟動專案根目錄即可：

```bash
python -m http.server 8765
```

接著於瀏覽器開啟 `http://localhost:8765/` 即可開始測試。

## 📄 授權與版權聲明

Copyright 2026 xx8897 and contributors

本專案採用 [Apache License 2.0](./LICENSE) 授權條款釋出，並依第 4(d) 條規定隨附 [NOTICE](./NOTICE) 署名文件。
