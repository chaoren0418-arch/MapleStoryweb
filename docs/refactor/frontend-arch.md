# 前端架構參考（台版 v113 瀏覽器版重構）

> 本文件是「台版 MapleStory v113 瀏覽器版」**全新前端**的架構參考（reference-grade）。
> 定案前提：引擎 **PixiJS v8**（世界層沿用原始 v113 美術）、**UI 以 DOM/CSS 自繪繁中**（不使用原始 `UI.wz` 美術）、相機響應式 + UI 解析度無關、資產按需串流 + 瀏覽器快取、乾淨殼（無 GM 外殼 / 品牌 / GA）。
>
> 證據原則：凡「現有 openms」相關敘述一律附實際檔案與行號；PixiJS API 標明版本；不確定者標「**待查**」，不臆造。
> 本文涵蓋的既有程式位於工作目錄 `D:\楓之谷web\openms\client\src\`，可讀可引用但重構**不直接沿用檔案**，而是沿用其**設計原語與結論**。

---

## 目錄

1. [現有 openms 前端架構摘要](#1-現有-openms-前端架構摘要)
2. [目標架構總覽](#2-目標架構總覽)
3. [相機 / 解析度策略（重點）](#3-相機--解析度策略重點)
4. [DOM/CSS UI 設計系統](#4-domcss-ui-設計系統)
5. [資產載入器 + 快取](#5-資產載入器--快取)
6. [專案結構 + Vite/PWA 建置](#6-專案結構--vitepwa-建置)
7. [待深入](#7-待深入)
8. [附錄：引用檔案索引](#附錄引用檔案索引)

---

## 1. 現有 openms 前端架構摘要

openms（v83 參考實作）的前端**不是單一 canvas**，而是一套成熟的混合架構。重構要「丟掉實作、保留結論」：下列原語與決策值得原樣借鏡，GM/品牌外殼則整個移除。

### 1.1 三層渲染模型（值得沿用的核心結論）

| 層 | 現有實作 | 技術 | 重構沿用度 |
|---|---|---|---|
| 世界層（場景 / 角色 / 怪 / 掉落 / 背景） | PixiJS v8 stage，WebGL2 | GPU 繪製 | **沿用引擎選型** |
| UI 繪圖層 | 每視窗一塊 `<canvas>`，Canvas2D 把 WZ atlas 點陣圖畫上去 | Canvas2D 光柵 | **丟棄**（改 DOM/CSS） |
| UI 互動 / 文字層 | 真正的 DOM：`<section>` 面板 + `<button>` / `<div>` 文字 + i18n | DOM | **沿用並擴大為唯一 UI 層** |

- 引擎版本確定為 **PixiJS `8.17.1`**（[`client/package.json`](../../client/package.json)），WebGL2 偏好、關閉抗鋸齒、`preserveDrawingBuffer`，見 [`client/src/rendering/browser-surface.js:68`](../../client/src/rendering/browser-surface.js)。
- UI 面板原語 `UISurface`：每個視窗同時擁有一個絕對定位 `<section class="maple-ui-panel">` DOM 與一棵 PixiJS `Container`，後者經 `UIRasterPlane` 光柵到該 DOM 的 `<canvas>`（[`client/src/ui/ui-surface.js:11`](../../client/src/ui/ui-surface.js)）。
- `UIRasterPlane`「借用」已解碼的 atlas 點陣圖，用 **Canvas2D** 畫進 per-window canvas，且 `image-rendering:pixelated`（[`client/src/ui/ui-raster-plane.js:11`](../../client/src/ui/ui-raster-plane.js)）。**這正是「舊 UI 圖在高解析放大糊」的根因之一**：UI 美術是固定像素的 WZ 點陣圖，放大就是放大點陣。

### 1.2 i18n 已近乎全繁中（直接搬觀念，字典重做）

- 字典在 [`client/src/online/i18n.js`](../../client/src/online/i18n.js)：道具/技能提示、對話框、道具欄、任務、按鍵、社交/公會/好友/組隊、能力、倉庫、商店、稱號、系統設定、怪物圖鑑、交易、人物檢視、聊天、登入、載入等，**幾乎每個介面都已有繁中**，並含 `caption` 區塊（視窗標題、選單項、HUD 鈕）。DOM 文字與 `aria-label` 皆已繁中；殘留英文只在「燒進 WZ 點陣圖的像素」。
- 既有可行性評估結論見 [`docs/dom-ui-feasibility.md`](../dom-ui-feasibility.md)：openms UI「本來就是 DOM 面板 + 逐元素光柵 + 完整繁中 i18n」。**重構把『WZ 圖光柵層』整個拔掉，只留 DOM + 文字，就自動解決 UI 糊 + 繁中兩件事。**

### 1.3 相機與縮放已經是「可變視口」概念（關鍵！）

這點最常被誤解。**現有 openms 的場景相機並沒有被硬訂死在 800×600。** 證據：

- 相機函式 `followCamera(camera, target, physics, viewport)` 吃一個 `viewport.width/height`，並以 `followAxis` 用半視口邏輯一般化到任意尺寸；註解明言「At 800×600 uses original VR/half-screen rules; all other sizes generalize half-viewport」（[`client/src/rendering/camera.js:112`](../../client/src/rendering/camera.js)）。
- 繪圖表面會把 canvas resize 到**整個視口**（上限 2560×1440），且 DPR-aware（[`client/src/rendering/browser-surface.js:91`](../../client/src/rendering/browser-surface.js)）。
- 世界用整段縮放 `app.stage.scale.set(zoom)`，並把相機餵「縮小後的邏輯視口」`screen / zoom`（[`client/src/online/main.js:487`](../../client/src/online/main.js)）。

真正「訂死」的地方見 [§3.1](#31-痛點實際成因現有訂死到底在哪)，摘要：是 **UI 根縮放被 `min(1, …)` 封頂**、`WORLD_ZOOM` 是寫死常數、以及 UI 美術為點陣——**不是**場景相機固定 800×600。

### 1.4 必須整個丟掉的東西（殼）

- **GM / 開發外殼**：[`client/index.html`](../../client/index.html) 內含 `#gm-console`、`#console-access`（Development inspection、World/Character/Diagnostics/Agent/Settings 分頁、Spawn monster、Camera 控制等），以及 `client/src/development/*`、`client/src/ui/ui-inspection.js` 等。重構殼**不得保留**。
- **第三方品牌 / 外連**：`index.html` 的 `#project-bar`（X / Github / 文件 / 回報問題連結、tensorfish 字樣）、`#project-about`（「OpenMS … v83」字樣）。
- **Google Analytics**：`index.html:10-23` 的 `gtag.js`（`G-TDW1MB14H6`）。整段移除。
- **v83 專屬資產管線產物**：catalog / buildId / overlay 等 v83 在地化遷移機制（見 MEMORY）不隨前端重構帶入新 repo；新前端吃 v113 原生資料。

