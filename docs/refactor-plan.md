# OpenMS 重構計畫書(定稿版)

> 建立 2026-12-25。六大方向與主要細節已全部拍板;本文件為實作前的完整計畫。
> 活文件:實作中若推翻某決策,更新對應段落並記原因。

---

## 1. 動機與目標

- **去除「開奇怪環境」**:不要 Docker Desktop、不要 Node runtime 心智負擔;嚮往「編譯完直接跑」(參考 `D:\石器web`)。
- **前端大範圍重做**:現有前端大螢幕下 UI 極小、舊 UI 圖放大糊,體驗差(**真實成因見 §3.2**:UI 縮放封頂 + zoom 寫死,**非相機訂死**)。
- **完整台版、零翻譯、資料不混亂**:以台版 v113 原生資料為基底,從源頭即繁中。
- 使用者明示**不怕工作量大**,接受近乎重建。

**規模定性**:後端換語言(Java)+ 換資產版本(v113)+ 前端重做——這是**近乎全新重建**。現有 `openms`(v83/JS)降為**參考**(保留其資產解碼/渲染/scene-contract 知識與工具),不是續長其上。

---

## 2. 最終定案(決策總表)

| # | 項目 | 決定 | 依據 |
|---|---|---|---|
| 1 | 世界內容版本 | **台版 v113 原生** | 資產完整 + 台版 Java 伺服器齊備 |
| 2 | 後端語言 | **Java** | 重用 TWMSv113 台版伺服器 + 借 L1J 的 Netty 骨架 |
| 3 | 資料庫 | **MySQL 8 + HikariCP** | 同 TWMSv113 / L1J;即時 MMO 併發用池化主從 SQL |
| 4 | 前端引擎 | **PixiJS v8**(世界層) | 已在用、survivors 參考也用、保留自訂權威整合 |
| 5 | UI 渲染 | **DOM/CSS 自繪繁中** | 解析度無關、文字清晰、輸入/無障礙免費 |
| 6 | 前端美術分工 | 世界=原始 v113 美術;UI=自繪 | 世界原汁原味;UI 不受舊低解析圖限制 |
| 7 | 連線 | **Cloudflare Tunnel** | TLS、隱藏原站 IP、免開 port、擋 DDoS |
| 8 | 資產交付 | **按需串流 + 瀏覽器快取** | 不一次打包 2.5GB(靈感:maplestory-wasm LazyFS) |
| 9 | 外殼 | 拔 GM 檢視台/頂欄/品牌/GA,viewport 鋪滿 | — |
| 10 | 倉庫策略 | **開新 private repo,乾淨重寫** | v113/Java 新專案;`MapleStoryweb` 留作 v83 參考 |
| 11 | 通訊協定 | **自訂協定(非原生 MapleStory 封包)** | 前端全新重寫、不搬原生客戶端 → 不受制於舊協定/加解密;只換 wire 層,TWMS domain+腳本仍可重用 |

---

## 3. 目標架構(Target Architecture)

### 3.1 整體拓樸
```
瀏覽器(PixiJS v8 世界層 + DOM/CSS UI 層)
   │  WSS(遊戲封包)          │  HTTP/WSS(資產按需串流)
   ▼                          ▼
Cloudflare Tunnel(TLS / 隱藏原站 / 擋 DDoS)
   ▼                          ▼
Java 權威伺服器(TWMSv113 邏輯 + Netty)   資產服務(串流 + CDN 邊緣快取)
   ▼
MySQL 8(HikariCP 連線池)
```

### 3.2 前端(瀏覽器客戶端)
- **世界層(PixiJS v8)**:載入台版 v113 原始 sprite(地圖/人物/怪/NPC/道具/特效);nearest 取樣;**相機解析度策略**=浮動邏輯解析度(大螢幕看更多)或整數 zoom(像素完美)二擇一(Phase 1 先做浮動、保留切換);DPR-aware、鋪滿視口。
  > **解析度痛點真因**([frontend-arch.md](refactor/frontend-arch.md) 實證):場景相機**並未**訂死在 800×600(`camera.js` followCamera 已泛化、`browser-surface.js` 已 resize 到視口)。真因=(1) UI 根縮放被 `Math.min(1, w/800, h/600)` **封頂**(`game-ui.js:1755`/`login.js:1812`)→ 大螢幕 UI 不放大、顯得極小(**主凶**);(2) `WORLD_ZOOM=2` 寫死(`browser-surface.js:19`);(3) UI 是 Canvas2D 點陣圖、放大就糊。要解的是「zoom 可設定+響應式、UI 可超過 1× 且解析度無關(改 DOM/CSS)」,**非「解開相機」**。
