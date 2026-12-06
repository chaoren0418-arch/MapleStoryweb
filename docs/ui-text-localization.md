# 遊戲內 UI 文字繁體中文化（findings）

openms 自身介面（非 WZ 資料）的文字分三層。本文件記錄分類、已完成的 A 類路由、
尚待處理的 A 類區域，以及 B 類（WZ 燒字精靈）的清單與建議遷移方式。

> 資料文字（道具／技能／地圖／NPC／怪物名稱，來源 `String.wz`）**不屬於本文件範圍**。
> 那一層由 decode-time hook 處理，見 [`client/tools/extract.js`](../client/tools/extract.js)
> 的 `--convert-strings` / `--tms-strings` 旗標。

## 三層模型

| 層 | 內容 | 本次處理方式 |
| --- | --- | --- |
| **A 類** 引擎繪製的硬編碼英文 | JS 原始碼裡寫死的英文字串，透過 `panel.text()` / `label:` / `tooltip:` / `textContent` / `aria-*` / canvas `fillText` 繪製 | **走 i18n 路由**（`client/src/online/i18n.js` 的 `t` 表），英文 fallback 保留 |
| **B 類** WZ 燒字精靈 | `UI.wz` 內已把文字「燒進」點陣圖的精靈：視窗標題列、分頁字、STR/DEX 等能力值標籤、`Bt*` 按鈕字 | **僅記錄**，見下方建議遷移 |
| 資料文字 | `String.wz` 的名稱／說明 | 不在本文件範圍（見上方連結） |

## A 類 — 已完成（走 i18n）

所有字串集中在 [`client/src/online/i18n.js`](../client/src/online/i18n.js) 的 `t` 表；
鍵穩定、值可改，未翻到的字串於呼叫端保留英文。已路由的命名空間與對應檔案：

| 命名空間 | 檔案 | 範圍 |
| --- | --- | --- |
| `tip` | `ui-tooltip.js` | 道具／技能／按鍵提示框：能力值標籤、需求、消耗、冷卻、學習消耗、數量、等級等 |
| `inv` | `ui-layout.js`, `ui-carry.js` | 道具欄／HUD／快捷鍵／丟棄確認等 |
| `stat` | `ui-stat.js` | 能力值視窗（加點、明細） |
| `shop` | `ui-shop.js` | 商店（買／賣分頁、離開、填充、價格） |
| `storage` | `ui-storage.js` | 倉庫（分頁、存取、楓幣） |
| `quest`,`questAlarm`,`questReady` | `ui-quest-window.js`, `ui-quest-alarm.js`, `ui-quest-ready-notification.js` | 任務視窗與提示 |
| `title` | `ui-title.js` | 勳章視窗 |
| `keyConfig`,`quickslotConfig`,`quickslots`,`skillMacro` | `ui-keyconfig.js`, `ui-quickslot-config.js`, `ui-quickslots.js`, `ui-skill-macros.js` | 按鍵設定／快捷列／技能巨集 |
| `social`,`guild`,`friends`,`partySearch`,`partyHp`,`messenger`,`family`,`familyTree` | `ui-social-*.js`, `ui-user-list.js`, `ui-party-*.js`, `ui-messenger.js`, `ui-family*.js` | 社群相關視窗 |
| `dialog` | `ui-dialog-layout.js`, `ui-dialog-portrait.js` | NPC 對話框按鈕（上一頁／下一頁／是／否／接受／拒絕／確定／關閉）無障礙標籤 |
| `notice` | `ui-gameplay-notices.js` | 獲得道具／楓幣／經驗提示；道具欄分頁名 |
| `mesoDrop` | `ui-meso-dialog.js` | 丟棄楓幣對話框與各警告 |
| `prompt` | `ui-prompt.js` | 共用輸入／確認對話框（OK/Cancel 重用 `t.ok`/`t.cancel`） |
| `equip` | `ui-equipment.js` | 裝備視窗／寵物裝備 |
| `minimap` | `ui-minimap.js` | 小地圖（世界地圖、放大／縮小、載入中） |
| `settings` | `ui-settings.js` | 遊戲／系統設定：遊戲選項勾選、音量、警示門檻、不支援項說明、全螢幕／視窗、儲存／取消 |
| `monsterBook` | `ui-monster-book.js`, `ui-monster-book-pages.js` | 怪物圖鑑：分頁、封面右鍵選單、搜尋、翻頁、詳情頁與各種「無法取得」fallback |
| `trade` | `ui-trading-room.js` | 交易室按鈕／aria／tooltip；交易結果呈現字（保留原 `stringId`） |
| `invitation` | `ui-trade-invitation.js` | 交易／社群邀請視窗：各類標題、來自『X』、接受／拒絕 |
| `userInfo` | `ui-userinfo.js` | 人物檢視：各模式／動作 aria 與 tooltip、贈送、職業不明 |
| `gameLogs` | `ui-game-logs.js` | 遊戲記錄視窗：標題、全選／關閉、占位字、錯誤通知 |
| `enhancement` | `ui-enhancement.js` | 強化（傳說之靈）：按鈕、白卷、強化結果訊息 |
| `temporaryStats` | `ui-temporary-stats.js` | 暫時狀態圖示 aria |
| `worldMap` | `ui-worldmap.js` | 世界地圖「區域圖像無法取得」狀態字 |
| `chat` | `ui-chat.js` | 聊天 aria 與狀態訊息（**頻道名未翻**，見下方說明） |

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

