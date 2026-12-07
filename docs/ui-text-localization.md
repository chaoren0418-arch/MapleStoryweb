# 遊戲內 UI 文字繁體中文化（findings）

openms 自身介面（非 WZ 資料）的文字分三層。本文件記錄分類、已完成的 A 類路由、
尚待處理的 A 類區域，以及 B 類（WZ 燒字精靈）的清單與建議遷移方式。

> 資料文字（道具／技能／地圖／NPC／怪物名稱，來源 `String.wz`）**不屬於本文件範圍**。
> 那一層由 decode-time hook 處理，見 [`client/tools/extract.js`](../client/tools/extract.js)
> 的 `--convert-strings` / `--tms-strings` 旗標。

## 三層模型

| 層                            | 內容                                                                                                                       | 本次處理方式                                                                                  |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| **A 類** 引擎繪製的硬編碼英文 | JS 原始碼裡寫死的英文字串，透過 `panel.text()` / `label:` / `tooltip:` / `textContent` / `aria-*` / canvas `fillText` 繪製 | **走 i18n 路由**（`client/src/online/i18n.js` 的 `t` 表），英文 fallback 保留                 |
| **B 類** WZ 燒字精靈          | `UI.wz` 內已把文字「燒進」點陣圖的精靈：視窗標題列、分頁字、STR/DEX 等能力值標籤、`Bt*` 按鈕字                             | **走台版 v113 UI.wz 圖替換**（decode-time hook，`--tms-ui`，見下方「B 類 — 已走台版圖替換」） |
| 資料文字                      | `String.wz` 的名稱／說明                                                                                                   | 不在本文件範圍（見上方連結）                                                                  |

## A 類 — 已完成（走 i18n）

所有字串集中在 [`client/src/online/i18n.js`](../client/src/online/i18n.js) 的 `t` 表；
鍵穩定、值可改，未翻到的字串於呼叫端保留英文。已路由的命名空間與對應檔案：

| 命名空間                                                                             | 檔案                                                                                     | 範圍                                                                                 |
| ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `tip`                                                                                | `ui-tooltip.js`                                                                          | 道具／技能／按鍵提示框：能力值標籤、需求、消耗、冷卻、學習消耗、數量、等級等         |
| `inv`                                                                                | `ui-layout.js`, `ui-carry.js`                                                            | 道具欄／HUD／快捷鍵／丟棄確認等                                                      |
| `stat`                                                                               | `ui-stat.js`                                                                             | 能力值視窗（加點、明細）                                                             |
| `shop`                                                                               | `ui-shop.js`                                                                             | 商店（買／賣分頁、離開、填充、價格）                                                 |
| `storage`                                                                            | `ui-storage.js`                                                                          | 倉庫（分頁、存取、楓幣）                                                             |
| `quest`,`questAlarm`,`questReady`                                                    | `ui-quest-window.js`, `ui-quest-alarm.js`, `ui-quest-ready-notification.js`              | 任務視窗與提示                                                                       |
| `title`                                                                              | `ui-title.js`                                                                            | 勳章視窗                                                                             |
| `keyConfig`,`quickslotConfig`,`quickslots`,`skillMacro`                              | `ui-keyconfig.js`, `ui-quickslot-config.js`, `ui-quickslots.js`, `ui-skill-macros.js`    | 按鍵設定／快捷列／技能巨集                                                           |
| `social`,`guild`,`friends`,`partySearch`,`partyHp`,`messenger`,`family`,`familyTree` | `ui-social-*.js`, `ui-user-list.js`, `ui-party-*.js`, `ui-messenger.js`, `ui-family*.js` | 社群相關視窗                                                                         |
| `dialog`                                                                             | `ui-dialog-layout.js`, `ui-dialog-portrait.js`                                           | NPC 對話框按鈕（上一頁／下一頁／是／否／接受／拒絕／確定／關閉）無障礙標籤           |
| `notice`                                                                             | `ui-gameplay-notices.js`                                                                 | 獲得道具／楓幣／經驗提示；道具欄分頁名                                               |
| `mesoDrop`                                                                           | `ui-meso-dialog.js`                                                                      | 丟棄楓幣對話框與各警告                                                               |
| `prompt`                                                                             | `ui-prompt.js`                                                                           | 共用輸入／確認對話框（OK/Cancel 重用 `t.ok`/`t.cancel`）                             |
| `equip`                                                                              | `ui-equipment.js`                                                                        | 裝備視窗／寵物裝備                                                                   |
| `minimap`                                                                            | `ui-minimap.js`                                                                          | 小地圖（世界地圖、放大／縮小、載入中）                                               |
| `settings`                                                                           | `ui-settings.js`                                                                         | 遊戲／系統設定：遊戲選項勾選、音量、警示門檻、不支援項說明、全螢幕／視窗、儲存／取消 |
| `monsterBook`                                                                        | `ui-monster-book.js`, `ui-monster-book-pages.js`                                         | 怪物圖鑑：分頁、封面右鍵選單、搜尋、翻頁、詳情頁與各種「無法取得」fallback           |
| `trade`                                                                              | `ui-trading-room.js`                                                                     | 交易室按鈕／aria／tooltip；交易結果呈現字（保留原 `stringId`）                       |
| `invitation`                                                                         | `ui-trade-invitation.js`                                                                 | 交易／社群邀請視窗：各類標題、來自『X』、接受／拒絕                                  |
| `userInfo`                                                                           | `ui-userinfo.js`                                                                         | 人物檢視：各模式／動作 aria 與 tooltip、贈送、職業不明                               |
| `gameLogs`                                                                           | `ui-game-logs.js`                                                                        | 遊戲記錄視窗：標題、全選／關閉、占位字、錯誤通知                                     |
| `enhancement`                                                                        | `ui-enhancement.js`                                                                      | 強化（傳說之靈）：按鈕、白卷、強化結果訊息                                           |
| `temporaryStats`                                                                     | `ui-temporary-stats.js`                                                                  | 暫時狀態圖示 aria                                                                    |
| `worldMap`                                                                           | `ui-worldmap.js`                                                                         | 世界地圖「區域圖像無法取得」狀態字                                                   |
| `chat`                                                                               | `ui-chat.js`                                                                             | 聊天 aria 與狀態訊息（**頻道名未翻**，見下方說明）                                   |

