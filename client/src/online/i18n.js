/**
 * 線上客戶端的介面文字（繁體中文 zh-TW）。
 *
 * 這是 openms 自身介面(非 WZ 資料)文字的單一來源。要調整翻譯，直接改這裡的值即可；
 * 鍵(key)是穩定識別名，值(value)才是玩家看到的字。日後要做多語系，可在此擴成
 * { "zh-TW": {...}, en: {...} } 的結構並加切換。
 */
export const t = {
  // ───────────────────────────────────────────────────────────
  // 遊戲內介面文字（繁體中文 zh-TW）。引擎繪製的硬編碼英文改走這裡。
  // 鍵穩定、值可改；未翻到的字串於呼叫端保留英文（fallback）。
  // WZ 燒字精靈（視窗標題列、分頁字、STR/DEX 等）屬另一層，見 docs/ui-text-localization.md。
  // ───────────────────────────────────────────────────────────

  // 道具 / 技能 / 按鍵提示框 (ui-tooltip.js)
  tip: {
    stats: {
      incSTR: "力量",
      incDEX: "敏捷",
      incINT: "智力",
      incLUK: "幸運",
      incMHP: "HP",
      incMMP: "MP",
      incPAD: "物理攻擊",
      incMAD: "魔法攻擊",
      incPDD: "物理防禦",
      incMDD: "魔法防禦",
      incACC: "命中率",
      incEVA: "迴避率",
      incSpeed: "移動速度",
      incJump: "跳躍力",
      tuc: "可升級次數",
    },
    req: {
      reqLevel: "等級",
      reqSTR: "力量",
      reqDEX: "敏捷",
      reqINT: "智力",
      reqLUK: "幸運",
      reqPOP: "聲望",
    },
    costs: {
      mpCon: "MP",
      hpCon: "HP",
      moneyCon: "楓幣",
      itemConNo: "道具",
      bulletConsume: "彈藥",
    },
    untradeable: "無法交易",
    questItem: "任務道具",
    unique: "獨一無二的道具",
    equipped: "已裝備",
    quantity: (count) => `數量：${count}`,
    itemFallback: (id) => `道具 ${id}`,
    itemMissing: "找不到原始道具資料。",
    reqLabel: (label, required) => `需求 ${label}：${required}`,
    costLabel: (label, value) => `${label} 消耗：${value}`,
    requiredItem: (id) => `需要道具：${id}`,
    cooldown: (sec) => `冷卻時間：${sec} 秒`,
    learningCost: (amount, sp) =>
      `學習消耗：${amount} ${sp ? "SP" : "新手點數"}`,
    localUnavailable: "本地無法執行",
    expires: (date) => `到期：${date}`,
    skillUnavailableTitle: "找不到技能",
    skillMissing: "找不到原始技能資料。",
    levelLine: (rank, max) => `等級 ${rank} / ${max}`,
    masterLevel: (level) => `精通等級：${level}`,
    currentLevel: "目前等級",
    nextLevel: "下一等級",
    skillFallback: (id) => `技能 ${id}`,
    unavailableAction: "無法使用的動作",
    unassignedKey: "未指定按鍵",
    macroFallback: (n) => `技能巨集 ${n}`,
  },

  // NPC 對話框按鈕 / 頭像 (ui-dialog-layout.js, ui-dialog-portrait.js)
  dialog: {
    back: "上一頁",
    next: "下一頁",
    yes: "是",
    no: "否",
    accept: "接受",
    decline: "拒絕",
    ok: "確定",
    close: "關閉對話",
    portraitMissing: "NPC 頭像不在已驗證的資源目錄中",
  },

  // 獲得道具 / 楓幣 / 經驗提示 (ui-gameplay-notices.js)
  notice: {
    tabs: ["", "裝備", "消耗", "安裝", "其他", "現金"],
    inventoryFull: "無法再獲得更多道具。",
    meso: (amount) => `獲得楓幣（+${amount}）`,
    exp: (amount) => `獲得經驗值（+${amount}）`,
    item: (tab, name, amount) => `在${tab}欄獲得道具（${name} [${amount}]）`,
  },

  // 丟棄楓幣對話框 (ui-meso-dialog.js)
  mesoDrop: {
    prompt: "要丟棄多少楓幣？",
    onlyNumbers: "只能輸入數字。",
    balanceUnavailable: "無法取得楓幣餘額。",
    atLeast: (min) => `只能輸入大於或等於 ${min} 的數字。`,
    atMost: (max) => `只能輸入小於或等於 ${max} 的數字。`,
    title: "丟棄楓幣",
    inputLabel: "要丟棄的楓幣",
    cancel: "取消丟棄楓幣",
    balanceNA: "餘額無法取得",
    amount: (min, max) => `數量：${min} – ${max}`,
    notEnough: "楓幣不足，無法丟棄。",
    balance: (balance, amount) => `餘額：${balance}\n${amount}`,
    rejected: (code) => `丟棄楓幣遭拒（${code}）。`,
    unavailable: "目前無法丟棄楓幣。",
    failed: (message) => `丟棄楓幣失敗：${message}`,
  },

  // 共用輸入／確認對話框 (ui-prompt.js)
  prompt: {
    amountRange: (min, max) => `數量：${min} 至 ${max}`,
  },

  // 裝備視窗 / 寵物裝備 (ui-equipment.js)
  equip: {
    showPet: "顯示寵物裝備",
    hidePet: "隱藏寵物裝備",
    pet: "寵物裝備",
    petUnavailable:
      "寵物裝備需要目前擁有並啟用的寵物及其原始寵物實例流程。此本地角色沒有啟用中的寵物。",
  },

  // 小地圖 (ui-minimap.js)
  minimap: {
    worldMap: "世界地圖",
    expand: "放大小地圖",
    minimize: "縮小小地圖",
    loading: "載入地圖中…",
  },

  // 道具欄 / HUD / 技能 / 裝備 / 對話框 (ui-layout.js, ui-carry.js)
  inv: {
    gameLogs: "遊戲記錄",
    quickSlots: "快捷鍵",
    hideQuickSlots: "隱藏快捷鍵",
    reviveAria: "按下確定即可復活。復活後，你將被送往附近的安全城鎮。",
    revive: "在最近的城鎮復活",
    mesos: "楓幣",
    dropMesos: "丟棄楓幣",
    gather: "整理物品",
    expand: "放大道具欄",
    compact: "縮小道具欄",
    skillMacros: "技能巨集",
    equipSlot: (n) => `裝備欄位 ${n}`,
    closeDialogue: "關閉對話",
    wrongCategory: "請選擇相同的物品分類。",
    dropHowMany: "要丟棄多少個？",
    moveFailed: "無法移動該物品。",
  },

  // 任務簿 (ui-quest-window.js)
  quest: {
    tabs: ["可進行", "進行中", "已完成"],
    expand: "展開",
    collapse: "收合",
    moreInfo: "更多資訊",
    closeDetail: "關閉任務詳情",
    findNpc: "尋找NPC",
    giveUp: "放棄任務",
    registerHelper: "登錄任務輔助",
    closeJournal: "關閉任務簿",
  },

  // 任務輔助 (ui-quest-alarm.js)
  questAlarm: {
    close: "關閉任務輔助",
    expand: "展開任務輔助",
    minimize: "縮小任務輔助",
    autoRegister: "自動登錄任務",
    journal: "任務簿",
    remove: (name) => `移除 ${name}`,
    complete: "已完成",
    incomplete: "未完成",
  },

  // 任務可完成通知 (ui-quest-ready-notification.js)
  questReady: {
    gotTitle: "獲得稱號！",
    questComplete: "任務完成！",
    openJournal: (name) => `開啟任務簿：${name}`,
  },

  // 按鍵設定 (ui-keyconfig.js)
  keyConfig: {
    save: "儲存按鍵設定",
    cancel: "取消按鍵設定",
    restoreDefault: "還原預設按鍵",
    deleteAll: "刪除所有按鍵配置",
    configQuickslot: "設定快捷鍵",
    saving: "儲存中…",
    unsavedPreview: "未儲存的即時預覽",
    saved: "已儲存",
    originalAction: "原始動作",
    availableAction: "可用的鍵盤動作",
    assignment: "鍵盤配置",
    assignedKey: "已配置的按鍵",
    unassignedKey: "未配置的按鍵",
    saveFailed: (msg) => `按鍵設定未能儲存：${msg}`,
    saveChanges: "儲存變更",
    discard: "捨棄變更",
    keepCurrent: "保留目前按鍵",
    quickslotDefaultWarn: "你對快捷鍵所做的變更也會一併還原為預設。",
    quickslotCancelWarn: "你對快捷鍵所做的變更也會一併取消。",
  },

  // 快捷鍵設定 (ui-quickslot-config.js)
  quickslotConfig: {
    chooseKey: (n) => `為快捷鍵 ${n} 選擇實體按鍵`,
    keyDisabled: "你剛才按下的按鍵已被停用。",
    keyInUse: "此按鍵已被使用。",
  },

  // 快捷鍵列 (ui-quickslots.js)
  quickslots: {
    slot: (n) => `快捷鍵 ${n}`,
    unavailableAction: "無法使用的動作",
    empty: "空的",
  },

  // 技能巨集 (ui-skill-macros.js)
  skillMacro: {
    save: "儲存技能巨集",
    cancel: "取消技能巨集變更",
    nameLabel: "技能巨集名稱",
    shout: "喊出技能名稱",
    macro: (n) => `技能巨集 ${n}`,
    skillUnavailable: "技能資料無法使用",
    emptySlot: "空的技能巨集格",
    onlySkills: "巨集格只能放入技能",
  },

  // 社交共用元件 (ui-social-controls.js)
  social: {
    lv: (n) => `Lv. ${n}`,
    levelUnavailable: "等級不明",
    jobUnavailable: "職業不明",
    online: "線上",
    offline: "離線",
    leader: "隊長",
    noEntries: "沒有資料。",
    noMembers: "沒有成員。",
  },

  // 公會視窗 (ui-social-guild.js)
  guild: {
    changeLeader: "更換會長",
    transferLeaderConfirm: "要將會長職位轉移給這位成員嗎？",
    noAlliance: "沒有公會聯盟",
    noGuild: "沒有公會",
    invite: "邀請",
    inviteLeaderPrompt: "請輸入要邀請的公會會長名稱。",
    invitePrompt: "請輸入要邀請的角色名稱。",
    leave: "退出",
    leaveAllianceConfirm: "確定要離開聯盟嗎？",
    leaveGuildConfirm: "確定要退出公會嗎？",
    expel: "驅逐",
    expelConfirm: "要驅逐所選成員嗎？",
    promote: "升級",
    demote: "降級",
    findMember: "尋找成員",
    allianceChat: "聯盟聊天",
    guildChat: "公會聊天",
    whisper: "密語",
    editNotice: "編輯公告",
    noticePrompt: "請輸入公告內容。",
    inviteParty: "邀請入隊",
    guildInfo: "公會資訊",
    guildBoard: "公會佈告欄",
    alliance: "公會聯盟",
    selectMemberFirst: "請先選擇一位成員。",
    editRankTitles: "編輯職級名稱",
    editEmblem: "編輯公會標誌",
    disband: "解散公會",
    disbandConfirm: "要解散此公會嗎？所有成員資格都會被移除。",
    returnToGuild: "返回公會",
    rank: (n) => `職級 ${n}`,
    editRank: (n) => `編輯職級 ${n}`,
    rankTitlePrompt: (n) => `請輸入職級 ${n} 的名稱。`,
    prevBgColor: "上一個背景與顏色",
    prevEmblemColor: "上一個標誌與顏色",
    nextBgColor: "下一個背景與顏色",
    nextEmblemColor: "下一個標誌與顏色",
    saveEmblem: "儲存標誌",
    saveEmblemConfirm: "要儲存此公會標誌嗎？",
    cancelEmblem: "取消標誌",
    noticePrefix: "公告：",
    noPosts: "目前沒有公會貼文。",
    writeNotice: "撰寫公會公告",
    writePost: "撰寫公會貼文",
    editPost: "編輯公會貼文",
    deletePost: "刪除公會貼文",
    deletePostConfirm: "要刪除這則公會貼文嗎？",
    closeBoard: "關閉公會佈告欄",
    reply: "回覆貼文",
    replyPrompt: "請輸入你的回覆。",
    deleteReply: (name) => `刪除 ${name} 的回覆`,
    deleteReplyConfirm: "要刪除這則回覆嗎？",
    postTitlePrompt: "請輸入貼文標題。",
    postContentPrompt: "請輸入貼文內容。",
    unloadedCharacter: "未載入的本地角色",
  },

  // 好友 / 組隊 / 黑名單 (ui-user-list.js)
  friends: {
    tabs: ["好友", "組隊", "公會", "公會聯盟", "黑名單"],
    expandCollapseHint: "雙擊可展開或收合此群組。",
    noFriends: "尚未登錄任何好友。",
    addFriend: "加入好友",
    addFriendPrompt: "請輸入好友的角色名稱。",
    addGroup: "新增群組",
    addGroupPrompt: "請輸入群組名稱。",
    showAll: "顯示所有好友",
    showOnline: "只顯示線上好友",
    groupWhisper: "群組密語",
    modifyGroup: "修改好友群組",
    deleteFriendOrGroup: "刪除好友或群組",
    buddyChat: "好友聊天",
    whisperFriend: "密語好友",
    inviteMessenger: "邀請好友加入訊息視窗",
    invitePartyFriend: "邀請好友組隊",
    unblock: "解除封鎖",
    block: "封鎖好友",
    groupPrompt: (name) => `請輸入 ${name} 所屬的群組。`,
    renameGroupPrompt: "重新命名此群組。",
    deleteFriendConfirm: (name) => `要將 ${name} 從好友名單中刪除嗎？`,
    deleteEmptyGroupConfirm: "要刪除這個空群組嗎？",
    createParty: "建立組隊",
    inviteParty: "邀請入隊",
    invitePrompt: "請輸入要邀請的角色名稱。",
    expelMember: "驅逐隊員",
    expelConfirm: (name) => `要驅逐 ${name} 嗎？`,
    leaveParty: "離開組隊",
    leavePartyConfirm: "要離開這個組隊嗎？",
    whisperParty: "密語隊員",
    partyChat: "組隊聊天",
    changeLeader: "更換隊長",
    changeLeaderConfirm: (name) => `要將隊長職位轉交給 ${name} 嗎？`,
    hidePartyHp: "隱藏組隊HP",
    showPartyHp: "顯示組隊HP",
    partySearch: "尋找組隊",
    partyHpNotConnected: "組隊HP功能未連線。",
    partyHpNoOutcome: "組隊HP未回傳開啟結果。",
    addBlacklist: "加入黑名單",
    blockPrompt: "請輸入要封鎖的角色名稱。",
    removeBlacklist: "移出黑名單",
    noBlocked: "沒有被封鎖的角色。",
  },

  // 組隊搜尋 (ui-party-search.js)
  partySearch: {
    tabs: ["尋找組隊", "尋找隊員"],
    minLevelLabel: "最低搜尋等級",
    maxLevelLabel: "最高搜尋等級",
    jobs: "職業",
    messageLabel: "搜尋訊息",
    messageTooltip: "編輯你的組隊搜尋訊息。",
    jobFallback: (job) => `職業 ${job}`,
    minLevelPrompt: "最低等級",
    maxLevelPrompt: "最高等級",
    messagePrompt: "請輸入你的組隊搜尋訊息。",
    rowTooltip: (name, min, max, text) =>
      `${name}\n等級 ${min}–${max}\n${text}\n雙擊可邀請。`,
    paused: "組隊搜尋已暫停。",
    noMatches: "沒有符合條件的已登錄角色。",
    start: "開始組隊搜尋",
    pause: "暫停組隊搜尋",
    stop: "停止組隊搜尋",
    cancelCriteria: "取消條件變更",
    criteria: "登錄條件",
  },

  // 組隊 HP (ui-party-hp.js)
  partyHp: {
    health: (name) => `${name} 的血量`,
    notPresent: "不在目前的地圖中",
  },

  // 訊息視窗 (ui-messenger.js)
  messenger: {
    close: "關閉訊息視窗",
    minimize: "縮小訊息視窗",
    expand: "放大訊息視窗",
    send: "傳送訊息",
    help: "[ 楓之谷訊息視窗說明 ]\n邀請：/invite 角色名稱\n結束：/q",
    participant: (name) => `訊息視窗成員 ${name}`,
    invite: "邀請加入訊息視窗",
    invitePrompt: "請輸入要邀請的角色名稱。",
    inviteTooltip: "邀請一位角色加入此對話。",
  },

  // 家族 (ui-family.js)
  family: {
    close: "關閉家族",
    addJunior: "新增徒弟",
    addJuniorPrompt: "請輸入你想收為徒弟的角色名稱。你必須與對方在同一張地圖。",
    viewPedigree: "查看族譜",
    precept: "家族家訓",
    preceptPrompt: "請輸入家族家訓。",
    useEntitlement: "使用權益",
    prevEntitlement: "上一個權益",
    nextEntitlement: "下一個權益",
    noEntitlements: "沒有家族權益",
    entitlementFallback: "新增徒弟以組成家族。聲望與權限由家族系統記錄。",
    memberPrompt: "請輸入家族成員的名稱。",
    chooseOwnMember: "請選擇你自己家族中其他已載入的成員。",
    useConfirm: (name, cost) => `要花費 ${cost} 聲望使用 ${name} 嗎？`,
  },

  // 家族族譜 (ui-family-tree.js)
  familyTree: {
    closed: "家族族譜已關閉。",
    familyOf: (name) => `${name} 的家族`,
    unknownJob: "職業不明",
    reputation: "聲望",
    todayReputation: "今日聲望",
    totalReputation: "總聲望",
    inspectHint: "右鍵或 Shift+Enter：查看此已儲存成員的族譜。",
    memberAria: (name) => `家族成員 ${name}`,
    addJunior: "新增徒弟",
    none: "無",
    addJuniorTooltip: "為你自己的家族新增徒弟。",
    notInGenealogy: "該角色已不在檢視的已儲存族譜中。",
    onlyOwnAddJunior: "只有你自己的族譜才能新增徒弟。",
    sever: "解除家族關係",
    onlyOwnSever: "只有你自己的師父或直屬徒弟關係才能解除。",
    severPrompt: "請輸入你的師父或直屬徒弟名稱。",
    chooseSever: "請選擇你自己的師父或直屬徒弟。",
    severConfirm: (name) =>
      `要解除與 ${name} 的家族關係嗎？本地家族系統會套用其楓幣與聲望花費。`,
  },

  // 能力值視窗 (ui-stat.js)
  stat: {
    increase: (s) => `提升 ${s}`,
    detail: "詳細資訊",
    closeDetail: "關閉詳細資訊",
    unavailable: "無法使用",
  },

  // 倉庫 (ui-storage.js)
  storage: {
    tabs: ["裝備", "消耗", "設置", "其他", "現金"],
    exit: "離開倉庫",
    retrieve: "取出物品",
    store: "存放物品",
    arrange: "整理倉庫",
    withdrawMeso: "取出楓幣",
    depositMeso: "存入楓幣",
    withdraw: "取出",
    deposit: "存入",
  },

  // 商店 (ui-shop.js)
  shop: {
    tabsBuy: ["全部", "必備"],
    tabsSell: ["裝備", "消耗", "設置", "其他", "現金"],
    sideBuy: "購買",
    sideSell: "販售",
    exit: "離開商店",
    buy: "購買",
    sell: "販售",
    itemUnavailable: "物品資料無法使用",
    recharge: (name) => `重新填充 ${name}`,
    priceRecharge: (unit, re) => `${unit} 楓幣 / 填充：${re}`,
    priceUnit: (unit) => `${unit} 楓幣`,
  },

  // 稱號 / 勳章 (ui-title.js)
  title: {
    tabs: ["基本", "職業", "一般", "挑戰", "活動"],
    noMedalsCategory: "此分類沒有勳章。",
    noMedalsOwned: "尚未擁有任何勳章。",
    equipped: "配戴中",
    states: ["可進行", "進行中", "已完成"],
    closeDetails: "關閉勳章詳情",
    challenge: "挑戰勳章",
    challengeTooltip: "繼續此勳章的原始任務對話。",
    forfeit: "放棄勳章挑戰",
    forfeitConfirm: "要放棄這個勳章挑戰嗎？",
  },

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