### 1.5 值得借鏡的其他原語

- **固定步長模擬 + RAF 繪製分離**：`advance()`（固定步長、`document.hidden` 時跳過）與 `draw()`（RAF，夾住 elapsed ≤ 100ms）分離，見 [`client/src/online/main.js:434`](../../client/src/online/main.js)。重構沿用。
- **按需串流 + Cache Storage**：`ResourceCache` 開 `caches.open("maple-content-v2")` + `CacheIndex`（[`client/src/rendering/resource-cache.js:10`](../../client/src/rendering/resource-cache.js)）；串流目錄/場景在 `client/src/rendering/stream-*.js`、`client/src/online/region-*.js`。觀念沿用（見 [§5](#5-資產載入器--快取)）。
- **指標 / 拖曳座標換算**：`game-ui.js` 的 `screenScaleX/Y` 把 DOM 事件座標除回邏輯座標（[`client/src/ui/game-ui.js:1843`](../../client/src/ui/game-ui.js)、`:2367`）。重構若 UI 與世界座標分離（見 §2），此換算可大幅簡化。

---

## 2. 目標架構總覽

重構採**雙層、座標解耦**：世界層（PixiJS canvas）與 UI 層（DOM/CSS）各自鋪滿視口、各自處理解析度，彼此只透過少量「投影 API」溝通。

```
┌──────────────────────────── 瀏覽器視口（100vw × 100vh）─────────────────────────┐
│  UI 層（DOM/CSS, z-index 高）  ← 解析度無關、繁中原生、rem/px 排版、9-slice 視窗  │
│    HUD · 背包 · 技能 · 任務 · 商店 · 聊天 · 小地圖 · 對話框 …                      │
│    以「世界→螢幕投影 API」定位世界錨定元素（名牌、血條、傷害數字、NPC 氣泡）       │
│  ───────────────────────────────────────────────────────────────────────────  │
│  世界層（PixiJS v8 canvas, z-index 低）← 原始 v113 美術、GPU、相機/縮放           │
│    背景 · 地圖物件 · 角色 · 怪物 · 掉落 · 技能特效                                 │
└────────────────────────────────────────────────────────────────────────────────┘
          │                                   │
          └── net（封包層，可完全自訂）────────┘
```

### 2.1 各層職責

| 層 | 職責 | 不負責 |
|---|---|---|
| **world（PixiJS v8）** | 原始美術渲染、相機跟隨、縮放/DPR、動畫時鐘、culling、世界座標 ↔ 螢幕座標投影 | 任何文字排版、視窗 chrome、按鈕 |
| **ui（DOM/CSS）** | 所有視窗 / HUD / 文字 / 按鈕 / 輸入框、繁中、主題化、響應式排版、無障礙 | GPU 繪製、相機 |
| **net** | 封包編解碼、連線、重連、預測/和解。前端完整重構 → **整套封包可自訂**（見 [§6.1](#61-net-層)） | 畫面 |
| **input** | 鍵盤/指標/觸控 → 語意動作；分派給 world（移動/攻擊）或 ui（焦點視窗） | — |
| **assets** | 解碼 v113 資源、PixiJS Assets 整合、串流、快取 | — |
| **audio / i18n** | 原生音訊；繁中字典（UI 全繁中、對話來源序見 MEMORY） | — |

### 2.2 座標系統（解耦的關鍵）

- **世界座標（world pixels）**：v113 原生座標，angel 相機/物理/封包共用。只有 world 層認得。
- **邏輯視口（logical viewport）**：世界層目前「看得到」的世界像素矩形 = `canvasCSSsize / worldZoom`。相機用它算跟隨邊界。
- **CSS 像素**：UI 層唯一座標系，瀏覽器版面像素（與 DPR、worldZoom 無關）。
- **投影 API**：world 層提供 `worldToScreen(worldX, worldY) → {cssX, cssY}`（反含相機位移 + worldZoom + canvas 偏移）。UI 層的「世界錨定元素」（名牌、血條、傷害數字、NPC 浮動氣泡）每幀用它定位 DOM/overlay。

> 這樣 UI 完全不需要知道 `worldZoom`、DPR 或相機；world 完全不需要知道 UI 排版。這是相對現有 `game-ui.js` 把 `screenScaleX/Y` 串進拖曳的最大簡化。

---

## 3. 相機 / 解析度策略（重點）

### 3.1 痛點實際成因（現有「訂死」到底在哪）

重構前先釐清，避免解錯題。現有 openms 的三個「解析度相關」事實：

1. **場景相機：不是訂死 800×600。** `followCamera` 已一般化到任意 `viewport`，`browser-surface` 已 resize 到整個視口（上限 2560×1440）。見 [`camera.js:112`](../../client/src/rendering/camera.js)、[`browser-surface.js:91`](../../client/src/rendering/browser-surface.js)。
   → 若使用者體感「大螢幕只看到小視窗」，實際是下面兩項造成，而非相機矩形被鎖。

2. **世界縮放是寫死常數 `WORLD_ZOOM = 2`**（[`browser-surface.js:19`](../../client/src/rendering/browser-surface.js)），且被 `viewportZoom()` 用最小邏輯視口 `800×540` 往下夾（`:23`、`:28`）。語意：世界最多放大到 2×；視口若不夠大、或低於 800×540 會退回 1×。
   → 後果：在 1366×768 之類視窗，`min(w/800, h/540)=min(1.7, 1.42)=1.42`，世界只放大到 1.42×；而在超大螢幕，世界固定 2× 後「看到更多地圖」（通常是好事），**但下一項讓 UI 顯小**，整體像「小視窗」。這個常數（而非相機）就是最該改的「訂死」。

3. **UI 根縮放被 `min(1, …)` 封頂**：`this.scale = Math.min(1, width / 800, height / 600)`（[`game-ui.js:1755`](../../client/src/ui/game-ui.js)）。
   → 視窗小於 800×600 時 UI 等比縮小（可用），但**大於時封頂 1×——HUD/視窗永遠不放大**。4K 螢幕世界 2× 放大、UI 卻停在原生尺寸 → UI 看起來極小。**這才是「大螢幕看起來怪」的主凶之一。**

4. **UI 美術是點陣（Canvas2D 光柵 WZ 圖，`image-rendering:pixelated`）**：放大就糊/鋸齒。重構改 DOM/CSS + 向量/字型後此問題消失（見 §4）。

> **結論**：重構要解的不是「把相機從 800×600 解開」（已解開），而是：(a) 讓世界 zoom 可設定且響應式，(b) 讓 UI 可**超過 1× 放大**且解析度無關，(c) UI 改向量 / 字型去除點陣糊。

### 3.2 世界層相機 / 解析度策略

**畫布鋪滿 + DPR-aware（沿用現有做法，參數化）**

- 畫布 CSS 尺寸 = 視口（`100%`，父層 flex 鋪滿，`overflow:hidden`），resize 監聽用 `ResizeObserver`（優於 `window.resize`，容器變動也觸發）。
- PixiJS `Application.init({ resolution, autoDensity: true })` + `renderer.resize(cssW, cssH, resolution)`。`autoDensity` 讓 canvas 的 CSS 尺寸維持邏輯尺寸、backing store = `resolution × css`。沿用 [`browser-surface.js`](../../client/src/rendering/browser-surface.js) 的 `displayDensity()`：對分數 DPR（125/150/175%）用 `ceil` 超取樣，避免「移動時橫線閃爍 / 像素列忽粗忽細」（該檔 44–54 行有完整推導，重構務必保留此結論）。

**兩種縮放模型（二選一，建議先做 A、保留切換到 B）**

- **模型 A — 浮動邏輯解析度（建議 Phase 1）**：世界 zoom 為連續浮點，`worldZoom = clamp(baseZoom × userZoom, zMin, zMax)`。優點：任意視窗都鋪滿、可自由調整「看多遠」；缺點：非整數倍 → 像素藝術會被雙線性/壓縮微糊。對角色扮演場景觀感可接受。
  - `baseZoom` 可依視口推一個合理預設（例如讓邏輯視口高 ≈ 原生 600 的某倍數），使用者再用設定 1.0–3.0 微調。
- **模型 B — 整數 zoom（像素完美，保留為選項）**：`worldZoom ∈ {1, 2, 3, …}`，canvas backing 是邏輯平面的整數倍，nearest-neighbour，像素刀銳。缺點：跳變、邊緣可能留黑邊（需背景填色或輕微 overscan）。適合「像素完美」偏好者。
  - 現有 `WORLD_ZOOM=2` + 整數 backing 其實就是模型 B 的雛形；重構把常數換成**設定值 + 響應式上限**即可。

**相機跟隨（沿用 `camera.js` 結論）**

- 保留 Shape2D 阻尼濾波（deadband 28px、`(0,-50)` 錨點）與 VR 邊界夾取 `followAxis`，一般化半視口——這些是**原版手感**，照搬。相機吃「邏輯視口」= `canvasCSS / worldZoom`，zoom 改變即時反映跟隨範圍。

**resize 行為**

- `ResizeObserver` → 1) `renderer.resize(cssW, cssH, density)`；2) 重算 `worldZoom`；3) `stage.scale.set(worldZoom)`；4) 更新相機邏輯視口；5) 廣播 `worldToScreen` 失效，UI 重貼世界錨定元素。節流到每幀一次（旗標 + RAF），勿每個 resize 事件同步重繪。