另外，職業名稱是獨立字典 [`ui-job-labels.js`](../client/src/ui/ui-job-labels.js)，
已**就地**改為繁中（原英文保留在行尾註解）。

### 職業名稱信心標註

以下採用台版常見譯名，但需進遊戲核對（海盜系 4 轉、騎士團、龍魔導士尤其）：

- 海盜進階：`拳王`(Buccaneer)、`海洋之心`(Corsair)、`神槍手`(Outlaw) — 信心中。
- 騎士團：`閃雷悍將`(Thunder Breaker) — 信心中。
- `伊班0–10`(Evan0–10)：原碼即為階段佔位名，非正式職稱，暫以「伊班＋階段」表示。
- `800` 原為韓文 `매니저`(Manager)殘留，已改 `管理員`；`GM/SuperGM/MWLB` 為管理內部碼，保留原文。

## A 類 — 尚待處理（本次未翻，刻意延後）

上一個「其他次要視窗」批次已於本次完成（見上方表的新命名空間）。剩餘：

| 區域               | 檔案                                                        | 說明                                                                                                                                                                                                                                                     |
| ------------------ | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 現金商城           | `ui-cash-shop.js`, `ui-cash-dialogs.js`, `ui-cash-modal.js` | 字串量大、流程獨立；多數按鈕為 B 類燒字（`CS*/Bt*`）                                                                                                                                                                                                     |
| 拍賣／MTS          | `ui-market.js`, `ui-market-form.js`                         | 同上，流程獨立                                                                                                                                                                                                                                           |
| 人物檢視 GM 編輯器 | `ui-inspection.js`                                          | 僅 GM/除錯用內部字串，非一般玩家可見；技能／能力值面板共用字已走 `tip`                                                                                                                                                                                   |
| 聊天頻道名         | `ui-chat.js` 的 `CHAT_CHANNELS`                             | **不可直接翻**：此陣列同時作為識別鍵（`player-actions.js` 的 `CHAT_CHANNELS.includes(channel)`、`native-social-chat.js` 以頻道字串對應）。要繁中需把「顯示字」與「識別字」解耦（另建顯示對照表給 `ChatChannels` 選擇器），屬小型重構，非機械路由，故延後 |

## 渲染歸屬檔（未能編輯）— 查核結論

