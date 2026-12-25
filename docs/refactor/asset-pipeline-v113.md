# 資產管線參考:openms 既有管線 → 指向台版 v113

> 本文件為**重構專案的資產管線深入參考**(reference-grade)。重構的世界美術(地圖/人物/怪/NPC/道具/特效/音效)採用**原始台版 v113** `.wz` 資源,UI 則自繪(不在本文範圍)。資產交付走「按需串流 + 瀏覽器快取」。
>
> 本文只描述**實際讀到的**檔案、函式與路徑;推論未經實萃驗證者一律標「待查」。配合主計畫書 [`docs/refactor-plan.md`](../refactor-plan.md) §3.4 / §1.1 / P1.1 閱讀。
>
> 相關既有文件:[scene-contract.md](../scene-contract.md)、[asset-delivery.md](../asset-delivery.md)、[streaming.md](../streaming.md)、[asset-evidence.md](../asset-evidence.md)、[inputs.md](../inputs.md)、[extraction.json](../extraction.json)。

## 目錄
1. [現有管線總覽](#1-現有管線總覽)
2. [指向 v113 要改什麼](#2-指向-v113-要改什麼)
3. [generated 輸出格式](#3-generated-輸出格式)
4. [串流打包與瀏覽器快取](#4-串流打包與瀏覽器快取)
5. [與新前端(PixiJS v8)的交界](#5-與新前端pixijs-v8的交界)
6. [待深入](#6-待深入)
7. [附錄:關鍵檔案地圖](#7-附錄關鍵檔案地圖)

---

## 1. 現有管線總覽

### 1.1 一句話
openms 把**原始 WZ 封存檔**離線轉成一組**內容定址(content-addressed)、不可變、瀏覽器原生可直接吃**的資源(PNG atlas + JSON manifest + MP3),瀏覽器端**完全不解析 WZ**([scene-contract.md:37](../scene-contract.md) 明載 "The browser performs no WZ parsing")。這與「把原生客戶端搬上 web」相反——封包與資產格式我方完全自訂。

### 1.2 進入點與 CLI
- 包裝器:`tools/openms.js extract`(`tools/openms.js` 的 `COMMANDS` 清單),實際跑 `client/tools/extract.js`(只有 `import.meta.main` 時才解析 argv 並執行)。
- 旗標(`extract.js` 的 `parseFlags`,全部走顯式 CLI,**不吃環境變數**——見 AGENTS.md 的 CLI 規則):
  - `--assets DIR`:原始 WZ 目錄。預設 `../Maplestory-Client`(`source-options.js:18` 的 `sourcePaths`)。
  - `--map ID` / `--maps ID,ID`:九位數地圖 ID;上限 `LIMITS.maps`。不給則用 `extraction-inputs.js` 的 `defaultRoots`(20 個巡檢根)+ 傳送門/NPC 封閉。
  - `--gameplay-definitions-root DIR`(預設 `infra/gameplay-definitions`)、`--sql-root DIR`(預設 `infra/sql`):伺服器資料轉換來源(非美術)。
  - `--cache-dir DIR`:增量快取,預設 `client/.cache/extraction`。
  - `--tms-strings FILE` / `--tms-ui FILE`:繁中覆蓋層(見 §2)。
  - `--full`:強制全量轉換(仍走相同驗證與原子發佈)。
  - `--preflight-report FILE`:preflight 報告輸出。

### 1.3 輸入 → 輸出資料流(`extract.js` 的 `run()`)
```
preflight(preflight.js)          ── 掃描原始資產與授權參考,封閉性檢查;失敗則保留舊 catalog
   │
gameplayDefinitions()            ── 轉 infra 伺服器資料(quest/shop/portal 腳本等,非美術)
   │
extractAvatar()                  ── 共用角色 avatar 美術(avatar-data.js)
   │
sharedCatalog()                  ── quests / combat / drops / serverData / mapNames
   │                                / ui(ui-data.js)/ audiovisual(audiovisual-data.js)
extractMaps()                    ── 逐張地圖:extractScenery + portals + life + reactors
   │                                → packageMap()(packaging.js)
hitboxes / loadingDecoration
   │
catalog = { schemaVersion:2, buildId: hash(content), ...content }
publishCatalog()                 ── 原子發佈 client/public/generated/catalog.json
```

一張地圖的美術抽取(`extractMap` → `extractScenery`):逐 8 個 layer 讀 `obj`(`Map/Obj/<oS>.img`)、`tile`(`Map/Tile/<tS>.img`)、`back`(`Map/Back/<bS>.img`),每個節點經 `frames()` → `part()` → `texture()`。

### 1.4 WZ 讀取與解碼鏈(`client/src/assets/`)
這是重構要**原封保留**的核心知識資產:

- **`wz.js` `WzArchive`**:PKG1 單檔封存檔讀取器。建構子 `new WzArchive(path, version = 83)`:
  - 驗證 `PKG1` 魔術字、header size;
  - `versionHash(version)`(移植自 `NameSpace.dll FUN_50811a8c`)決定 `offset()` 的解密算術(`FUN_50811ed8`);
  - header 的 `encryptedVersion` 必須與 version 的 checksum 相符,否則丟 `version ... does not match archive header`;
  - `imageReader(path)` 讀單一 IMG 並做**帶溢位的 signed-32 additive checksum** 比對。
- **`image.js`**:`parseImage` 把 IMG 位元組解析成節點樹(`at`/`value`/`resolveNode`,含 UOL 解析)。
- **`strings.js`**:`wzString`(移植 `PCOM.dll FUN_50c0707f`)—— wide/latin1 字串,用 AES 輸出回授 keyStream XOR + 遞增遮罩(`0xaaaa+i` / `0xaa+i`)。
- **`crypto.js`**:`KEY`(PCOM.dll 0x50c170b0 表)、AES-256-ECB 輸出回授 keyStream。**IV 種子可切換**:預設 GMS `4d23c72b`;`withWzIV(ivHex, fn)` 可把整段同步讀取切到別的區服 IV。模組註解直接點名 **「Other regions reuse the same AES key with a different seed (e.g. TMS b97d63e9)」**。
- **`canvas.js`** `decodeCanvas`:支援的像素格式 `1`(ARGB4444)、`2`(BGRA8888)、`513`(RGB565)、`1026`(DXT3,`Gr2D_DX8.dll FUN_50404869`);`scale` 冪次放大;payload 可為一般 zlib 或**長度前綴 + 各自加密的 chunk**(ZLZ),並支援 sync-flush 結尾。輸出 straight-alpha RGBA。

### 1.5 atlas / PNG / 內容定址(`atlas.js`)
- `texture(node)`:`decodeCanvas` 後以 `sha256(WxH : rgba)` 去重,相同像素只存一份。
- `packageAtlases`:shelf 裝箱(`ATLAS_LIMIT = 2048`、`PADDING = 1`),`encodePNG` 編碼,再用獨立 PNG scanline reader **逐 row byte-for-byte 回比**(`verify`)——這是管線的無損保證。
- `resource(output, dir, ext, bytes)`:檔名即 `sha256`,路徑 `/generated/<dir>/<sha256>.<ext>`;`publishIdentical` 讓相同內容重用、增量不重寫。
- `.json` 且 ≥ `GZIP_MIN_BYTES`(64 KiB)時額外寫 `<hash>.json.gz` 兄弟檔(level 9)。

### 1.6 大圖切片(`canvas-tiles.js`)
超過 atlas 內徑(`TILE_SIZE = ATLAS_LIMIT - 2`)的畫布無損切成多片(`MAX_TILES = 128`),`verifyReconstruction` 把所有片重組回原圖 byte 比對。背景重複用 `sourceSize` 保留原邏輯尺寸。

### 1.7 recipe 概念(`extraction-recipes.js`)
一個「recipe」= 某產出領域(`map`/`ui`/`quests`/`combat`/`audiovisual`/`hitboxes`/`loading`/`server`)**靜態 import 圖的 SHA-256 摘要** + `EXTRACTION_RECIPE_VERSION`(目前 2)。它是增量快取的「程式碼身分」:工具碼一改,對應 recipe hash 變,該領域重算。

### 1.8 cache 機制(`extraction-cache.js`)
- 每個「unit」(如 `map/<id>`、`ui`、`quests`)把結果記成一筆內容定址紀錄,鍵 = recipe hash + 前置條件 hash + 來源(原始 WZ 位元組 hash,見 `sourceRecord`)。
- 來源 hash **即使快取命中也重算**(封存檔清單變動也是依賴)。
- 快取目錄**必須在 `generated` 之外**(建構時強制);`--full` 繞過重用但保留驗證與原子發佈。
- 單筆上限 `MAX_RECORD_BYTES = 144 MiB`(ui catalog 最大,實測 128.3 MiB)。
- **AGENTS.md 規則**:瀏覽器端改動不要刪快取、不要重跑萃取。

### 1.9 scene-contract 是什麼
[`scene-contract.md`](../scene-contract.md) 定義 **openms 自有的瀏覽器交換格式**(不是 WZ、也不是原生客戶端 API):catalog/map bundle 結構、entity 欄位(`id/kind/x/y/z/order/visible/flip/opacity/action/actions`)、動畫 frame(`delay`+`parts`、`repeat`、`sourceSize`)、以及線上執行期的權威歸屬(伺服器擁有生怪/戰鬥/掉落;地圖資料與美術本身不授權這些結果)。**這份合約在重構中應整碗延用**,因為前端世界層就吃這個格式。

---

## 2. 指向 v113 要改什麼

### 2.1 來源路徑
- v113 原始資產(唯讀 live input,**絕不修改**):`D:\楓之谷web\參考資源\v113\`。實地清單:`Character.wz`(197 MB)、`Map.wz`(727 MB)、`Mob.wz`(554 MB)、`Npc.wz`、`Item.wz`、`Effect.wz`、`Sound.wz`(429 MB)、`String.wz`、`UI.wz`、`Quest.wz`、`Reactor.wz`、`Skill.wz`、`Etc.wz`、`Morph.wz`、`TamingMob.wz`、`Base.wz`、`List.wz`,全為 **2010-04 的單檔 PKG1 封存檔**。
- 目前 `docs/extraction.json` 的 `inputDirectory` 是 `D:\楓之谷web\參考資源\Maplestory-Client`(即 **GMS v83**)。改法:`extract --assets "D:\楓之谷web\參考資源\v113"`。

### 2.2 版本差異與風險(v83 → v113)
- **兩者皆 pre-Big-Bang(經典世代)**:v113(TMS,2010-04)早於 Big Bang(約 KMS v117)。這是選 v113 的核心紅利——**經典世代的內容 ID 跨區服共用**,`tms-strings.js:8` 的註解即明載此點。意味 `extract.js` 既有的九位數 mapId、物品/怪/NPC 數字 ID 多可直接沿用。
- **封存檔結構**:v113 是**單檔 PKG1**(與 v83 直接觀測一致,`inputs.md:29`:`Base/Map/Character.wz` 皆以 `PKG1` 開頭)。`wz.js` 的 PKG1 讀取器應可直接吃,**但**:
  - **version 必須改**:`WzArchive` 預設 `version = 83`,`extract.js` 的 `archive()` 目前 `new WzArchive(path)` **未帶 version** → 固定 83。v113 需帶 `113`。證據:`tms-strings.js:13` `DEFAULT_VERSION = 113`、`:155` `new WzArchive(wzPath, version)`。header checksum 會驗版本,帶錯直接拋錯。
  - **IV 種子必須改**:v113 TMS 的字串/目錄名 keystream 種子是 **`b97d63e9`**(`crypto.js` 註解 + `tms-strings.js:14` `DEFAULT_IV = "b97d63e9"`)。`tms-strings.js:154` 把**整段封存檔讀取**(目錄項名 + IMG 字串)包在 `withWzIV(iv, …)` 內,正是 v113 全量讀取的範本。`extract.js` 主流程目前完全走預設 GMS IV,因此指向 v113 時需把 `image()`/`imageEntries()`/`sourceRecord()` 等所有讀取包進 `withWzIV("b97d63e9", …)`。**(待查:逐封存檔確認 v113 各 `.wz` 皆用同一 IV;須實萃驗證,non-TMS 可能仍為 GMS 種子。)**
- **像素格式**:`canvas.js` 已涵蓋 1/2/513/1026;v113 預期落在同集合,**但 DXT 與較新格式分佈待實萃確認**(標待查)。
- **內容覆蓋差異**:v113 比 v83 多出的地圖/怪/道具需靠 `defaultRoots`/`--maps` 重新選點;`extraction-inputs.js` 的 `defaultRoots` 是 v83 選點,重構應重新盤點(主計畫 P1.1 先做垂直切片:一圖+一角色+幾隻怪)。

### 2.3 字串旗標與繁中(零翻譯紅利)
重構的終極目標是**零翻譯**:直接吃 v113 原生繁中 `String.wz`。目前 openms 的兩條既有路徑:
- `--tms-strings FILE`:`extract.js` 的 `loadTmsStrings`/`overlayStringNode`——在 `image("String", …)` 解析後、快取前,**依 id 就地覆蓋**字串葉節點;原始 v83 位元組與 hash 不動(provenance 保持英文)。覆蓋表由 `tms-strings.js` 從 v113 `String.wz`(version 113 + IV b97d63e9)產生,schema = `{images: imageName → id → {field: 繁中字串}}`,涵蓋 `Consume/Eqp/Ins/Etc/Cash/Pet/Skill/Map/Npc/Mob/MonsterBook/ToolTipHelp`,Npc.img 另帶 `speak` 氣泡層。
- `--tms-ui FILE`:`loadTmsUi`/`overlayUiNode`——依 sprite 路徑就地換 UI.wz 點陣圖(由 `tms-ui.js` 產生,已 gate 在 v83↔v113 尺寸相等)。

> **重構語境的轉變**:上述 overlay 是「v83 底 + v113 繁中疊字」的**過渡方案**。一旦 `--assets` 直接指向 v113,`String.wz` 本身即繁中,理論上**不再需要 `--tms-strings` overlay**(字串直接來自 v113 來源)。`--tms-ui` 同理。但這前提是 §2.2 的 version/IV 全封存檔切換已完成並驗證。overlay 機制可作為 fallback 或局部修補保留。**(此結論為推論,須實萃驗證後定案。)**

### 2.4 buildId / resolver 讀圖點
- **buildId**:`extract.js:996` `buildId = hash(JSON.stringify(content))`——內容一變(含指向 v113)buildId 即變。server 握手提供必需的資產 build 與 catalog hash,瀏覽器接受前先 hash catalog([scene-contract.md:7](../scene-contract.md))。記憶註記:buildId mismatch 時要清 `content_world_head`。
- **resolver 讀圖點**:前端解析 manifest 的核心在 `client/src/rendering/manifest-resolve.js`(`resolveManifestWith`/`loadManifest`):schema-3 去重 manifest 把共用角色 `actionsRef` + 其 textures/atlases 拆成 `character-actions` bundle,resolver 再接回成 schema-2。`grep` 命中 `/generated/` 的讀取點集中在:`stream-catalog.js`、`manifest-resolve.js`、`stream-network.js`、`gzip-asset.js`、`region-download-plan.js`、`startup-preload.js`、`asset-regions.js`、`catalog-localization.js`。記憶中「resolver 必接五個讀圖點」指重萃後 avatar resolver 的接線——**重構時沿用此清單逐點核對**(具體五點對應待逐檔查)。

---

## 3. generated 輸出格式

產出根目錄 `client/public/generated/`。`extract.js` 建立的子目錄:`atlases`、`regions`、`maps`、`avatar`、`references`、`bundles`、`audio`;線上 build 另加 `packs`、`startup`(見 §4)。實地檔數(現 v83 build,供規模感):atlases 17,558、regions 19,865、maps 1,767、bundles 18,757、audio 1,356、packs 1,139。

### 3.1 catalog.json(可變進入點,schema 2)
`{ schemaVersion:2, buildId, defaultMap, maps, mapNames, monsters, spawns, originalSources, loadingDecoration, hitboxes, ui, audiovisual, quests, combat, drops, serverData, routes }`。`maps[id]` = `{ url, sha256, bytes, neighbors[] }`(指向 `maps/<sha256>.json`)。受 `resource-validation.js` 的交付位元組上限約束。

### 3.2 map manifest(`maps/<sha256>.json`,`packaging.js` `packageMap`)
`{ schemaVersion:2|3, id, source, bounds, camera, physics, textures, atlases, actors, regions, evidence, equipment, portalPresentation, combat, reactors, life }`。
- `textures[id]` = `{ atlas, x, y, width, height, source, format, scale }`(atlas 內子矩形)。
- `atlases[sha256]` = `{ url, sha256, bytes, width, height }`。
- `regions[]` = `{ id, bounds, url, sha256, bytes, atlases[], always }`。
- **schema 3** = 去重版:角色 `actions/avatar` 與其專屬 textures/atlases 抽到共用 `avatar/<sha256>.json`(`characterBundleContent`),manifest 只留 `actors[].actionsRef`;由 `manifest-resolve.js` 接回。

### 3.3 region(`regions/<sha256>.json`)
`{ schemaVersion:2, id, entities[] }`。`id` 為網格座標 `"x,y"`(`REGION_SIZE = 1024`)或 `always-<entityId>`(背景/跨區大物件常駐)。entity 欄位見 scene-contract。

### 3.4 visual bundle(`bundles/<sha256>.json`,`packageVisualBundle`)
`{ schemaVersion:1, id, entities, metadata, textures, atlases }`——UI/特效/小地圖等獨立視覺單元,與 region 共用同一 atlas 裝箱與 byte 驗證。

### 3.5 atlas / audio / references
- `atlases/<sha256>.png`:無損 PNG,straight-alpha。
- `audio/<sha256>.mp3`:保留原始編碼位元組(decoded PCM 另有界限歸屬)。
- `references/<sha256>.json`:hitbox、originalSources、quest inventory 等離線參考清單。

### 3.6 前端怎麼載入
瀏覽器(`client/src/browser/online/main.js` 進入)先讀 `catalog.json`(驗 hash)→ 選圖的 `maps/<sha>.json`(`loadManifest` → `resolveManifest` → `validateManifest`)→ 需要的 `regions/*` 與 `atlases/*.png`。所有不可變資源**連快取命中都做 byte-length + SHA-256 驗證**([streaming.md](../streaming.md))。PNG 解碼在 worker;`VisualTextures` 擁有子紋理、`AtlasStore` 以內容 hash 共享 refcount。

---

## 4. 串流打包與瀏覽器快取

對應主計畫「按需串流 + 瀏覽器快取」「LazyFS 式」構想。openms **已實作**一套成熟的三層交付,重構應直接承襲其形狀。

### 4.1 三種聚合單位(皆由線上 build `build-online.js` 衍生,不重跑萃取)
1. **startup pack**(`startup/<sha>.bin`,`startup-pack.js`):登入前冷啟動用。v1 = 依序串接 member 位元組的 **gzip**;索引編進 bundle 為 `OPENMS_STARTUP_PACK`(catalog + 裝飾 + common closure,界限 768 檔 / 64 MiB;pack 本身 128 MiB 壓縮/解壓上限、770 members)。
2. **map pack**(每張地圖一個,`packs/<sha>.bin`,`region-packs.js`):該圖 manifest + scenery regions + minimap bundle。
3. **shared asset container**(`packs/<sha>.bin`):跨多圖共用的 atlas/地圖音樂/怪物音效,依原始 WorldMap 歸屬分組(reach 最廣者最後)。

### 4.2 容器格式(map pack / shared container)
`OPENMSRP` 8-byte 魔術字 + big-endian header 長度 + JSON member 索引 + 各 member 位元組。JSON member 走 gzip,PNG/MP3 原樣(已壓縮)。每個 member 內容定址,URL 即其 hash;client 抓一個容器 → 驗容器 hash → 逐 member 驗 hash → 才寫入既有**逐檔**快取(容器本身不入快取)。索引綁 catalog buildId,過期 pack 直接忽略。

> **效果是「減少請求數」而非「減少位元組」**:Victoria Island 6,498 檔從 ~10,979 請求降到 **304**(268 packs + 36 shared);全世界 ~35,700 → **834**。位元組幾乎不變。

### 4.3 瀏覽器快取(持久層)
- CacheStorage `maple-content-v2`,上限 **4 GiB / 32,768 entries**(受瀏覽器 quota 約束),序列化驅逐依已驗證使用序、跨啟動保留 recency。
- IndexedDB `maple-content-index-v1` 只存 URL/大小/recency/pending。
- gzip 兄弟檔:demand load 優先取 `<hash>.json.gz`、以 `DecompressionStream('gzip')` 解開、驗 raw hash 後以 `x-maple-encoding: gzip` 存回(磁碟佔壓縮後大小)。
- **無 service worker、無 CacheStorage release installer、無瀏覽器端角色存檔、無離線 gameplay fallback**(`asset-delivery.md:56`)。網路斷線只保留最後完整視覺狀態供復原 UI。

> **與主計畫 §3.6 的落差**:主計畫傾向 **Service Worker + Cache API / IndexedDB**。openms 現況是**不用 SW**、直接用 CacheStorage + IndexedDB 索引。重構若要 SW 需自行評估(SW 可攔截 fetch 做透明快取,但 openms 現行以顯式 network 層 + 逐檔驗證達成等效,且避開 SW 生命週期複雜度)。**(設計抉擇,待拍板。)**

### 4.4 `.nx` vs openms 自有格式(取捨)
主計畫 §3.1 寫「`.nx`/我方格式」。兩者本質不同:

| 面向 | `.nx`(社群 NX/PKG4,如 reNX/nlpng) | openms 自有 generated 格式 |
|---|---|---|
| 本質 | WZ 的**重新封裝**(仍是「打包的遊戲資產樹」) | **預解碼**成 PNG atlas + JSON,無 WZ/NX 樹 |
| 瀏覽器端 | 需在 client 解析 NX 節點 + 解 bitmap(PNG chunk) | **零解析**:瀏覽器直接 `<img>`/ImageBitmap 吃 PNG |
| 定址/快取 | 檔內 offset;整檔或 mmap | **內容定址**,逐資源 SHA-256,天然可逐檔快取/去重/CDN |
| 無損驗證 | 無內建 | atlas PNG **byte-for-byte 回比**內建 |
| 串流粒度 | 檔層級 | region/atlas/bundle/pack **任意粒度**可按需 |
| 繁中/覆蓋 | 需改檔 | overlay 在萃取時就地套,來源不動 |
| 代價 | client 要維護 NX+bitmap 解碼器;記憶體較吃 | 一次性離線萃取成本;產出檔數多(數萬) |

**建議**:重構沿用 **openms 自有格式**——它正是「我方格式」,且已滿足「瀏覽器不解析 WZ」「內容定址可 CDN 邊緣快取」「按需任意粒度」三個串流需求。`.nx` 的優勢(單檔好搬)在我方用 pack 容器(§4.2)已補足,且 pack 之下仍是逐檔快取。**(此為推薦,非既定;最終看主計畫拍板。)**

---

## 5. 與新前端(PixiJS v8)的交界

**關鍵事實:openms 線上世界層本就用 PixiJS**。`client/src/rendering/visual-resources.js` 第一行即 `import { Rectangle, Texture } from "pixi.js"`;[streaming.md:12](../streaming.md) 明載 atlas part 用 "Pixi `Texture` subrectangles of shared `ImageSource`s"。因此「新前端 PixiJS v8」與既有模式**高度對齊**,generated 格式已是餵給 Pixi 的形狀。

資產 → Pixi 的路徑:
1. `catalog.json` → `maps/<sha>.json`(`loadManifest`)。
2. `manifest.atlases[sha]` 的 PNG 在 worker 解碼為 **premultiplied ImageBitmap**(nearest filtering),成為共用 `ImageSource`(`AtlasStore` 以內容 hash refcount 共享)。
3. 每個 `texture[id]`(atlas 內 `{x,y,width,height}`)包成一個 Pixi `Texture` 子矩形(`new Rectangle(x,y,w,h)`),由 `VisualTextures` 擁有、per-consumer lease。
4. entity 的 `actions → frames → parts` 逐 part 引用這些子紋理,依 `part.x/y/z`、`flip`、`opacity`、`order` 組合(組合語意見 scene-contract §Entities)。
5. 大畫布的 tile 片以 `sourceSize` 還原背景重複週期。

**重構注意**:
- Pixi **v8** 的 `Texture`/`TextureSource` API 與 openms 現用版本(待查具體版號)可能有差;子矩形、premultiply、nearest 的設定點要對 v8 重新驗證。
- 瀏覽器工程天花板已定義([streaming.md 表格](../streaming.md)):atlas 2048²/16 MiB、CPU decoded 192 MiB、GPU 估 192 MiB、upload batch 16 MiB/4ms——重構世界層應沿用這些 residency 預算。
- avatar 組裝在 `avatar-data.js`(`composeAvatar`/`avatarSlots`/`AVATAR_ACTIONS`),共用 bundle 由 `manifest-resolve.js` 接回;重構的角色層直接吃此 bundle 即可。

---

## 6. 待深入(實作前必挖)

1. **v113 全封存檔 IV/version 實萃驗證**(最高優先):對 `Map/Character/Mob/Npc/Item/Effect/Sound/String/UI.wz` 逐檔以 `WzArchive(path, 113)` + `withWzIV("b97d63e9", …)` 試讀一張 IMG,確認目錄名與字串皆正確解密。non-TMS 種子風險需排除。**改哪:`extract.js` 的 `archive()`/`image()`/`imageEntries()`/`sourceRecord()` 全包進 version 113 + TMS IV。**
2. **canvas 格式分佈**:v113 bitmap 的 format(1/2/513/1026)實際分佈與是否有 `canvas.js` 未涵蓋的新格式。
3. **v113 選點清單**:重訂 `defaultRoots`(現為 v83);P1.1 垂直切片要選哪張圖/角色/怪。
4. **繁中來源收斂**:確認指向 v113 後 `--tms-strings`/`--tms-ui` overlay 是否可退役(字串直接來自 v113 `String.wz`),或保留為修補層。
5. **resolver 五讀圖點**:逐檔定位記憶所述「resolver 必接五個讀圖點」,確保 v113 avatar/texture 解析無漏接。
6. **Pixi v8 版號對齊**:確認 openms 現用 pixi 版本,列出 v8 breaking changes 對 `visual-resources.js` 的影響。
7. **音效**:v113 `Sound.wz`(429 MB,WzMss/mss32 相關)萃取路徑(`audiovisual-data.js`)對 v113 的編碼/封裝是否相同。
8. **SW 快取抉擇**:是否導入 Service Worker(主計畫傾向)或沿用 openms 無-SW 的 CacheStorage+IndexedDB。
9. **伺服器端共用解碼**:`manifest-resolve.js` 的 `resolveManifestWith` 刻意讓 client/server 共用——重構 Java 後端若也要讀 generated,此共用點需重新設計(Java 無法直接跑 JS resolver)。**(待查:Java 後端是否需讀 generated,或只讀 `wz_*`/`.wz`。)**

---

## 7. 附錄:關鍵檔案地圖

| 檔案 | 角色 |
|---|---|
| `tools/openms.js` | CLI 包裝(`extract`/`preflight`/`migrate`…) |
| `client/tools/extract.js` | 萃取主流程 `run()`;`--tms-strings`/`--tms-ui` overlay |
| `client/tools/source-options.js` | `sourcePaths`(預設路徑)、`parseFlags` |
| `client/tools/extraction-inputs.js` | `defaultRoots`、`mapBounds`、`spawnPortal` |
| `client/tools/extraction-recipes.js` | recipe 身分(import 圖 hash + version 2) |
| `client/tools/extraction-cache.js` | 增量快取(內容定址 record) |
| `client/tools/atlas.js` | PNG atlas 裝箱、byte 回比、`resource()` 內容定址、gzip 兄弟檔 |
| `client/tools/packaging.js` | map manifest / region / visual bundle / character bundle(schema 3) |
| `client/tools/canvas-tiles.js` | 大畫布無損切片 + 重組驗證 |
| `client/tools/avatar-data.js` | 角色 avatar 美術與組裝 |
| `client/tools/tms-strings.js` | **v113 範本**:version 113 + IV b97d63e9 讀 String.wz |
| `client/tools/tms-ui.js` 等 `tms-*` | 繁中 UI/視窗 overlay 產生器 |
| `client/src/assets/wz.js` | PKG1 封存檔讀取器(version/offset 解密) |
| `client/src/assets/crypto.js` | AES keyStream、`withWzIV`、GMS/TMS IV 種子 |
| `client/src/assets/strings.js` | `wzString`(含 wide 繁中) |
| `client/src/assets/canvas.js` | `decodeCanvas`(格式 1/2/513/1026、DXT3) |
| `client/src/assets/image.js` | IMG 節點樹解析(`parseImage`/`at`/`value`) |
| `client/src/rendering/manifest-resolve.js` | 前端/伺服器共用 manifest resolver |
| `client/src/rendering/visual-resources.js` | Pixi `Texture` 子紋理 + `AtlasStore` refcount |
| `client/src/browser/online/main.js` | 瀏覽器進入點 |
| `client/tools/startup-pack.js` / `region-packs.js` | startup pack / map pack / shared container(`OPENMSRP`) |
| `docs/scene-contract.md` | 瀏覽器交換格式合約(重構延用) |
| `docs/streaming.md` / `docs/asset-delivery.md` | 串流/交付/快取政策與工程天花板 |
</content>
</invoke>