- **UI 層(DOM/CSS)**:視窗/背包/商店/HUD/按鈕全自繪;**9-slice** 視窗框(任意尺寸不糊)、**MSDF/bitmap 字型**(任意大小清晰)、繁中原生、主題化 CSS。疊在世界 canvas 之上,座標與世界層解耦。
- **資產載入器**:按需向資產服務要 `.nx`/我方格式,**Service Worker + Cache API / IndexedDB 快取**(只抓一次);預抓當前地圖鄰近資源。
- **協定層**:實作**自訂協定**(見 §3.5、[protocol-design.md](refactor/protocol-design.md)),把伺服器狀態轉為世界/UI 更新。輸入→送訊息→等伺服器授權→套用。
- 音效:原始 Sound.wz BGM/SFX,WebAudio。

### 3.3 後端(Java 權威伺服器)
- **底座 = TWMSv113**(`參考資源\TWMSv113`,OdinMS 血統):**359 Java + 2635 JS 腳本**(NPC/任務/傳送/反應爐,引擎 **Nashorn**)+ `provider` 讀 .wz + `wztosql` 把部分資料 dump 進 MySQL。遊戲邏輯幾乎現成,重用價值極高。實證見 [server-twms.md](refactor/server-twms.md)。
- **網路層 = 自訂協定 + Netty WebSocket**:TWMS 網路**其實已是 Netty**(`handling/mina` 只是舊資料夾名,實作 import `io.netty.*`),非 Apache MINA——換 WS 只需把其「4-byte AES 頭 + 2-byte opcode」codec 換成 `WebSocketServerProtocolHandler` + 我們的訊息 codec。**建議以 L1J-TW 更完整的 Netty 骨架為基底**(per-session FIFO lane、背壓水位、`OverloadArbiter`、`EventLoopLagMonitor`,對準 300–500 併發),再接上 TWMS handler;不需 WS↔TCP 代理。以 **HikariCP** 取代 TWMS `DatabaseConnection` 的 thread-local 無池連線(接縫在該類內部)。
- **重用邊界(關鍵)**:自訂協定只換掉 **wire 序列化層**(封包 encode/decode)。TWMS 的 **domain 邏輯(戰鬥/地圖/生怪/掉寶/交易)+ 2635 腳本 + 資料模型照留**,其產生的遊戲事件改序列化成我們的協定,而非原生封包 → **瀏覽器端免實作舊 MapleStory 協定與加解密**。
- **資料來源(待拍板)**:TWMS 採混合——任務/物品核心數值啟動時從 MySQL `wz_*` 表讀(離線 `wztosql` dump),其餘從 `.wz`(XML dump)runtime 讀;重寫可沿用 `wz_*` 表或改吃 openms 既有抽取管線。
- **權威模型**:登入→頻道→進圖→移動/戰鬥/掉寶/交易全部伺服器授權(沿用 TWMS)。
- **擴展**:沿 TWMS/L1J 的「頻道(channels/lines)」+ 多服;取代舊 Postgres `LISTEN/NOTIFY` 計畫。

### 3.4 資料與資產(皆來自台版 v113 `.wz`)
- **伺服器資料**:v113 `.wz` → `wztosql`/`WzXML` → MySQL / 記憶體(TWMS 既有路徑)。
- **客戶端視覺資產**:v113 `.wz` → **我方萃取管線**(重用 `openms/client/tools/extract.js` 等,指向 `參考資源\v113`)→ generated 視覺格式 → 串流交付。**近乎現成**:僅需 `new WzArchive(path, 113)` + 讀取包進 `withWzIV("b97d63e9", …)`(`tms-strings.js` 已有範本);見 [asset-pipeline-v113.md](refactor/asset-pipeline-v113.md)。
- **文字**:v113 `String.wz` 本身即繁中 → **零翻譯層**(這是選 v113 的核心紅利)。

### 3.5 網路與協定 ★關鍵細節
- **遊戲通道 = 自訂協定 over WSS**(經 Cloudflare)。前端全新重寫、不搬原生客戶端,**整套封包由我們定義**(建議緊湊二進位或 msgpack;除錯期可用 JSON)。**無 MapleStory opcode、無 MapleAES/shanda**——傳輸安全由 WSS/TLS(Cloudflare 終止)負責。
  - **代價**:伺服器要把 TWMS 的遊戲事件/動作對應到我們的協定(換 wire 層),而非沿用原生封包;但 domain + 腳本可留(§3.3)。比「瀏覽器重寫舊協定 + 加解密」乾淨、好除錯、好維護。
  - **設計原則**:訊息版本化、欄位明確、可演進;client↔server **共用 schema 定義 + 對照測試**。