### 3.3 UI 層解析度策略（解析度無關）

- **UI 不隨 world zoom 縮放**，也**不被 `min(1,…)` 封頂**。UI 以 CSS 像素排版，用設計 tokens（`--ui-scale`、`rem`）讓使用者自選 UI 大小（0.75×–2×），在 4K 可**放大**而非縮小。
- 解析度無關來源：
  - 視窗框用 **9-slice**（CSS `border-image` 或 PixiJS `NineSliceSprite`，見 §4.1）→ 任意尺寸不糊。
  - 文字用 **MSDF / bitmap 字型**或系統 CJK 字型（DOM）→ 任意大小清晰。
  - 圖示用 SVG 或 `@2x`/`@3x` 點陣，依 DPR 選圖。
- UI 覆在 world canvas 之上（獨立 DOM 樹，`z-index` 高），不經 PixiJS。世界錨定的少量元素用 `worldToScreen` 投影定位。

---

## 4. DOM/CSS UI 設計系統

目標：UI **完全不用 `UI.wz` 美術**，以 DOM/CSS 自繪、繁中原生、解析度無關、可主題化。沿用現有 i18n 觀念（[`i18n.js`](../../client/src/online/i18n.js)）與逐窗盤點（見 [`docs/ui-localization-inventory.md`](../ui-localization-inventory.md)），但重做視覺。