`game-ui.js`、`ui-surface.js`、`ui-raster-plane.js` 由平行的 rendering session 擁有。
逐一查核後，**三者皆無面向玩家的 A 類硬編碼英文**：

- `game-ui.js`：引號字串皆為視窗註冊用的內部 ID（`"Item"`,`"Stat"`,`"Shop"`,`"WorldMap"`…），不顯示給玩家。
- `ui-surface.js` / `ui-raster-plane.js`：僅 DOM class／事件名／狀態名（`"click"`,`"normal"`…）與
  開發者用的 `throw new Error("...")` 訊息（例：`"UI sprite limit exceeded"`）。這些非 UI 顯示文字。

→ 這三個檔不需要翻譯；無須 rendering session 配合。

## B 類 — 已走台版 v113 UI.wz 圖替換

這些文字是 `UI.wz` 精靈**點陣圖內燒進的像素**，不是程式字串，i18n 路由碰不到。
本次採「備用遷移方式」——**直接抽台版 v113 `UI.wz` 現成的繁中精靈點陣圖，於萃取時覆蓋 GMS 英文精靈**。
台版客戶端 `UI.wz` 本就有像素級繁中圖，無須美術、排版即原版。代表性引用（檔案:行 → WZ 路徑）：

| 項目                                 | 代表引用                                                 | WZ 路徑（`UI.wz` 內）                                                                   |
| ------------------------------------ | -------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 能力值視窗背景＋STR/DEX/INT/LUK 標籤 | `ui-stat.js:105`                                         | `UIWindow.img/Stat/backgrnd2`（標籤燒於背景）                                           |
| 商店背景／標題                       | `ui-shop.js:217`                                         | `UIWindow.img/Shop/backgrnd`                                                            |
| 倉庫背景／標題                       | `ui-storage.js:45`                                       | `UIWindow.img/Trunk/backgrnd`                                                           |
| 任務視窗背景／分頁                   | `ui-quest-window.js:449`                                 | `UIWindow.img/Quest/backgrnd`                                                           |
| 勳章視窗背景                         | `ui-title.js:119,165`                                    | `UIWindow.img/Title/backgrnd3,4`                                                        |
| 技能巨集背景                         | `ui-skill-macros.js:19`                                  | `UIWindow.img/SkillMacro/backgrnd`                                                      |
| 強化視窗背景                         | `ui-enhancement.js:5`                                    | `UIWindow.img/EnchantSkill/backgrnd`                                                    |
| 交易室背景                           | `ui-trading-room.js:48`                                  | `UIWindow.img/TradingRoom/backgrnd`                                                     |
| 怪物圖鑑背景                         | `ui-monster-book.js:489`                                 | `UIWindow.img/MonsterBook/backgrnd`                                                     |
| 小地圖標題條                         | `ui-minimap.js:166`                                      | `UIWindow.img/MiniMap/title`                                                            |
| 共用按鈕（確定／取消／上一頁…）      | 多處 `*.button("BtOK2"/"BtCancel2"/"BtClose"/"BtPrev"…)` | `Basic.img/BtOK`,`BtCancel`,`BtClose`,`BtPrev`,`BtNext`,`BtYes`,`BtNo`,`BtQYes`,`BtQNo` |
| 現金商城按鈕（燒字）                 | `ui-cash-shop.js:221,230,244` 等                         | `CashShop.img/CSStatus/BtCharge`,`BtCheck`,`BtExit`…                                    |
| 寵物裝備切換鈕                       | `ui-equipment.js:3,7`                                    | `UIWindow.img/Equip/BtPetEquipShow`,`BtPetEquipHide`                                    |

### 遷移機制（已實作：decode-time 台版圖覆蓋，`--tms-ui`，預設關閉）

比照 `String.wz` 繁中名同一條 provenance seam（`extract.js` 的 `image(name, path)` 唯一匯聚點）：

- **產生端** [`client/tools/tms-ui.js`](../client/tools/tms-ui.js)：讀**兩個** `UI.wz`——台版 v113
  （`withWzIV("b97d63e9")`，version 113）與 GMS v83（`--gms`，與 `--assets` 同源）。對目標分支下
  **每個 Canvas 葉子**比對幾何，台版解碼為 RGBA 後重編成 plain-zlib BGRA（format 2/scale 0）資料包，
  輸出 `imageName → spritePath → {width,height,format,scale,origin,data(base64)}` 的覆蓋表 + 逐精靈報告。
  用法：`bun client/tools/tms-ui.js --source D:\楓之谷web\v113 --gms ..\Maplestory-Client --out <scratch.json>`。