- **資產通道**:HTTP(S)(吃 Cloudflare CDN 邊緣快取)或 WebSocket 串流;瀏覽器端 SW/Cache 快取。
- **安全**:對外一律經 Cloudflare;營運用**具名 tunnel + 自有網域**(測試用 quick tunnel)。TLS 憑證由 Cloudflare 終止(原站 settings 的 `tlsCert` 可留空走 tunnel)。
- **完整訊息目錄與協定設計見 [protocol-design.md](refactor/protocol-design.md)**(22 領域訊息清單、信封、序列化三選、snapshot+delta、斷線 resume、Phase 1 最小集)。

### 3.6 Ops / 建置 / 執行
- **無 Docker Desktop**:MySQL 原生安裝(或託管);伺服器為 `java -jar`(評估 GraalVM native-image 以逼近「單一執行檔」)。
- **一鍵啟動**:`start.bat` → 起伺服器 +(Phase 1)WS 代理 + cloudflared,印出公開網址(同石器 web)。
- **組態**:集中式設定檔(沿 TWMS `settings.ini` 風格或轉 YAML);明確旗標,不靠環境變數堆疊。

### 3.7 雲端開發工作流(GitHub 程式碼 + Google Drive 資源)★
- **程式碼 = GitHub**(新 repo);**資源檔(v113 `.wz` / generated / 音效等大檔)= Google Drive**(私有)。
- **雲端開發環境**(GitHub Codespaces 或雲端 VM,devcontainer),啟動流程:
  1. `git clone` 程式碼。
  2. 從 **Google Drive 拉資源**(建議 `rclone` + OAuth/服務帳號;2.5GB 單檔會遇 Drive 病毒掃描確認,rclone 能處理;`gdown` 為備援)→ 解到工作目錄。
  3. 起 **MySQL**(原生)+ 載資料(`wztosql`)+ **Java 伺服器** + **前端 dev**。
  4. **cloudflared** 對外取公開網址。
- **本地快取**:環境快取已拉資源,避免每次重拉;瀏覽器端 SW/Cache 快取串流資產。
- **Drive 雙角色**:① 雲端開發/備份的資源來源;② 玩家線上串流**建議另放原站/物件儲存 + CDN**(Drive 配額/延遲不適合逐檔即時餵玩家;Drive 當倉庫)。
- 版權:Drive 私有資料夾,受控分享。

### 3.8 目錄結構(新 repo 初版,實作中可調)
```
/ (新 repo:只放程式碼;資源檔不入 git,由 Drive 拉)
├─ client/                 # PixiJS v8 前端(Vite)
│  ├─ src/
│  │  ├─ world/            # 世界層:地圖/角色/怪/NPC/特效渲染、相機、動畫
│  │  ├─ ui/               # DOM/CSS UI:視窗/背包/商店/HUD、9-slice、MSDF、主題
│  │  ├─ net/              # 自訂協定:訊息 schema、序列化、WS 連線
│  │  ├─ assets/           # 按需載入器 + SW/Cache 快取
│  │  ├─ input/  audio/  i18n/
│  │  └─ main.ts
│  └─ public/index.html    # 乾淨殼:canvas 鋪滿,無 GM 外殼/品牌/GA
├─ server/                 # Java 權威伺服器(TWMSv113 底座,net.sf.odinms 系)
│  ├─ src/                 # client/handling/server/provider/scripting/tools…
│  ├─ net-ws/              # Netty WebSocket 端點(自訂協定,一開始就內建)
│  ├─ scripts/             # 2635 JS:NPC/quest/portal/reactor
│  └─ sql/                 # MySQL schema(testms.sql)
├─ tools/                  # 萃取(移植 openms extract.js 指向 v113)、wztosql
├─ deploy/                 # start.bat、cloudflared、devcontainer、拉 Drive 腳本
└─ docs/refactor/          # 深入文件(見 §11)
```

---

## 4. 倉庫 / 版權 / 資產託管

