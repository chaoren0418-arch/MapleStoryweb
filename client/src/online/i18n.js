/**
 * 線上客戶端的介面文字（繁體中文 zh-TW）。
 *
 * 這是 openms 自身介面(非 WZ 資料)文字的單一來源。要調整翻譯，直接改這裡的值即可；
 * 鍵(key)是穩定識別名，值(value)才是玩家看到的字。日後要做多語系，可在此擴成
 * { "zh-TW": {...}, en: {...} } 的結構並加切換。
 */
export const t = {
  // 登入畫面
  loginAria: "線上楓之谷登入",
  register: "註冊",
  accountName: "帳號名稱",
  password: "密碼",
  signIn: "登入",
  homepage: "官方網站",
  quit: "離開",
  findLoginId: "尋找帳號",
  findPassword: "尋找密碼",
  signInPrompt: "請使用你的伺服器帳號登入。",
  preparingSignIn: "正在準備登入視窗…",

  // 註冊視窗
  createAccount: "建立帳號",
  closeRegistration: "關閉註冊",
  confirmPassword: "確認密碼",
  accountHint:
    "帳號名稱使用 3–16 個字母、數字、底線或連字號；密碼使用 8–256 個字元。",
  chooseAccountPassword: "請輸入帳號名稱與密碼。",
  creatingAccount: "正在建立帳號…",
  signingIn: "正在登入…",

  // 角色選擇
  characters: "角色",
  refresh: "重新整理",
  signOut: "登出",
  deleteCharacter: "刪除角色",
  delete: "刪除",
  enterWorld: "進入遊戲",
  createCharacterBtn: "建立角色",
  previousPage: "上一頁",
  nextPage: "下一頁",
  characterSlot: (n, name) => `角色 ${n}：${name}`,
  emptySlot: (n) => `空角色欄位 ${n}`,
  characterNameRule: "角色名稱使用 4 到 13 個英文字母或數字。",
  lookUnreadable: "無法從伺服器讀取此角色的外觀，請重新登入。",
  rankingUnavailable: "排名暫無",
  createStageAria: "線上楓之谷角色建立",
  selectStageAria: "線上楓之谷角色選擇",
  sceneAria:
    "可遊玩的原版資源地圖。方向鍵移動與攀爬，其他動作依你的按鍵設定，Enter 開啟聊天。",
  chooseCharacter: "選擇一個角色，然後進入權威場景。",
  noCharactersYet: "尚無角色。建立你的第一個角色吧。",
  refreshingCharacters: "正在重新整理角色…",
  connectingField: "正在連線至權威場景…",
  characterStillConnected: "該角色仍在連線中，重試中…",
  signingOut: "正在登出…",
  signedOut: "已登出。請使用你的伺服器帳號登入。",
  connectionClosed: "連線已關閉。請重新登入，或按 Enter 重新連線。",

  // 建立角色
  back: "返回",
  create: "建立",
  characterName: "角色名稱",
  characterNameHint: "4 到 13 個字母或數字。",
  characterPreview: "角色預覽",
  startingStats: "初始能力值",
  rollTheDice: "擲骰子",
  rollDiceHint: "擲骰子來決定你的初始能力值。",
  rollingStats: "正在擲初始能力值…",
  rolling: "擲骰中…",
  preparingCharacterChoices: "仍在從伺服器內容準備角色選項。",
  checkingName: "正在檢查角色名稱…",
  requestingChallenge: "正在請求工作量證明挑戰…",
  previous: "上一個",
  next: "下一個",
  rowFace: "臉型",
  rowHair: "髮型",
  rowHairColor: "髮色",
  rowSkin: "膚色",
  rowTop: "上衣",
  rowBottom: "下著",
  rowShoes: "鞋子",
  rowWeapon: "武器",
  rowGender: "性別",

  // 共用
  ok: "確定",
  cancel: "取消",

  // 伺服器錯誤訊息（依錯誤代碼）
  errors: {
    CHARACTER_BUSY: "該角色仍在其他地方連線中。請稍候再進入一次。",
    NAME_TAKEN: "這個名稱已被使用，請換一個。",
    CHARACTER_LIMIT: "此帳號的角色數量已達上限。",
    POW_INVALID: "工作量證明挑戰被拒絕，請再試一次。",
    RATE_LIMITED: "剛才嘗試次數過多，請稍候幾秒再試。",
    INVALID_CREDENTIALS: "帳號名稱或密碼錯誤。",
    UNAUTHENTICATED: "帳號名稱或密碼錯誤。",
    CONTENT_MISMATCH: "此客戶端版本與伺服器內容不符。請重新整理頁面以更新。",
    TRANSPORT_CLOSED: "與伺服器的連線中斷了，請再試一次。",
    NETWORK_ERROR: "與伺服器的連線中斷了，請再試一次。",
    SOCKET_ERROR: "與伺服器的連線中斷了，請再試一次。",
    NOT_ALLOWED: "伺服器拒絕了此工作階段的請求，請重新登入。",
    INVALID_MESSAGE: "伺服器拒絕了這些數值。請檢查名稱、能力值與外觀。",
    NOT_FOUND: "該角色已不存在，請重新整理清單。",
    SERVER_BUSY: "伺服器目前忙碌中，請稍後再試。",
    REQUEST_FAILED: "伺服器請求失敗。請檢查帳號或連線後重試。",
  },

  // 載入畫面
  startupAssetFailure: "啟動遊戲所需的檔案無法載入。請重新整理此頁面再試一次。",
  startupConnectionFailure:
    "遊戲無法連線至伺服器。請檢查你的網路連線，然後重新整理此頁面再試一次。",
  preparingGameFiles: "正在準備遊戲檔案",
  gameFilesUnavailable: "遊戲檔案無法使用",
  keepTabOpen: "請保持此分頁開啟，遊戲會自動繼續。",
  mapAssets: "地圖資源",
  downloadingGameFiles: "正在下載遊戲檔案…",
  finishingUp: "即將完成…",
  checkingSavedFiles: "正在檢查已儲存的遊戲檔案…",
  loadingMap: (name) => `正在載入 ${name}…`,
  downloaded: (size) => `已下載 ${size}`,
  filesCounted: (complete, files) => `${complete} / ${files} 個檔案`,

  // 下載詳情視窗
  preparingArtwork: "正在準備圖像…",
  assetMusic: "音樂 / 音效",
  assetMapMonster: "地圖 / 怪物圖像",
  assetMapScenery: "地圖場景",
  assetMapLayout: "地圖佈局",
  assetGameArt: "遊戲圖像",
  showDownloadDetails: "顯示下載詳情",
  downloadsComplete: "下載完成。",
  downloadsPaused: "下載已暫停。",
  downloadsStopped: "下載已停止。",
  downloadsUnavailable: "下載無法使用。",
  downloadingTitle: (title) => `正在下載 ${title}。`,
  filesSavedRegion: "此區域已儲存的檔案",
  gameDownloads: "遊戲下載",
  closeDownloadDetails: "關閉下載詳情",
  pauseDownloads: "暫停下載",
  resumeDownloads: "繼續下載",
  downloadDialogHint:
    "你可以繼續遊玩。目前的地圖會優先載入。已儲存的檔案會以雜湊驗證，下次直接重用。",
  loadingGameFiles: "正在載入遊戲檔案…",
  currentMap: "目前地圖",
  mapsCount: (name, maps) => `${name} · ${maps} 張地圖`,
  browserCache: (used, limit) => `瀏覽器快取：${used} / ${limit}`,
  nextRegions: (list) => `接下來：${list}`,
  storageUnavailable: "瀏覽器儲存空間無法使用。資源將依需求載入。",
  storageFull: "此區域的瀏覽器儲存空間不足。資源將依需求載入。",
  downloadStopped: (error) => `下載已停止：${error}`,
  savedFiles: ({ verb, complete, files, extra, done, total }) =>
    `${verb} ${complete} / ${files} 個檔案${extra} · ${done} / ${total}`,
  savedVerbPaused: "已暫停",
  savedVerbComplete: "已儲存",
  savedVerbSaving: "儲存中",
  downloadsCount: (n) => ` (${n} 次下載)`,

  // 帳號復原視窗
  recoverAccount: "找回帳號",
  closeAccountRecovery: "關閉帳號復原",
  recoveryInstructions:
    "請輸入與你帳號關聯的電子郵件地址。電子郵件復原功能尚未開放。",
  recoveryEmailAria: "復原用電子郵件地址",
  emailAddress: "電子郵件地址",
  continueLabel: "繼續",
  recoveryComingSoon:
    "電子郵件復原功能即將推出。目前尚未寄送任何郵件。如需協助，請聯絡伺服器管理員。",

  // 專案列（遊戲畫面上方）
  playersOnline: (n) => `在線玩家：${n}`,
  playersOnlinePlaceholder: "在線玩家：—",
  ping: (ms) => `延遲：${ms} ms`,
  pingPlaceholder: "延遲：—",

  // 動態訊息（帶參數）
  deleting: (name) => `正在刪除 ${name}…`,
  deleted: (name) => `${name} 已刪除。`,
  creating: (name) => `正在建立 ${name}…`,
  characterReady: (name) => `${name} 已就緒，準備好即可進入世界。`,
  solvingChallenge: (nonce, rate) =>
    `正在計算工作量證明挑戰… ${nonce} 次雜湊 (${rate}/s)`,
  confirmDelete: (name) => `確定刪除 ${name}？此動作無法復原。`,
  requestFailedCode: (code) => `伺服器請求失敗 (${code})。`,
};
