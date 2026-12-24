# 遊戲內視窗繁中化盤點檢核表

全視窗逐一盤點：每個可開啟的視窗／面板／彈窗的繁中（zh-TW）狀態。供實機逐項複驗、
規劃剩餘燒字批次。狀態欄：✅ 繁中、❌ 英文、◐ 部分、❓ 待實機確認（碼面推斷）。

**判定依據（碼面）**：

- DOM 文字走 [`i18n.js`](../client/src/online/i18n.js) 的 `t.<section>` → 該區文字為繁中。
- 標題列燒在 `${name}/backgrnd`，由 [`tms-window-export.js`](../client/tools/tms-window-export.js)
  `WINDOWS` 清單 + `overlayWindowTitle` 疊台版頂帶 → 標題繁中。
- 頁籤／HUD／文字鈕燒字由 `tabs`/`hud`/`menu` 段 swapButtonArt/swapImageArt 置換。
- 機制見 [ui-text-localization](ui-text-localization.md)、[worldmap 記憶]、[`ui-surface.js`](../client/src/ui/ui-surface.js)。

> 燒字（baked WZ sprite）與 DOM 文字是兩層：有 `t.` 區只代表 DOM 文字繁中，視窗內若另有
> 燒進 backgrnd/sprite 的英文（欄位標頭、區段標籤、按鈕面）仍需台版圖替換才會繁中。故多個
> 「文字已繁中」的視窗，其內文燒字標籤仍標 ❓ 待實機確認。

## A. 已繁中（已實作，多數已實機複驗）

| 視窗                | 開啟方式                | 狀態       | 備註／機制                                                                                                                                   |
| ------------------- | ----------------------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| 登入框 Login        | 啟動                    | ✅         | DOM i18n + tms-login overlay（階段0）。帳號/密碼/尋找帳密木牌燒字以 DOM 疊繁中（buildMupaiLabels；台版 v113 登入已改版無對應圖）              |
| 創建角色 NewChar    | 選角→建立角色           | ✅做(待驗) | 燒字標籤走 tms-login overlay 合成：面板標題「設定角色」(charSet 標題帶)、命名木牌「角色名稱」(charName 整張)、外觀左欄 臉部/髮型/上衣/褲裙/鞋子/武器(avatarSel 6 行貼台版標籤框)。**台版 v113 UI.wz NewChar 只有這 6 行**→髮色/膚色/性別(avatarSel 2/3/8)台版無，保留英文。能力值 STR/DEX/INT/LUK 燒在骰子圖、無文字層不改。須以 `--gms` 重跑 tms-login-export 產生覆蓋表才生效 |
| 系統設定 SysOpt     | ESC→系統設定 / GameMenu | ✅         | 標題+左欄+右值+確定/取消（GPU backgrnd 方案 a）                                                                                              |
| 鍵盤設定 KeyConfig  | GameMenu / 熱鍵         | ✅         | 標題+動作磚+底四鈕。CHANGE QUICK SLOTS、固定鍵功能名（燒在 backgrnd）仍英                                                                    |
| 目錄選單 GameMenu   | ESC                     | ✅         | 標題+變更頻道/遊戲選項/系統選項/結束遊戲                                                                                                     |
| 世界地圖 WorldMap   | HUD / 快捷              | ✅做(待驗) | 地名(BaseImg)✅+hover 標頭/區標(spot/link 文字)✅+MapLink 高亮貼圖(linkImg，以 v83↔台版 origin 差換圖，不動命中 mask)做待驗。台版缺 5 鍵英文 |
| 小地圖 MiniMap      | HUD                     | ✅         | 標題+地圖(WORLD)鈕                                                                                                                           |
| 能力值 Stat         | 快捷/HUD                | ✅         | 標題 overlay + `t.stat`。內文燒字 ❓                                                                                                         |
| 角色狀態/裝備 Equip | 快捷/HUD                | ✅         | 標題 overlay + `t.equip`（parent 已複驗）                                                                                                    |
| 技能 Skill          | 快捷/HUD                | ✅         | 標題 overlay + `t.skillMacro`/skill                                                                                                          |
| 道具 Item           | 快捷/HUD                | ✅         | 標題 overlay + 5 頁籤 raster + `t.inv`                                                                                                       |
| 任務 Quest          | 快捷/HUD                | ✅         | 3 頁籤 raster + `t.quest`（不經 overlayWindowTitle）                                                                                         |
| 聊天頻道下拉        | 聊天列                  | ✅         | DOM i18n `t.chat.channels`                                                                                                                   |

## B. 缺口（本階段待燒字 — parent 回報的 1~4）