- **倉庫(定案)**:**開新 private repo**,v113/Java 新專案**乾淨重頭寫**;`MapleStoryweb`(v83/JS)留作 v83 參考,不混歷史。
- **版權**:台版 `.wz`、TWMS 原始碼、客戶端均為 NEXON/第三方素材——**私有為主**,公開測試僅限受控對象;不入公開 git。
- **資產託管**:2.5GB 級資產**不進 git**;走 §3.4 萃取 + §3.5 按需串流 + 瀏覽器/CDN 快取;源站放原站或物件儲存。

---

## 5. 分階段路線圖(Roadmap)

> **開工指令見 [phase1-kickoff.md](refactor/phase1-kickoff.md)**(給 duet 等執行工具的 Phase 1 進入點)。

### Phase 0 — 準備與研讀(動工即做)
- **P0.1** 開新 repo、基本骨架(前端 PixiJS、後端 Java、設定檔、`start.bat`)。
- **P0.2** 研讀 TWMSv113:封包 opcode 表、加解密、實體/地圖/角色模型、2635 腳本載入方式;產出「協定與資料模型備忘」。
- **P0.3** 跑通原生 TWMSv113(MINA/TCP + MySQL)於本機,確認台版 v113 伺服器可啟動、可被原生客戶端或封包工具連上(建立基準)。

### Phase 1 — 最小垂直切片(里程碑 M1:公開網址能進一張圖走路)
- **P1.1 資產**:萃取管線指向 `參考資源\v113`,只萃**一張地圖 + 一個角色 + 幾隻怪**,產出 generated + 串流端點。
- **P1.2 前端骨架**:PixiJS v8 載入該圖 + 角色;相機響應式(浮動/zoom、DPR、鋪滿);資產按需串流 + 快取;無外殼、無品牌/GA。
- **P1.3 協定**:定義 **v1 自訂協定最小集**(握手/登入/進圖/移動/實體同步);client↔server 共用 schema + 對照測試。
- **P1.4 後端**:以 TWMS domain 為底,**Netty WebSocket 端點講 v1 協定**(登入→進一張圖→移動授權);MySQL + HikariCP。
- **P1.5 連線**:Cloudflare Tunnel 接出,公開網址能登入→進那張圖→角色走動(伺服器授權)。
- **P1.6 UI PoC**:DOM/CSS 畫一個視窗(狀態或背包框),驗證繁中 + 9-slice/MSDF + 解析度無關。
- **DoD**:外網一條「原生輸入→伺服器授權→畫面更新→重連」切片跑通。

### Phase 2 — 系統與內容量產
- 擴 opcode 覆蓋:戰鬥、掉寶/撿取、對話、商店、任務、交易、組隊、好友、公會、倉庫、換頻。
- UI 設計系統鋪開:逐窗以 DOM/CSS 重繪(背包/裝備/技能/任務/商店/交易/聊天/小地圖/HUD…)。
- 資產量產:全地圖/怪/NPC/道具/特效/音效萃取 + 串流;角色 avatar 組裝。
- 後端收斂:以 L1J 式 Netty WS 端點取代獨立代理;HikariCP 連線池。
- 頻道/多服。

### Phase 3 — 打磨 / 效能 / 公開測試
- 相機/縮放手感、UI 主題、音效、輸入(鍵盤+觸控)。
- 效能:串流預抓、atlas、記憶體;Netty 事件迴圈延遲監控(借 L1J)。
- 具名 Cloudflare tunnel + 自有網域;受控公開測試。

---

## 6. 測試與驗證策略(沿用 AGENTS.md「shorten the loop」)
- 每個 file-disjoint 批次先跑最小相關檢查再擴;不為例行改動跑全量。
- 重用/移植 `client/tools/scenarios/` 做輸入/就緒/幾何/音效檢查;影像只用於外觀。
- 後端:TWMS/L1J 式單機測試(免外網);封包協定寫對照測試(client 編碼 ↔ server 解碼)。
- 不把產生的驗證報告/原始 log 入庫(`/tmp` 或 ignored `artifacts/`)。

---