### 4.1 視窗框（9-slice）與基礎元件

- **9-slice 視窗框**：單張框圖切九宮，角不拉伸、邊單軸拉伸、中心平鋪或填色。兩種實作：
  - DOM：CSS `border-image: url(frame.png) <slice> fill / <width> / <outset> <repeat>`；標題列、關閉鈕、內容區是子 DOM。**建議主採此法**（純 CSS、無 GPU、響應式天然）。
  - PixiJS：`NineSliceSprite`（PixiJS v8；v7 名為 `NineSlicePlane`）——僅在少數需與世界同層的 overlay 用。
- **基礎元件**（自繪，無 WZ）：`Window`（可拖曳/置頂/關閉/記憶位置）、`Button`、`IconButton`、`Checkbox/Radio`、`Tabs`、`Scrollbar`（現有 [`ui-scrollbar.js`](../../client/src/ui/ui-scrollbar.js) 觀念）、`Tooltip`、`ContextMenu`、`ProgressBar`、`Slot`（格子）、`Grid`（道具格）、`TextInput`、`Dialog`。
- 可拖曳/記憶位置沿用 [`ui-window-positions.js`](../../client/src/ui/ui-window-positions.js) 的持久化觀念。

### 4.2 字型（任意大小清晰）

- **DOM 文字**：直接用 CSS，接 CJK woff2（現有 [`client/public/fonts`](../../client/public/fonts) + 複合 `@font-face`，見 MEMORY「繁中字型接入」）。這是最省力、最清晰的路徑，UI 既然走 DOM 就該用它。
- **世界層文字（名牌 / 傷害數字 / 聊天氣泡若要畫在 canvas 內）**：PixiJS **`BitmapText` + MSDF 字型**（`BitmapFont.install(...)` 產生或載入 `.fnt`/MSDF atlas），任意縮放不糊、GPU 友善。CJK 字數多 → 建議**動態 SDF**（PixiJS v8 的動態 bitmap font 可按需加字）或改用 DOM overlay 投影（見 §2.2），避免預烘上萬漢字。**（CJK MSDF 的最佳做法待查、需 PoC。）**