- **消費端** [`client/tools/extract.js`](../client/tools/extract.js)：新增 `--tms-ui <json>`（顯式旗標、**預設關閉**、
  無環境變數）。在 `image("UI", path)` 解析後、快取前，`overlayUiNode()` 依路徑就地把 Canvas 節點的
  `width/height/format/scale/data` 與 `origin` 換成台版繁中點陣圖。原始 bytes / `sourceRecord` / `sha256`
  **完全不動**（provenance 仍是英文原檔；台版資料包以預設 GMS keystream 解回，**消費端不需任何台版 crypto**）。
  不給旗標時與現狀 byte-identical。

**關鍵相容性閘門**：v83 與 v113 精靈的路徑／幾何可能不一致（文字長度、地區版面）。產生端**只在
台版 Canvas 與 v83 Canvas 同路徑且 width×height 完全相同時才輸出**該精靈；尺寸不符／台版缺該路徑者
記入報告並保留英文。因此消費端**永不改變精靈尺寸、不可能位移版面**——只有像素（改繁中）與 origin 變。

**逐精靈結果**（以 `D:\楓之谷web\v113` vs `Maplestory-Client` 跑一次，`Basic.img` + `UIWindow.img`）：

- **已替換（繁中，像素對齊）**：
  - 共用按鈕 `Basic.img`：`BtOK`/`BtCancel`/`BtYes`/`BtNo`（五態齊，OK→**確認**、Cancel→**取消**）、
    `BtClose`/`BtClose2`/`BtMin`/`BtMax`/`BtClaim`/`BtHide`/`BtMacro`、對話框 `Notice3`/`Notice4`/`YesNo3`。
  - 視窗標題列 `UIWindow.img/<branch>/backgrnd`：`Equip`、`Shop`、`Trunk`、`Quest`（QUEST→**任務**）、
    `SkillMacro`、`EnchantSkill`、`TradingRoom`、`MonsterBook`、`Title`（含 `backgrnd2/3`）。
    另含各分支的子精靈（分頁、按鈕）凡尺寸相符者。總計 508 個精靈。
- **不相容（保留英文）**：
  - 尺寸不符：`UIWindow.img/Stat/backgrnd`（v83 175×347 vs v113 175×337）、`Stat/backgrnd2`（177 vs 184 寬）、
    `UserInfo/backgrnd*`（v113 較高 199→249 等）、`Basic.img/BtOK2`·`BtCancel2` 的 normal/pressed 態（±1px）、
    `MiniMap/BtMap`（36×12 vs 39×14）。共 217 個。
  - 台版缺該路徑：85 個（多為 GMS 專屬的次要態）。
- **刻意未納入**：`Login.img`（登入木牌）——登入／選角按鈕本來就是 **DOM**（`online/login.js`，已走 i18n 繁中），
  其燒字精靈又地區客製嚴重（v83 58 canvas vs v113 50、12 個 v83 專屬、多數尺寸不符），閘門本就會全數拒絕，
  故不列入目標；登入畫面可見文字已是繁中。現金商城 `CashShop.img`、拍賣 `UITexture`/`UIWindow2` 等可日後比照擴充
  `DEFAULT_TARGETS` 加入。

**驗證**：以**真正的** `loadTmsUi` + `overlayUiNode`（extract.js 匯出）對真實 v83 `UI.wz` 節點套用覆蓋表，
`decodeCanvas` 渲染 before/after PNG：`BtOK` OK→確認、`Quest/backgrnd` QUEST→任務，框幾何不變、像素對齊、
解碼 RGBA 與台版原圖 byte-identical（round-trip 已證）。`client/test/tms-ui.test.js` 5 測試綠。
**進遊戲實機截圖**（共享 :3102 / PostgreSQL 由協調工作階段在合併 `my-server` 後統一執行；此 worktree 未
provision，且不可搶佔其他 session 正用的共享 server）：重跑萃取需加 `--tms-ui <json>` 與 `--full`
（旗標不在增量快取鍵內），再重啟 client+server。

### 已被取代的機制（`ui-caption.js`，維持停用）

