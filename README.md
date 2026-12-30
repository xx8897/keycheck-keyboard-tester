# <img src="./assets/icon.svg" width="28" height="28" alt="KeyCheck icon" align="top"> KeyCheck — 鍵盤清潔與按鍵診斷測試台

[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](./LICENSE)
[![Brand](https://img.shields.io/badge/hakobo-箱子工房-0969da)](https://keycheck.hakobo.dev/)
[![Hosted on Vercel](https://img.shields.io/badge/Hosted_on-Vercel-000000?logo=vercel)](https://keycheck.hakobo.dev/)

隸屬於 **`hakobo`（箱子工房）** 工具站家族（姊妹站：[FinCert 金融證照刷題 `fincert.hakobo.dev`](https://fincert.hakobo.dev)）。零依賴、開箱即用的現代化網頁鍵盤工具，專為**鍵盤清潔後故障排查**、**機械軸連擊 (Chatter) 偵測**、**多鍵無衝 (NKRO)** 測試，以及 **鍵盤配列與外觀設計挑選**而設計。

## 🌐 網域與環境分流（`main` × `dev`）

| 環境 | 分支 | 網址 | 索引策略 |
| :--- | :--- | :--- | :--- |
| **正式站** | `main` | [`https://keycheck.hakobo.dev/`](https://keycheck.hakobo.dev/)（[圖鑑頁](https://keycheck.hakobo.dev/guide.html)） | 允許搜尋引擎索引，附 `sitemap.xml` |
| **預覽站** | `dev` | `https://dev-keycheck.hakobo.dev/` | `vercel.json` 強制回傳 `X-Robots-Tag: noindex, nofollow, noarchive` |

- 聯絡信箱：[`studio@hakobo.dev`](mailto:studio@hakobo.dev)

## ✨ 核心功能

- **統一品牌殼層與雙主題切換**：兩頁共用 `shared.css` / `shared.js` / `site-config.js`，支援防 FOUC 內聯腳本、系統／淺色／深色三段循環切換、跨分頁同步與 `blur()` 防空白鍵測試干擾。
- **多配置視覺化鍵盤**：支援 **80% TKL（87 鍵，可測 86 鍵・含 Fn 硬體鍵）**、**100% 全尺寸（104 鍵）**、**75% 緊湊（84 鍵，可測 83 鍵・含 Fn 硬體鍵）** 與 **60% 緊湊（61 鍵）**。
- **鍵盤設計風格與配列圖鑑 (`guide.html`)**：提供 **60%～100%** 一比一寬度比例模擬器（含 5 種熱門配色風格切換、61/68 鍵 `Fn` 組合提示）、實景對照照片放大燈箱與首欄固定選購速查表。
- **清潔後異常偵測**：
  - 即時顯示未測試 / 按壓中 (`⚡`) / 已通過 (`✓`) / 硬體專屬鍵（虛線外框）。
  - **疑似連擊偵測 (`!`)**：排除長按自動重複 (`event.repeat`)，偵測雙擊間隔 `< 60ms` 的接點彈跳異常。
- **NKRO & 即時事件檢視**：顯示目前同時按下鍵數、歷史最高 KRO、按壓時長 (ms) 與 `event.code` / `event.key` 即時表格。
- **零依賴與無障礙**：支援鎖定瀏覽器快捷鍵、可選 Web Audio 模擬音效、Windows 高對比模式 (`forced-colors`)、`prefers-reduced-motion` 與圖片右鍵／拖曳軟防護（不影響文字選取與事件日誌操作）。

## 🚀 本地啟動與驗證

本專案零 npm 套件依賴，僅使用 Node.js 內建工具與靜態伺服器：

```bash
# 啟動本地靜態預覽
python -m http.server 8765

# 語法檢查（site-config.js / shared.js / app.js / keyboard-layouts.js / guide.js）
npm run check

# 契約與邏輯單元測試（Node 原生 node:test）
npm test
```

開發流程採用雙分支隔離：所有功能與視覺調整皆在 `dev` 分支開發與預覽驗證，確認無誤後再合併至 `main` 發布正式站。

## 📄 授權與版權聲明

Copyright 2026 xx8897 and contributors

本專案採用 [Apache License 2.0](./LICENSE) 授權條款釋出，並依第 4(d) 條規定隨附 [NOTICE](./NOTICE) 署名文件。