### 4.3 主題化

- CSS 自訂變數為單一真實來源：`--ui-scale`、色票（`--panel-bg`、`--panel-border`、`--text`、`--accent`…）、字級、圓角、間距。
- 支援至少「v113 風（擬原版配色）」一套；主題切換 = 換 CSS 變數組，不改結構。
- 深淺色 / 對比度為後續；先鎖一套還原台版觀感。

### 4.4 逐窗元件清單（繁中原生）

下列為 MMO 核心視窗（對照 [`client/src/ui/`](../../client/src/ui/) 既有實作與 [`docs/ui-localization-inventory.md`](../ui-localization-inventory.md)）。重構逐一以 DOM/CSS 重繪，文字取 i18n、來源依台版原字政策（MEMORY）。

| 類別 | 視窗 | 現有參考檔 | 重點 |
|---|---|---|---|
| HUD | 狀態列（HP/MP/EXP/等級/名稱）、快捷列、功能鈕列 | `ui-hud.js`、`ui-quickslots.js` | 常駐、響應式、`--ui-scale` |
| 角色 | 能力（Stat）、裝備、人物檢視、強化 | `ui-stat.js`、`ui-equipment.js`、`ui-userinfo.js`、`ui-enhancement.js` | 原本被 WZ 底圖燒字卡住；DOM 重繪即解 |
| 道具 | 背包（分頁 + 格子）、倉庫、商店、現金商店 | `inventory-model.js`、`ui-shop.js`、`ui-storage.js`、`ui-cash-shop.js` | Grid/Slot 元件、拖放、tooltip |
| 技能 | 技能視窗、技能書、巨集 | `ui-skill-books.js`、`ui-skill-macros.js` | 分頁 + 樹狀 |
| 任務 | 任務視窗、任務提示/鬧鐘、對話框 | `ui-quest-window.js`、`ui-quest-alarm.js`、`quest-ui.js`、`native-dialogue.js` | 對話框來源序見 MEMORY（台版 verbatim 優先） |
| 社交 | 聊天、好友/使用者清單、組隊、組隊搜尋、公會、家族、通訊 | `ui-chat.js`、`ui-user-list.js`、`ui-party-search.js`、`ui-social-guild.js`、`ui-family.js`、`ui-messenger.js` | 聊天是高頻 DOM，注意效能 |
| 交易 | 交易室、交易邀請、商城/拍賣 | `ui-trading-room.js`、`ui-trade-invitation.js`、`ui-market.js` | 安全確認流程 |
| 地圖 | 小地圖、世界地圖 | `ui-minimap.js`、`ui-worldmap.js` | 小地圖需 `worldToScreen` 反投影玩家點 |
| 系統 | 設定、按鍵設定、快捷設定 | `ui-settings.js`、`ui-keyconfig.js`、`ui-quickslot-config.js` | 台版 v113 post-BB 無 KeyConfig（見 MEMORY） |
| 資訊 | 怪物圖鑑、提示氣泡、系統通知、傷害數字 | `ui-monster-book.js`、`ui-tooltip.js`、`ui-gameplay-notices.js`、`ui-stat-damage.js` | 傷害數字 = 世界錨定（投影或 BitmapText） |
| 登入 | 登入 / 選角 / 建角 | `login.js`、`login-backdrop.js` | 現已 DOM + 繁中 + 縮放；重構拔掉 WZ 木牌圖、純 DOM/CSS |

