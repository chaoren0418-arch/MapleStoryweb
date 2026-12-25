# 自訂 client↔server 網路協定設計書(v113 重構)

> 建立 2026-12-25。對象:台版 MapleStory v113 瀏覽器版重構專案(PixiJS 前端 ↔ Java 伺服器)。
> 定位:**實作前的參考文件(reference-grade)**。與 [`docs/refactor-plan.md`](../refactor-plan.md) 第 11 項決策(自訂協定、非原生封包)對應,本文件是其協定層的細節展開。
> 活文件:實作中若推翻某設計,更新對應段落並記原因。

## 關鍵前提(務必先讀)

- **不沿用原生 MapleStory 協定**。不要原生 opcode 數字、不要 `MapleAESOFB` / shanda(`MapleCustomEncryption`)加解密、不要原生 4-byte 長度檔頭。**整套 wire 協定由我們自己定義**。
- Transport 走 **WebSocket Secure(WSS)**,經 **Cloudflare**(TLS 在 Cloudflare 終止,參考計畫書第 7 項 Cloudflare Tunnel)。
- 伺服器**保留台版 v113 的 domain 邏輯 + 腳本**(handler 的遊戲規則、NPC script、掉寶、戰鬥公式…),**只換掉最外層的 wire 序列化/傳輸層**。
- 本文件所列 opcode **名稱**來自真實程式碼,是「語意訊息清單」;**數字刻意不抄**(見 [§1.1 的重要發現](#11-重要發現opcode-數字是執行期外掛的別信內嵌值))。

---

## 目錄

1. [訊息目錄(最重要)](#1-訊息目錄最重要)
   - 1.1 [重要發現:opcode 數字是執行期外掛的](#11-重要發現opcode-數字是執行期外掛的別信內嵌值)
   - 1.2 [伺服器收送封包的真實路徑(wire seam 全貌)](#12-伺服器收送封包的真實路徑wire-seam-全貌)
   - 1.3 [訊息分組(依領域)](#13-訊息分組依領域)
2. [Netty WebSocket 骨架(借 L1J)](#2-netty-websocket-骨架借-l1j)
3. [協定設計提案](#3-協定設計提案)
4. [伺服器接縫(server seam)](#4-伺服器接縫server-seam)
5. [client↔server 共用 schema + 對照測試](#5-clientserver-共用-schema--對照測試)
6. [Phase 1 最小集](#6-phase-1-最小集)
7. [待深入](#7-待深入)

---

## 1. 訊息目錄(最重要)

本章把「原生協定在做什麼」對應到「我們自訂協定必須承載什麼」。來源是台版 v113 伺服器(OdinMS 血統)的 opcode 列舉 + 中央 dispatcher + handler 類。

讀出來源(皆唯讀參考,repo 外 live input):

- C→S 列舉:[`src/handling/RecvPacketOpcode.java`](file:///D:/楓之谷web/參考資源/TWMSv113/src/handling/RecvPacketOpcode.java)
- S→C 列舉:[`src/handling/SendPacketOpcode.java`](file:///D:/楓之谷web/參考資源/TWMSv113/src/handling/SendPacketOpcode.java)
- 中央 dispatcher(C→S opcode → handler 方法):[`src/handling/MapleServerHandler.java`](file:///D:/楓之谷web/參考資源/TWMSv113/src/handling/MapleServerHandler.java) 的 `handlePacket(RecvPacketOpcode, ...)` switch
- handler 類:`src/handling/channel/handler/*.java`、`src/handling/login/handler/*.java`、`src/handling/cashshop/handler/*.java`
- S→C builder:`src/tools/MaplePacketCreator.java` 與 `src/tools/packet/*.java`

### 1.1 重要發現:opcode 數字是執行期外掛的,別信內嵌值

`RecvPacketOpcode` / `SendPacketOpcode` 的建構子雖帶了數字(例如 `MOVE_PLAYER(0x21)`),但 class 的 `static {}` 區塊會呼叫 `reloadValues()`,從外部檔案 `recv.properties` / `send.properties`(或 classpath `properties/`)載入、用 `ExternalCodeTableGetter.populateValues(...)` **覆寫**所有數值。原始碼內嵌的數字是**預設/過時值**,很多 enum 甚至沒給數字(`-2`)。

**結論**:列舉成員的**名稱**才是穩定的語意識別。我們自訂協定時只取語意,不抄這些數字——這也剛好符合「不沿用原生協定」的前提。

### 1.2 伺服器收送封包的真實路徑(wire seam 全貌)

這決定了我們要替換哪一層、保留哪一層。

**Inbound(C→S):**

1. Netty 收 bytes → `src/handling/mina/MaplePacketDecoder.java` 剝掉 4-byte MapleAES 長度頭並解密;
2. `MapleServerHandler.channelRead()`(同檔)讀 **2-byte LE opcode**(`slea.readShort()`),線性比對 `RecvPacketOpcode.values()`;
3. 命中後呼叫 `handlePacket(recv, slea, c, cs)` 的大 switch,分派到對應 handler 方法。
   - 連線建立時在 `channelActive()` 送 `LoginPacket.getHello(...)` 做原生 IV 交換;本專案要整段拿掉。

**Outbound(S→C):**

1. handler 邏輯呼叫 `MaplePacketCreator.xxx()`(或 `tools/packet/*Packet.xxx()`),**回傳 `byte[]`**:內容是 `[2-byte LE opcode][LE 欄位…]`;
2. `c.getSession().writeAndFlush(byte[])`(`getSession()` 是 Netty `Channel`,見 `client/MapleClient.java:134`);
3. [`src/handling/mina/MaplePacketEncoder.java`](file:///D:/楓之谷web/參考資源/TWMSv113/src/handling/mina/MaplePacketEncoder.java) 在 `encode()` 前置 4-byte MapleAES 頭、做 AES-OFB `crypt()`,`server.crypt=true` 時再逐 byte `^= 0xC`。

**我們要替換的**:步驟 1(decoder/剝頭解密)、opcode 的 2-byte LE 掃描、以及 outbound 的 encoder(加頭加密)與 `MaplePacketCreator` 的 byte 佈局。
**我們要保留的**:`handlePacket` 的分派語意、各 handler 方法的遊戲邏輯、`MaplePacketCreator` 的「要送哪些欄位」這份語意(只換成我們的 serializer 輸出)。細節見 [§4](#4-伺服器接縫server-seam)。

### 1.3 訊息分組(依領域)

每組標方向與對應 TWMS handler/類(路徑相對 `D:\楓之谷web\參考資源\TWMSv113\src\`)。opcode 一律用**名稱**。

#### A. 登入 / 伺服器列表 / 角色列表 / 選角(Login Server)

Handler:`handling/login/handler/CharLoginHandler.java`(分派見 `MapleServerHandler.handlePacket` LOGIN 段);S→C builder:`tools/packet/LoginPacket.java`。

| 方向 | 訊息(語意) | 對應 TWMS |
|---|---|---|
| C→S | `LOGIN_PASSWORD` 帳密登入 | `CharLoginHandler.handleLogin` |
| C→S | `SERVERLIST_REQUEST` 要世界列表 | `CharLoginHandler.ServerListRequest` |
| C→S | `SERVERSTATUS_REQUEST` 要人數狀態 | `CharLoginHandler.ServerStatusRequest` |
| C→S | `CHARLIST_REQUEST` 要某世界角色列表 | `CharLoginHandler.CharlistRequest` |
| C→S | `CHECK_CHAR_NAME` 檢查角色名可用 | `CharLoginHandler.checkCharName` |
| C→S | `CREATE_CHAR` / `DELETE_CHAR` 建/刪角 | `handleCreateCharacter` / `handleDeleteCharacter` |
| C→S | `CHAR_SELECT` 選角(回傳 channel IP) | `handleSelectCharacter` |
| C→S | `SET_GENDER` 設定性別 | `SetGenderRequest` |
| C→S | `PLAYER_LOGGEDIN` 進頻道/CS 前出示 charId | `InterServerHandler.LoggedIn` |
| C→S | `CLIENT_LOGOUT` 登出 | `PlayerHandler.handleLogout` |
| S→C | `LOGIN_STATUS` 登入結果/錯誤碼 | `LoginPacket.getLoginFailed` 等 |
| S→C | `SERVERLIST` / `SERVERSTATUS` 世界與人數 | `LoginPacket.getServerList` |
| S→C | `CHARLIST` 角色清單 | `LoginPacket.getCharList` |
| S→C | `SERVER_IP` 選角後給頻道連線資訊 | `LoginPacket.getServerIP` |
| S→C | `CHAR_NAME_RESPONSE` 名字可用否 | `LoginPacket.charNameResponse` |
| S→C | `ADD_NEW_CHAR_ENTRY` 建角成功 | `LoginPacket.addNewCharEntry` |
| S→C | `DELETE_CHAR_RESPONSE` 刪角結果 | `LoginPacket.deleteCharResponse` |
| S→C | `CHOOSE_GENDER` / `GENDER_SET` 性別流程 | `LoginPacket` |
| S→C | `RELOG_RESPONSE` 允許重新登入 | `MaplePacketCreator.getRelogResponse` |

> **連線/系統層(非遊戲語意,但協定要處理)**:`PONG`(C→S,心跳回應)↔ `PING`(S→C);`HELLO_LOGIN`/`HELLO_CHANNEL`(原生握手,**本專案改用我們自己的 handshake,見 §3**);`CLIENT_ERROR`、`CLIENT_FEEDBACK`、`STRANGE_DATA`(客戶端錯誤回報,可保留為診斷訊息或丟棄)。

#### B. 換頻道 / 現金商店 / 拍賣場(InterServer / CashShop / MTS)

Handler:`handling/channel/handler/InterServerHandler.java`、`handling/cashshop/handler/CashShopOperation.java`、`handling/cashshop/handler/MTSOperation.java`。

| 方向 | 訊息 | 對應 TWMS |
|---|---|---|
| C→S | `CHANGE_CHANNEL` 換頻道 | `InterServerHandler.ChangeChannel` |
| C→S | `ENTER_CASH_SHOP` / `ENTER_MTS` 進 CS / 拍賣 | `InterServerHandler.EnterCashShop` / NPC 9010000 |
| C→S | `CASHSHOP_OPERATION` 買現金商品 | `CashShopOperation.BuyCashItem` |
| C→S | `COUPON_CODE` 兌換序號 | `CashShopOperation.CouponCode` |
| C→S | `CS_UPDATE` 要 CS 狀態更新 | `CashShopOperation.sendCashShopUpdate` |
| C→S | `TOUCHING_MTS` / `MTS_TAB` 拍賣操作 | `MTSOperation.*` |
| S→C | `CHANGE_CHANNEL` / `CHANNEL_SELECTED` 換頻結果 | `MaplePacketCreator` |
| S→C | `SET_CASH_SHOP` / `SET_ITC` 進 CS/拍賣場景 | `MTSCSPacket` |
| S→C | `CS_UPDATE` / `CS_OPERATION` CS 資料與結果 | `MTSCSPacket` |
| S→C | `GET_MTS_TOKENS` / `MTS_OPERATION` 拍賣結果 | `MTSCSPacket` |

#### C. 進出地圖 / 傳送門 / 場景切換

Handler:`handling/channel/handler/PlayerHandler.java`(`ChangeMap`、`ChangeMapSpecial`、`InnerPortal`、`TrockAddMap`)、`PlayersHandler.UseDoor`。

| 方向 | 訊息 | 對應 TWMS |
|---|---|---|
| C→S | `CHANGE_MAP` 走傳送門/指令換圖(CS 內則是離開 CS) | `PlayerHandler.ChangeMap` / `CashShopOperation.LeaveCashShop` |
| C→S | `CHANGE_MAP_SPECIAL` 腳本/座標型傳送門 | `PlayerHandler.ChangeMapSpecial` |
| C→S | `USE_INNER_PORTAL` 地圖內小傳送 | `PlayerHandler.InnerPortal` |
| C→S | `TROCK_ADD_MAP` 記錄石傳送點 | `PlayerHandler.TrockAddMap` |
| C→S | `USE_DOOR` 使用魔法門 | `PlayersHandler.UseDoor` |
| S→C | **`SET_FIELD`**(進場景/warpToMap,載入整張圖的初始狀態) | `MaplePacketCreator`(`getWarpToMap` 類) |
| S→C | `CURRENT_MAP_WARP` / `MAP_TRANSFER_RESULT` 傳送結果 | `MaplePacketCreator` |
| S→C | `SPAWN_PORTAL` / `SPAWN_DOOR` / `REMOVE_DOOR` 門 | `MaplePacketCreator.spawnPortal` / `removeDoor` |
| S→C | `MAP_BLOCKED` / `SERVER_BLOCKED` 不可進 | `MaplePacketCreator` |
| S→C | `BOSS_ENV` / `MOVE_ENV` / `CLEAR_BACK_EFFECT` 場景環境/機關 | `MaplePacketCreator` |

> `SET_FIELD` 是進圖後第一個大封包:帶角色自身完整狀態 + 地圖 context。我們協定對應成「進場景快照(scene enter snapshot)」,見 §3 的實體同步策略。

#### D. 實體生成 / 消失(玩家、怪、NPC、掉落物、召喚、反應爐…)

多半由 map 的 spawn/despawn 廣播送出;C→S 僅「控制權/請求 spawn」少數。S→C builder 散在 `MaplePacketCreator` 與 `MobPacket`。

| 方向 | 訊息 | 說明 / 對應 |
|---|---|---|
| S→C | `SPAWN_PLAYER` / `REMOVE_PLAYER_FROM_MAP` | 其他玩家進出視野 `MaplePacketCreator.spawnPlayerMapobject` / `removePlayerFromMap` |
| S→C | `SPAWN_NPC` / `REMOVE_NPC` / `SPAWN_NPC_REQUEST_CONTROLLER` | NPC `MaplePacketCreator.spawnNPC` 等 |
| S→C | `SPAWN_MONSTER` / `SPAWN_MONSTER_CONTROL` / `KILL_MONSTER` | 怪生成/控制/死亡 `MobPacket` |
| S→C | `DROP_ITEM_FROM_MAPOBJECT` / `REMOVE_ITEM_FROM_MAP` | 掉落物生成/消失 `MaplePacketCreator.dropItemFromMapObject` / `removeItemFromMap` |
| S→C | `SPAWN_SUMMON` / `REMOVE_SUMMON` / `SPAWN_PET` | 召喚獸/寵物(他人) |
| S→C | `REACTOR_SPAWN` / `REACTOR_DESTROY` | 反應爐 |
| S→C | `SPAWN_HIRED_MERCHANT` / `DESTROY_HIRED_MERCHANT` | 精靈商人攤位 |
| S→C | `SET_MAP_OBJECT_VISIBLE` / `SPAWN_MIST` / `REMOVE_MIST` | 可見性/煙霧 |

#### E. 移動同步

Handler:`PlayerHandler.MovePlayer`、`MobHandler.MoveMonster`、`SummonHandler.MoveSummon`、`PetHandler.MovePet`;**移動資料解析共用** [`handling/channel/handler/MovementParse.java`](file:///D:/楓之谷web/參考資源/TWMSv113/src/handling/channel/handler/MovementParse.java)(`parseMovement(lea, kind)`,kind:1=玩家 2=怪 3=寵 4=召喚 5=龍,解出一串 `LifeMovementFragment`:位移/跳躍/狀態/停留)。

| 方向 | 訊息 | 對應 |
|---|---|---|
| C→S | `MOVE_PLAYER` 自身移動串 | `PlayerHandler.MovePlayer` → `MovementParse` |
| C→S | `MOVE_LIFE` 怪移動(client 是該怪的 controller) | `MobHandler.MoveMonster` |
| C→S | `MOVE_SUMMON` / `MOVE_PET` 召喚/寵移動 | `SummonHandler` / `PetHandler` |
| C→S | `AUTO_AGGRO` 回報怪仇恨 | `MobHandler.handleAutoAggro` |
| S→C | `MOVE_PLAYER` 廣播他人移動 | `MaplePacketCreator.movePlayer` |
| S→C | `MOVE_MONSTER` / `MOVE_MONSTER_RESPONSE` 怪移動與校正 | `MobPacket` |
| S→C | `MOVE_SUMMON` / `MOVE_PET` / `MOVE_PLATFORM` | `MaplePacketCreator` |

> 移動是最高頻訊息(TWMS 把它列入 `isSpamHeader` 跳過 log)。我們協定要把移動設計成精簡二進位 + 適度 server 權威校正,見 §3。

#### F. 聊天 / 表情

Handler:`handling/channel/handler/ChatHandler.java`、`PlayerHandler.ChangeEmotion`。

| 方向 | 訊息 | 對應 |
|---|---|---|
| C→S | `GENERAL_CHAT` 一般喊話 | `ChatHandler.GeneralChat` |
| C→S | `PARTYCHAT` 隊/友/公會頻道 | `ChatHandler.Others` |
| C→S | `WHISPER` 密語/查詢 | `ChatHandler.WhisperFind` |
| C→S | `MESSENGER` 聊天視窗(多人) | `ChatHandler.Messenger` |
| C→S | `FACE_EXPRESSION` 表情 | `PlayerHandler.ChangeEmotion` |
| S→C | `CHATTEXT` 地圖喊話(氣泡) | `MaplePacketCreator.getChatText` |
| S→C | `MULTICHAT` 隊/友/公會 | `MaplePacketCreator` |
| S→C | `WHISPER` / `SPOUSE_CHAT` 密語/配偶 | `MaplePacketCreator` |
| S→C | `MESSENGER` 聊天室狀態 | `MaplePacketCreator` |
| S→C | `FACIAL_EXPRESSION` 他人表情 | `MaplePacketCreator.facialExpression` |
| S→C | `SERVERMESSAGE` 系統/跑馬燈 | `MaplePacketCreator.serverMessage` / `broadcastMessage` |

#### G. 攻擊 / 傷害 / 死亡

Handler:`PlayerHandler`(`closeRangeAttack`/`rangedAttack`/`MagicDamage`/`TakeDamage`)、`MobHandler`、`SummonHandler`;傷害解析 `handling/channel/handler/DamageParse.java`、`AttackInfo.java`、`AttackType.java`。

| 方向 | 訊息 | 對應 |
|---|---|---|
| C→S | `CLOSE_RANGE_ATTACK` 近戰 | `PlayerHandler.closeRangeAttack` |
| C→S | `RANGED_ATTACK` 遠程 | `PlayerHandler.rangedAttack` |
| C→S | `MAGIC_ATTACK` 魔法 | `PlayerHandler.MagicDamage` |
| C→S | `PASSIVE_ENERGY` 能量充填攻擊 | `PlayerHandler.closeRangeAttack(energy=true)` |
| C→S | `TAKE_DAMAGE` 自身受傷回報 | `PlayerHandler.TakeDamage` |
| C→S | `SUMMON_ATTACK` / `DAMAGE_SUMMON` 召喚攻擊/受傷 | `SummonHandler` |
| C→S | `HYPNOTIZE_DMG` / `FRIENDLY_DAMAGE` / `MONSTER_BOMB` | `MobHandler` |
| S→C | `CLOSE_RANGE_ATTACK` / `RANGED_ATTACK` / `MAGIC_ATTACK` / `ENERGY_ATTACK` 廣播他人攻擊動畫 | `MaplePacketCreator` |
| S→C | `DAMAGE_PLAYER` 他人受傷 | `MaplePacketCreator.damagePlayer` |
| S→C | `DAMAGE_MONSTER` / `KILL_MONSTER` / `SHOW_MONSTER_HP` 怪傷血/死亡 | `MobPacket` |
| S→C | `APPLY_MONSTER_STATUS` / `CANCEL_MONSTER_STATUS` / `MONSTER_PROPERTIES` 怪異常狀態 | `MobPacket` |
| S→C | `HIT_BY_USER` PvP/碰撞 | `MaplePacketCreator` |

> 攻擊封包是**作弊重災區**:TWMS 在 handler 內做傷害上限、冷卻、tick 驗證。我們協定維持「client 報 intent、server 算結果並廣播」的權威模型(見 §3)。

#### H. 掉寶 / 撿取 / 金錢

| 方向 | 訊息 | 對應 |
|---|---|---|
| C→S | `MESO_DROP` 丟錢 | `PlayerHandler.DropMeso` |
| C→S | `ITEM_PICKUP` 撿地上物 | `InventoryHandler.PlayerPickup` |
| C→S | `PET_LOOT` 寵物撿物 | `InventoryHandler.PetPickup` |
| S→C | `DROP_ITEM_FROM_MAPOBJECT` / `REMOVE_ITEM_FROM_MAP` 掉落物生成/撿走 | `MaplePacketCreator` |
| S→C | `SHOW_MESO_GAIN` / `SHOW_ITEM_GAIN_INCHAT` 獲得提示 | `MaplePacketCreator.getShowItemGain` |
| S→C | `SHOW_MAGNET` 寵/技能吸物 | `MaplePacketCreator` |

#### I. 背包 / 裝備 / 卷軸 / 製作

Handler:`handling/channel/handler/InventoryHandler.java`、`ItemMakerHandler.java`。

| 方向 | 訊息 | 對應 |
|---|---|---|
| C→S | `ITEM_MOVE` / `ITEM_SORT` / `ITEM_GATHER` 整理搬移 | `InventoryHandler.ItemMove/ItemSort/ItemGather` |
| C→S | `USE_ITEM` / `USE_CASH_ITEM` / `CANCEL_ITEM_EFFECT` 使用道具 | `InventoryHandler` |
| C→S | `USE_UPGRADE_SCROLL` / `USE_POTENTIAL_SCROLL` / `USE_EQUIP_SCROLL` 卷軸 | `InventoryHandler.UseUpgradeScroll` |
| C→S | `USE_MAGNIFY_GLASS` 放大鏡鑑定 | `InventoryHandler.UseMagnify` |
| C→S | `USE_SUMMON_BAG` / `USE_SKILL_BOOK` / `USE_CATCH_ITEM` / `USE_MOUNT_FOOD` / `USE_TREASUER_CHEST` / `REWARD_ITEM` | `InventoryHandler` 各法 |
| C→S | `USE_SCRIPTED_NPC_ITEM` 觸發腳本的道具 | `InventoryHandler.UseScriptedNPCItem` |
| C→S | `ITEM_MAKER` 製作 | `ItemMakerHandler.ItemMaker` |
| C→S | `ITEM_UNLOCK` / `REPAIR` / `REPAIR_ALL` | `PlayersHandler` / `NPCHandler.repair` |
| S→C | `MODIFY_INVENTORY_ITEM` / `UPDATE_INVENTORY_SLOT` 背包增刪改(核心) | `MaplePacketCreator.modifyInventory` |
| S→C | `SHOW_SCROLL_EFFECT` / `SHOW_ITEM_EFFECT` / `SHOW_EQUIP_EFFECT` 強化動畫 | `MaplePacketCreator` |
| S→C | `SHOW_POTENTIAL_EFFECT` / `SHOW_POTENTIAL_RESET` 潛能 | `MaplePacketCreator.getPotentialEffect` |
| S→C | `GATHER_ITEM_RESULT` / `SORT_ITEM_RESULT` 整理結果 | `MaplePacketCreator` |
| S→C | `REPAIR_WINDOW` 修理視窗 | `MaplePacketCreator` |

#### J. NPC 對話 / 腳本 / 任務

Handler:`handling/channel/handler/NPCHandler.java`;腳本引擎 `scripting/NPCScriptManager.java`。

| 方向 | 訊息 | 對應 |
|---|---|---|
| C→S | `NPC_TALK` 點 NPC 開對話 | `NPCHandler.handleNPCTalk` |
| C→S | `NPC_TALK_MORE` 對話選項/下一步 | `NPCHandler.NPCMoreTalk` |
| C→S | `NPC_ACTION` NPC 動畫同步(高頻,spam) | `NPCHandler.handleNPCAnimation` |
| C→S | `QUEST_ACTION` 接/交/放棄任務 | `NPCHandler.QuestAction` |
| C→S | `UPDATE_QUEST` / `USE_ITEM_QUEST` 任務進度/道具 | `NPCHandler.UpdateQuest` / `UseItemQuest` |
| S→C | `NPC_TALK` 對話框內容(say/menu/yesno/text…) | `MaplePacketCreator`(對話系列) |
| S→C | `SCRIPT_PROGRESS_MESSAGE` 腳本訊息 | `MaplePacketCreator` |
| S→C | `NPC_ACTION` 廣播 NPC 動作 | `MaplePacketCreator` |
| S→C | `UPDATE_QUEST_INFO` / `SHOW_QUEST_COMPLETION` 任務更新/完成 | `MaplePacketCreator` |

> 這組與本專案既有的「NPC 對話繁中層」直接相關(見專案 memory `i18n-npc-dialogue` 等):`NPC_TALK` 的文字就是繁中注入點。自訂協定時建議把對話文字欄位設成 UTF-8 字串(原生是特殊編碼),直接受益。

#### K. 商店 / 倉庫 / 精靈商人 / 快遞(Duey)

Handler:`NPCHandler`(`handleNPCShop`/`handleStorage`)、`PlayerInteractionHandler`、`HiredMerchantHandler`、`DueyHandler`。

| 方向 | 訊息 | 對應 |
|---|---|---|
| C→S | `NPC_SHOP` 買/賣/充值商店 | `NPCHandler.handleNPCShop` |
| C→S | `STORAGE` 倉庫存取 | `NPCHandler.handleStorage` |
| C→S | `USE_HIRED_MERCHANT` / `MERCH_ITEM_STORE` / `CP_HiredMerchantRemoteControl` 精靈商人 | `HiredMerchantHandler` / `PlayerInteractionHandler` |
| C→S | `DUEY_ACTION` 快遞 | `DueyHandler.DueyOperation` |
| S→C | `OPEN_NPC_SHOP` / `CONFIRM_SHOP_TRANSACTION` 商店視窗/成交 | `MaplePacketCreator.getNPCShop` / `confirmShopTransaction` |
| S→C | `OPEN_STORAGE` 倉庫視窗 | `MaplePacketCreator` |
| S→C | `SPAWN_HIRED_MERCHANT` / `UPDATE_HIRED_MERCHANT` / `DESTROY_HIRED_MERCHANT` / `MERCH_ITEM_MSG` / `MERCH_ITEM_STORE` | `PlayerShopPacket` |
| S→C | `DUEY` 快遞視窗 | `MaplePacketCreator` |

#### L. 交易 / 玩家互動(PlayerInteraction)

`PLAYER_INTERACTION` 是一個**多功能子操作 opcode**:交易、商店攤位、miniroom、owl 等由第一個 byte 的子碼區分。Handler:`handling/channel/handler/PlayerInteractionHandler.java`。

| 方向 | 訊息 | 對應 |
|---|---|---|
| C→S | `PLAYER_INTERACTION` 交易/攤位/miniroom(含子碼) | `PlayerInteractionHandler.PlayerInteraction` |
| S→C | `PLAYER_INTERACTION` 對應回應 | `MaplePacketCreator` / `PlayerShopPacket` |
| S→C | `ANNOUNCE_PLAYER_SHOP` / `UPDATE_CHAR_BOX` 攤位告示/頭上框 | `MaplePacketCreator` |

> 設計自訂協定時,建議把這個「大雜燴 opcode」**拆成數個語意獨立的訊息**(trade.invite / trade.setItems / shop.buy…),避免沿用原生的子碼巢狀。

#### M. 組隊 / 組隊搜尋

Handler:`handling/channel/handler/PartyHandler.java`;世界層 `handling/world/MapleParty.java`、`PartyOperation.java`。

| 方向 | 訊息 | 對應 |
|---|---|---|
| C→S | `PARTY_OPERATION` 建隊/邀請/踢/轉讓… | `PartyHandler.PartyOperatopn` |
| C→S | `DENY_PARTY_REQUEST` 拒絕邀請 | `PartyHandler.DenyPartyRequest` |
| C→S | `PARTY_SEARCH_START` / `PARTY_SEARCH_STOP` 組隊搜尋 | `PartyHandler.PartySearchStart/Stop` |
| S→C | `PARTY_OPERATION` 隊伍狀態 | `MaplePacketCreator` |
| S→C | `UPDATE_PARTYMEMBER_HP` 隊友血量 | `MaplePacketCreator` |

#### N. 好友(Buddy)

Handler:`handling/channel/handler/BuddyListHandler.java`。

| 方向 | 訊息 | 對應 |
|---|---|---|
| C→S | `BUDDYLIST_MODIFY` 加/刪/分組好友 | `BuddyListHandler.BuddyOperationHandler` |
| S→C | `BUDDYLIST` 好友清單/上下線 | `MaplePacketCreator` |

#### O. 公會 / 聯盟 / 公告板(BBS)

Handler:`GuildHandler.java`、`AllianceHandler.java`、`BBSHandler.java`;世界層 `handling/world/guild/`。

| 方向 | 訊息 | 對應 |
|---|---|---|
| C→S | `GUILD_OPERATION` / `DENY_GUILD_REQUEST` 公會操作 | `GuildHandler` |
| C→S | `ALLIANCE_OPERATION` / `DENY_ALLIANCE_REQUEST` 聯盟操作 | `AllianceHandler.HandleAlliance` |
| C→S | `BBS_OPERATION` 公會公告板 | `BBSHandler.HandleBBS` |
| S→C | `GUILD_OPERATION` / `ALLIANCE_OPERATION` 狀態 | `MaplePacketCreator` |
| S→C | `GUILD_NAME_CHANGED` / `GUILD_MARK_CHANGED` 名稱/徽章廣播 | `MaplePacketCreator` |
| S→C | `BBS_OPERATION` 公告內容 | `MaplePacketCreator` |

#### P. 家族(Family)

Handler:`handling/channel/handler/FamilyHandler.java`;世界層 `handling/world/family/`;S→C builder `tools/packet/FamilyPacket.java`。

| 方向 | 訊息 | 對應 |
|---|---|---|
| C→S | `REQUEST_FAMILY` / `OPEN_FAMILY` 查看家族 | `FamilyHandler.RequestFamily/OpenFamily` |
| C→S | `FAMILY_OPERATION` / `USE_FAMILY` / `FAMILY_PRECEPT` / `FAMILY_SUMMON` 操作 | `FamilyHandler.*` |
| C→S | `DELETE_JUNIOR` / `DELETE_SENIOR` / `ACCEPT_FAMILY` 關係變更 | `FamilyHandler.*` |
| S→C | `FAMILY_INFO_RESULT` / `FAMILY_CHART_RESULT` / `FAMILY_RESULT` 等一整組 | `FamilyPacket` |
| S→C | `FAMILY_JOIN_REQUEST(_RESULT)` / `FAMILY_PRIVILEGE_LIST` / `FAMILY_SUMMON_REQUEST` | `FamilyPacket` |

#### Q. 狀態更新:HP / MP / EXP / 等級 / 能力點 / 外觀

Handler:`handling/channel/handler/StatsHandling.java`、`PlayerHandler`(`Heal`、`CharInfoRequest`、`ChangeKeymap`、`ChangeSkillMacro`)、`PlayersHandler`(`GiveFame`、`UpdateCharInfo`、`TransformPlayer`)。

| 方向 | 訊息 | 對應 |
|---|---|---|
| C→S | `HEAL_OVER_TIME` 回血回魔 tick(spam) | `PlayerHandler.Heal` |
| C→S | `DISTRIBUTE_AP` / `AUTO_ASSIGN_AP` 加能力點 | `StatsHandling.DistributeAP/AutoAssignAP` |
| C→S | `DISTRIBUTE_SP` 加技能點 | `StatsHandling.DistributeSP` |
| C→S | `GIVE_FAME` 給名聲 | `PlayersHandler.GiveFame` |
| C→S | `CHAR_INFO_REQUEST` 查看他人角色資訊 | `PlayerHandler.CharInfoRequest` |
| C→S | `UPDATE_CHAR_INFO` | `PlayersHandler.UpdateCharInfo` |
| C→S | `CHANGE_KEYMAP` / `SKILL_MACRO` 快捷鍵/技能巨集 | `PlayerHandler.ChangeKeymap/ChangeSkillMacro` |
| C→S | `MONSTER_BOOK_COVER` 怪物圖鑑封面 | `PlayerHandler.ChangeMonsterBookCover` |
| S→C | `UPDATE_STATS` 數值更新(HP/MP/EXP/能力…核心) | `MaplePacketCreator`(`updatePlayerStats`) |
| S→C | `SHOW_STATUS_INFO` 提示訊息(含獲得經驗/掉落) | `MaplePacketCreator.getShowStatusInfo` |
| S→C | `LEVEL_UPDATE` / `JOB_UPDATE` 升級/轉職廣播 | `MaplePacketCreator` |
| S→C | `FAME_RESPONSE` 名聲結果 | `MaplePacketCreator.getFameResponse` |
| S→C | `CHAR_INFO` 他人角色資訊視窗 | `MaplePacketCreator.charInfo` |
| S→C | `UPDATE_CHAR_LOOK` / `AVARTAR_MODFIED` 外觀變更廣播 | `MaplePacketCreator.updateCharLook` |
| S→C | `KEYMAP` / `SKILL_MACRO` 快捷鍵/巨集下發 | `MaplePacketCreator` |
| S→C | `SHOW_FOREIGN_EFFECT` 他人特效(升級/技能) | `MaplePacketCreator` |

#### R. 技能 / Buff

Handler:`PlayerHandler`(`SpecialMove`、`SkillEffect`、`CancelBuffHandler`、`AranCombo`、`ThrowGrenade`)。狀態持有:`handling/world/PlayerBuffStorage.java`。

| 方向 | 訊息 | 對應 |
|---|---|---|
| C→S | `SPECIAL_MOVE` 施放技能(含 buff/召喚/位移) | `PlayerHandler.SpecialMove` |
| C→S | `SKILL_EFFECT` 技能前搖效果 | `PlayerHandler.SkillEffect` |
| C→S | `CANCEL_BUFF` / `CANCEL_DEBUFF` 取消狀態 | `PlayerHandler.CancelBuffHandler` |
| C→S | `ARAN_COMBO` 阿蘭連擊 | `PlayerHandler.AranCombo` |
| C→S | `CP_UserThrowGrenade` 擲彈 | `PlayerHandler.ThrowGrenade` |
| S→C | `GIVE_BUFF` / `CANCEL_BUFF` 自身 buff 開關 | `MaplePacketCreator.giveBuff` |
| S→C | `GIVE_FOREIGN_BUFF` / `CANCEL_FOREIGN_BUFF` 他人 buff 圖示 | `MaplePacketCreator` |
| S→C | `TEMP_STATS` / `TEMP_STATS_RESET` 臨時數值 | `MaplePacketCreator` |
| S→C | `UPDATE_SKILLS` / `SKILL_USE_RESULT` 技能表/施放結果 | `MaplePacketCreator.updateSkills` |
| S→C | `SKILL_EFFECT` / `CANCEL_SKILL_EFFECT` 他人技能動畫 | `MaplePacketCreator` |
| S→C | `COOLDOWN` 冷卻 | `MaplePacketCreator.skillCooldown` |

#### S. 寵物(Pet)

Handler:`handling/channel/handler/PetHandler.java`;S→C builder `tools/packet/PetPacket.java`。

| 方向 | 訊息 | 對應 |
|---|---|---|
| C→S | `SPAWN_PET` 召出/收回寵物 | `PetHandler.SpawnPet` |
| C→S | `MOVE_PET` / `PET_CHAT` / `PET_COMMAND` | `PetHandler` |
| C→S | `PET_FOOD` / `PET_AUTO_POT` / `PET_IGNORE` | `PetHandler` |
| S→C | `SPAWN_PET` / `MOVE_PET` / `PET_CHAT` / `PET_COMMAND` 他人寵物 | `PetPacket` |
| S→C | `PET_NAMECHANGE` / `PET_FLAG_CHANGE` / `CASH_PET_FOOD_RESULT` | `PetPacket` |

#### T. 召喚獸(Summon)

Handler:`handling/channel/handler/SummonHandler.java`。C→S `MOVE_SUMMON`/`SUMMON_ATTACK`/`DAMAGE_SUMMON`/`CP_SummonedSkill`;S→C `SPAWN_SUMMON`/`REMOVE_SUMMON`/`MOVE_SUMMON`/`SUMMON_ATTACK`/`DAMAGE_SUMMON`/`SUMMON_SKILL`(`MaplePacketCreator.spawnSummon` 等)。

#### U. 反應爐(Reactor)

Handler:`PlayersHandler.HitReactor`/`TouchReactor`。C→S `DAMAGE_REACTOR`/`TOUCH_REACTOR`;S→C `REACTOR_SPAWN`/`REACTOR_HIT`/`REACTOR_DESTROY`。

#### V. 其他 / 活動 / 迷你遊戲(低優先,Phase 後期)

雪球 `SNOWBALL`/`LEFT_KNOCK_BACK`、椰子 `COCONUT`、怪物狂歡 `MONSTER_CARNIVAL`、剪刀石頭布 `RPS_GAME`、投票 `GAME_POLL`、金豆 `CP_BeansGameAction`/`CP_BeansUpdate`、跟隨 `FOLLOW_REQUEST`/`FOLLOW_REPLY`、戒指 `RING_ACTION`、所羅門 `SOLOMON`、貓頭鷹搜尋 `OWL`/`OWL_WARP`、椅子 `USE_CHAIR`/`CANCEL_CHAIR`/`SHOW_EXP_CHAIR`、變身 `TRANSFORM_PLAYER`、天使召喚 `CYGNUS_SUMMON`、信件 `NOTE_ACTION`。對應 handler 見 `MapleServerHandler.handlePacket` 內各 case。

---

## 2. Netty WebSocket 骨架(借 L1J)

L1J-TW(天堂一)是與本專案同性質的即時 MMO Java 伺服器,其 Netty 端點是乾淨、現代、有背壓與過載保護的範本。以下描述 L1J 結構,以及如何改成講**我們協定**的 WebSocket 端點。路徑相對 `D:\261104lineage開發\1-伺服器\src\`。

### 2.1 L1J 現有 pipeline 結構

啟動核心 [`com/lineage/netty/NettyServer.java`](file:///D:/261104lineage開發/1-伺服器/src/com/lineage/netty/NettyServer.java):

- Boss group = `NioEventLoopGroup(1)` 只負責 accept;Worker group = `NioEventLoopGroup(cpu 核心數)`,**只做 socket/codec/ingress**,遊戲邏輯已移交有界工作池(見註解 line 120-126)。
- `ServerBootstrap` 選項:`SO_BACKLOG=1024`、`TCP_NODELAY=true`(關 Nagle 降延遲)、`SO_KEEPALIVE=true`、`WRITE_BUFFER_WATER_MARK(32KiB/64KiB)`(出站背壓水位)、`PooledByteBufAllocator`(記憶體池)。
- 支援 `suspendIngress`(綁定時先關 AUTO_READ,初始化完成才 `openStartupIngress()` 放行)、優雅關機(`stopAccepting` 只關 listener、`stop` 關兩個 group 並驗證 terminated)。

Pipeline 組裝 [`com/lineage/netty/NettyChannelInitializer.java`](file:///D:/261104lineage開發/1-伺服器/src/com/lineage/netty/NettyChannelInitializer.java)(由前到後):

```
[proxyV2?]  ProxyProtocolV2Handler          // Cloudflare/LB 透傳真實 IP(選用)
ipFilter    NettyIpFilterHandler            // 惡意 IP 過濾
[readTimeout?] ReadTimeoutHandler           // 殭屍連線/Slowloris 防護(登入前階段)
frameDecoder LengthFieldBasedFrameDecoder   // LE, maxFrame=10240, 2-byte 長度頭
cipherDecoder L1CipherDecoder               // 解密(inbound)
cipherEncoder L1CipherEncoder               // 加密(outbound,共用同一 Encryption 物件)
handler      L1HandshakeHandler             // 業務入口
```

握手/入口 [`com/lineage/netty/handler/L1HandshakeHandler.java`](file:///D:/261104lineage開發/1-伺服器/src/com/lineage/netty/handler/L1HandshakeHandler.java)(`extends SimpleChannelInboundHandler<ByteBuf>`):

- `channelActive`:初始化金鑰 seed、建立 `ClientExecutor` 綁到 channel(`AttributeKey<ClientExecutor> CLIENT_KEY`)、送 init packet。
- `channelRead0`:**封包洗頻防護**(每秒計數,超 `FLOOD_COUNT` 斷線)→ 取 `ClientExecutor` → `ByteBuf` 轉 `byte[]` → `client.processPacket(data, arrivalNanos, arrivalEpochMillis)`(帶抵達時間戳)。
- `exceptionCaught`:分類 `ReadTimeoutException`(Slowloris)、`TooLongFrameException`(非法訊框)、`IOException`(對方斷線/正常離線)、其他(pipeline 例外),各自記錄並關閉。

### 2.2 執行緒模型(ClientExecutor pattern)

[`com/lineage/echo/ClientExecutor.java`](file:///D:/261104lineage開發/1-伺服器/src/com/lineage/echo/ClientExecutor.java) + [`com/lineage/echo/PacketHc.java`](file:///D:/261104lineage開發/1-伺服器/src/com/lineage/echo/PacketHc.java):

- **每連線一條有序 ingress FIFO lane**(`PacketHc`,`_packetHc`)。所有 opcode 先進同一條 FIFO,**避免移動/戰鬥/登入分流後互相超車**(維持 per-session 因果順序)。
- `ClientExecutor.processPacket()` 只做:拒絕檢查(關機/已關閉/空包)→ 丟進 lane 的 `requestWork(data, arrivalNanos, arrivalEpochMillis)`。**Netty IO 執行緒不跑遊戲邏輯**。
- `PacketHc` 內:一個小型 `PacketFast` pool 擁有審核過的快速 handler;舊式/會碰 JDBC 的 handler 會**暫停本 lane、改到 `PacketBlocking` pool** 執行;戰鬥 opcode 暫停並 handoff 到 `MapLogicQueue`(地圖邏輯執行緒)。每次 handoff 都有**單一完成路徑回到 lane**,保住 FIFO。
- **背壓/過載**:session 佇列水位 low=256/high=512/hard=1024,全域 hard=16384;跨 high watermark 時關 `autoRead`(停止讀 socket);`OverloadArbiter` 做全域過載仲裁(超額受理 + 暫停讀取 200ms)。這是 300-500 人同時在線(見專案 memory `openms-horizontal-scaling-decision`)時避免雪崩的關鍵。

### 2.3 延遲監控

[`com/lineage/netty/EventLoopLagMonitor.java`](file:///D:/261104lineage開發/1-伺服器/src/com/lineage/netty/EventLoopLagMonitor.java):每 250ms 在**每個 event loop** 上跑極小任務,量它比預定時間晚多久。延遲大 = 伺服器自己 CPU 忙,此時「出站寫不出去」不代表玩家端收太慢——用來正確歸因卡頓。由 loop 自己執行,不新增執行緒。`getMonitorLine()` 回傳 `watched` 與 `maxLagMs`。

### 2.4 改造成「講我們協定」的 WebSocket 端點

把 cipher codec 換成 WebSocket + 我們的 codec,**pipeline 其餘保護層原樣沿用**:

```
[proxyV2?]            ProxyProtocolV2Handler        // 保留:Cloudflare 透傳真實 IP
ipFilter             NettyIpFilterHandler           // 保留
HttpServerCodec                                     // 新增:HTTP 升級前置
HttpObjectAggregator(maxFrame)                      // 新增:聚合 HTTP 片段
WebSocketServerProtocolHandler("/ws", ...)          // 新增:處理 Upgrade 握手 + ping/pong + close
[readTimeout?]       ReadTimeoutHandler             // 保留:握手前防殭屍
OpenmsFrameDecoder   (BinaryWebSocketFrame → Msg)   // 取代 L1CipherDecoder:解我們的訊息信封
OpenmsFrameEncoder   (Msg → BinaryWebSocketFrame)   // 取代 L1CipherEncoder:封我們的訊息信封
OpenmsSessionHandler (= L1HandshakeHandler 角色)     // 沿用結構:洗頻防護 + processPacket
```

要點:

1. **不要 `LengthFieldBasedFrameDecoder`**:WebSocket 幀本身已有邊界,`WebSocketServerProtocolHandler` 會給完整的 `BinaryWebSocketFrame`。改用 `WebSocketServerProtocolHandler` 的 `maxFramePayloadLength` 取代 `MAX_FRAME_LENGTH=10240`。
2. **不要 cipher codec**:TLS 由 Cloudflare 終止(wss),我們**不在應用層再加密**。`OpenmsFrameDecoder`/`Encoder` 只做「訊息信封 ↔ 物件」的序列化(見 §3)。
3. **沿用 `ClientExecutor` + `PacketHc` 執行緒模型**:`OpenmsSessionHandler.channelRead0` 收到解出的訊息物件後,一樣丟進 per-session FIFO lane;IO 執行緒不跑遊戲邏輯。這點**直接照搬 L1J 的分層**是最大的架構紅利。
4. **握手改我們自己的**:用 WebSocket Upgrade + 升級後第一則 `HELLO`/`AUTH` 訊息(見 §3.6),取代 L1J 的 seed init packet 與原生 `HELLO_LOGIN`。
5. **保留背壓/過載/lag 監控**:`WRITE_BUFFER_WATER_MARK`、`autoRead` 門、`OverloadArbiter`、`EventLoopLagMonitor` 全部沿用,僅水位數字可依訊息大小重新校。
6. **Cloudflare 真實 IP**:若走 Cloudflare Tunnel/LB,沿用 `ProxyProtocolV2Handler`(或讀 `CF-Connecting-IP` header),否則 `ipFilter`/洗頻防護看到的都是邊緣節點 IP。

> 注意:TWMS 原本用的是 **Netty `ChannelHandlerAdapter` + MINA 風格 decoder**(`handling/mina/`),較舊。**建議以 L1J 的 Netty 骨架為基底**重建端點,再把 TWMS 的 handler 邏輯接上去(§4),而不是沿用 TWMS 的 `MapleServerHandler` 連線管理。

---

## 3. 協定設計提案

### 3.1 Transport

- **WSS over Cloudflare**:client 連 `wss://<domain>/ws`;TLS 在 Cloudflare 終止,回源到 Java(Cloudflare Tunnel 或回源 TLS)。應用層**不再加密**(省掉原生 MapleAES/shanda)。
- 單一長連線、二進位幀。心跳用 WebSocket 原生 ping/pong,或我們信封層的 `PING`/`PONG`(對應原生 keepalive)。
- 幀大小上限沿用 ~10KiB 量級(攻擊/生成等大封包需要時再調),由 `WebSocketServerProtocolHandler` 設定。

### 3.2 序列化選項與取捨

| 方案 | 優點 | 缺點 | 建議 |
|---|---|---|---|
| **Compact binary(自訂 schema codegen)** | 最省頻寬、最快、欄位型別明確 | 要寫/產生 codec,除錯要工具 | **正式採用**(移動/生成/攻擊等高頻訊息) |
| **MessagePack** | 近 JSON 的彈性 + 二進位省量、兩端現成庫 | 比純自訂 binary 稍大 | 可作為過渡 / 低頻訊息的折衷 |
| **JSON** | 人類可讀、除錯最爽、瀏覽器原生 | 體積大、移動類高頻訊息吃頻寬 | **僅除錯期 / 開發旗標開啟**,或低頻控制訊息 |

**建議策略**:訊息信封固定用 compact binary;payload 以**單一 schema 來源**(§5)產生兩端 codec。保留一個 `--wire=json` 開發旗標讓 payload 走 JSON 以便 DevTools 直接看(對應本專案既有 `client/tools/dev-online.js` 的開發慣例)。

### 3.3 訊息信封(envelope)

每則訊息(binary 模式)建議:

```
┌────────┬─────────┬──────────┬───────────────┐
│ type   │ flags   │ seq      │ payload       │
│ u16    │ u8      │ u32(var) │ (schema-typed)│
└────────┴─────────┴──────────┴───────────────┘
```

- `type`:訊息型別 ID(我們自訂的數字,來自 §5 的 schema;**非原生 opcode**)。
- `flags`:位元旗標(例:bit0 = 需要 ack / 是 request;bit1 = 壓縮;bit2 = 批次)。
- `seq`:單調遞增序號,用於 request/response 配對與重連 resume(見 §3.6);server-push 可為 0 或自己的流水號。
- `payload`:依 `type` 決定的 schema 編碼內容。

JSON 除錯模式等義:`{"t":"move.player","seq":123,"p":{...}}`。

### 3.4 request/response vs server-push

- **request/response**(帶 `seq`,client 期待一則對應回覆):登入、選角、買賣、倉庫、建隊、好友操作…這類「操作型」訊息。回覆帶同一 `seq` + 結果碼。對應原生那些「操作 → 結果封包」配對(如 `NPC_SHOP` → `CONFIRM_SHOP_TRANSACTION`)。
- **server-push**(無需 client 請求):實體 spawn/despawn、他人移動、他人攻擊、聊天廣播、數值更新、buff…地圖廣播類。對應原生絕大多數 S→C。
- **fire-and-forget C→S**:移動、`HEAL_OVER_TIME`、`NPC_ACTION` 等高頻 intent,不配 response(server 僅在需要校正時才 push)。

### 3.5 實體同步策略(snapshot + delta)

- **進場景快照(snapshot)**:進圖時一則 `field.enter`(對應原生 `SET_FIELD`),帶自身完整狀態 + 當前可見實體列表(玩家/NPC/怪/掉落物/反應爐)。對應 TWMS `MapleMap` 的 spawn 流程。
- **增量(delta)**:之後只送變化——`entity.spawn` / `entity.despawn` / `entity.move` / `stat.update` / `buff.apply`…。對應原生逐一的 spawn/move/remove 封包。
- **移動**:沿用 TWMS `MovementParse` 的語意(一串 `LifeMovementFragment`:普通移動/跳躍/下墜/狀態/停留),但重新定義為精簡 binary(座標 + 狀態 + 時間)。server 權威校正:接受 client 位移 intent,異常才回 `entity.move`(對應 `MOVE_MONSTER_RESPONSE` 的校正語意)。
- **權威邊界**:戰鬥傷害、掉寶、金錢、經驗一律 server 算(保留 TWMS handler 內的驗證);client 只送 intent。這點**不可因換協定而放寬**。

### 3.6 斷線重連 / resume

- **握手**:WebSocket Upgrade 後,client 送 `hello`(協定版本、client build、能力旗標),server 回 `hello.ack`(session token、心跳間隔)。接著 `auth`(帳密或既有 session token)→ 對應原生登入。
- **version 協商**:`hello` 帶 `protocolVersion`;server 不相容時回明確錯誤(取代原生 `DATA_CRC_CHECK_FAILED` 的粗暴斷線)。
- **resume**:斷線(非主動登出)時,server 保留玩家實體一小段寬限期(對應 TWMS 的 `CHANGE_CHANNEL`/`LOGIN_SERVER_TRANSITION` 過場邏輯 + memory 提到的 `reconnect`)。client 重連時用 session token + 最後收到的 `seq` 請求 resume;server 回「你錯過的關鍵狀態」或直接重送一次 `field.enter` 快照。換頻道(`CHANGE_CHANNEL`)本質是一次受控的 reconnect,共用此機制。

### 3.7 安全與濫用防護(沿用,不可省)

- 洗頻:沿用 L1J `L1HandshakeHandler` 的 per-channel 每秒計數斷線。
- 殭屍連線:握手前用 `ReadTimeoutHandler`。
- 背壓:`WRITE_BUFFER_WATER_MARK` + `autoRead` 門 + `OverloadArbiter`。
- server 權威:見 §3.5。client 送來的一切都是**不可信 intent**。

---

## 4. 伺服器接縫(server seam)

目標:**只換 wire 層,handler 遊戲邏輯一行不動**。

### 4.1 Outbound 接縫(送封包)

TWMS 現況(§1.2):handler 呼叫 `MaplePacketCreator.xxx()` 得到 `byte[]`(原生 opcode + LE 欄位),再 `c.getSession().writeAndFlush(byte[])`,由 `MaplePacketEncoder` 加頭加密。

**改法**:把每個 `MaplePacketCreator.xxx(...)` / `*Packet.xxx(...)` 的**輸出**從「原生 byte[]」換成「我們的訊息物件 / 我們 serializer 的 byte[]」。**函式的入參與呼叫點不變**(呼叫點就是 handler 裡「此時該通知 client 什麼」的語意標記)。

兩種落地方式:

1. **就地替換(建議起手)**:保留 `MaplePacketCreator` 的方法名與簽章,內部改用我們的 `OutMessageWriter`(依 §5 schema)產生我們信封的 byte[]。`getSession().writeAndFlush()` 改送我們的訊息物件;`OpenmsFrameEncoder` 負責最終上線。這樣 handler 完全無感。
2. **語意對照表**:為每個原生 S→C opcode 定一個我們的 `type`(§1.3 的分組就是對照表草稿)。`MaplePacketCreator.movePlayer(...)` → `type=entity.move`,欄位對應填入。

關鍵:原生 `byte[]` 裡的欄位順序/編碼**不要照抄**(那是原生 wire 細節);抄的是「送哪些欄位、什麼語意」。

### 4.2 Inbound 接縫(收封包)

TWMS 現況:`MapleServerHandler.channelRead` 讀 2-byte opcode → `handlePacket(RecvPacketOpcode, slea, c, cs)` switch → handler 方法。各 handler 用 `LittleEndianAccessor slea` 依原生佈局讀欄位。

**改法**:

1. `OpenmsFrameDecoder` 解出 `(type, seq, payload)`。
2. 用一張 `type → RecvPacketOpcode`(或直接 → handler 方法)的對照,保留 `handlePacket` 這層分派。
3. **handler 方法簽章保留 `LittleEndianAccessor`**:提供一個 `LittleEndianAccessor` 的 adapter,讓它從**我們 payload 解出的欄位**供給,而非原生位元組流——或者(較乾淨)把 handler 方法改成吃我們的 typed payload 物件。起手建議用 adapter 降低改動面,之後逐 handler 收斂成 typed。
4. `MovementParse.parseMovement(lea, kind)` 這類共用解析:改成吃我們的移動 payload,輸出一樣的 `List<LifeMovementFragment>`,下游 handler 無感。

### 4.3 連線物件

TWMS 的 `MapleClient`(`client/MapleClient.java`)持有 `Channel getSession()`、登入狀態、`getPlayer()`。對應 L1J 的 `ClientExecutor`。建議:新端點用一個 `OpenmsClient`(或沿用 `MapleClient` 但抽掉 crypto 欄位)掛在 `AttributeKey`,內含 L1J 式的 `PacketHc` lane。`MapleClient` 建構子現在吃兩個 `MapleAESOFB`(§1.2 line 172),**拿掉 crypto 參數**是明確的改動點。

---

## 5. client↔server 共用 schema + 對照測試

### 5.1 單一來源(single source of truth)

PixiJS(JS/TS)前端與 Java 後端**共用一份訊息定義**,避免兩邊手寫 drift:

- 建議用 **schema IDL**(`.proto`-like 或自訂 JSON schema)描述每個 `type` 的欄位。放在新 repo 的 `shared/protocol/`(計畫書:v113/Java 開新 private repo)。
- **codegen 產兩邊**:
  - Java:產 `OutMessageWriter`/`InMessageReader` + POJO(給 handler 接縫用)。
  - TS:產 encoder/decoder + 型別(給 PixiJS 前端用)。
- 候選工具:FlatBuffers / Protobuf(成熟、兩端有庫、省頻寬)或自寫精簡 codegen(最貼合、無執行期依賴)。**建議先用一個成熟 binary IDL 起步**,高頻訊息日後要手工微調再說。
- 訊息分類/命名直接採用 §1.3 的領域分組(`login.*`、`field.*`、`entity.*`、`chat.*`、`combat.*`、`inv.*`、`npc.*`、`party.*`…)。

### 5.2 對照測試(round-trip / cross-impl)

- **單端 round-trip**:各自 encode → decode 應還原(Java↔Java、TS↔TS)。
- **跨端對照(關鍵)**:固定一組測試向量(每個 `type` 一組代表性欄位值),
  - Java encode 的 bytes == TS encode 的 bytes(byte-exact);
  - TS encode → Java decode → 欄位相等;Java encode → TS decode → 欄位相等。
- 測試向量與 schema 同版控;schema 改動必須同步更新向量(CI 擋)。
- 本專案已有 `client/test/` 回歸測試與 `client/tools/scenarios/` 的傳統,對照測試可比照放入,並納入 CI。

---

## 6. Phase 1 最小集

目標:證明 **登入 → 進一張圖 → 移動**。這是整個 wire 層的「垂直切片」,打通即證明骨架成立。

**C→S**

| type(建議) | 對應原生 | 用途 |
|---|---|---|
| `sys.hello` | (新,取代 `HELLO_LOGIN`) | WS 升級後握手、協定版本 |
| `login.auth` | `LOGIN_PASSWORD` | 帳密登入 |
| `login.worldList` | `SERVERLIST_REQUEST` | 要世界列表 |
| `login.charList` | `CHARLIST_REQUEST` | 要角色列表 |
| `login.selectChar` | `CHAR_SELECT` | 選角 |
| `login.enterGame` | `PLAYER_LOGGEDIN` | 進頻道出示 charId |
| `field.changeMap` | `CHANGE_MAP` | (如需主動換圖) |
| `entity.movePlayer` | `MOVE_PLAYER` | 自身移動 |
| `sys.pong` | `PONG` | 心跳 |

**S→C**

| type(建議) | 對應原生 | 用途 |
|---|---|---|
| `sys.helloAck` | (新) | session token、心跳間隔 |
| `login.authResult` | `LOGIN_STATUS` | 登入結果 |
| `login.worldList` | `SERVERLIST`(+`SERVERSTATUS`) | 世界/人數 |
| `login.charList` | `CHARLIST` | 角色清單 |
| `login.channelInfo` | `SERVER_IP` | 頻道連線資訊 |
| `field.enter` | `SET_FIELD` | **進場景快照**(自身狀態 + 可見實體) |
| `entity.spawnPlayer` / `entity.despawnPlayer` | `SPAWN_PLAYER` / `REMOVE_PLAYER_FROM_MAP` | 他人進出視野 |
| `entity.spawnNpc` | `SPAWN_NPC`(+`REQUEST_CONTROLLER`) | NPC 生成 |
| `entity.movePlayer` | `MOVE_PLAYER` | 廣播他人移動 |
| `stat.update` | `UPDATE_STATS` | 進場數值初始化 |
| `sys.ping` | `PING` | 心跳 |

對應 handler(接縫驗證點):`CharLoginHandler`(登入/選角)、`InterServerHandler.LoggedIn`(進頻道)、`PlayerHandler.ChangeMap` / `MovePlayer`、`MovementParse.parseMovement`。怪物生成(`SPAWN_MONSTER`)可留到 Phase 2,但一張有怪的圖要驗完整還是要帶上。

**驗收準則**:前端用共用 schema encode `login.auth`→ server decode → 既有 `CharLoginHandler` 邏輯跑通 → 回 `field.enter` → 前端 PixiJS 畫出地圖 + 自身角色 → 送 `entity.movePlayer` → 另一 client 收到廣播移動。全程走 wss,無原生 opcode、無 MapleAES。

---

## 7. 待深入

1. **`PLAYER_INTERACTION` 子碼拆解**:原生用單一 opcode + 子碼承載交易/攤位/miniroom/owl。要讀 `PlayerInteractionHandler.java` 把子操作列全,決定拆成哪些 `type`。(本次未逐一展開子碼)
2. **各 S→C 封包的實際欄位清單**:§1.3 給了語意與 builder 位置,但每個 `MaplePacketCreator.xxx()` 的**確切欄位**要逐一讀 body 才能定 schema(本次只讀了方法簽章)。建議按領域、以 Phase 為序逐批抽讀。
3. **`SET_FIELD` 快照的完整結構**:進圖封包最複雜(角色完整狀態 + 地圖 context),是 Phase 1 最大的 schema 工作,需專門一輪精讀 `MaplePacketCreator` 的 warp/field 系列 + `MapleCharacter` 序列化。
4. **移動 `LifeMovementFragment` 的全部 command 類型**:`MovementParse` 只讀了開頭幾個 case(0/5/15/17…),完整命令集(跳躍、傳送、坐騎、statchange…)要讀完整檔。
5. **IDL 工具定案**:FlatBuffers vs Protobuf vs 自寫 codegen,需一次小 PoC 比較(產物大小、TS/Java 體驗、是否要執行期依賴)後定案。
6. **`recv.properties` / `send.properties` 是否存在於 TWMS 發行物**:本次只見到 `reloadValues()` 會讀它們;實際檔案內容(原生數字)我們**不需要**,但若要在過渡期與原生客戶端並存測試才需查。目前判定:不需要(前端全新寫)。
7. **Cloudflare 回源形態**:Tunnel vs 回源 TLS、真實 IP 透傳(Proxy Protocol v2 vs `CF-Connecting-IP`)對 `ipFilter`/洗頻防護的影響,需與部署方式一起定。
8. **換頻道與多頻道架構的 session 遷移**:與 memory `openms-horizontal-scaling-decision`(單一世界 + 多頻道 Gateway)對接,`CHANGE_CHANNEL` 的 resume 要搭配 Gateway 設計。

---

### 本次研讀來源一覽(皆唯讀 live input,未修改、未編譯、未啟動)

- TWMS v113:`D:\楓之谷web\參考資源\TWMSv113\src\` — `handling/RecvPacketOpcode.java`、`handling/SendPacketOpcode.java`、`handling/MapleServerHandler.java`、`handling/channel/handler/*`(MovementParse 等)、`handling/mina/MaplePacketEncoder.java`、`tools/MaplePacketCreator.java`、`client/MapleClient.java`。
- L1J-TW:`D:\261104lineage開發\1-伺服器\src\com\lineage\` — `netty/NettyServer.java`、`netty/NettyChannelInitializer.java`、`netty/handler/L1HandshakeHandler.java`、`netty/EventLoopLagMonitor.java`、`netty/codec/L1CipherDecoder.java`、`echo/ClientExecutor.java`、`echo/PacketHc.java`。