## 7. 風險與對策
| 風險 | 對策 |
|---|---|
| **把 TWMS 遊戲事件對應到自訂協定**(換 wire 層的主要工) | 逐域漸進:Phase 1 只做登入/進圖/移動;共用 schema + client↔server 對照測試;domain + 腳本不動 |
| TWMS 已是 Netty 但 net 層較舊、非 WS | 以 L1J 更完整的 Netty 骨架(FIFO/背壓/過載/lag 監控)為基底,換上 WebSocket codec + 自訂協定,接上 TWMS handler(不需 WS↔TCP 代理) |
| **Nashorn 引擎 JDK 15+ 已移除**(腳本層唯一真風險) | 2635 支 JS 本身可留;目標 JDK 若 ≥15 改用 GraalVM JS(`org.graalvm.js`)或獨立 Nashorn;先跑一支腳本實測相容性 |
| v113 post-BB 內容龐大、量產工程大 | 垂直切片先行,再分域量產;重用 TWMS 2635 腳本 |
| Cloudflare edge 增加延遲 / WS idle timeout | ping/keepalive;即時遊戲通常可接受;必要時評估直連備援 |
| JVM 非單一執行檔,偏離「零環境」 | 評估 GraalVM native-image;MySQL 原生安裝;一鍵 `start.bat` |
| 版權 | 私有為主、受控測試、不入公開 git |

---

