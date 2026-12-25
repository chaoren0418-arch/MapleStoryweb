# 雲端開發工作流(cloud-dev)

> 建立 2026-12-25。對應 [`refactor-plan.md`](../refactor-plan.md) §3.7。定位:實作前參考。
> 原則:**程式碼在 GitHub、資源大檔在 Google Drive、不開 Docker Desktop、不開奇怪環境**。

## 目錄
1. [元件與資料流](#1-元件與資料流)
2. [倉庫與資源分工](#2-倉庫與資源分工)
3. [雲端環境選項](#3-雲端環境選項)
4. [啟動流程](#4-啟動流程)
5. [Google Drive 拉取(rclone)](#5-google-drive-拉取rclone)
6. [MySQL(不經 Docker Desktop)](#6-mysql不經-docker-desktop)
7. [cloudflared](#7-cloudflared)
8. [一鍵啟動](#8-一鍵啟動)
9. [資產:Drive 倉庫 vs 玩家串流源](#9-資產drive-倉庫-vs-玩家串流源)
10. [待深入](#10-待深入)

---

## 1. 元件與資料流

```
GitHub(private repo,只放程式碼)
   │ git clone
   ▼
雲端開發環境(Codespaces 或 VM)
   │ rclone 拉                     ┌───────────────┐
   ├──────────────────────────────┤ Google Drive  │(v113 .wz / generated / 伺服器 / 參考,私有)
   │                               └───────────────┘
   ├─ MySQL(原生)+ 載 schema/資料
   ├─ Java 權威伺服器(Netty WS)
   ├─ 前端 dev(Vite,PixiJS)
   └─ cloudflared ──► 公開網址(wss 遊戲 + https 資產)
```

程式碼與資源**分離**:repo 永遠輕量(不含 GB 級資產);資源在 Drive,開發環境啟動時拉下來。

---

## 2. 倉庫與資源分工

- **程式碼 = GitHub private repo**(新專案)。資源不入 git(`.gitignore` 排除 `.wz`/`generated`/大二進位)。
- **資源大檔 = Google Drive 私有資料夾**。目前已打包待使用者手動上傳(在本機 `D:\楓之谷web\_cloud-upload\`):
  | 檔案 | 內容 | 大小 |
  |---|---|---|
  | `v113-client.tar` | 台版 v113 `.wz`(客戶端萃取 + 伺服器資料源) | 2.1 GB |
  | `TWMSv113-server.tar` | 台版 v113 Java 伺服器 | 0.44 GB |
  | `openms-v83-generated.tar` | v83 參考資產 | 2.1 GB |
  | `L1J-server.tar` | Netty 骨架參考 | 0.53 GB |

---

## 3. 雲端環境選項

| 選項 | 優 | 劣 / 注意 |
|---|---|---|
| **A. GitHub Codespaces** | 與 repo 同源、`devcontainer` 定義環境、免自管機器、瀏覽器/VS Code 直連 | 免費額度有限;2.5 GB 資產要從 Drive 拉(首次慢,需快取);長跑伺服器不是它的強項 |
| **B. 雲端 VM**(GCP/Azure/自租) | 完全掌控、適合長跑 Java 伺服器 + MySQL + cloudflared | 要自己裝/維護環境 |

兩者都以 **devcontainer / 安裝腳本**宣告依賴:JDK(版本配合 Nashorn/GraalVM 決策)、前端 build 工具(Node 或 Bun + Vite)、MySQL、`rclone`、`cloudflared`。開發期可 A;穩定營運傾向 B。

---

## 4. 啟動流程(devcontainer `postCreate` 或 `start` 腳本)

1. `git clone`(Codespaces 自動)。
2. **rclone 從 Drive 拉資源** → 解 `.tar` 到工作目錄(見 §5)。
3. 起 **MySQL** + 載 schema/資料(見 §6)。
4. build + 起 **Java 伺服器**(Netty WebSocket 端點)。
5. 起 **前端 dev**(Vite)。
6. **cloudflared** 取公開網址(見 §7)。

把 2–6 寫成一支腳本(等同石器 web 的 `start.bat` 體驗)。

---

## 5. Google Drive 拉取(rclone)

- **rclone** 設一個 `drive` remote(OAuth,或無頭環境用**服務帳號**金鑰)。
- **大單檔病毒掃描**:Drive 對 >~100 MB 單檔會要「無法掃毒,仍下載?」確認;rclone 對**自己的檔**用 `--drive-acknowledge-abuse` 通過。
- **快取**:拉到持久卷(Codespaces 的 workspace 或 VM 磁碟),用 size/hash 校驗,**避免每次重拉**。
- **備援**:`gdown` 可抓單一分享連結(臨時用)。
- **隱私**:Drive 資料夾保持私有、受控分享;連結不公開(資產含 NEXON/第三方素材)。

---

## 6. MySQL(不經 Docker Desktop)

- **VM**:原生安裝(例如 `apt install mysql-server`),或接**雲端託管 MySQL**。
- **Codespaces**:用 devcontainer feature 或容器內 `apt` 裝 MySQL(這是**容器內的 MySQL,不是 Docker Desktop**),或接託管 MySQL。
- schema 從 `server/sql`(TWMS `testms.sql`)載入;應用層走 **HikariCP** 連線池(接縫見 [`server-twms.md`](server-twms.md) §6)。
- 本機 Windows 開發:原生安裝 MySQL 服務即可,不需 Docker Desktop。

---

## 7. cloudflared

- **測試**:quick tunnel → 隨機 `trycloudflare.com` 網址,零設定、即開即用。
- **營運**:**named tunnel + 自有網域**,穩定公開;同時對外 **WSS 遊戲通道** 與 **HTTPS 資產通道**。
- **真實玩家 IP**:經 Cloudflare 後,伺服器看到的是邊緣 IP;用 Proxy Protocol 或讀 `CF-Connecting-IP` 還原(見 [`protocol-design.md`](protocol-design.md) §2.4),否則 IP 過濾/洗頻防護會失準。
- TLS 由 Cloudflare 終止,應用層不再加密(見 protocol-design §3.1)。

---

## 8. 一鍵啟動

- **本機(Windows)**:`start.bat` 起 MySQL(若未開)+ Java 伺服器 + 前端 + cloudflared,印出公開網址(同 `D:\石器web` 的體驗)。
- **雲端**:devcontainer `postCreateCommand` 做依賴安裝與拉資源,另一支 `dev` 腳本起全部服務。

---

## 9. 資產:Drive 倉庫 vs 玩家串流源

- **Google Drive = 開發/備份的資源來源**(給開發環境拉、給自己留底)。**不直接餵玩家**:Drive 有配額與延遲,不適合逐檔即時串流給大量玩家。
- **玩家線上串流 = 原站 / 物件儲存 + Cloudflare CDN 邊緣快取**(見 §3.4 / §2 第 8 項)。開發時可先用本機/原站直供,上線前再把 generated 放物件儲存吃 CDN。

---

## 10. 待深入

1. Codespaces 免費額度 vs 2.5 GB 資產首拉時間與快取策略(是否改用較小的「Phase 1 切片」資產包開發)。
2. devcontainer 具體 features 與 **JDK 版本**(配合 Nashorn→GraalVM JS 決策,見 server-twms.md §9)。
3. rclone 在無頭雲端的認證方式(服務帳號 vs OAuth refresh token)。
4. CI(GitHub Actions)是否跑協定 schema 的 client↔server 對照測試(見 protocol-design.md §5)。
5. 物件儲存選型(R2 / S3 / …)與 Cloudflare CDN 快取規則。

---

*本文件僅供雲端開發回查。資源實體在 Google Drive(私有)與本機 `_cloud-upload`,不入 git。*