| 區域 | 檔案 | 說明 |
| --- | --- | --- |
| 現金商城 | `ui-cash-shop.js`, `ui-cash-dialogs.js`, `ui-cash-modal.js` | 字串量大、流程獨立；多數按鈕為 B 類燒字（`CS*/Bt*`） |
| 拍賣／MTS | `ui-market.js`, `ui-market-form.js` | 同上，流程獨立 |
| 人物檢視 GM 編輯器 | `ui-inspection.js` | 僅 GM/除錯用內部字串，非一般玩家可見；技能／能力值面板共用字已走 `tip` |
| 聊天頻道名 | `ui-chat.js` 的 `CHAT_CHANNELS` | **不可直接翻**：此陣列同時作為識別鍵（`player-actions.js` 的 `CHAT_CHANNELS.includes(channel)`、`native-social-chat.js` 以頻道字串對應）。要繁中需把「顯示字」與「識別字」解耦（另建顯示對照表給 `ChatChannels` 選擇器），屬小型重構，非機械路由，故延後 |

## 渲染歸屬檔（未能編輯）— 查核結論

`game-ui.js`、`ui-surface.js`、`ui-raster-plane.js` 由平行的 rendering session 擁有。
逐一查核後，**三者皆無面向玩家的 A 類硬編碼英文**：

- `game-ui.js`：引號字串皆為視窗註冊用的內部 ID（`"Item"`,`"Stat"`,`"Shop"`,`"WorldMap"`…），不顯示給玩家。
- `ui-surface.js` / `ui-raster-plane.js`：僅 DOM class／事件名／狀態名（`"click"`,`"normal"`…）與
  開發者用的 `throw new Error("...")` 訊息（例：`"UI sprite limit exceeded"`）。這些非 UI 顯示文字。

→ 這三個檔不需要翻譯；無須 rendering session 配合。

## B 類 — WZ 燒字精靈（僅記錄）

這些文字是 `UI.wz` 精靈**點陣圖內燒進的像素**，不是程式字串，i18n 路由碰不到。
代表性引用（檔案:行 → WZ 路徑）：

| 項目 | 代表引用 | WZ 路徑（`UI.wz` 內） |
| --- | --- | --- |
| 能力值視窗背景＋STR/DEX/INT/LUK 標籤 | `ui-stat.js:105` | `UIWindow.img/Stat/backgrnd2`（標籤燒於背景） |
| 商店背景／標題 | `ui-shop.js:217` | `UIWindow.img/Shop/backgrnd` |
| 倉庫背景／標題 | `ui-storage.js:45` | `UIWindow.img/Trunk/backgrnd` |
| 任務視窗背景／分頁 | `ui-quest-window.js:449` | `UIWindow.img/Quest/backgrnd` |
| 勳章視窗背景 | `ui-title.js:119,165` | `UIWindow.img/Title/backgrnd3,4` |
| 技能巨集背景 | `ui-skill-macros.js:19` | `UIWindow.img/SkillMacro/backgrnd` |
| 強化視窗背景 | `ui-enhancement.js:5` | `UIWindow.img/EnchantSkill/backgrnd` |
| 交易室背景 | `ui-trading-room.js:48` | `UIWindow.img/TradingRoom/backgrnd` |
| 怪物圖鑑背景 | `ui-monster-book.js:489` | `UIWindow.img/MonsterBook/backgrnd` |
| 小地圖標題條 | `ui-minimap.js:166` | `UIWindow.img/MiniMap/title` |
| 共用按鈕（確定／取消／上一頁…） | 多處 `*.button("BtOK2"/"BtCancel2"/"BtClose"/"BtPrev"…)` | `Basic.img/BtOK`,`BtCancel`,`BtClose`,`BtPrev`,`BtNext`,`BtYes`,`BtNo`,`BtQYes`,`BtQNo` |
| 現金商城按鈕（燒字） | `ui-cash-shop.js:221,230,244` 等 | `CashShop.img/CSStatus/BtCharge`,`BtCheck`,`BtExit`… |
| 寵物裝備切換鈕 | `ui-equipment.js:3,7` | `UIWindow.img/Equip/BtPetEquipShow`,`BtPetEquipHide` |