| #   | 視窗                                                       | 開啟方式                 | 狀態               | 缺什麼 / 來源                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --- | ---------------------------------------------------------- | ------------------------ | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | NPC 對話 chrome 鈕 UtilDlgEx                               | 跟 NPC 對話              | ✅已驗             | 對話文字✅；底部鈕 swapButtonArt 台版繁中（commit f634c9d）。**2026-12-07 重啟後實機複驗羅傑對話:底部「停止對話」「下頁」台版繁中,NPC 名「羅傑」、內文「嘿,今天天氣很好,對吧?」、選項「繼續」全繁中**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 2   | 拍賣場 MTS [`ui-market.js`](../client/src/ui/ui-market.js) | HUD「拍賣」/「購物商場」 | ✅已驗             | **整張繁中(兩層)**:①文字層 t.market(DOM 字串:分頁/分類/各鈕/狀態列/使用方法長文/對話/上架表單,NX→楓葉點數/mesos→楓幣,commit 2264e87)。②燒字圖層:台版 ITC.img 與 v83 幾何全同→swapImageArt(Base/backgrnd 800x600、Tab/1-5、Sell/Tab/0-4)＋swapButtonArt(購買/出價/購物車/販售登錄/搜尋/回到遊戲),走獨立惰性載入 tms-market.json(0.35MiB,不進啟動,commit 8920a71)。保留英文:OpenMS 品牌、搜尋種子 Red Potion。**2026-12-07 跑 tms-market-export 產 json + 重啟後實機複驗:左側 chrome(我的角色/等待販售/拍賣倉庫/身上道具)、分頁、分類、欄位標頭(物品名稱/登記者/價格數量/結束日)、使用方法長文(楓葉交易系統…)、楓葉點數/楓幣、販售登錄/重新整理/回到遊戲中 全繁中。唯一英文:回到遊戲中下小字 Return to Game — **已確認是台版 v113 ITC/BtExit/normal/0(78x46)原圖本來就有的雙語副標(上「回到遊戲中」大字+下「Return to Game」小字同燒一張),忠於台版,保留結案**。(更正:購物商場非此窗,見 C 區 CashShop 條)** |
| 3   | 遊戲設定 GameOpt                                           | ESC→遊戲設定             | ✅已驗(用詞待重驗) | 標題遊戲選項+12 條+接收欄 全繁中(逐標籤 DOM 疊字,台版寬 125≠v83 158 無法整張換,但 12 列 y 一致);確定/取消✅。接收置於核取方塊左側不相覆(機制 commit 6f8e9ab,**2026-12-07 已實機複驗零英文殘留**)。**用詞 2026-12-07 改台版 v113 原字(抽自 GameOpt backgrnd):密語/好友對話/邀請對話/交易申請/組隊邀請/尋找隊伍/遊戲邀請(台版無列、通用)/公會對話/公會邀請/聯盟對話/聯盟邀請/家族邀請(commit 197a423,待重驗用詞)**                                                                                                                                                                                                                                                                                                                                              |
| 4   | 熱鍵選項 ShortCut                                          | HUD 下排第四鈕           | ✅做(待驗)         | 八鈕 swapButtonArt 繁中（道具/裝備視窗/能力值/技能/社群/任務/怪物圖鑑/即時通訊）+ 標題「功能選項」整張 backgrnd swapImageArt（commit 7ebc35c）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |

## C. 待實機確認（碼面有 `t.` 區→DOM 文字應繁中；內文燒字標籤需實機看）

