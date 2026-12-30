# hakobo 品牌整合 × 鍵盤工具站升級 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 將 `KeyCheck`（按鍵診斷測試台 + 配列與外觀圖鑑）完整整合進 **`hakobo`（箱子工房）** 品牌與基礎設施體系——統一命名與 `hakobo.dev` 子網域、實裝 `/gw` 設計之家族式鍵帽 Favicon 全家桶、共用雙主題與導覽／頁尾殼層、SEO／社群預覽／圖片軟防護與 `main`×`dev` 雙線分流。

**Architecture:** 維持專案**零依賴、純靜態 HTML/CSS/ES Module** 定位（依 `04-architecture-and-cloudflare-guide.md` 選型原則，不強塞 Next.js / Neon / Better Auth）。將散落於兩頁的 `:root` 主題變數、頁首導覽列、主題切換（含防 FOUC）、圖片軟防護與頁尾品牌區塊抽離至 `shared.css` / `shared.js` 與單一設定來源 `site-config.js`；搭配 Node 原生 `node:test` 做靜態契約與邏輯測試、`vercel.json` 管理安全標頭與預覽環境 `noindex`、Cloudflare DNS 綁定正式／預覽子網域。

**Tech Stack:** 原生 HTML5 / CSS3（`light-dark()` 語意 Token）/ ES Modules / SVG / Web Manifest / Node.js 內建 `node --check` 與 `node:test`（零 npm 依賴）/ Vercel Static Hosting / Cloudflare DNS