先前 [`client/src/ui/ui-caption.js`](../client/src/ui/ui-caption.js) 的「文字層覆蓋」（`UISurface.text()` 疊繁中字、
`CAPTIONS_ENABLED = false`）**已被上述台版圖替換取代**：圖替換像素級還原、無須實機量測座標／底色、不會蓋到動態資料。
`ui-caption.js` **保持停用**（`CAPTIONS_ENABLED = false`，與現狀 byte-identical），僅作為尚無台版對應圖
（如 STR/DEX/INT/LUK 彩色標籤、現金商城部分燒字）時的後備疊字方案；一般情況不啟用。

## CJK canvas 繪製風險（需進遊戲確認）

`ui-gameplay-notices.js` 以 canvas `context.font = "12px Arial"` 繪製提示文字（非 DOM）。
繁中能否正確顯示，取決於 CJK 複合 `@font-face` 是否也掛在 canvas 解析的 `Arial` 家族上
（見 [`client/src/rendering/cjk-font.js`](../client/src/rendering/cjk-font.js)）。提示為短暫、字型於啟動時載入，一般情況應已就緒，
但建議進遊戲實測一次「獲得道具／楓幣」提示是否為繁中而非 tofu。

## v83↔v113 視窗幾何比對：哪些視窗可整張換、哪些不行

工具 [`docs/tools/ui-dim-compare.js`](tools/ui-dim-compare.js) 比對 GMS v83（openms 來源，IV `4d23c72b`）
與台版 v113（IV `b97d63e9`）`UIWindow.img` 各視窗 `backgrnd` 的繪製尺寸。重現：

```
bun docs/tools/ui-dim-compare.js --v83 <GMS dir> --v113 <TMS dir>
```

量測結果（`backgrnd` 寬×高）：

| 視窗 | v83 | v113 | 相符？ |
|---|---|---|---|
| Stat | 175×347 | 175×337 | ✗ |
| Equip | 175×304 | 175×304 | ✓ |
| Skill | 175×289 | 175×289 | ✓ |
| Item | 175×289 | 175×307 | ✗ |
| Shop | 463×339 | 463×339 | ✓ |
| Trunk | 463×318 | 463×318 | ✓ |
| Quest | 245×396 | 245×396 | ✓ |
| UserInfo | 275×199 | 275×249 | ✗ |
| MonsterBook | 475×349 | 475×349 | ✓ |
| TradingRoom | 565×474 | 565×474 | ✓ |

**結論（回答「為什麼有些視窗 UI 無法替換」）：** 10 個視窗中 **7 個 `backgrnd` 與 v83 像素尺寸完全相同**
（Equip/Skill/Shop/Trunk/Quest/MonsterBook/TradingRoom）→ 可直接以台版繁中整張 `backgrnd` 替換，
佈局不變、所有燒字標籤一次中文化。只有 Stat/Item/UserInfo 的 `backgrnd` 高度不同（台版把內文佈局重排），
整張換會錯位；這三個退回「只換頂部標題列」。這正是 [`client/tools/tms-ui.js`](../client/tools/tms-ui.js)
幾何閘門（寬高須相等才替換）的判準。

### runtime 整張 backgrnd 覆蓋（兩段式）

[`client/tools/tms-window-export.js`](../client/tools/tms-window-export.js) 匯出**整張**台版 `backgrnd`，
[`client/src/ui/ui-window-title-overlay.js`](../client/src/ui/ui-window-title-overlay.js) 依視窗實際尺寸自動選擇：

- **寬＋高都相符 → 整張換**（全繁中視窗）。實機驗證 Equip（標題「角色狀態」+ 帽盔/臉飾/眼飾/…全繁中）、
  Skill 皆為 `FULL-SWAP`。
- **只有寬相符 → 只顯示頂部標題列**（`clip-path` 裁掉以下），至少把標題換成繁中而不動內文。
  實機驗證 Stat（標題「角色資料」繁中、內文仍英文）為 `TITLE-STRIP`。
- **寬不符 → 靜默退回英文。**

與萃取時的 `--tms-ui`（`overlayUiNode`，asset 層替換、會動 buildId）相比，此 runtime `<img>` 覆蓋
**不動 `assetBuildId`**（assets 全程 `783a96ee`），產物 `client/public/generated/tms-windows.json` 已 gitignore、
dev 直接服務。兩者判準相同（幾何閘門），差別只在替換時機（runtime vs 萃取）。
