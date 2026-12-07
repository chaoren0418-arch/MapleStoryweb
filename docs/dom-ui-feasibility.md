# DOM UI 層 + i18n 可行性評估與分階段計畫

對照使用者提供的參考站 msurvivors.com,評估 openms 是否採用「DOM UI 層 + 逐元素 i18n」來一次解決：登入木牌英文、遊戲內視窗標籤英文、手機相機變窄。結論以原始碼為證,附檔案與行號。

---

## 執行摘要（TL;DR）

**最重要的發現：openms 的 UI 本來就不是單一 canvas,而是「DOM 面板 + 逐元素 canvas 光柵 + 完整繁中 i18n」的混合架構。msurvivors 的做法,openms 已具備約 8 成。** 這不是大重寫的題目,是對既有原語的增量增強。

三個痛點根因其實各不相同：

| 痛點 | 真正根因 | 解法規模 |
|---|---|---|
| 登入木牌英文 | 登入按鈕**已是 DOM + 繁中文字**,只是上面光柵了英文 WZ 圖;每個按鈕自適應其圖尺寸,**不受幾何閘門限制** | 小（試點即可全繁中） |
| 視窗標籤英文（能力/商店/人物檢視） | 視窗底圖把標題與 STR/DEX 等**燒進單一點陣圖**;`--tms-ui` 換整張受 v83↔v113 幾何牆擋 | 中（逐窗疊字,不換底圖） |
| 手機相機變窄 | UI 層**已** `min(1, w/800, h/600)` 自適應縮放;變窄的是**遊戲場景相機**,與 UI 無關 | 另一軸（相機策略 + 觸控 MVP） |

---

## 現況架構（原始碼證據）

### 1. UISurface 是通用 UI 原語——每個視窗都已有 DOM

[`client/src/ui/ui-surface.js`](client/src/ui/ui-surface.js)：

- 每個面板擁有 `this.element` = 絕對定位的 `<section class="maple-ui-panel">` DOM,外加一個 PixiJS `root`,其精靈經 `UIRasterPlane` 光柵進該 DOM 元素。
- 互動元件全是**真 DOM**：`hit()` → `<button class="maple-ui-hit">`、`button()`（`UIControl`）→ `<button>`、`text()` → `<div class="maple-ui-text">`（`textContent`）、`contentArea()` → 可捲動 `<div>`。
- 也就是說,**每個遊戲內視窗都已有 DOM 結構與 DOM 按鈕/文字**;WZ 圖（視窗底、標籤、按鈕面）是光柵在面板 canvas 平面上,墊在 DOM 命中區底下。

### 2. i18n 字典已近乎全繁中

[`client/src/online/i18n.js`](client/src/online/i18n.js) 的 `t`：道具/技能提示、對話框、道具欄、任務、按鍵、社交/公會/好友/組隊、能力、倉庫、商店、稱號、系統設定、怪物圖鑑、交易、人物檢視、聊天、登入、載入、復原——**幾乎每個介面都已有繁中**,並含 `caption` 區塊（視窗標題 `Stat→能力`、`Shop→商店`…、選單項、HUD 鈕）。

所以 aria-label 與 DOM 文字**已經是繁中**;還英文的只有**燒進 WZ 點陣圖的像素**。

### 3. UI 根已有全域縮放與輸入換算

[`client/src/ui/game-ui.js:1581`](client/src/ui/game-ui.js:1581)：`this.scale = Math.min(1, width / 800, height / 600)`；
[`:1669`](client/src/ui/game-ui.js:1669)：`screenScaleX/Y = scale * ratioX * parentScaleX`，並貫穿拖曳與指標換算（[`:2132`](client/src/ui/game-ui.js:2132)、[`:2193`](client/src/ui/game-ui.js:2193)）。UI 縮放與縮放後的命中/拖曳**已是內建概念**。

### 4. 登入頁已是 DOM + i18n + 自適應縮放

[`client/src/online/login.js`](client/src/online/login.js)：三階段（帳號/角色/建角）全部用 `element("button"/"input"/"label", …)` 建 DOM,文字取自 `t.*`（繁中）。
[`:1766`](client/src/online/login.js:1766)：`scale = min(1, width/800, height/600)`，`window.style.transform = scale(...)`——**登入視窗已縮放貼合視窗**。
[`login-backdrop.js` `skin()`（:368）](client/src/online/login-backdrop.js:368)：對每個 DOM 按鈕建一個 `UISurface`,把 WZ 圖（`Title/BtLogin/normal/0`…）光柵到按鈕上,且 `button.style.width = normal.width`——**按鈕自適應其圖尺寸**。

→ 使用者看到的英文木牌,是這些**墊在繁中 DOM 按鈕之上的英文 WZ 圖**。

---

## 與 msurvivors 的差異（精確）