| 視窗                                  | 開啟方式        | 狀態   | i18n 區 / 備註                                                                                                                                                                                                              |
| ------------------------------------- | --------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 怪物圖鑑 MonsterBook                  | 熱鍵選項→怪物圖鑑 | ✅已驗     | DOM `t.monsterBook` + 燒字層(afb4d44,台版 UIWindow.img/MonsterBook 惰性載入 tms-monsterbook.json,不動 buildId)。2026-12-07 跑 export+重啟實機驗:infoPage 五欄(圖鑑最高等級/登錄卡片總數/特殊卡片數/一般卡片數/圖鑑封面)、明細分頁(基本資料/故事背景/戰利品/出沒地圖)全繁中零英文                                                                                                                                                                            |
| 商店 Shop                             | NPC 商店        | ❓     | 標題 overlay✅ + `t.shop`；欄位燒字待確認                                                                                                                                                                                   |
| 倉庫 Trunk                            | NPC 倉庫        | ❓     | 標題 overlay✅ + `t.storage`                                                                                                                                                                                                |
| 交易 TradingRoom                      | 玩家交易        | ❓     | 標題 overlay✅ + `t.trade`                                                                                                                                                                                                  |
| 角色資訊 UserInfo                     | 右鍵玩家        | ❓     | 標題+backgrnd overlay✅ + `t.userInfo`                                                                                                                                                                                      |
| 好友/使用者清單 UserList              | 快捷            | ❓     | `t.friends`/`t.social`；標題燒字待確認                                                                                                                                                                                      |
| 即時通 Messenger                      | 快捷            | ❓     | `t.messenger`；標題/鈕燒字待確認                                                                                                                                                                                            |
| 家族 Family / 家族樹 FamilyTree       | 快捷            | ❓     | `t.family`/`t.familyTree`                                                                                                                                                                                                   |
| 組隊搜尋 PartySearch                  | 快捷            | ❓     | `t.partySearch`                                                                                                                                                                                                             |
| 稱號 Title                            | 快捷            | ❓     | `t.title`                                                                                                                                                                                                                   |
| 技能巨集 SkillMacro                   | 技能窗          | ❓     | `t.skillMacro`                                                                                                                                                                                                              |
| 快速鍵設定 QuickSlotConfig            | 快捷            | ❓     | `t.quickslotConfig`                                                                                                                                                                                                         |
| 復活 Revive                           | 死亡時          | ❓     | `t.notice`? 待確認                                                                                                                                                                                                          |
| 丟錢 MesoDrop                         | 快捷            | ❓     | `t.mesoDrop`                                                                                                                                                                                                                |
| 遊戲記錄 GameLogs                     | HUD「遊戲記錄」 | ✅已驗 | 實機:標題「遊戲記錄」、「遊戲錯誤記錄」、全選、關閉遊戲記錄 全繁中(僅角落 X aria「Close GameLogs」英文,非可見字)                                                                                                                                                                                                                |
| 技能強化 EnchantSkill                 | 技能            | ❓     | `t.enhancement`                                                                                                                                                                                                             |
| 任務提示 QuestAlarm/Ready             | 自動            | ❓     | `t.questAlarm`/`t.questReady`                                                                                                                                                                                               |
| 邀請彈窗 Trade/Social Invitation      | 被邀請          | ❓     | `t.invitation`                                                                                                                                                                                                              |
| 原生提示 NativePrompt/KeyConfigNotice | 系統            | ❓     | `t.prompt`/`t.notice`                                                                                                                                                                                                       |
| 隊伍血條 PartyHP                      | 組隊            | ❓     | `t.partyHp`                                                                                                                                                                                                                 |
| 現金商城 CashShop（分頁式，ui-cash-shop.js） | HUD「購物商場」 | ✅已驗 | **獨立全英大窗,與拍賣/MTS 不同窗**。① **crash 修**(c31ff3f):ui-cash-preview.js 假 speechScene 補 addWorldContainer/removeWorldContainer,窗能開。② **文字層**(99266a0):t.cashShop DOM 整組繁中。③ **燒字層**(a2af5a6):台版 CashShop.img swapImageArt/swapButtonArt + 惰性載入 tms-cashshop.json。④ **補做**(97846b8+6c0e94b):幫助頁 PicturePlate/HowTo 台版繁中圖、子分頁使用方法/送禮說明、coupon 提示、MOVE ALL、身上道具分類頁籤 Base/Tab2(裝備/消耗/安裝/其他/現金)。**2026-12-07 三輪退回補做後實機全窗過關**:主分頁(主目錄/裝備/消耗/功能/其他/寵物/套裝/幫助/購物車)、查詢道具/人氣商品、擴充各欄位、cash 分類、儲值點數/查詢點數餘額/兌換序號/離開現金商城、幫助頁長文、身上道具頁籤 全繁中。**保留(台版原生)**:GASH餘額/CASH點數(台版現金貨幣用語,幫助圖內文本身即此)、回到遊戲中下 Return to Game(台版 CSStatus/BtExit 雙語)、送禮子頁(台版缺 HowToGift 圖)、分頁頁碼 < 1 >。需跑 `tms-cashshop-export`+重啟 |
| 商店街 Shop（NPC）/EnchantSkill       | NPC             | ❓     | 同上                                                                                                                                                                                                                        |
| 登入/選角 角色資訊標籤                | 登入後選角      | ✅已驗 | 可見燒字(職業/名聲/力量/敏捷/智力/幸運/等級)本就走台版 charInfo 覆蓋(tms-login.json images.charInfo,exportCharInfo 183×152→183×115,login-backdrop.js swapImageArt);2026-12-07 parent 誤讀 aria 當英文。aria 標籤 commit 51c92f2 補繁中(職業：初心者/等級：1/力量：12/幸運：4…),木牌選擇角色/新建角色/刪除角色繁中。實機已驗 |

## 建議批次順序（B 區）

1. **NPC 對話 chrome 鈕（#1）** — 可見度最高（每次對話都看到）、UI.wz UtilDlgEx 鈕圖，機制清楚（swapButtonArt/swapImageArt）。
2. **熱鍵選項 ShortCut（#4）** — 標題+8 項，範圍小、清楚。
3. **遊戲設定 GameOpt（#3）** — 標題+12 條+ALLOW，與 SysOpt 同型（layoutSettings），可借方案 a 或逐標籤。
4. **拍賣場 MTS（#2）** — 最大，分頁+欄位+鈕+硬字串，需 i18n 新增 `t.market` + 多張台版圖，獨立較大批。

之後再依 C 區實機結果補做新發現缺口。界線：NPC 對話劇本（String.wz）不動；能走 runtime overlay 就不動 buildId。

## 待確認（parent/使用者）

- **世界地圖傳送點地上浮標「Portal」**：世界地圖圖面上傳送點的地上小浮標顯示英文「Portal」，
  待確認是否要繁中（傳送點/傳送門）。來源待查（可能燒在 WorldMapHelper 或 catalog）。