> 逐窗驗收沿用現有「逐視窗驗證迴圈」工作模式（MEMORY），但基準改為「DOM/CSS 繁中原生」而非「WZ 圖替換」。

---

## 5. 資產載入器 + 快取

目標：首屏小、按需串流、瀏覽器持久快取、版本可汰換。直接借鏡兩套既有實證：openms 的 `ResourceCache` 與 RO 倖存者的 service worker。

### 5.1 PixiJS v8 Assets 整合

- 用 **`Assets`**（PixiJS v8 統一資產系統）：`Assets.init({ manifest })` 載入清單，`Assets.loadBundle(name)` 按 bundle 載入，`Assets.backgroundLoad(...)` 閒時預載，`Assets.unload(...)` 釋放。
- v113 資源（圖 / atlas / 動畫 / 音訊）先經自家解碼（沿用 [`client/src/assets/`](../../client/src/assets/) 的 WZ/PNG/canvas reader 觀念），產出 PixiJS 吃得下的 texture / `Spritesheet`（`spritesheet.parse()`）。atlas 打包策略沿用現有 [`stream-atlas.js`](../../client/src/rendering/stream-atlas.js)、[`visual-resources.js`](../../client/src/rendering/visual-resources.js) 的 refcount 共享擁有權。
- **按地圖/區域串流**：沿用 [`stream-scene.js`](../../client/src/rendering/stream-scene.js)、[`region-downloads.js`](../../client/src/online/region-downloads.js)、[`stream-deadline.js`](../../client/src/rendering/stream-deadline.js)（含截止時間/需求驅動）。

### 5.2 三層快取模型