- **相同**：兩者 UI 都是絕對定位 DOM + 逐元素佈局、自適應縮放。
- **差異**：msurvivors 的每個 WZ 圖是 `<img>`,用 `data-i18n-alt` 逐元素換「**圖**」（尺寸自由,內容定址 `assets/_objects/<hash>`）;openms 把 WZ 圖**光柵到 canvas**,要換圖得換來源點陣圖（`--tms-ui`,受全域幾何閘門）。
- **缺的那一塊** = 「**層③：逐精靈 i18n 影像覆蓋**」。補上它即等效 msurvivors。

### 幾何閘門其實只對「組合視窗 chrome」成立

[`ui-stat.js`](client/src/ui/ui-stat.js) 的 Stat 窗印證模式：
- 按鈕 `panel.button("Stat/BtApUp", …, {label: t.stat.increase(...)})`：WZ 皮膚化 DOM 控制 + 繁中 aria-label。
- 動態數值 `detail.text("", 77, y, 91)`：**已是 DOM 文字疊層**（座標已知：`AP_ROWS`、`DETAIL_ROWS`）。
- 唯 `detail.image("Stat/backgrnd2", 0, 0)`：把 STR/DEX/標題燒進**單張底圖**,定位在固定 (0,0)——換整張 v113 繁中底圖時尺寸不符,才撞幾何牆。

**關鍵推論**：幾何閘門只對「疊在固定尺寸底圖上的 chrome 精靈」真成立。**獨立按鈕**（登入木牌、OK/Cancel、翻頁、HUD 鈕——各自擁有自適應 DOM 元素）不受此限。

---

## 可行性結論

1. **不是大重寫**,是對既有 `UISurface` / `i18n` 的增量增強,風險可控。
2. 與 openms「忠實還原原版 canvas 渲染」哲學的張力可調和：層③ 影像覆蓋改的是「**顯示來源**」,source hash（provenance）不動——與既有 `--tms-strings` / `--tms-ui` 的慣例一致。
3. 若層③ 走 **runtime DOM 覆蓋**（不經重萃取）,則**完全不動 buildId / catalog**,比 `--tms-ui` 萃取覆蓋更乾淨,也更像 msurvivors。

---

## 風險與對策

| 風險 | 評估 | 對策 |
|---|---|---|
| 幾何不符 | 僅組合視窗 chrome 受限;獨立按鈕不受限 | chrome 走 DOM 疊字（`panel.text()` + 已知座標）,不換底圖 |
| buildId 變動 | `--tms-ui` 已知會改 buildId → 活化順序陷阱 | 層③ 走 runtime DOM 覆蓋則完全不動 buildId |
| 拖曳 / z-order / 輸入路由 | 已由 `game-ui.js` 處理（screenScale 換算） | 疊字走 `panel.text()`,不新增命中區即安全 |
| 雙語資產維護 | 新增英→繁對應表 | 以 i18n key 集中管理,與 `t` 同一條 provenance |

---

## 分階段計畫

### 階段 0 — 登入頁試點（最小、最安全、立即可見）
對登入的標準按鈕讓繁中可見。兩選項：
- **(A) 純 CSS 文字木牌**：不光柵 WZ 圖,用 CSS 樣式化 DOM 按鈕顯示其繁中 `textContent`。
- **(B) 接 --tms-ui 繁中圖 runtime 疊**：餵 v113 繁中按鈕圖給 `skin()`;因按鈕自適應尺寸,**免幾何閘門**,像素級還原——最接近 msurvivors。**建議 B。**

驗收：登入/角色選擇/建角三階段按鈕全繁中;desktop + mobile 截圖。

### 階段 1 — 視窗 chrome 疊字（逐窗）
建立面板層「標籤疊字」helper：用 `t.caption` + 既知座標,對受幾何牆擋的視窗（Stat / Shop / UserInfo…）疊繁中 DOM 文字,不換底圖。先 1–2 窗試點,確立模式再推廣。

### 階段 2 — 逐精靈 i18n 影像覆蓋基建
把 `--tms-ui` 繁中圖做成 runtime 可查的 overlay（by sprite path）;`UISurface.image()` 命中則繪繁中圖。獨立按鈕免閘門;組合 chrome 仍走疊字或「等尺寸才換」。

### 階段 3 — 手機
遊戲場景相機/縮放策略 + 觸控 MVP（分支 `claude/charming-euclid-79804a` 已有）整併。UI 縮放已就緒,本階段聚焦場景相機可見範圍與觸控手勢。

每階段：file-disjoint 小批次 → cheap check → 截圖驗收;除非走 `--tms-ui` 重萃取,否則不碰 server / 萃取管線。

---

## 建議

1. **先做階段 0 登入試點**（最小、最安全、立即可見）。
2. 關鍵決策：層③ 走 **(B) runtime DOM 影像覆蓋**（不動 buildId,最乾淨,最像 msurvivors）還是萃取覆蓋（`--tms-ui`,動 buildId）。**建議 runtime 覆蓋。**

---

*本評估基於原始碼實讀（上列檔案與行號）,未改動任何程式。*