> 說明：NPC 對話框、丟楓幣、小地圖等的 `Bt*` 按鈕**視覺仍是 B 類燒字**；本次只把這些按鈕的
> **無障礙標籤（`label:`）** 走了 i18n（A 類），畫面上的按鈕字樣未變。

### 遷移機制（已實作文字層覆蓋，預設關閉）

採前述建議 (1)「文字層覆蓋」：新增 [`client/src/ui/ui-caption.js`](../client/src/ui/ui-caption.js)，
用現有 `UISurface.text()` 疊一層引擎繪製的繁中文字（同一個 i18n seam，沿用繁中字型），
以不透明底色遮住原燒字像素。字串走 `t.caption`（`titles` / `menu` / `hud`）。不改 WZ 二進位、
不碰 provenance 雜湊；原英文精靈留底層作 fallback（未註冊的精靈完全不受影響）。

**為何預設關閉（`CAPTIONS_ENABLED = false`）**：遮蓋需要「文字在精靈點陣圖內的像素座標」與
「遮蓋底色」。兩者都**不在**執行期 metadata（`panel.assets[path]` 只有 origin/width/height），
必須進遊戲以肉眼量測；座標／底色若猜錯，輕則色塊，重則蓋到視窗內的動態資料（如能力值數字）。
本工作階段**無法實機驗證**（共享 :3102 / PostgreSQL 由協調工作階段在合併後統一實機驗證），
故機制預設關閉：關閉時與現狀 **byte-identical**（只顯示原英文燒字）。

已接好的呼叫點（啟用後即生效）：
- **視窗標題列**：`captionWindowTitle(panel)` — 接在各視窗畫完 `${name}/backgrnd` 之後。
  已接：`Stat/Item/Skill/Equip`（經 `ui-layout.js` 的 `layoutWindow`）、
  `Shop`（`ui-shop.js`）、`Trunk`（`ui-storage.js`）、`TradingRoom`（`ui-trading-room.js`）、
  `MonsterBook`（`ui-monster-book.js`）。registry = `WINDOW_TITLE_CAPTIONS`（起始座標／底色，**待實機微調**）。
  未接（需自行加呼叫點）：`UserInfo`（多模式 layer）、`Quest`（layer）、各現金/拍賣視窗。
- **GameMenu / ShortCut 選單項**：`captionMenuButton(control, target)` — 幾何精確（按鈕本身矩形，
  不會蓋到按鈕外資料）。其**無障礙 `label:` 已無條件繁中**（`t.caption.menu`），僅「畫面像素覆蓋」受旗標控制。

**啟用步驟（由能實機預覽的工作階段執行）**：
1. 進遊戲，對照各視窗量測 `WINDOW_TITLE_CAPTIONS` 每筆的 `x/y/width/height` 與底色 `bg`。
2. 把 `CAPTIONS_ENABLED` 改 `true`（或只對已核對的視窗於 registry 該筆加 `enabled:true` 先行啟用）。
3. 核對：繁中字置中、完全蓋住原燒字、未蓋到動態資料；底色與原標題列相符。

**尚未處理（B 類，純記錄）**：能力值視窗的 STR/DEX/INT/LUK 等彩色標籤、底部 HUD 列按鈕
（`BtShop/BtNPT/BtMenu/BtShort` 與 `EquipKey/InvenKey/...` 鍵鈕）、共用 `Bt*` 按鈕（確定/取消/上一頁…）、
分頁字、現金商城燒字按鈕。這些文字在點陣圖內的座標需實機量測；`t.caption.hud` 已備好 HUD 按鈕字，
STR/DEX 等彩色標籤因每個標籤底色不同、且緊鄰動態數值，風險高，建議實機逐一量測後再以同一 `drawRegionCaption` 疊入。

### 備用遷移方式

**替換 UI.wz 覆蓋資產**：另製繁中版 `Bt*`／`backgrnd` 精靈，透過資產覆蓋載入。
優點：像素級還原原版排版。缺點：需美術、難多語、每個按鈕一張圖。本次未採用。

## CJK canvas 繪製風險（需進遊戲確認）

`ui-gameplay-notices.js` 以 canvas `context.font = "12px Arial"` 繪製提示文字（非 DOM）。
繁中能否正確顯示，取決於 CJK 複合 `@font-face` 是否也掛在 canvas 解析的 `Arial` 家族上
（見 [`client/src/rendering/cjk-font.js`](../client/src/rendering/cjk-font.js)）。提示為短暫、字型於啟動時載入，一般情況應已就緒，
但建議進遊戲實測一次「獲得道具／楓幣」提示是否為繁中而非 tofu。