1. **HTTP 快取**（CDN / `immutable` 內容定址檔名）：靜態 atlas 用 hash 檔名 + 長 `max-age, immutable`。
2. **Cache Storage（Service Worker）**：
   - **App Shell 快取**：HTML/JS/CSS/字型/圖示 precache（RO 倖存者 `sw.js` 的 `SHELL`/`FONTS` 作法——install 時 `addAll`，activate 清舊版，`skip-waiting` 由頁面在使用者接受新版時觸發；並對頁面回報下載進度）。
   - **資產快取（warm）**：RO 倖存者的「在廣場閒置時由頁面指示 SW 預取下一關地圖資產、可中斷（`warm`/`warm-stop`）、cache-first、`?v=<version>` 版本化」是極佳範本（[`D:\RO倖存者\...\sw.js`](file:///D:/RO倖存者/ro-survivors-github-page/ro-survivors-frontend-2026-12-02/sw.js)）。openms 側對應物是 `ResourceCache` 開 `caches.open("maple-content-v2")`（[`resource-cache.js:38`](../../client/src/rendering/resource-cache.js)）。重構合併兩者：**SW 擁有資產快取 + 配額管理，頁面只下指令**。
3. **IndexedDB 索引 / 大型二進位**：沿用 `CacheIndex`（[`cache-index.js`](../../client/src/rendering/cache-index.js)）記錄每筆資產的 size/版本/LRU，做配額回收（現有 `cache-policy.js` 有 byte limit / quota recovery 概念）。純 Cache Storage 無細緻淘汰，故需這層索引。

### 5.3 版本與汰換

- 每次發版產新的資產版本字串（RO 的 `ASSETS = 'ro-assets-<hash>'`）；SW activate 清非當前版本快取；頁面偵測到新 SW 時提示使用者「有新版本」再 `skip-waiting`（避免遊戲中途強制刷新）。
- 內容定址檔名（hash）可讓同名檔跨版本共存於 HTTP 快取，SW 只需管清單差異。

---

## 6. 專案結構 + Vite/PWA 建置

### 6.1 `client/src/` 建議結構

新 repo（私有、v113 專案、乾淨重寫，見使用者定案）建議：

```
client/
  index.html                乾淨殼：僅 #app 根、無 GM/品牌/GA
  src/
    main.js                 入口：建 PixiJS App、掛 world/ui/net、RAF 迴圈
    world/                  PixiJS v8 世界層
      surface.js            Application.init、resize、DPR、worldZoom（借 browser-surface.js）
      camera.js             相機跟隨 + VR 夾取（借現有 camera.js 結論）
      scene.js              地圖/物件/角色/怪/掉落容器與串流接線
      animation.js          逐幀動畫（借 rendering/animation.js）
      projection.js         worldToScreen / screenToWorld（§2.2）
    ui/                     DOM/CSS UI 層（唯一 UI）
      core/                 Window / Button / Slot / Grid / Scrollbar / Tooltip / Dialog / Tabs
      windows/              inventory / equip / skills / quests / shop / trade / social / map …
      hud/                  statusbar / quickslots / notices
      theme/                CSS 變數、9-slice 框圖、圖示
    net/                    封包層（完整自訂）
      codec/                封包編解碼（前端完整重構 → 協定可自訂）
      connection.js         WebSocket/傳輸、重連（借 online/transport*.js）
      prediction.js         客端預測/和解（借 online/prediction*.js）
    assets/                 v113 解碼 + PixiJS Assets 整合 + 串流（借現有 assets/ + rendering/stream-*）
    input/                  鍵盤/指標/觸控 → 語意動作（借 input/*）
    audio/                  原生音訊（借 audio/*）
    i18n/                   繁中字典（借 online/i18n.js 觀念）
  public/
    fonts/                  CJK woff2
    sw.js                   service worker（borrow RO 倖存者模型）
    app-manifest.json       PWA manifest
```

- **net 層可完全自訂**：因前端是完整重構（非把原始客戶端搬上 web），封包格式不必沿用 Nexon 原協定；可設計乾淨的 JSON/二進位協定對接後端（後端選型見 `docs/refactor/` 其他文件與 MEMORY「重構方向」）。
- v83 的 openms 保留原地作參考；本結構為**新 repo 的目標**，不是改 openms。

### 6.2 建置：Vite + PWA

- 現有 openms 用 **bun**（`tools/dev-online.js` / `build-online.js`，見 [`client/package.json`](../../client/package.json)），非 Vite。RO 倖存者輸出是**標準 bundler 產物**（hash 命名 chunk、`modulepreload`、code-split：`WebGLRenderer`/`WebGPURenderer`/`BitmapFont` 等 PixiJS v8 分塊），並附 PWA（`sw.js` 標注「generado por game/pwa-plugin.ts」）。
- 建議新 repo 用 **Vite**：
  - 開發 HMR、`import.meta.glob` 掃視窗模組、`?url`/`?worker` 載資源與 worker（atlas 解碼可丟 Web Worker，對應現有 [`rendering/atlas-worker.js`](../../client/src/rendering/atlas-worker.js)）。
  - 生產 Rollup 分塊：PixiJS 自成一塊、各 UI 視窗按需載入、資產清單輸出給 SW precache。
  - PWA：用 `vite-plugin-pwa`（Workbox）或自寫 `sw.js`（RO 倖存者即自寫，掌控度高、進度回報細緻——**建議自寫以複用其 warm/version 模型**）。**（Vite 具體 PWA 外掛選型待定，二者皆可。）**
- 相容性：PixiJS v8 預設偏好 WebGL2，可選 WebGPU（RO 倖存者同時打包 `WebGLRenderer` 與 `WebGPURenderer`）。重構先鎖 WebGL2（與現有一致），WebGPU 為後續 opt-in。

---

## 7. 待深入

1. **CJK 於世界層的文字方案**：名牌/傷害數字/畫在 canvas 的氣泡若用 `BitmapText`，上萬漢字的 MSDF 預烘不切實際；需 PoC「動態 SDF 按需加字」vs「一律走 DOM overlay 投影」。傾向後者（UI 既走 DOM），但高頻傷害數字的 DOM 量待量測。**（待查 + PoC）**
2. **worldZoom 預設推導**：模型 A 的 `baseZoom` 怎麼由視口推出「原版手感」的預設，需對照台版實機可視範圍定公式。
3. **封包協定定案**：net 層自訂協定的具體格式、與後端（Java/Bun/Go 待定，見 MEMORY）的對接、重連/預測在新協定下的實作。
4. **觸控 / 行動**：本專案目標桌面（最小 800×600，見 AGENTS.md），行動非必要；若要，搖桿 + 觸控手勢為另一軸。
5. **v113 資源解碼對齊**：現有 `assets/` 針對 v83；v113 的 WZ 結構/字串/UI 差異需逐一對齊（台版 v113 String/UI）。
6. **PixiJS v8 細節待查**：`Culler`/cull 清單用法、動態 BitmapFont CJK 上限、`RenderTexture` 用於 UI 快取是否仍需要（DOM 化後多半不需要）、WebGPU 下 `preserveDrawingBuffer` 對等設定。
7. **SW 配額 / 持久化**：`navigator.storage.persist()` 與 iOS Safari 的快取驅逐行為（RO 倖存者 `sw.js` 註解特別提 iPhone 記憶體）需實測。
8. **效能預算**：聊天/道具格大量 DOM 的重排成本、每幀 `worldToScreen` 投影的 DOM 寫入量，需設上限與虛擬化策略。

---

## 附錄：引用檔案索引

**現有 openms（工作目錄 `D:\楓之谷web\openms\`，實讀）**

- 引擎版本：[`client/package.json`](../../client/package.json)（`pixi.js 8.17.1`、bun 建置）
- 繪圖表面 / DPR / worldZoom 常數：[`client/src/rendering/browser-surface.js`](../../client/src/rendering/browser-surface.js)
- 相機跟隨 / VR 夾取：[`client/src/rendering/camera.js`](../../client/src/rendering/camera.js)
- RAF 迴圈 / resize / 固定步長：[`client/src/online/main.js`](../../client/src/online/main.js)（`:434` advance、`:448` draw、`:481` resize）
- UI 面板原語（DOM + 光柵）：[`client/src/ui/ui-surface.js`](../../client/src/ui/ui-surface.js)
- UI 點陣光柵層：[`client/src/ui/ui-raster-plane.js`](../../client/src/ui/ui-raster-plane.js)
- UI 根縮放封頂 / 座標換算：[`client/src/ui/game-ui.js`](../../client/src/ui/game-ui.js)（`:1755` scale、`:1843` screenScale、`:2367` pointer）
- i18n 字典：[`client/src/online/i18n.js`](../../client/src/online/i18n.js)
- 資源快取 / 索引 / 政策：[`client/src/rendering/resource-cache.js`](../../client/src/rendering/resource-cache.js)、[`cache-index.js`](../../client/src/rendering/cache-index.js)、[`cache-policy.js`](../../client/src/rendering/cache-policy.js)
- 串流：[`client/src/rendering/stream-scene.js`](../../client/src/rendering/stream-scene.js)、[`stream-atlas.js`](../../client/src/rendering/stream-atlas.js)、[`visual-resources.js`](../../client/src/rendering/visual-resources.js)、[`client/src/online/region-downloads.js`](../../client/src/online/region-downloads.js)
- 殼（需移除）：[`client/index.html`](../../client/index.html)（`#gm-console`、`#project-bar`、`gtag.js`）、[`client/style.css`](../../client/style.css)（`#viewport` `:223`）
- 既有 UI 窗實作群：[`client/src/ui/`](../../client/src/ui/)
- 既有評估：[`docs/dom-ui-feasibility.md`](../dom-ui-feasibility.md)、[`docs/ui-localization-inventory.md`](../ui-localization-inventory.md)、[`docs/ingame-ui.md`](../ingame-ui.md)

**RO 倖存者（`D:\RO倖存者\`，唯讀參考，PixiJS v8 + PWA 範本）**

- 專案根：`D:\RO倖存者\ro-survivors-github-page\`（`package.json` 僅測試/部署腳本；主程式為預建產物）
- 前端產物：`...\ro-survivors-frontend-2026-12-02\`
  - `index.html`：`notranslate`、`viewport-fit=cover`、`modulepreload` 分塊、PWA meta
  - `build/`：PixiJS v8 分塊（`WebGLRenderer`、`WebGPURenderer`、`BitmapFont`、`CanvasPool`、`RenderTargetSystem`…）
  - `sw.js`：三層快取（SHELL/ASSETS/FONTS）、install precache + 進度回報、warm/warm-stop 可中斷資產預取、版本化 `?v=`、`skip-waiting` 版本汰換
  - `app-manifest.json`：PWA manifest（`display:standalone`、maskable 圖示）

**PixiJS v8**（以知識為準，關鍵名詞）：`Application.init()`（async）、`renderer.resize(w,h,resolution)`、`resolution`/`autoDensity`、`Assets`（`init`/`loadBundle`/`backgroundLoad`/`unload`）、`Spritesheet.parse()`、`BitmapText` + `BitmapFont.install`（MSDF/SDF）、`NineSliceSprite`（v7 為 `NineSlicePlane`）、`Ticker`、WebGL2/WebGPU 偏好。細項見 [§7](#7-待深入) 待查項。

---

*本文件僅實讀上列檔案與產物，未改動任何既有程式；相機痛點成因以原始碼行號為證。*
