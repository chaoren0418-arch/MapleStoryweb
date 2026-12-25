# Phase 1 開工指令(Kickoff)

> 建立 2026-12-25。對象:實際動工的工具/代理(如 duet)。
> **先讀本檔 + 下列五份深入文件,再動工。** 本檔是「怎麼開始」,細節在那五份。

## 0. 先讀(must-read,都在本 repo `docs/`)
1. [`refactor-plan.md`](../refactor-plan.md) — 總綱、六大決策、分階段路線圖。
2. [`refactor/server-twms.md`](server-twms.md) — 後端底座 TWMSv113 內部。
3. [`refactor/protocol-design.md`](protocol-design.md) — 自訂協定 + 訊息目錄 + Netty 骨架。
4. [`refactor/asset-pipeline-v113.md`](asset-pipeline-v113.md) — v113 資產萃取。
5. [`refactor/frontend-arch.md`](frontend-arch.md) — PixiJS v8 + DOM/CSS UI + 相機策略。
6. [`refactor/cloud-dev.md`](cloud-dev.md) — 雲端環境、拉資源、啟動、對外。

## 1. 鐵則(constraints,不可違反)
- **台版 v113 原生、零翻譯**:文字直接取自 v113 `String.wz`(本身即繁中)。
- **自訂協定**:不用原生 MapleStory 封包/opcode/`MapleAESOFB`/shanda;整套 wire 自定義,走 **WSS(經 Cloudflare)**,TLS 由 Cloudflare 終止、應用層不加密。
- **重用 TWMS**:保留其 **domain 邏輯 + 2635 JS 腳本 + 資料模型**,**只換 wire 序列化層**;TWMS 網路已是 Netty,建議以 **L1J-TW 的 Netty 骨架**(per-session FIFO/背壓/`OverloadArbiter`/`EventLoopLagMonitor`)為基底接上 handler。**不要 WS↔TCP 代理。**
- **資料庫 MySQL 8 + HikariCP**,**原生安裝(或託管),不經 Docker Desktop**。HikariCP 接縫在 `DatabaseConnection.getConnection()` 內部(保留 public 簽名)。
- **前端**:世界層用**原始 v113 美術**(PixiJS v8);**UI 自繪 DOM/CSS**(不用原始 UI.wz 美術)。殼要乾淨:**無 GM 外殼/頂欄/品牌/Google Analytics**。
- **安全**:admin / 密碼 / 測試帳密只在 `localhost` dev 環境;對外一律經 Cloudflare。
- **參考資源唯讀**:`參考資源\TWMSv113`、`D:\261104lineage開發`(L1J)、`參考資源\v113`、`D:\RO倖存者` 是 repo 外 live input,**絕不修改 / build / 啟動其原件**。
- **驗證報告不入 git**(放 `/tmp` 或 ignored `artifacts/`);commit 結尾附 `Co-Authored-By`(若用 AI 工具)。

## 2. 需要的資源(從哪拿)
- **程式碼**:本新 private repo。
- **資源(Google Drive,見 cloud-dev.md 用 rclone 拉)**:
  - `v113-client.tar` — 台版 v113 `.wz`:**客戶端萃取 + 伺服器資料的源頭**。
  - `TWMSv113-server.tar` — 後端底座(Java + 2635 腳本 + `sql/testms.sql`)。
  - `L1J-server.tar` — Netty 骨架參考(`src/com/lineage/netty`、`echo/ClientExecutor`)。
  - `openms-v83-generated.tar` — v83 參考資產(選用,比對用)。

## 3. 動工初期就要定的未決(resolve-first)
1. **JDK 版本** → 若 ≥15,**Nashorn 已移除**,改用 **GraalVM JS**(`org.graalvm.js`)或獨立 Nashorn;先跑一支 TWMS 腳本實測相容性。
2. **v113 IV 全檔驗證**:`b97d63e9` 僅對 `String.wz` 實證;其餘 `.wz` 實萃確認(見 asset-pipeline-v113.md 待深入 #1)。
3. **資料來源**:沿用 TWMS 的 MySQL `wz_*` 表,或改吃 openms 既有抽取管線(擇一)。
4. **序列化 IDL**:FlatBuffers / Protobuf / 自寫 — 先小 PoC(見 protocol-design.md §5)。

## 4. 倉庫骨架(P0)
依 refactor-plan.md §3.8:
- `client/`:**Vite + TypeScript + PixiJS v8**(對齊既有 8.17.x);`src/{world,ui,net,assets,input,audio,i18n}`;`public/index.html` 乾淨殼。
- `server/`:**Java + Maven 或 Gradle**(擇一);以 `TWMSv113/src` 為底匯入,新增 `net-ws/`(Netty WebSocket 端點,借 L1J);`scripts/`(2635 JS);`sql/`(testms.sql)。
- `tools/`:萃取(移植 openms `client/tools/extract.js`,指向 v113)。
- `deploy/`:`start` 腳本 + `cloudflared` + devcontainer + rclone 拉 Drive。
- `shared/`:協定 schema 單一來源(codegen 產 Java + TS)。

## 5. Phase 1 垂直切片(里程碑 M1:公開網址 → 進一張圖 → 走路)
> 原則(AGENTS.md「shorten the loop」):先打通一條線,**不要一開始就全量**。小批 file-disjoint。

- **P1.1 資產**:萃取管線指向 `v113`(`new WzArchive(path, 113)` + 讀取包進 `withWzIV("b97d63e9", …)`,範本見 `tms-strings.js`),只萃**一張地圖 + 一個角色 + 幾隻怪** → generated + 串流端點。
- **P1.2 前端骨架**:PixiJS v8 載入該圖 + 角色;**相機/UI 解析度**修對(zoom 可設定+響應式、**UI 縮放解除 `Math.min(1,…)` 封頂、可超過 1×**、DPR、鋪滿);資產按需串流 + SW/Cache;乾淨殼。
- **P1.3 協定 v1**:定義最小訊息集(handshake/login/enter-map/move/entity-sync);**client↔server 共用 schema + byte-exact 對照測試**。
- **P1.4 後端**:以 TWMS domain 為底,**L1J 式 Netty WebSocket 端點**講 v1 協定(登入 → 進那張圖 → 移動授權);**MySQL + HikariCP**。
- **P1.5 連線**:`cloudflared` 接出,公開網址能 **登入 → 進圖 → 角色走動(伺服器授權)**。
- **P1.6 UI PoC**:DOM/CSS 畫**一個視窗**(狀態或背包框),驗證 **9-slice + MSDF + 繁中 + 可超過 1× 不糊**。

## 6. 完成定義(DoD)
一條「**原生輸入 → 伺服器授權 → 畫面更新 → 重連**」切片,在**公開網址**上跑通。達成即 M1,之後才分域量產(更多圖/怪/UI/系統)。

## 7. 驗證紀律(沿 AGENTS.md)
- 每個 file-disjoint 批次先跑最小相關檢查再擴;不為例行改動跑全量。
- 協定 schema 的 client↔server 對照測試納 CI。
- 不把產生的驗證報告 / 原始 log 入庫。

---

*本檔是 Phase 1 的進入點;所有「為什麼」與細節在 §0 的五份文件。開工前先確認 §2 資源已就位、§3 未決已拍板。*
