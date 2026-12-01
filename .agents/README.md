# 專案 Agent 與全域技能使用簡介

本專案為純前端零依賴的鍵盤診斷測試台（`KeyCheck`），供使用者於清潔鍵盤或疑難排解時即時檢測按鍵觸發、連擊 (Chatter) 與多鍵無衝 (NKRO)。

## 全域技能庫資訊

- **全域技能庫路徑**：`C:\Users\xx8897\.gemini\config\skills\`（通用鏡像：`C:\Users\xx8897\.agents\skills\`）
- **技能總覽索引**：`D:\codespace\projects\README.md`

## 技能觸發層級說明

1. **AI 自動判斷啟用**：一般領域技能（如 `modern-web-guidance`、`test-driven-development`、`verification-before-completion`）會由 AI 依任務性質自動載入。
2. **須主動點名才啟動 (`disable-model-invocation: true`)**：帶有安全鎖或高耗能的技能（例如 `typescript-best-practices` 預設帶鎖），須由開發者主動點名或寫入 `.agents/rules/*.md` 才會啟用並連鎖載入。

## 實戰常用快捷指令速查表

| 指令 / 關鍵字 | 用途 |
| :--- | :--- |
| `/setup-pstack` | 設定各角色預設模型與推理預算 |
| `/office-hours` | 技術諮詢與設計探討 |
| `/architect` | 啟動架構總指揮進行全局設計 |
| `/arena` | 多 Agent 方案競技場對決 |
| `/poteto-mode` | 精簡高效率輸出模式 |
| `interrogate` / `blast-radius` | 深度盤問需求 / 影響半徑掃描 |
| `/statechart` / `/polish` | 狀態機設計 / 介面細節打磨 |
| `/bro` / `/ketchup` / `/correct` | 白話重述 / 進度總結 / 修正記錄 |

## 本專案規則擴充說明

- 若需為本專案新增專屬強制規則，請建立於 `.agents/rules/*.md` 或根目錄 `AGENTS.md`。
- 本目錄不應放入整套全域技能清單，以保持精簡並避免規則預算膨脹。
