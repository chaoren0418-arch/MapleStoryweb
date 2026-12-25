# TWMSv113 伺服器參考(重寫回查文件)

> 來源:`D:\楓之谷web\參考資源\TWMSv113`(台版 MapleStory v113 Java 伺服器,OdinMS 血統,套件根 `net.sf.odinms` 的後裔;實際程式內套件已扁平化為 `client` / `server` / `handling` …)。
> 規模:359 個 `.java`、2635 個 JS 遊戲腳本、MySQL schema(`sql/testms.sql`,106 張表)。
> 本文件只引用**實際看過**的檔案/類別(格式 `路徑:類別`)。未經確認者標「待查」。
>
> **此目錄為 repo 外 live input,唯讀,嚴禁修改 / build / 啟動。**

## 重寫架構前提(決定本文件重點)

重寫會:
- **保留**:domain 邏輯、2635 支 JS 腳本、資料模型。
- **替換**:網路 / wire 層 → 自訂 WebSocket 協定(Netty);DB 連線 → MySQL + HikariCP 連線池。

因此每節會標註「可留 / 要換」。最關鍵的改造接縫集中在第 6、7 節。

---

## 目錄(TOC)

1. [模組地圖(src/ 套件樹)](#1-模組地圖)
2. [Domain 模型](#2-domain-模型)
3. [腳本系統(Nashorn + 2635 JS)](#3-腳本系統)
4. [資料載入(.wz provider 與 wztosql)](#4-資料載入)
5. [MySQL schema 摘要](#5-mysql-schema-摘要)
6. [連線管理(HikariCP 導入接縫)](#6-連線管理)
7. [網路層(關鍵改造點)](#7-網路層關鍵改造點)
8. [組態(settings.ini)](#8-組態)
9. [待深入](#9-待深入)

---

## 1. 模組地圖

套件根已扁平化(無 `net.sf.odinms` 前綴;程式內 `package client;`、`package server;`…)。各套件一行職責 + 代表類別:

### `src/client` — 玩家 / 連線實體(27 檔)
- 職責:角色、帳號連線、技能、職業、裝備狀態持有者。
- 代表:`client/MapleCharacter.java`(角色主體,極大)、`client/MapleClient.java`(每連線 session,持有 `io.netty.channel.Channel`)、`client/MapleJob.java`、`client/Skill.java` + `client/SkillFactory.java`、`client/MapleQuestStatus.java`、`client/MapleKeyLayout.java`、`client/MonsterBook.java`。
  - `src/client/inventory`(20 檔):`MapleInventory`、`Item`/`Equip`/`IItem`、`MapleInventoryType`、`MaplePet`、`MapleRing`、`ItemLoader`、`ModifyInventory`。
  - `src/client/anticheat`、`src/client/status`、`src/client/messages/commands`(GM / 指令)。

### `src/handling` — 網路與 server 角色(login/channel/world)
- 根層:`handling/MapleServerHandler.java`(**inbound 分派器**,Netty handler)、`handling/RecvPacketOpcode.java` 與 `handling/SendPacketOpcode.java`(opcode 列舉,v113 封包表)、`handling/ExternalCodeTableGetter.java`。
- `src/handling/mina`(4 檔,**名叫 mina 但實作已是 Netty**):`ServerConnection.java`(`ServerBootstrap`)、`ServerInitializer.java`(`ChannelInitializer`,組 pipeline)、`MaplePacketDecoder.java`(`ByteToMessageDecoder`)、`MaplePacketEncoder.java`(`MessageToByteEncoder`)。
- `src/handling/login`:`LoginServer.java`、`LoginWorker.java`、`AccountStorage.java`、`LoginInformationProvider.java`;`handler/CharLoginHandler.java`、`handler/AutoRegister.java`。
- `src/handling/channel`:`ChannelServer.java`、`PlayerStorage.java`、`MapleGuildRanking.java`;`handler/`(27 檔)每個遊戲域一支 handler — `PlayerHandler`、`InventoryHandler`、`NPCHandler`、`MobHandler`、`ChatHandler`、`PartyHandler`、`GuildHandler`、`MovementParse`、`DamageParse`、`AttackInfo`…。
- `src/handling/world`:`World.java`、`MapleParty.java`、`MapleMessenger.java`、`CharacterTransfer.java`、`PlayerBuffStorage.java`;`world/guild`、`world/family`。
- `src/handling/cashshop`:商城 server + handler。

### `src/server` — 遊戲世界 domain(43 檔 + 子套件)
- 根層工廠 / 管理:`server/MapleItemInformationProvider.java`、`server/MapleInventoryManipulator.java`、`server/MapleShopFactory.java`、`server/MapleStatEffect.java`、`server/CashItemFactory.java`、`server/MapleStorage.java`、`server/MapleTrade.java`、`server/Timer.java`、`server/ServerProperties.java`、`server/Start.java`(**bootstrap main**)。
- `src/server/maps`(31 檔):`MapleMap.java`、`MapleMapFactory.java`、`MapleMapObject`/`AbstractMapleMapObject`、`MapleReactor.java` + `MapleReactorFactory.java`、`MaplePortal` 體系(`MapleGenericPortal`、`MapleMapPortal`、`PortalFactory`)、`MapleFoothold`/`MapleFootholdTree`、`MapleMist`、`MapleSummon`、`MapleDoor`、`MapScriptMethods.java`。
- `src/server/life`(22 檔):`MapleLifeFactory.java`、`MapleMonster.java` + `MapleMonsterStats.java` + `MapleMonsterInformationProvider.java`、`MapleNPC.java`、`PlayerNPC.java`、`SpawnPoint`/`SpawnPointAreaBoss`/`Spawns`、`MobSkill` + `MobSkillFactory`、`MonsterDropEntry`/`MonsterGlobalDropEntry`。
- `src/server/quest`(5 檔):`MapleQuest.java`、`MapleQuestAction(+Type)`、`MapleQuestRequirement(+Type)`。
- `src/server/shops`(6 檔):`MapleMiniGame`、`HiredMerchant`、`MaplePlayerShop`、`AbstractPlayerStore`、`IMaplePlayerShop`。
- `src/server/movement`(4 檔)、`src/server/events`(10 檔,PQ / boss 腳本掛點)、`src/server/gashapon`、`src/server/filter`、`src/server/swing`(GUI,可丟棄)。

### `src/provider` — .wz 資料讀取(9 + 8 檔)
- `provider/MapleDataProvider`(介面)、`provider/MapleData`、`provider/MapleDataProviderFactory.java`、`provider/MapleDataTool.java`。
- `src/provider/WzXML`:`XMLWZFile.java`、`XMLDomMapleData.java`、`WZDirectoryEntry`/`WZFileEntry`/`WZEntry`、`PNGMapleCanvas`/`FileStoredPngMapleCanvas`。**實作讀的是 XML-dump 版 .wz**(見第 4 節)。

### `src/scripting` — JS 腳本橋接(14 檔)
- `scripting/AbstractScriptManager.java`(Nashorn 引擎取得)、`NPCScriptManager`/`NPCConversationManager`、`QuestScriptManager`(待查:實際檔名為 `NPCScriptManager` 兼理 quest)、`PortalScriptManager`/`PortalScript`/`PortalPlayerInteraction`、`ReactorScriptManager`/`ReactorActionManager`、`EventManager`/`EventScriptManager`/`EventInstanceManager`、`ItemScriptManager`/`ItemActionManager`、`AbstractPlayerInteraction.java`(腳本可用的玩家操作 API 基底)。

### `src/database` — DB 連線(2 檔)
- `database/DatabaseConnection.java`(**thread-local singleton,無連線池**)、`database/DatabaseException.java`。

### `src/tools` — 工具 / 封包 / 匯入
- 封包位元組工具:`src/tools/data`(`LittleEndianAccessor.java`、`MaplePacketLittleEndianWriter.java`、`ByteArrayByteStream`、`RandomAccessByteStream`)。
- 封包組立:`src/tools/MaplePacketCreator.java`(**4910 行,outbound 封包主工廠**)、`src/tools/packet`(11 檔:`LoginPacket`、`MobPacket`、`PetPacket`、`UIPacket`、`MTSCSPacket`、`PlayerShopPacket`、`FamilyPacket`、`MonsterBookPacket`、`MonsterCarnivalPacket`、`BeansPacket`、`PacketHelper`)。
- 加密:`src/tools/MapleAESOFB.java`、`src/tools/MapleCustomEncryption.java`、`src/tools/HexTool.java`。
- `src/tools/wztosql`(7 檔):`.wz` → MySQL 匯入(見第 4 節)。
- 雜項:`FileoutputUtil`、`FilePrinter`、`Pair`/`Triple`/`Quadra`、`Randomizer`…。

### `src/constants` — 常數(9 檔 + skills)
- `GameConstants`、`ItemConstants`、`JobConstants`、`MapConstants`、`SkillConstants`、`ServerConstants`、`ServerConfig`、`WorldConstants`、`PiPiConfig`。

> **可留 / 要換**:`client`(除 `MapleClient` 的 session 欄位)、`server`、`scripting`、`provider`、`constants`、`server/quest|life|maps|shops` 全部 domain = **可留**。`handling/mina`、`tools/MaplePacketCreator`、`tools/packet`、`tools/data`、`tools/Maple*Encryption`、opcode 列舉 = **要換或改寫**。`database` = **換連線層**。

---

## 2. Domain 模型

| 概念 | 關鍵類別:檔案 | 備註 |
|---|---|---|
| 角色 | `client/MapleCharacter.java` | 角色主體;`client/PlayerStats.java` 持屬性;存回 `characters` 表 |
| 帳號 / 連線 | `client/MapleClient.java` | 每連線一個;持有 `io.netty.channel.Channel session`(私有欄位,line 91);登入狀態機 `updateLoginState`。帳號暫存 `handling/login/AccountStorage.java` |
| 地圖 | `server/maps/MapleMap.java` + `server/maps/MapleMapFactory.java` | Factory 從 `Map.wz`(XML)+ `String.wz` 的 `Map.img` 載入;地圖物件繼承 `AbstractMapleMapObject` |
| 怪物 | `server/life/MapleMonster.java`(+`MapleMonsterStats`、`MapleMonsterInformationProvider`) | 由 `MapleLifeFactory` 產生 |
| 生怪 | `server/life/SpawnPoint.java` / `SpawnPointAreaBoss.java` / `Spawns.java`;`MapleMap` 內的 spawn 排程 | — |
| NPC | `server/life/MapleNPC.java`;玩家 NPC `server/life/PlayerNPC.java` | 由 `MapleLifeFactory.getNPC` 產生 |
| 掉落物 | `server/life/MonsterDropEntry.java`、`MonsterGlobalDropEntry.java`;地上物 `server/maps/MapleMapItem.java` | 掉落表存 MySQL `drop_data` / `reactordrops`(見第 5 節) |
| 任務 | `server/quest/MapleQuest.java`(+`MapleQuestAction`/`MapleQuestRequirement`);玩家進度 `client/MapleQuestStatus.java` | 資料從 MySQL `wz_quest*` 表載入(見第 4 節) |
| 商店 | `server/MapleShop.java` + `server/MapleShopFactory.java` + `server/MapleShopItem.java` | NPC 商店資料存 `shops` / `shopitems` 表 |
| 背包 | `client/inventory/MapleInventory.java` + `MapleInventoryType`;物品 `Item`/`Equip`;操作 `server/MapleInventoryManipulator.java` | 存 `inventoryitems` / `inventoryequipment` 表 |
| 技能 | `client/Skill.java` + `client/SkillFactory.java`;效果 `server/MapleStatEffect.java` | — |
| 物品靜態資料 | `server/MapleItemInformationProvider.java` | 混合來源(DB + .wz,見第 4 節) |

---

## 3. 腳本系統

### 引擎:Nashorn(JSR-223 `javax.script`)
`scripting/AbstractScriptManager.java`:
- `private static final ScriptEngineManager sem = new ScriptEngineManager();`
- 取得引擎:`engine = sem.getEngineByName("nashorn");`(JDK 內建 Nashorn;**非 Rhino**)。
- 每個 `MapleClient` 會對某腳本路徑快取 engine(`c.getScriptEngine(path)` / `c.setScriptEngine(path, engine)`)。
- 腳本檔以 `new InputStreamReader(FileInputStream, StringUtil.codeString(file))` 讀取(自動偵測編碼),`engine.eval(fr)` 執行,回傳 `Invocable`。
- 路徑固定前綴 `"scripts/"`。

> **重寫注意**:Nashorn 自 JDK 15 起已移除。若重寫跑在新 JDK,需改用 GraalVM JS(`org.graalvm.js`,相容度高、`js` engine 名)或保留獨立 JDK/Nashorn standalone。這是腳本層唯一的真風險點,**2635 支腳本本身可原封保留**。

### 載入與執行流程(NPC 範例)
`scripting/NPCScriptManager.java`:
- `start(MapleClient c, int npc, int mode, String script)`:
  - 解析腳本檔:`getInvocable("npc/" + npc + ".js", c, true)`(或 `npc/{npc}_{mode}.js`、`special/{script}.js`,找不到用 `special/notcoded.js`)。
  - 建 `NPCConversationManager cm = new NPCConversationManager(c, npc, -1, mode, script, (byte)-1, iv)`。
  - **綁定**:`scriptengine.put("cm", cm);`(NPC);任務用 `scriptengine.put("qm", cm);`。
  - 呼叫入口:`iv.invokeFunction("start")`,之後互動用 `iv.invokeFunction("action", mode, type, selection)`。
- 對應 handler:`handling/channel/handler/NPCHandler.java`(玩家點 NPC / 回應選項時觸發 `action`)。

### 暴露給腳本的 API(`cm.*`)
- 對話 API 在 `scripting/NPCConversationManager.java`:`sendNext`、`sendPrev`、`sendNextPrev`、`sendOk`、`sendYesNo`、`sendAcceptDecline`、`sendSimple`(選單)、`sendStyle`(造型)、`sendGetNumber`、`sendGetText`、`askAvatar`;`setHair`/`setFace`/`setSkin`;`openShop(id)`、`sendStorage()`、`gachapon(type)`、`changeJob(job)`、`startQuest`/`completeQuest`/`forceStartQuest`/`forceCompleteQuest`、`getQuestCustomData` 等。
- 玩家操作 API 在基底 `scripting/AbstractPlayerInteraction.java`:`getPlayer()`、`warp(map[, portal])` 多載、`warp_Instanced`、`warpMap`、`getMap([id])`、`spawnMonster(id, qty)`、`getPlayerStat(type)`、`getMaplePoint()`、`gainItem(id, qty[, randomStats[, slots]])`、`gainItemPeriod`…。
- 設計:腳本只呼叫這些 Java 方法,**不直接碰封包**。因此 wire 層換成 WebSocket 後,腳本 0 修改。

### 腳本分類(`scripts/` 下,共 2635 支)
| 資料夾 | 數量 | 管理類別 |
|---|---|---|
| `scripts/npc` | 975 | `NPCScriptManager` |
| `scripts/portal` | 780 | `PortalScriptManager` |
| `scripts/quest` | 473 | `NPCScriptManager`(`startQuest`,綁 `qm`) |
| `scripts/reactor` | 287 | `ReactorScriptManager` |
| `scripts/event` | 115 | `EventManager` / `EventScriptManager`(PQ / boss) |
| `scripts/special` | 5 | 特殊 / `notcoded.js` fallback |

- 檔名慣例:NPC 腳本以 NPC id 命名(例:`scripts/npc/1002000.js` = Regular Cab 計程車,內含繁中對話字串)。
- 腳本模式:`var status = 0;` + `function start()` + `function action(mode, type, selection)` 狀態機。

---

## 4. 資料載入

**混合來源**(重寫時要分清哪些走 DB、哪些走 .wz runtime):

### A. runtime 從 .wz(XML)讀 — `src/provider`
- `provider/MapleDataProviderFactory.java`:`getDataProvider(path)` → `new XMLWZFile(file)`,基底路徑取自 `server.wzpath`(settings.ini,預設 `wz`)。
- **這些 .wz 是 XML-dump 格式**(`provider/WzXML/XMLWZFile.java` + `XMLDomMapleData.java` 用 DOM 解析;圖片走 `PNGMapleCanvas`),不是原始二進位 .wz。目錄實證:`wz/Base.wz/...`、`wz/Character.wz/...` 皆為展開的資料夾樹。
- runtime 讀 .wz 的 factory:
  - `server/life/MapleLifeFactory.java`:`Mob.wz`、`String.wz`、`Etc.wz`(怪物 / NPC / 字串)。
  - `server/maps/MapleMapFactory.java`:`Map.wz`、`String.wz`(`Map.img`)。
  - `server/MapleItemInformationProvider.java`:`Etc.wz`、`Item.wz`、`Character.wz`、`String.wz`(裝備 / 物品屬性)。

### B. 啟動時從 MySQL `wz_*` 表讀(預先 dump 的)
- `server/quest/MapleQuest.java`(line 149+):`SELECT * FROM wz_questdata` / `wz_questreqdata` / `wz_questactdata` / `wz_questactskilldata` / `wz_questactquestdata` / `wz_questactitemdata` / `wz_questpartydata`。
- `server/MapleItemInformationProvider.java`(line 196+):`SELECT * FROM wz_itemdata` / `wz_itemequipdata` / `wz_itemadddata` / `wz_itemrewarddata`(物品**核心數值**走 DB,其餘屬性仍走 .wz → 同一個 provider 兩頭吃)。

### C. `.wz → MySQL` 匯入工具 — `src/tools/wztosql`(離線跑,非 runtime)
- `DumpItems.java`、`DumpQuests.java`、`DumpMobSkills.java`、`DumpNpcNames.java`、`DumpOxQuizData.java`、`WzStringDumper.java`、`MonsterDropCreator.java`。
- 例:`WzStringDumper` 讀 `string.wz` 的 `Cash.img`/`Consume.img`/`Eqp.img`/`Npc.img`… 匯出文字。
- 產出對應 `wz_*` 表(見第 5 節)。

> **重寫取捨**:openms 既有自己的 .wz 抽取管線(`client/tools/extract.js` 等),server 端 `wz_*` 表只是「把 wz 數值搬進 DB 當快取」。重寫時可選擇:(a) 沿用 `wz_*` 表 + `wztosql` 匯入;或 (b) 直接讓 server 吃 openms 已抽好的 JSON/catalog。**此決策待拍板**(第 9 節)。

---

## 5. MySQL schema 摘要

- 檔案:`sql/testms.sql`(~23 MB,含資料)。預設 DB 名 `testms`(settings.ini `server.settings.db.name = testms`)。
- **Engine = InnoDB;CHARACTER SET = utf8;COLLATE = utf8_general_ci;ROW_FORMAT = COMPACT**(見 `accounts` 定義)。
- 共 **106 張表**。分類:

**帳號 / 角色核心**
- `accounts`:帳號(欄位含 `name`、`password`、`salt`、`2ndpassword`、`salt2`、`loggedin`、`banned`、`gm`、`gender`、`ACash`/`mPoints`/`MP`(商城點)、`SessionIP`、`birthday`…)。
- `characters`:角色(`id`、`accountid`、`world`、`name`、`level`、`exp`、`str/dex/int/luk`、`hp/mp/maxhp/maxmp`、`meso`、`job`、`map`、`spawnpoint`、`party`、`guildid`、`gender`、`hair`、`face`、`sp`、`ap`、`pets`、`reborn`、`dojo*`、`Jaguar`…)。
- `character_slots`、`keymap`、`skillmacros`、`savedlocations`、`trocklocations`/`regrocklocations`、`buddies`、`notes`、`wishlist`、`monsterbook`、`mountdata`、`skills`、`skills_cooldowns`、`pets`、`rings`、`achievements`。

**背包 / 物品 / 交易**
- `inventoryitems` + `inventoryequipment`(+`inventoryslot`、`inventorylog`)、`storages`、`csitems`/`csequipment`(商城倉)、`hiredmerch*`(雇傭商人)、`duey*`(宅配)、`mts_*`/`mtstransfer*`(拍賣)、`gifts`、`shops`/`shopitems`、`gachaponitems`/`gashapon*`、`cashshop_items`/`cashshop_limit_sell`、`fishing_rewards`。

**任務(靜態來源表,.wz dump)**
- `wz_questdata`、`wz_questreqdata`、`wz_questactdata`、`wz_questactitemdata`、`wz_questactquestdata`、`wz_questactskilldata`、`wz_questpartydata`、`questinfo`。
- 玩家進度:`queststatus`、`questactions`、`questrequirements`、`queststatusmobs`。

**其他 .wz dump 靜態表**
- `wz_itemdata`、`wz_itemequipdata`、`wz_itemadddata`、`wz_itemrewarddata`、`wz_mobskilldata`、`wz_npcnamedata`、`wz_oxdata`、`wz_customlife`。

**掉落**
- `drop_data`、`drop_data_vana`、`reactordrops`。

**社群 / 公會 / 世界**
- `guilds`、`alliances`、`families`、`bbs_threads`/`bbs_replies`、`famelog`、`playernpcs`/`playernpcs_equip`。

**管理 / 稽核 / 反作弊**
- `aclog`、`bosslog`、`cgmlogs`/`gmlog`、`loginlog`、`blocklogin`、`ipbans`/`macbans`/`macfilters`/`itemfilter`、`reports`、`logs`、`uselog`、`prizelog`、`onetimelog`、`nxcode`/`invitecodedata`、`auth_server_*`(跨服認證)。

> **可留**:schema 整體可直接沿用於 MySQL + HikariCP(已是 InnoDB/utf8)。重寫 wire 層不影響 schema。字元集建議重寫時升級到 `utf8mb4`(目前 `utf8` 僅 3-byte,繁中夠用但 emoji/罕字受限 — 待確認是否需要)。

---

## 6. 連線管理(HikariCP 導入接縫)

目前實作:`src/database/DatabaseConnection.java`
- **無連線池**。以 `HashMap<Integer(threadId), ConWrapper>` 做 **thread-local 連線快取**:每個執行緒第一次 `getConnection()` 時用 `DriverManager.getConnection("jdbc:mysql://ip:port/db", props)` 建一條,之後重用;逾時 30 分鐘(`connectionTimeOut`)重建。
- 全專案統一入口:`DatabaseConnection.getConnection()`(靜態方法)。grep 可見 `MapleQuest`、`MapleItemInformationProvider`、`MapleMapFactory` 等都呼叫它。
- 連線參數在 `connectToDB()`:`user`/`password`/`autoReconnect=true`/`characterEncoding=UTF8`/`serverTimezone=Asia/Taipei`;連線後 `SET time_zone='+08:00'`。
- 設定來源:`InitDB()` 從 `ServerProperties`(settings.ini)讀 `server.settings.db.{name,ip,port,user,password}`。

> **HikariCP 導入接縫(最乾淨的改法)**:只改 `DatabaseConnection.getConnection()` 內部 —
> - 保留 **public static `getConnection()` 簽名不變**(全專案數百處呼叫端 0 修改)。
> - 內部改為持有一個 `HikariDataSource`(用同樣的 db 設定建構),`getConnection()` 直接 `return dataSource.getConnection();`。
> - 移除 thread-local `HashMap`/`ConWrapper`/`closeTimeout` 邏輯(HikariCP 自管生命週期)。
> - 呼叫端慣例已是「取連線 → try-with-resources / 用完 close」,close 歸還連線即可(配合池)。**需逐一確認呼叫端是否確實 close**(目前 thread-local 模式下很多地方可能故意不 close — 待查,見第 9 節)。

---

## 7. 網路層(關鍵改造點)

> **TWMS 的 wire 已經是 Netty(不是 Apache MINA)**,雖然套件名還叫 `handling.mina`。這對重寫是利多:只要抽換 pipeline 的 codec + transport,handler/domain 全留。

### 現行 inbound 流程(解碼 → 分派)
Pipeline 組裝:`handling/mina/ServerInitializer.java`(`ChannelInitializer`)→
```
pipe.addLast("decoder", new MaplePacketDecoder());   // ByteToMessageDecoder
pipe.addLast("encoder", new MaplePacketEncoder());   // MessageToByteEncoder
pipe.addLast("handler", new MapleServerHandler(world, channels));
```
- 監聽啟動:`handling/mina/ServerConnection.java` 用 `io.netty.bootstrap.ServerBootstrap` + `NioEventLoopGroup`(boss 1 / worker N),`NioServerSocketChannel`,綁 port。被 `LoginServer`/`ChannelServer` 建立使用。
1. **解碼** `handling/mina/MaplePacketDecoder.java`(`ByteToMessageDecoder`):
   - 先讀 4-byte header,`client.getReceiveCrypto().checkPacket(header)` 驗證,`MapleAESOFB.getPacketLength(header)` 取長度。
   - 收滿長度後 `client.getReceiveCrypto().crypt(bytes)` **AES-OFB 解密**,把 `byte[]` 往上傳。
2. **分派** `handling/MapleServerHandler.java`(`ChannelHandlerAdapter`,`channelRead`,line 221):
   - 用 `LittleEndianAccessor`(`src/tools/data`)讀 `short header_num`。
   - 線性比對 `handling/RecvPacketOpcode`(enum,`getValue()` 回 short)找到對應 opcode。
   - 呼叫 **巨型 switch** `handlePacket(RecvPacketOpcode header, LittleEndianAccessor slea, MapleClient c, boolean cs)`(line 296~,上百 case):`LOGIN_PASSWORD` → `CharLoginHandler.login`、`MOVE_PLAYER` → `PlayerHandler`/`MovementParse`、`NPC_ACTION` → `NPCHandler`…(每 case 轉到 `handling/channel/handler/*`)。

### 現行 outbound 流程(組包 → 送出)
- handler 呼叫 `src/tools/MaplePacketCreator.java`(及 `src/tools/packet/*Packet.java`)用 `MaplePacketLittleEndianWriter`(`src/tools/data`)組出 `byte[]`,開頭 2-byte 是 `SendPacketOpcode`。
- 送出:`client.getSession().write(byte[])` / `writeAndFlush(byte[])`(`MapleClient` 持有 `io.netty.channel.Channel session`;可見 `getSession().writeAndFlush(MaplePacketCreator.getPopupMsg(...))`)。
- **編碼** `handling/mina/MaplePacketEncoder.java`(`MessageToByteEncoder`):對 `byte[]` 做 AES-OFB 加密 + 加上 4-byte 長度 header,寫入 `ByteBuf`。

### 封包加密
- `src/tools/MapleAESOFB.java`(AES-OFB,MapleStory 版本相關的 IV/version shuffle)+ `src/tools/MapleCustomEncryption.java`(Maple 自訂位元組變換)。`server.crypt` 開關(settings.ini,目前 `false`)。
- 每連線一組 send/recv crypto:`client.getSendCrypto()` / `getReceiveCrypto()`。

### 換成自訂 WebSocket 協定時 — 要換哪幾層 / 保留哪幾層

**要換(transport + 封包 encode/decode 層)**
1. `handling/mina/ServerConnection.java` + `ServerInitializer.java`:pipeline 改成 WebSocket —
   `HttpServerCodec` + `HttpObjectAggregator` + `WebSocketServerProtocolHandler` + 自訂 `MessageToMessageCodec<BinaryWebSocketFrame, byte[]>`(或直接傳 frame)。
2. `handling/mina/MaplePacketDecoder.java` / `MaplePacketEncoder.java`:**整組替換**。WebSocket 自帶 framing,不需 4-byte 長度 header;AES-OFB + `MapleCustomEncryption` 可直接**整組拿掉**(改走 WSS/TLS,或自訂輕量框),因此 `MapleAESOFB`/`MapleCustomEncryption`/`checkPacket`/`getPacketLength` 不再需要。
3. opcode 表 `handling/RecvPacketOpcode` / `handling/SendPacketOpcode`:v113 的 opcode 數值是為原生客戶端定的;既然前端完整重構、封包自訂,**opcode 表可重新設計**(但建議沿用這份 enum 當「邏輯訊息種類」清單,只是數值自訂,以最大化重用 switch 與 handler)。
4. `src/tools/MaplePacketCreator` + `src/tools/packet/*` + `src/tools/data` 的位元組佈局:原生客戶端的精確位元組順序**可改**為自訂(JSON / 自訂二進位)。這是工作量最大的一塊 —— 需要重訂 server↔新前端的每個訊息格式。

**保留(遊戲邏輯 + domain + 腳本)**
- `handling/MapleServerHandler.handlePacket` 的 **switch 骨架 + 所有 `handling/channel/handler/*` handler 的遊戲邏輯**(它們只吃 `LittleEndianAccessor slea` 與呼叫 domain,不碰 socket)。
- `client` / `server` / `server/quest|life|maps|shops` 全部 domain。
- `scripting` + 2635 支腳本。
- `MapleClient` 大部分 —— 只需把持有的 `io.netty.channel.Channel`(原生 TCP)換成 WebSocket channel,`getSession().write(...)` 介面可維持不變。

> **接縫策略建議**:在 `MapleClient` 與 handler 之間維持「`byte[]`/訊息物件 進、`byte[]`/訊息物件 出」的抽象。把 wire 格式(原生二進位 ↔ 自訂)鎖在 decoder/encoder + PacketCreator 兩端,中間的 switch 與 handler 完全不動,即可最大化重用。

---

## 8. 組態(`settings.ini`)

鍵(實際檔案值):
- **網路 port**:`server.settings.login.port = 8484`、`server.settings.cashshop.port = 2555`;頻道 port `net.sf.odinms.channel.net.portN`(port2=8587、port3=8588、port4=8589、port5=8590…,共 20 組)。
- **IP**:`server.settings.ip = 127.0.0.1`、`server.settings.ip.listen`、`server.settings.ip.gateway`。
- **頻道數**:`server.settings.channel.count = 2`。
- **倍率**:`server.settings.expRate = 1`、`dropRate = 1`、`mesoRate = 1`、`cashRate = 1`;分段 `levelexp1/2/3`。
- **DB**:`server.settings.db.ip = 127.0.0.1`、`db.port = 3306`、`db.name = testms`、`db.user = root`、`db.password =`(空)。
- **容量 / 開關**:`userlimit = 30000`、`maxCharacters = 3000`、`maxCharView = 10`、`autoRegister = true`、`gmitems = true`、`crypt = false`(封包加密關)、`debug = true`、`packetLog = false`、`cashshop.enable = true`、`tespia = false`。
- **伺服器資訊**:`serverName = PPMS`、`serverMessage`(繁中公告)、`eventMessage`。
- **事件清單**:`server.settings.events = HontalePQ,HorntailBattle,cpq2,...`(對應 `scripts/event` 與 `server/events`,逗號分隔一長串 PQ/boss)。
- **職業創建開關**:`JobEnableCreate0/1/2 = true`。
- **TMS 專屬**:`TMS.寵物吸物開關`、`TMS.寵吸無法使用地圖` 等(台版客製)。
- 讀取:`server/ServerProperties.java`(`ServerProperties.getProperty(key, default)`)。

> **可留**:組態鍵可大致沿用;WebSocket 重寫後 port 語意改成 WS endpoint。`crypt` 相關鍵在拔掉 AES 後可移除。

---

## 9. 待深入(實作前需再挖)

1. **opcode 完整對照**:`RecvPacketOpcode` / `SendPacketOpcode` 的完整 enum 值未逐條讀;若決定沿用「訊息種類」清單,需整份匯出對照 handler 覆蓋率。
2. **MaplePacketCreator 位元組佈局**:4910 行未逐一讀。自訂 WebSocket 協定需為每個 send 封包重訂格式 —— 需逐封包盤點(建議以 openms 前端需要的訊息為準反推,而非全量搬)。
3. **HikariCP 呼叫端 close 稽核**:thread-local 模式下許多 `getConnection()` 可能不 close;換池前需 grep 全專案確認每處都正確歸還連線(否則池會枯竭)。
4. **Nashorn 去留**:確認重寫目標 JDK 版本。JDK 15+ 無 Nashorn → 需 GraalVM JS 或獨立 Nashorn。要跑一支腳本實測相容性(尤其 `Java.type`、`importPackage`、`JavaImporter` 用法)。
5. **資料來源決策**:`wz_*` MySQL 表 vs openms 既有 .wz 抽取管線 —— 兩者擇一或並存,影響 `MapleQuest`/`MapleItemInformationProvider`/`wztosql` 是否保留。
6. **World / Channel / CashShop 多 server 模型**:`handling/world/World.java`、`ChannelServer`、跨服 `InterServerHandler`、`auth_server_*` 表 —— 與 openms 既定「單一世界 + 多頻道(Gateway + N server)」水平擴展架構如何對映,需專節比對。
7. **登入加密 / 密碼雜湊**:`client/LoginCrypto.java` / `LoginCryptoLegacy.java` + `accounts.salt`/`password` —— 重寫登入流程(WebSocket)時密碼驗證邏輯是否沿用。
8. **字元集**:schema 為 `utf8`(3-byte);是否升 `utf8mb4`。
9. **GUI / swing**:`server/swing`、`src/image`、`src/properties` 等桌面相關,重寫可丟棄,待確認無隱藏依賴。

---

*本文件僅供 v113 重寫回查。所有路徑相對於 `D:\楓之谷web\參考資源\TWMSv113`(repo 外 live input,唯讀)。*