**Spec:** 本對話需求 + 學習來源 [`cert-flashcard-studio/docs/project-archive/`](file:///D:/codespace/projects/cert-flashcard-studio/docs/project-archive/README.md)（`01`～`04`）+ `/gw` Favicon 概念圖（[`favicon-concept-gw.jpg`](file:///C:/Users/zhixiang/.gemini/antigravity/brain/3156a1be-5ed2-4f3e-9c52-611c20b6609c/favicon-concept-gw.jpg)）

---

## 命名與子網域建議（執行前拍板，預設先採方案 A）

| 方案 | 產品名稱 | 正式子網域 | 預覽子網域 | 評語 |
| :--- | :--- | :--- | :--- | :--- |
| **A（推薦首選）** | **KeyCheck** | `keycheck.hakobo.dev` | `dev-keycheck.hakobo.dev` | 與既有 GitHub 倉庫 `keycheck-keyboard-tester`、版權 `@canary` 標頭完全一致，零轉換成本，語意直白 |
| B（功能更廣） | **KeyLab** | `keylab.hakobo.dev` | `dev-keylab.hakobo.dev` | 更有「測試＋配列圖鑑實驗室」雙棲感，對稱 `fincert` 的短促音節（2 音節 / 6 字母） |
| C（極簡短名） | **Keys** | `keys.hakobo.dev` | `dev-keys.hakobo.dev` | 最短最俐落、最有 `hakobo` 小工具箱感，但搜尋辨識度略低 |
| D（呼應箱子） | **KeyBox** | `keybox.hakobo.dev` | `dev-keybox.hakobo.dev` | 呼應 `hako`（箱子），像裝著鍵帽與測試工具的盒具，但容易被聯想為密碼管理或 API Key |

> 本計畫實作時把站名與網址集中於 `site-config.js`（以及一份靜態 HTML 替換清單），若拍板方案 B/C/D，只需同步替換該常數與 HTML `canonical`/`og:url`/`sitemap.xml`/`robots.txt` 即可。

---

## Global Constraints

- **零依賴鐵律**：`package.json` 不可新增任何 `dependencies` 或 `devDependencies`；自動化檢查與測試一律使用 Node.js 內建 `node --check` 與 `node:test` + `node:assert/strict`。
- **品牌與色相紀律**：歸屬 **`hakobo`（箱子工房）**；主品牌色 `--accent`（`#0969da` / `#58a6ff`）與通過語意色 `--success`（`#1a7f37` / `#3fb950`）色環距離必須維持 `≥ 40°`（現有距離 `> 70°`）；每屏高彩度實心按鈕不超過 1～2 顆；深色模式實景圖與插畫避免刺眼白邊。
- **Favicon 家族設計（依 `/gw` 概念圖定案）**：無外框、俯視單顆圓角斜切機械鍵帽（鈷藍 `#0969da`）＋右下微露暖琥珀黃底層（`#fbbf24`，與 `fincert.hakobo.dev` 雙卡 Favicon 同源）＋中央白色粗對勾；正式檔以精準幾何向量 `assets/icon.svg` 為主，輔以 `180×180` PNG 與 `32×32` PNG / `favicon.ico` 備援。
- **智財與版權標頭**：保留既有 `LICENSE`（Apache 2.0）、`NOTICE`；所有新增與修改的 `.html` / `.css` / `.js` 檔頂部皆須包含 `@canary: keycheck-keyboard-tester-xx8897-patent-protected`。
- **環境與網域分流**：`main` 分支對應正式網域 `https://<subname>.hakobo.dev`；`dev` 分支對應預覽網域 `https://dev-<subname>.hakobo.dev`。非正式網域一律不載入任何分析腳本（預留可選 GA4），且輸出 `X-Robots-Tag: noindex, nofollow, noarchive`。
- **聯絡與法務極簡化**：無後端、不接 Turnstile／Neon／Auth；頁尾聯絡方式統一指向 `mailto:studio@hakobo.dev` 與姊妹站 `https://fincert.hakobo.dev`。
- **繁體中文與跨裝置驗證**：全站文案使用繁體中文；`390×844` 手機寬度與 `1440×900` 桌機寬度、深／淺色雙模式皆不得破版或水平溢位。
- **Git 交付與 Submodule 同步**：開發期間先切回 `main`（解決目前 detached HEAD），必要時由 `main` 切出 `dev`；結案推送後檢查母倉庫 `D:\codespace\projects` 子模組指針是否需精準同步。

## Review Focus

1. **主題切換與空白鍵／測試邏輯衝突**：使用者點完頁首「深淺色主題切換鈕」後立刻按 `Space` 測試空白鍵，若未呼叫 `blur()`，會反覆切換主題而干擾測試 → Task 4 須在測試中驗證按鈕點擊後釋放焦點，且 `localStorage` 拋出 `SecurityError`（隱私模式／封鎖儲存）時必須安全退回 `system` 偏好不拋錯。
2. **圖片軟防護誤傷互動與文字複製**：套用 `GlobalImageGuard` 禁右鍵／禁拖曳時，不可擋到事件日誌表格（`#event-log-body`）、`<code>` 標籤、控制列按鈕或燈箱關閉鈕 → Task 4 的單元測試須驗證非 `<img>` 元素與 `#event-log-body` 不受 `contextmenu` / `dragstart` 攔截。
3. **Favicon 與社群圖相對路徑／根路徑一致性**：專案可能掛在根網域 `https://keycheck.hakobo.dev/`，也可能用子路徑或本地 `http://localhost:8765/` 啟動 → 靜態 HTML 資源一律採用相對路徑 `./assets/...`（僅 `canonical` / `og:url` / `og:image` / `sitemap.xml` 使用絕對 HTTPS URL），確保本地與正式站皆正常載入。
4. **非正式網域誤收錄與防 FOUC 閃屏**：`dev-<subname>.hakobo.dev` 或 `*.vercel.app` 預覽網址若未擋索引會與正式站競爭 SEO → Task 6 須在 `vercel.json` 針對非正式 Host 設定 `X-Robots-Tag: noindex, nofollow, noarchive`；防 FOUC 內聯腳本須置於 `<head>` 最前段（CSS 載入前）同步套用 `data-theme`。
5. **行動版 `390px` 雙頁導覽列與頁尾擠壓**：整合 `hakobo` 品牌標記、雙頁頁籤導覽（診斷測試台／配列圖鑑）與主題切換鈕後，小螢幕容易換行醜陋或產生水平捲動條 → Task 5 須在 `390×844` 與 `1440×900` 雙模式進行 CDP 截圖驗證與 DOM 溢出檢測。

---

## File Structure

### 新建檔案
- `site-config.js` — 單一真理來源：品牌名稱（`hakobo`）、產品名稱、正式／預覽網址、信箱（`studio@hakobo.dev`）、姊妹作品連結、可選 GA4 ID（預設空字串）。
- `shared.css` — 跨頁共用樣式：`:root` `light-dark()` 語意 Token（支援 `data-theme="light" | "dark"` 覆寫與系統預設）、`::selection` 高對比反白、統一 `topbar`＋`nav-tabs`＋`theme-toggle`、統一 `site-footer`、`forced-colors` 支援。
- `shared.js` — 跨頁共用腳本：`resolveInitialTheme` / `applyTheme` / `cycleTheme`（含 `SecurityError` 安全回退與 `blur()`）、`isProductionHost`、`initImageGuard`（僅對 `img` 擋 `contextmenu` / `dragstart`）、`initBrandFooter` 與 `initOptionalAnalytics`。
- `assets/icon.svg` — 1:1 向量還原 `/gw` 概念圖的無框機械鍵帽 Favicon（`viewBox="0 0 64 64"`）。
- `assets/favicon-32x32.png`、`assets/apple-touch-icon.png`、`assets/favicon.ico` — 由 `assets/icon.svg` 轉出的多尺寸點陣備援（確保舊瀏覽器與 iOS 主畫面圖示銳利）。
- `assets/og-image.png` — `1200×630` Open Graph 社群分享預覽圖（`hakobo` × KeyCheck 鍵帽標誌＋主副標題）。
- `site.webmanifest` — 輕量 Web App Manifest（名稱、主題色 `#0969da`、背景色 `#f3f5f8`、圖示清單）。
- `robots.txt` — 允許正式站索引、封鎖常見 AI / 批量爬蟲（`GPTBot`, `ClaudeBot`, `anthropic-ai`, `CCBot`, `Bytespider`, `Diffbot`, `omgili`），指向 `sitemap.xml`。
- `sitemap.xml` — 包含 `/` 與 `/guide.html` 之正式 HTTPS URL。
- `vercel.json` — 設定 `cleanUrls: false`（保留 `/guide.html` 既有連結相容）、安全性標頭、靜態資源快取、以及針對非正式 `Host` 附帶 `X-Robots-Tag: noindex, nofollow, noarchive`。
- `tests/shared.test.mjs` — Node 原生 `node:test` 單元測試（主題切換、storage 異常、環境判定、圖片軟防護邊界、SVG / Manifest / JSON / HTML 契約檢查）。

### 修改檔案
- `package.json` — 更新 `scripts.check`（納入 `shared.js`、`site-config.js`）、新增 `scripts.test`（`node --test tests/*.test.mjs`）、更新 `homepage` 欄位；不新增任何套件依賴。
- `index.html` — 加入防 FOUC 內聯腳本、Favicon 全家桶、SEO / Open Graph / Canonical Metadata、改載 `shared.css`＋`shared.js`、升級統一雙頁 `topbar`＋鍵帽 SVG 徽章＋主題切換鈕＋統一 `site-footer`（保留所有既有 DOM ID 供 `app.js` 零改動運作）。
- `guide.html` — 同上，統一雙頁 `topbar`＋鍵帽 SVG 徽章＋主題切換鈕＋統一 `site-footer`（保留所有既有 DOM ID 供 `guide.js` 零改動運作）。
- `styles.css` — 移除已搬移至 `shared.css` 的重複 `:root` 與 `.topbar` 基礎定義，保留測試台專屬元件樣式並微調深色模式相容。
- `guide.css` — 移除已搬移至 `shared.css` 的重複 `:root` 與 `.topbar` 基礎定義，保留圖鑑／模擬器／燈箱專屬樣式並微調與 `shared.css` 對齊。
- `README.md` — 更新 `hakobo` 品牌定位、新正式／預覽網域、Favicon 預覽、雙分支工作流與 `npm test` 說明。

---

### Task 1: 整理 Git 分支基準與建立單一設定檔 `site-config.js`

**Files:**
- Create: `site-config.js`
- Modify: `package.json:1-15`
- Test: `tests/shared.test.mjs`

**Interfaces:**
- Produces:
  - `SITE_CONFIG`: `{ brandName: string, brandZh: string, productName: string, prodHost: string, prodOrigin: string, previewHost: string, contactEmail: string, sisterSiteUrl: string, sisterSiteLabel: string, gaMeasurementId: string, canary: string }`
  - `isProductionHost(hostname: string, config?: typeof SITE_CONFIG): boolean`

- [ ] **Step 1: 確認並切回 `main` 分支（脫離 detached HEAD）**

Run:
```bash
git status && git checkout main && git pull --ff-only origin main
```
Expected: 顯示 `On branch main` 且與 `origin/main` 同步（`89fa1a9`）。

- [ ] **Step 2: 建立失敗測試 `tests/shared.test.mjs`（驗證 `SITE_CONFIG` 與 `isProductionHost`）**

```javascript
import test from 'node:test';
import assert from 'node:assert/strict';
import { SITE_CONFIG, isProductionHost } from '../site-config.js';

test('SITE_CONFIG contains required hakobo brand fields', () => {
  assert.equal(SITE_CONFIG.brandName, 'hakobo');
  assert.equal(SITE_CONFIG.contactEmail, 'studio@hakobo.dev');
  assert.match(SITE_CONFIG.prodOrigin, /^https:\/\/[a-z0-9-]+\.hakobo\.dev$/);
  assert.equal(SITE_CONFIG.prodHost, new URL(SITE_CONFIG.prodOrigin).host);
  assert.equal(SITE_CONFIG.previewHost, `dev-${SITE_CONFIG.prodHost}`);
});

test('isProductionHost only returns true for exact prodHost', () => {
  assert.equal(isProductionHost(SITE_CONFIG.prodHost), true);
  assert.equal(isProductionHost(SITE_CONFIG.previewHost), false);
  assert.equal(isProductionHost('keycheck-keyboard-tester.vercel.app'), false);
  assert.equal(isProductionHost('localhost'), false);
  assert.equal(isProductionHost(''), false);
});
```

- [ ] **Step 3: 執行測試確認失敗**

Run: `node --test tests/shared.test.mjs`
Expected: FAIL（`ERR_MODULE_NOT_FOUND: Cannot find module '.../site-config.js'`）。

- [ ] **Step 4: 建立 `site-config.js`（含 `@canary` 標頭）並匯出 `SITE_CONFIG` 與 `isProductionHost`**

依使用者拍板的命名方案填入 `productName`、`prodHost`、`prodOrigin`、`previewHost`（預設方案 A：`KeyCheck` / `keycheck.hakobo.dev` / `dev-keycheck.hakobo.dev`）；`gaMeasurementId` 預設為 `''`（不硬編碼未啟用的追蹤 ID）。

- [ ] **Step 5: 更新 `package.json` 的 `scripts` 與 `homepage` 欄位**

- `scripts.check`: `node --check site-config.js && node --check shared.js && node --check app.js && node --check keyboard-layouts.js && node --check guide.js`
- `scripts.test`: `node --test tests/*.test.mjs`
- `homepage`: `https://keycheck.hakobo.dev/`（若改命名同步更新）

- [ ] **Step 6: 執行測試確認通過**

Run: `node --test tests/shared.test.mjs`
Expected: PASS（2/2）。

- [ ] **Step 7: Commit**

```bash
git add site-config.js package.json tests/shared.test.mjs
git commit -m "chore: add site-config for hakobo brand integration"
```

---

### Task 2: 製作家族式鍵帽 Favicon 全家桶、`site.webmanifest` 與 OG 預覽圖

**Files:**
- Create: `assets/icon.svg`
- Create: `assets/favicon-32x32.png`
- Create: `assets/apple-touch-icon.png`
- Create: `assets/favicon.ico`
- Create: `assets/og-image.png`
- Create: `site.webmanifest`
- Test: `tests/shared.test.mjs`（新增資產契約測試）

**Interfaces:**
- Consumes: `/gw` 概念圖 `favicon-concept-gw.jpg`（參考造型：俯視圓角斜切機械鍵帽 `#0969da`＋右下暖琥珀黃 `#fbbf24` 底層＋白色粗對勾）與 `fincert` 的 `icon.svg` 語彙（`viewBox="0 0 64 64"`、無外框、圓角幾何）
- Produces: `assets/icon.svg`、`assets/favicon-32x32.png`、`assets/apple-touch-icon.png`、`assets/favicon.ico`、`assets/og-image.png`、`site.webmanifest`

- [ ] **Step 1: 新增 Favicon 與 Manifest 契約測試至 `tests/shared.test.mjs`**

斷言：
1. `assets/icon.svg` 存在、包含 `viewBox="0 0 64 64"`、包含 `#0969da`、`#fbbf24`、`#ffffff` 三色、不含外嵌 `<image>`。
2. `assets/favicon-32x32.png`、`assets/apple-touch-icon.png`、`assets/favicon.ico`、`assets/og-image.png` 皆存在且檔案大小 `> 0`。
3. `site.webmanifest` 可解析為 JSON，含 `name`、`short_name`、`theme_color: "#0969da"`、`background_color: "#f3f5f8"`、`icons` 陣列非空且每個 `src` 指向的檔案實際存在。

- [ ] **Step 2: 執行測試確認失敗**

Run: `node --test tests/shared.test.mjs`
Expected: FAIL（`ENOENT` 找不到 `assets/icon.svg`）。

- [ ] **Step 3: 撰寫 `assets/icon.svg`（1:1 向量還原 `/gw` 鍵帽概念圖）**

幾何構成（`viewBox="0 0 64 64"`）：
- 底層暖琥珀鍵帽側影：`fill="#fbbf24"`，略向右下方位移（`x="10" y="10" width="46" height="46" rx="11"`），營造與 `fincert.hakobo.dev` 一致的雙層家族感。
- 主層鈷藍機械鍵帽：`fill="#0969da"`（`x="6" y="6" width="46" height="46" rx="11"`）。
- 四條對角斜切稜線與內縮凹頂面：`stroke="#3b82f6"` / `#4c9aff` 半透明細線，勾勒真實鍵帽俯視立體感。
- 中央粗白確認勾：`stroke="#ffffff" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"`。

- [ ] **Step 4: 由 `assets/icon.svg` 渲染多尺寸點陣檔與 `assets/og-image.png`**

透過本機無頭 Chrome CDP（`chrome-cdp-screenshot` 技能）或 Python `Pillow` / 系統工具，以透明底精準輸出：
- `assets/favicon-32x32.png`（`32×32`）
- `assets/apple-touch-icon.png`（`180×180`，帶極簡留白淺底 `#f3f5f8` 防 iOS 黑底裁切）
- `assets/favicon.ico`（包含 `16×16` 與 `32×32` 尺寸）
- `assets/og-image.png`（`1200×630`，使用本機 HTML/SVG 截圖排版：左側大尺寸鍵帽標誌、右側 `KeyCheck` / `hakobo 箱子工房` / 「鍵盤按鍵診斷測試 × 配列外觀圖鑑」簡潔高對比視覺，確保無中文字形缺漏）

- [ ] **Step 5: 建立 `site.webmanifest`**

相對路徑 `./assets/icon.svg`、`./assets/apple-touch-icon.png`（`180x180`），`display: "standalone"`。

- [ ] **Step 6: 執行測試確認通過，並以 `read_file` 目視檢視 `assets/icon.svg` 渲染結果與 `assets/og-image.png`**

Run: `node --test tests/shared.test.mjs`
Expected: PASS。

- [ ] **Step 7: Commit**

```bash
git add assets/icon.svg assets/favicon-32x32.png assets/apple-touch-icon.png assets/favicon.ico assets/og-image.png site.webmanifest tests/shared.test.mjs
git commit -m "feat: add hakobo keycap favicon suite, manifest, and og image"
```

---

### Task 3: 建立 `shared.js`（主題切換、防 FOUC 工具、圖片軟防護、可選分析載入）

**Files:**
- Create: `shared.js`
- Test: `tests/shared.test.mjs`（新增邏輯與邊界測試）

**Interfaces:**
- Consumes: `SITE_CONFIG`, `isProductionHost` from `./site-config.js`
- Produces:
  - `THEME_STORAGE_KEY = 'hakobo-keycheck-theme'`
  - `THEME_CYCLE = ['system', 'light', 'dark']`
  - `readStoredTheme(storage?: Pick<Storage, 'getItem'> | null): 'system' | 'light' | 'dark'`
  - `writeStoredTheme(theme: 'system' | 'light' | 'dark', storage?: Pick<Storage, 'setItem' | 'removeItem'> | null): void`
  - `nextTheme(current: 'system' | 'light' | 'dark'): 'system' | 'light' | 'dark'`
  - `applyTheme(theme: 'system' | 'light' | 'dark', root?: HTMLElement): void`
  - `shouldBlockImageEvent(target: { tagName?: string, closest?: (sel: string) => unknown } | null): boolean`
  - `initSharedShell(): void`（瀏覽器端掛載主題鈕點擊＋`blur()`、圖片軟防護、非正式站略過 GA4、頁尾動態年份）

- [ ] **Step 1: 新增 `shared.js` 單元測試至 `tests/shared.test.mjs`（涵蓋 Review Focus #1 與 #2）**

涵蓋斷言：
1. `readStoredTheme`：有效值回傳 `'light' | 'dark'`；無效值、空值或 `getItem` 拋出 `SecurityError` 時一律安全回傳 `'system'`。
2. `writeStoredTheme`：傳入 `'system'` 呼叫 `removeItem`；`setItem`/`removeItem` 拋出 `SecurityError` 時靜默吞掉不崩潰。
3. `nextTheme`：`system` → `light` → `dark` → `system` 循環。
4. `shouldBlockImageEvent`：目標為 `<img>` 且不在 `#event-log-body` 內時回傳 `true`；目標為 `<code>`、`<td>`、`<button>`、`<svg>` 或 `null` 時一律回傳 `false`。

- [ ] **Step 2: 執行測試確認失敗**

Run: `node --test tests/shared.test.mjs`
Expected: FAIL（`ERR_MODULE_NOT_FOUND: Cannot find module '.../shared.js'`）。

- [ ] **Step 3: 實作 `shared.js`（含 `@canary` 標頭）**

重要實作細節：
- 所有純函式可在 Node.js 直接 import 測試，**僅在 `typeof document !== 'undefined'` 時呼叫 `initSharedShell()`**，不污染 Node 執行環境。
- 主題切換鈕點擊後必須立即呼叫 `button.blur()`，避免後續測試 `Space` 鍵誤切主題。
- `initImageGuard()` 僅監聽 `contextmenu` 與 `dragstart`，呼叫 `shouldBlockImageEvent(e.target)` 為 `true` 時才 `e.preventDefault()`。
- `initOptionalAnalytics()` 僅當 `isProductionHost(location.hostname)` 為 `true` 且 `SITE_CONFIG.gaMeasurementId` 非空字串時才動態插入 GA4 `<script>`。

- [ ] **Step 4: 執行測試確認通過**

Run: `node --test tests/shared.test.mjs`
Expected: PASS。

- [ ] **Step 5: Commit**

```bash
git add shared.js tests/shared.test.mjs
git commit -m "feat: add shared theme toggle, image guard, and env helpers"
```

---

### Task 4: 抽出 `shared.css` 並統一雙頁設計 Token、導覽列與 `SiteFooter`

**Files:**
- Create: `shared.css`
- Modify: `styles.css`
- Modify: `guide.css`
- Modify: `index.html`
- Modify: `guide.html`
- Test: `tests/shared.test.mjs`（新增雙頁結構與 ID 相容契約測試）

**Interfaces:**
- Consumes: `shared.js`, `assets/icon.svg`, `assets/favicon-32x32.png`, `assets/apple-touch-icon.png`, `assets/favicon.ico`, `assets/og-image.png`, `site.webmanifest`
- Produces: 雙頁一致的 `.topbar`（鍵帽徽章 + 站名 + 雙頁頁籤導覽 `.page-tabs` + 主題切換鈕 `#theme-toggle`）與 `.site-footer`（`hakobo` 箱子工房署名、姊妹站 `fincert.hakobo.dev` 連結、`studio@hakobo.dev`、Apache 2.0 連結）

- [ ] **Step 1: 新增 HTML 與 CSS 整合契約測試至 `tests/shared.test.mjs`**

斷言：
1. `index.html` 與 `guide.html` 都必須包含：
   - `@canary: keycheck-keyboard-tester-xx8897-patent-protected`
   - 防 FOUC 內聯 `<script>` 位於第一個 `<link rel="stylesheet">` **之前**
   - `<link rel="icon" type="image/svg+xml" href="./assets/icon.svg">`、`favicon-32x32.png`、`apple-touch-icon.png`、`site.webmanifest`
   - `<meta property="og:image"`、`<meta property="og:url"`、`<link rel="canonical"`
   - `#theme-toggle` 按鈕、`.page-tabs`（含 `aria-current="page"` 標示當前頁）、`.site-footer`（含 `hakobo` 與 `studio@hakobo.dev`）
   - `shared.css` 與 `shared.js`
2. 保留 `app.js` 依賴的關鍵 DOM ID（`layout-select`、`prevent-default-toggle`、`sound-toggle`、`reset-btn`、`tested-count`、`total-count`、`tested-progress`、`active-kro`、`max-kro`、`chatter-card`、`chatter-count`、`chatter-status`、`last-key-label`、`last-key-code`、`keyboard-container`、`chatter-badge`、`chatter-list`、`clear-log-btn`、`event-log-body`）。
3. 保留 `guide.js` 依賴的關鍵 DOM ID（`active-summary-pill`、`layout-tablist`、`theme-tablist`、`kb-svg`、`kb-svg-title`、`f-row-callout`、`f-row-callout-text`、`spec-grid`、`compare-table-body`、`lightbox-dialog`、`lightbox-title`、`lightbox-close`、`lightbox-img`、`lightbox-caption`）。

- [ ] **Step 2: 執行測試確認失敗**

Run: `node --test tests/shared.test.mjs`
Expected: FAIL（`index.html` 尚未引入 `shared.css` / `#theme-toggle` / `.site-footer`）。

- [ ] **Step 3: 建立 `shared.css`（含 `@canary` 標頭）**

設計重點：
- 整合並統一兩頁原本重複的 `:root` 語意 Token（`--bg-page`、`--bg-surface`、`--bg-elevated`、`--border`、`--text-main`、`--text-muted`、`--accent`、`--accent-soft`、`--success`、`--warn*`、`--danger`、`--key-*`、`--scrollbar-*`），保留 `@media (prefers-color-scheme: dark)` 與 `@supports (color: light-dark(...))` 雙軌相容。
- 加入 `html[data-theme="light"]` 與 `html[data-theme="dark"]` 覆寫（同時設定 `color-scheme: light` / `dark`），讓手動切換立即覆蓋系統預設。
- 加入高對比 `::selection` 反白樣式（與主色呼應不衝突）。
- 統一 `.topbar`、`.brand-badge`（改放精巧 SVG 鍵帽標誌）、`.page-tabs`（頁籤式雙頁切換：`診斷測試台` / `配列與外觀圖鑑`）、`.theme-toggle`（單顆循環鈕：跟隨系統／淺色／深色）與 `.site-footer`。
- 手機版 `@media (max-width: 640px)`：確保 `.topbar` 垂直堆疊整齊、`.page-tabs` 滿寬等分、不產生水平溢出。
- 保留 `forced-colors: active` 與 `prefers-reduced-motion: reduce` 無障礙支援。

- [ ] **Step 4: 精簡 `styles.css` 與 `guide.css`，移除已搬移至 `shared.css` 的重複 `:root` 與 `.topbar` 規則**

只保留各頁專屬元件（測試台鍵盤與日誌 vs 圖鑑模擬器與燈箱），確保視覺與 `app.js` / `guide.js` class 名稱零破壞。

- [ ] **Step 5: 更新 `index.html` 與 `guide.html`**

- `<head>` 最前方放入極短防 FOUC 內聯腳本（同步讀取 `localStorage.getItem('hakobo-keycheck-theme')` 並以 `try/catch` 包住防 `SecurityError`）。
- 補齊 Favicon 全家桶、`site.webmanifest`、Canonical、Open Graph / Twitter Card Metadata。
- 將原本不對稱的「跳頁按鈕」升級為統一 `.page-tabs`（`./index.html` 與 `./guide.html`，當前頁標記 `aria-current="page"`）。
- 加入統一 `.site-footer`（`hakobo（箱子工房）`、`fincert.hakobo.dev` 姊妹站、`mailto:studio@hakobo.dev`、GitHub 原始碼與 Apache 2.0 授權）。
- `index.html` 頁首右側保持單一清爽控制工具列（配置選單＋防干擾＋音效＋重置），不再把導覽混在測試工具列裡。

- [ ] **Step 6: 執行語法檢查與測試確認通過**

Run: `npm run check; npm test`
Expected: `npm run check` 無錯誤、`npm test` 全數 PASS。

- [ ] **Step 7: Commit**

```bash
git add shared.css styles.css guide.css index.html guide.html tests/shared.test.mjs
git commit -m "feat: unify shared design tokens, nav shell, and hakobo footer"
```

---

### Task 5: 補齊 SEO 檔案、`vercel.json` 環境隔離與安全標頭，並更新 `README.md`

**Files:**
- Create: `robots.txt`
- Create: `sitemap.xml`
- Create: `vercel.json`
- Modify: `README.md`
- Test: `tests/shared.test.mjs`（新增 SEO 與 `vercel.json` 契約測試）

**Interfaces:**
- Consumes: `SITE_CONFIG`（正式網域與品牌資訊）
- Produces: 可直接部署至 Vercel 的安全與 SEO 設定（含非正式網域 `X-Robots-Tag: noindex, nofollow, noarchive`）

- [ ] **Step 1: 新增 SEO 與 `vercel.json` 契約測試至 `tests/shared.test.mjs`**

斷言：
1. `robots.txt` 含 `Sitemap: https://<prodHost>/sitemap.xml` 且封鎖 `GPTBot`、`ClaudeBot`、`CCBot`、`Bytespider`。
2. `sitemap.xml` 包含 `${SITE_CONFIG.prodOrigin}/` 與 `${SITE_CONFIG.prodOrigin}/guide.html`。
3. `vercel.json` 為合法 JSON，含對非正式 Host 加上 `X-Robots-Tag: noindex, nofollow, noarchive` 的 header 規則，以及 `X-Content-Type-Options: nosniff`、`Referrer-Policy: strict-origin-when-cross-origin`。

- [ ] **Step 2: 執行測試確認失敗**

Run: `node --test tests/shared.test.mjs`
Expected: FAIL（`ENOENT` 找不到 `robots.txt` / `sitemap.xml` / `vercel.json`）。

- [ ] **Step 3: 建立 `robots.txt`、`sitemap.xml` 與 `vercel.json`**

注意 `vercel.json` 的 `has` host 負向條件（例如透過 `X-Robots-Tag` 針對 `dev-*.hakobo.dev` 與 `*.vercel.app` 標記 `noindex, nofollow, noarchive`），避免預覽站與預設 Vercel 網址被搜尋引擎收錄。

- [ ] **Step 4: 更新 `README.md`**

更新內容：
- 標註「**`hakobo`（箱子工房）**」系列作品與姊妹站 `fincert.hakobo.dev`
- 更新正式／預覽網域與 Favicon 預覽圖
- 補上 `npm run check`、`npm test` 與 `main` / `dev` 分支流程說明
- 保留 Apache 2.0 授權與 `NOTICE` 聲明

- [ ] **Step 5: 執行語法檢查與測試確認通過**

Run: `npm run check; npm test`
Expected: 全數 PASS。

- [ ] **Step 6: Commit**

```bash
git add robots.txt sitemap.xml vercel.json README.md tests/shared.test.mjs
git commit -m "chore: add SEO files, vercel headers, and update README for hakobo"
```

---

### Task 6: 實機雙視窗／雙主題驗收與雲端網域部署（`main` × `dev`）

**Files:**
- Verify only（不改功能程式碼，除非截圖驗收抓到跑版）

**Interfaces:**
- Consumes: Task 1～5 完成之完整靜態站 + Vercel / Cloudflare 既有託管資源
- Produces: 雙模式截圖驗收報告、建立 `dev` 分支、Vercel & Cloudflare 網域綁定、`v1.2.0` 里程碑交付與母倉庫指針檢查

- [ ] **Step 1: 啟動本地靜態伺服器並執行 CDP 實機視覺驗收**

啟動 `python -m http.server 8765`（或委派 `visual-verifier` / `chrome-cdp-screenshot` 技能），檢查以下 **8 種畫面狀態** 無水平溢出、無破版、無 console error、Favicon 與字體清晰：
- `index.html`：`1440×900`（淺色／深色）、`390×844`（淺色／深色）
- `guide.html`：`1440×900`（淺色／深色）、`390×844`（淺色／深色）
- 互動測試：點擊 `#theme-toggle` 切換主題後立刻按 `Space`，確認**只觸發空白鍵測試而不切換主題**；右鍵點實景圖被擋、右鍵點 `#event-log-body` 正常。

- [ ] **Step 2: 驗證完成後關閉臨時伺服器，若無修正則建立並推送 `dev` 預覽分支**

```bash
git push origin main
git checkout -b dev
git push -u origin dev
git checkout main
```

- [ ] **Step 3: （需使用者確認後執行）綁定 Vercel 專案與 Cloudflare DNS**

1. **Vercel**（透過 `vercel-plugin_vercel` MCP 或控制台）：
   - 確認對應 `keycheck-keyboard-tester` 專案已設定 `main` 為 Production Branch。
   - 新增正式網域 `<subname>.hakobo.dev`（Production）與預覽網域 `dev-<subname>.hakobo.dev`（綁定 `dev` 分支）。
2. **Cloudflare DNS**（透過 `cloudflare_cloudflare` MCP 或控制台）：
   - 新增 `<subname>` CNAME → Vercel 指定的目標值（建議先設 DNS-only / Gray Cloud 讓 Vercel 自動簽發 HTTPS 憑證）。
   - 新增 `dev-<subname>` CNAME → Vercel 指定的目標值。
3. **線上驗證**：
   - `https://<subname>.hakobo.dev/` 與 `/guide.html` 皆回傳 HTTP 200、SSL 有效、Favicon 正常顯示、無 `X-Robots-Tag: noindex`。
   - `https://dev-<subname>.hakobo.dev/` 回傳 HTTP 200 且標頭含 `X-Robots-Tag: noindex, nofollow, noarchive`。

- [ ] **Step 4: 確認母倉庫 Submodule 指針與里程碑 Tag**

```bash
git -C "D:\codespace\projects" status --short "keyboard測試"
```
詢問使用者是否補打 `v1.2.0` Tag，並依母倉庫規則精準同步子模組指針（嚴禁 `git add .`）。

---

## Self-Review Checklist

- [x] **需求覆蓋**：學習 `docs/project-archive/`（零依賴維持、`hakobo` 品牌、雙層色相紀律、防 FOUC + `light-dark()`、`GlobalImageGuard`、`robots.txt` AI 封鎖、`main`×`dev` 分流、`studio@hakobo.dev`）｜網頁整合（共用 `shared.css` / `shared.js` / `site-config.js` / 雙頁 `page-tabs` / `site-footer`）｜命名提案（方案 A～D）｜網域（Cloudflare DNS + Vercel）｜Favicon（`/gw` 概念圖 + `icon.svg` + 點陣備援）。
- [x] **步驟明確性**：每個 Task 皆有明確檔案、簽章、測試斷言、指令與 Commit 訊息；沒有「TBD」或「視情況處理」。
- [x] **介面一致性**：`SITE_CONFIG`、`isProductionHost`、`THEME_STORAGE_KEY`、`readStoredTheme`、`writeStoredTheme`、`nextTheme`、`applyTheme`、`shouldBlockImageEvent`、`initSharedShell` 跨 Task 名稱完全一致。
- [x] **Review Focus 對應**：5 條風險（主題鈕搶焦點 & `SecurityError`、圖片防護誤傷日誌複製、相對/絕對路徑一致性、預覽站防收錄 & 防 FOUC、`390px` 導覽擠壓）皆已寫進對應 Task 測試與驗收步驟。
- [x] **篇幅比例**：聚焦架構與決策，不貼冗長實作逐字稿。
