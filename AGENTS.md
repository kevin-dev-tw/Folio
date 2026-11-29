# Folio（Chrome MV3 newtab 擴充功能）

日系編輯感新分頁：襯線時鐘＋搜尋、常用網站捷徑（拖曳排序、topSites 自動帶入）、待辦、自訂背景圖。品牌名 Folio。

## 指令

- `npm run dev` — Vite dev server（chrome API 自動 fallback localStorage，可當一般網頁預覽）
- `npm run build` — `tsc -b && vite build`，輸出 `dist/`
- `npm run lint` — oxlint
- `npm run icons` — 由 `public/icons/icon.svg` 產出 PNG 圖示（需 devDep `sharp`）

## 載入擴充功能

1. `npm run build`
2. `chrome://extensions` → 開啟「開發人員模式」→「載入未封裝項目」→ 選 `dist/`
3. 開新分頁即生效

## 架構

- `public/manifest.json` — MV3，`chrome_url_overrides.newtab`；permissions：`storage`、`favicon`、`topSites`
- `src/lib/storage.ts` — `chrome.storage.sync` ↔ `localStorage` 雙模（`useStoredState`），設定讀出時與 `defaultSettings` 合併做向後相容
- `src/lib/favicon.ts` — Chrome `_favicon` API，fallback 網域首字方塊
- `src/lib/topSites.ts` — 首次開啟且捷徑仍是預設值時，自動帶入最常造訪網站
- `src/lib/sekki.ts` — 日期/曜日格式化（節気功能已移除）
- `src/styles/` — `tokens.css`（紙墨朱 token＋暗色）、`base.css`、`app.css`；和紙噪點紋理在 `body::before`
- 模態框為自製 React portal `Modal`（非原生 dialog）；下拉為 `CustomSelect`；拖曳用 `@dnd-kit`
- 背景圖：設定 `bg`（paper/image）＋ `bgUrl`，套用於 `body` 背景（veil 漸層罩色）

## Privacy page（Vercel 首頁）

`landing/` 為獨立靜態頁（Hallmark·Specimen 主題），現僅存 `privacy.html`＋`site.css`/`tokens.css`/`base.css`。`vercel.json`：`outputDirectory: landing`、`/` rewrite 到 `/privacy.html`，所以 Vercel 首頁即隱私頁；聯絡信箱 tyouxipindao@gmail.com。

## 驗證

提交前跑 `npm run lint` 和 `npm run build`；UI 改動後用 impeccable `shot` 截圖、`detect` 檢測；landing 用 `node ~/.agents/skills/hallmark/scripts/sloplint.mjs <files> --genre editorial --render` 檢查。