## 8. 待辦 / 擱置
- ~~倉庫策略~~ ✅ 開新 private repo 乾淨重寫(§2/§4)。
- **資料來源決策**:TWMS `wz_*` MySQL 表 vs openms 既有 .wz 抽取管線(影響 `MapleQuest`/`MapleItemInformationProvider`/`wztosql` 去留)。
- **JDK 版本 / Nashorn**:目標 JDK ≥15 則需 GraalVM JS 取代 Nashorn;先跑腳本實測相容性。
- **多服模型對映**:TWMS World/ChannelServer/`auth_server_*` 與本案「單一世界+多頻道」擴展如何對映(見 server-twms.md §9)。
- **相機策略**:浮動解析度 vs 整數 zoom(Phase 1 先浮動,保留切換)。
- **序列化 IDL**:FlatBuffers/Protobuf/自寫 待小 PoC(見 protocol-design.md §5)。
- **v113 IV 全檔驗證**:`b97d63e9` 僅對 `String.wz` 實證,其餘 `.wz` 需實萃確認(asset-pipeline-v113.md 待深入 #1,最高優先)。
- **繁中 overlay 退役**:走 v113 後 `--tms-strings`/`--tms-ui` 是否可退(字串直接來自 v113 `String.wz`;待驗證)。
- **世界層 CJK 高頻文字**:傷害數字等用 DOM overlay 投影的量需 PoC(frontend-arch.md 待深入)。
- 擱置(非主線):本機 34 個 `claude/*` 分支清理(暫停、未刪);v83 generated 大檔備份(走 v113 後優先度降低)。

---

## 9. 參考專案(線索地圖 — 重寫時照這裡找,別讓線索斷掉)

> 開新 repo 乾淨重寫後,這些參考**不在新 repo 裡**。務必照本表路徑回查。星數=對本案重要度。

### 9.1 `參考資源\TWMSv113` — 台版 v113 伺服器(後端主體來源)★★★
Java(OdinMS 血統),359 Java + 2635 JS 腳本(引擎 Nashorn)+ MySQL。**網路層已是 Netty(非 Apache MINA,雖資料夾仍名 `mina`)**。看哪裡:
- `src/handling/login|channel|world` + 各 `handler/`:登入/頻道/世界的遊戲事件(= 自訂協定要承載的內容來源)。
- `src/server/maps|life|movement|quest|shops`:地圖/生怪/移動/任務/商店 domain 模型。
- `src/scripting` + `scripts/`(2635 JS):NPC/任務/傳送/反應爐邏輯(可重用)。
- `src/provider/WzXML` + `src/tools/wztosql`:`.wz` → 記憶體/MySQL 的載入路徑。
- `sql/testms.sql`:MySQL schema。`settings.ini`:port/頻道/rate 組態風格。

### 9.2 `D:\261104lineage開發\1-伺服器` — 天堂一 L1J-TW(即時 MMO 網路骨架)★★★
Java + Maven,即時 MMO 的現代網路做法。看哪裡:
- `src/com/lineage/netty/`:Netty pipeline、`L1CipherDecoder/Encoder`、`L1HandshakeHandler`、`EventLoopLagMonitor`、`ClientExecutor`。
- HikariCP + MySQL 連線池設定、`.properties` 組態、多服/頻道做法。
- 借(**建議以此 Netty 骨架為伺服器端點基底**):pipeline 改講 **WebSocket + 自訂協定**、per-session FIFO lane、背壓/`OverloadArbiter`、`EventLoopLagMonitor`;再把 TWMS handler 接上。

### 9.3 `D:\石器web` — 石器時代 web(零環境營運範本)★★
Go 單一 exe + 純 Go SQLite(`modernc.org/sqlite`)+ canvas 自繪 UI + `start.bat` + cloudflared。借:① 自繪 UI + 原始世界美術的分工;② `config.yaml` 單檔組態(含 groups/lines 多頻道);③ 一鍵啟動 + cloudflared 取公開網址的營運體驗。注意:**回合制**,網路模型不照搬。

### 9.4 `D:\RO倖存者\ro-survivors-github-page` — RO 生存(現代 2D web 客戶端範本)★★
PixiJS + Vite + PWA(service worker、部署 GitHub Pages)。借:PixiJS v8 專案結構、解析度無關 UI、Vite 建置、PWA/SW 快取、靜態/串流交付。

### 9.5 `nmnsnv/maplestory-wasm`(GitHub,AGPL)— 原版 WASM 客戶端(只借點子)★
C++→Emscripten + `.nx` 資產 + **LazyFS(WS 按需串流 + 瀏覽器快取)** + Python WS↔TCP proxy + Cosmic。借:① **LazyFS 按需串流 + 只抓一次快取**(§2 第 8 項);② `.nx` 格式可評估。**客戶端本體/proxy/server 不採用**(我們全新重寫 + 自訂協定)。

### 9.6 客戶端/資產來源(原始 `.wz`)
- `參考資源\v113\`:**台版 v113 完整客戶端**(17 `.wz` + 執行檔)——新客戶端視覺資產 + 伺服器資料的源頭。
- `參考資源\Maplestory-Client\`、`v83 Maplestory (commit397)\`:GMS v83 原始客戶端(v83 參考)。
- `openms` / `MapleStoryweb`:現有 v83 JS 重建——萃取/渲染/scene-contract 的工具與知識參考(`client/tools/`、`client/src/`)。

---

## 10. 現況(GitHub)
- `openms` 已推 `chaoren0418-arch/MapleStoryweb`(main);`tensorfish/openms` 唯讀 upstream。走 v113 後,此 repo 作 v83 參考。

---

## 11. 待產出的深入文件(reference-grade,邊做邊補,置於 `docs/refactor/`)
> 本計畫書是**總覽**;「做到一半回頭查」用的硬細節需**實際研讀參考碼庫**才能精確(不臆測),逐篇產出:

| 文件 | 內容 | 來源(需研讀) |
|---|---|---|
| ✅ [`protocol-design.md`](refactor/protocol-design.md) | **自訂協定**設計:訊息清單(登入/頻道/進圖/移動/實體同步/戰鬥/對話/商店/交易…)、序列化格式、版本化、client↔server 共用 schema;對照=TWMS 各 handler 現在送了哪些遊戲事件 | TWMS `src/handling/*/handler`、`src/server/*` |
| ✅ [`server-twms.md`](refactor/server-twms.md) | TWMS 模組圖、實體/地圖/生怪/掉寶模型、2635 腳本(Nashorn)載入與 API、MySQL schema(`sql/testms.sql`,106 表)、Netty(非 MINA)→WebSocket 改造點、HikariCP 接法 | `參考資源\TWMSv113\src`、`sql`、`scripts` |
| ✅ [`asset-pipeline-v113.md`](refactor/asset-pipeline-v113.md) | `extract.js` 等工具指向 v113 的改動、recipe、generated 格式、串流打包、`.nx`/我方格式取捨 | `openms\client\tools`、`參考資源\v113` |
| ✅ [`frontend-arch.md`](refactor/frontend-arch.md) | PixiJS v8 世界層結構、相機/解析度策略(真因=UI 封頂+zoom 寫死)、DOM/CSS UI 設計系統(9-slice/MSDF/主題/逐窗元件清單)、載入器與快取 | `openms\client\src`、`D:\RO倖存者`、PixiJS v8 docs |
| ✅ [`cloud-dev.md`](refactor/cloud-dev.md) | Codespaces/VM devcontainer、rclone 拉 Drive、MySQL 起法、cloudflared、一鍵腳本 | — |

**狀態**:**五份深入文件全部完成(2026-12-25)**,皆由子任務研讀碼庫產出、主對話核實關鍵事實後納入。關鍵更正:(1) TWMS 網路已是 **Netty 非 MINA**;(2) 腳本 **Nashorn**(JDK15+ 風險);(3) opcode 執行期外掛→只有名稱是穩定語意;(4) **v113 萃取近乎現成**(`version=113`+IV `b97d63e9`);(5) **解析度痛點真因=UI 縮放封頂 + `WORLD_ZOOM` 寫死,非相機訂死**(見 §3.2)。
