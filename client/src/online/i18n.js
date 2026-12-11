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

  // 通用字框鈕 caption（取代 WZ 燒字 BtOK2/BtCancel2… 的文字層；台版原字）(ui-caption-button.js)
  button: {
    ok: "確定",
    cancel: "取消",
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
    // 丟棄確認說明（itemDropWarning 回傳的鍵直接索引此物件；原為引擎硬編碼英文）。
    dropWarnings: {
      shareable:
        "此道具一旦丟棄就無法復原。不過，你可以透過倉庫系統，將它轉移給同一帳號下的其他角色。\r\n\r\n確定要丟棄這個道具嗎？",
      default: "此道具一旦丟棄就無法取回。\r\n仍要丟棄這個道具嗎？",
    },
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
    // 預設好友群組「Default Group」的顯示名（台版慣用「我的好友」）；僅顯示用，儲存身分仍為
    // DEFAULT_FRIEND_GROUP，不改群組識別（見 ui-user-list.js displayGroupName）。
    defaultGroupName: "我的好友",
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
    // 文字層（DOM 文字取代 v83 UIWindow.img/PartySearch 燒字）：標題帶／區段標頭／
    // 等級條／字框鈕可見字；較長描述沿用上方鍵作 aria/tooltip。
    title: "尋找組隊",
    findParty: "尋找組隊",
    findPartyMember: "尋找隊員",
    level: "等級",
    levelAbove: "以上",
    levelUnder: "以下",
    startBtn: "開始搜尋",
    pauseBtn: "暫停搜尋",
    stopBtn: "停止搜尋",
    regBtn: "登錄",
    cancelBtn: "取消",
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
    // 文字層（DOM 文字取代 v83 UIWindow.img/Family backgrnd 燒字標題/彩色標籤）；
    // closeBtn 為字框鈕可見短字（close 沿用作 aria）。
    title: "家族",
    junior: "徒弟",
    rep: "聲望",
    todayRep: "今日聲望",
    entitlement: "家族權益",
    repUsed: "已用聲望",
    count: "次數",
    closeBtn: "關閉",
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
    // 文字層（DOM 文字取代 v83 UIWindow.img/FamilyTree backgrnd 燒字盒標頭/橘色角色標籤）；
    // addBtn/severBtn 為字框鈕可見短字（addJunior/sever 沿用作 aria）。
    totalMembers: "總家族成員",
    leader: "族長",
    senior: "師父",
    junior: "徒弟",
    addBtn: "新增",
    severBtn: "解除",
  },

  // 能力值視窗 (ui-stat.js)
  stat: {
    increase: (s) => `提升 ${s}`,
    detail: "詳細資訊",
    closeDetail: "關閉詳細資訊",
    unavailable: "無法使用",
  },

  // 倉庫 (ui-storage.js, npc-storage-presentation.js)
  storage: {
    // 分頁/按鈕可見字抽自台版 v113 Trunk 燒字（忠於台版 v113 倉庫，見 ui-localization-inventory）。
    tabs: ["裝備", "消耗", "裝飾", "其他", "特殊"],
    exit: "離開倉庫",
    retrieve: "領取道具",
    store: "保管道具",
    arrange: "道具排序",
    // meso 欄位燒字：台版 v113 Trunk backgrnd 此格原字為「金幣」(非「楓幣」)，忠於台版原燒字。
    // 註：遊戲貨幣通名為「楓幣」(見下方提示/aria)，台版獨在此舊倉庫 UI 燒「金幣」，屬台版本身用詞不一。
    mesoLabel: "金幣",
    withdrawMeso: "取出金幣",
    depositMeso: "存入金幣",
    withdraw: "取出",
    deposit: "存入",
    // 倉庫提示貨幣詞用「金幣」：台版 v113 String.wz Npc.img 倉庫老闆(1002005/1012009/
    // 1022005) n0 皆為「需要保管道具或金幣嗎？」，台版倉庫域一律金幣(與 backgrnd 燒字一致)。
    // 註：提示「句型」(要存入多少個…)係引擎硬編碼、不在台版 WZ/exe(exe 無中文),僅貨幣詞有源。
    howManyStore: "要存入多少個？",
    howMuchSave: "要存入多少金幣？",
    howMuchTake: "要提領多少金幣？",
    storeConfirm: (fee) => `存入需花費 ${fee} 金幣，確定要存入嗎？`,
    recoverConfirm: (fee) => `取回需花費 ${fee} 金幣，確定要取回嗎？`,
    // 以 error.code 索引；未對應者於呼叫端退回英文 error.message。
    errors: {
      "storage-ownership": "此倉庫 NPC 已不再服務這個角色。",
      "storage-busy": "角色正忙碌中，請稍候。",
      "storage-level": "必須達到 15 級才能使用倉庫。",
      "insufficient-mesos": "你的金幣不足。",
    },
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

  // 系統 / 遊戲設定 (ui-settings.js)
  settings: {
    // 台版原字（抽自 v113 UIWindow.img GameOpt backgrnd 實際燒字）：忠於台版玩法用詞，
    // 優先於通用譯名。台版 v113 無 allowGame（遊戲邀請）列，僅該鍵保留通用譯名。
    gameOptions: {
      allowWhisper: "密語",
      allowFriend: "好友對話",
      allowMessenger: "邀請對話",
      allowTrade: "交易申請",
      allowParty: "組隊邀請",
      allowPartySearch: "尋找隊伍",
      allowGame: "遊戲邀請",
      allowGuildChat: "公會對話",
      allowGuildInvite: "公會邀請",
      allowAllianceChat: "聯盟對話",
      allowAllianceInvite: "聯盟邀請",
      allowFamily: "家族邀請",
    },
    gameOptTitle: "遊戲選項",
    gameOptAllow: "接收",
    allow: (label) => `允許${label}`,
    musicVolume: "音樂音量",
    soundVolume: "音效音量",
    mute: (category) => `靜音 ${category}`,
    alertThreshold: (kind) => `${kind} 警示門檻`,
    off: "關閉",
    pictureQuality: "畫質",
    pictureQualityReason:
      "原版的 Direct3D 畫質模式並非瀏覽器渲染器的模式。原始圖像會原樣保留，不套用替代的畫質濾鏡。",
    screenshotLocation: "螢幕截圖位置",
    screenshotLocationReason:
      "原版 Windows 的截圖目錄無法從瀏覽器寫入。請使用瀏覽器本身的截圖／下載功能。",
    mouseSpeed: "滑鼠游標速度",
    mouseSpeedReason:
      "指標速度由你的作業系統控制；更改已儲存的原生 Windows 滑鼠設定並不會改變瀏覽器的指標移動。",
    screenShake: "畫面震動",
    screenShakeReason:
      "目前只會執行既有的技能特效；場景渲染器尚未加入原版的畫面震動效果。",
    monsterInfo: "怪物資訊",
    monsterInfoReason:
      "原版的怪物名稱／HP 顯示模式需要其場景覆蓋渲染器；怪物圖鑑是另一個獨立視窗，不是此選項。",
    viewMode: "顯示模式",
    fullScreen: "全螢幕",
    windowed: "視窗",
    save: "儲存設定",
    cancel: "取消設定",
    allowGameDisabled:
      "需要原版的 Omok／對對碰邀請與遊戲房控制器；此處不模擬任何小遊戲連線。",
  },

  // 怪物圖鑑 (ui-monster-book.js, ui-monster-book-pages.js)
  monsterBook: {
    tabs: ["基本資料", "故事", "掉落", "出沒地點"],
    registerCover: "設為書籤封面",
    releaseCover: "取消書籤封面",
    nameUnavailable: "原始怪物名稱無法取得",
    card: "怪物卡",
    info: "怪物圖鑑資訊",
    category: (n) => `怪物卡分類 ${n}`,
    close: "關閉怪物圖鑑",
    monsterName: "怪物名稱",
    search: "搜尋怪物名稱",
    prevCards: "上一頁卡片",
    nextCards: "下一頁卡片",
    prevDetail: "上一頁詳情",
    nextDetail: "下一頁詳情",
    notFound: "找不到該名稱的怪物。",
    hpmp: (hp, mp) => `HP：${hp}   MP：${mp}`,
    mapUnavailable: (id) => `原始地圖名稱無法取得（${id}）`,
    locationUnavailable: "原始出沒地點資訊無法取得。",
    episodeUnavailable: "原始故事資訊無法取得。",
    dropUnavailable: "原始掉落資訊無法取得。",
    itemUnavailable: "原始道具名稱無法取得",
  },

  // 交易室 (ui-trading-room.js)
  trade: {
    you: "你",
    partner: "對方",
    locked: (who) => `${who}的交易已鎖定`,
    slot: (who, n) => `${who}的交易格 ${n}`,
    trade: "交易",
    cancel: "取消交易",
    offerMesos: "提供楓幣",
    report: "檢舉",
    reportTooltip: "檢舉玩家需要已連線的管理服務。",
    conversation: "交易對話",
    message: "交易訊息",
    send: "傳送交易訊息",
    tradeOnce: "可交易 1 次（交易後將無法再交易）",
    expires: (date) => `到期：${date}`,
    successReceived: (n) =>
      `交易成功。\r\n扣除手續費後獲得 ${n} 楓幣。\r\n請確認交易結果。`,
    success: "交易成功。\r\n請確認交易結果。",
    cancelledByOther: "交易已取消。\r\n由對方取消。",
    unavailable: "此交易已不存在。",
    uniqueItem: "無法進行交易，\r\n因為有些道具\r\n你無法持有超過一個。",
    differentMap: "無法進行交易，\r\n因為對方在不同的地圖。",
    unsuccessful: "交易失敗。",
  },

  // 拍賣場 MTS (ui-market.js / ui-market-form.js)。NX=楓葉點數、mesos=楓幣（對齊台版 ITC backgrnd 燒字）。
  market: {
    tabs: {
      sale: "販售",
      wanted: "購買",
      auction: "競標",
      mine: "我的拍賣",
      guide: "使用方法",
    },
    categories: ["全部", "裝備", "消耗", "裝飾", "其他"],
    categoryAria: (label) => `拍賣場分類：${label}`,
    inventoryTabs: ["裝備", "消耗", "裝飾", "其他"],
    returnToGame: "回到遊戲",
    cart: "購物車",
    shoppingCart: "購物車",
    transfer: "拍賣倉庫",
    transferInventory: "拍賣倉庫",
    buySelected: "購買所選項目",
    bidSelected: "對所選項目出價",
    changeCartItem: "變更所選購物車項目",
    createWanted: "建立購買委託",
    refresh: "重新整理",
    itemDetails: "物品詳情",
    selectedItemDetails: "所選物品詳情",
    searchItems: "搜尋拍賣場物品",
    search: "搜尋拍賣場",
    clearCart: "清空購物車",
    updating: "更新交易系統中…",
    selectPrompt: "選擇上架項目進行交易，或選擇背包物品以登記上架。",
    selectActions: (name) => `${name}：請於下方選擇購買、出價或加入購物車。`,
    listingFrom: (name, qty, owner) => `${name} × ${qty}（來自 ${owner}）`,
    claim: "領取",
    hours: (h) => `${h} 小時`,
    buyNow: (nx) => `立即購買：${nx} 楓葉點數`,
    ownerInscription: (owner) => `持有者銘刻：${owner}`,
    untradeableAfter: "此物品購買後將無法交易。",
    itemExpires: (date) => `物品到期：${date}`,
    cancelListing: "要取消此上架嗎？未售出的物品將退回轉移倉庫。",
    notEnoughQuantity: "你沒有足夠數量的單一堆疊物品。",
    sellConfirm: (qty, nx) =>
      `要以 ${nx} 楓葉點數賣出 ${qty} 件嗎？（尚未扣除賣方手續費）`,
    noBuyNow: "此競標沒有立即購買價格，請改為出價。",
    buyLot: (nx) => `要以 ${nx} 楓葉點數購買整組物品嗎？`,
    bidPrompt: "你的出價（楓葉點數）",
    guide:
      "楓葉交易系統\n\n在背包中選擇一項物品，即可以固定價格販售或競標上架。價格以整組計算。上架期限為 24～168 小時。\n\n購買委託會凍結楓葉點數七天。競標會凍結目前最高出價，並自動退還前一位的出價。每次出價至少加價 5%；賣方需支付 5% 手續費（無條件進位）。\n\n已購買與退回的物品會出現在轉移倉庫。於該處選擇物品即可移入背包。若尚未有人出價，可於『我的拍賣』取消上架。\n\n拍賣場使用你現有的預付楓葉點數。未開放實際付款。",
    form: {
      listItem: "上架物品",
      createWanted: "建立購買委託",
      wantedOrder: "購買委託",
      note: "價格以整組計算。賣方可獲得價格的 95%（無條件捨去）。購買委託會立即凍結楓葉點數。",
      placeWanted: "送出購買委託",
      register: "登記上架",
      cancel: "取消",
      quantity: "數量",
      lotPrice: "整組價格（楓葉點數）",
      listingType: "上架類型",
      fixedPrice: "固定價格",
      auction: "競標",
      duration: "期限（小時）",
      buyNowField: "競標立即購買價（0＝無）",
      findItem: "以名稱搜尋物品",
      findWanted: "搜尋委託物品",
      wantedItem: "委託物品",
    },
  },

  // 現金商城 / 購物商場 CashShop（分頁式 CSTab/CSList，ui-cash-shop.js / ui-cash-modal.js /
  // ui-cash-dialogs.js）。視窗 chrome / 分頁名 / 鈕圖為燒字層，走台版 v113 CashShop.img 圖置換
  // （tms-cashshop.json 惰性載入）；此處為 DOM 文字層（價格單位、數量/天、對話框、aria）。
  // 幣別沿用拍賣場用詞：NX→楓葉點數、Mesos→楓幣（與 t.market 一致）。
  cashShop: {
    // 上方分類分頁（CSTab 燒字為台版原字；此為 aria 可及名稱）。
    tabs: [
      "主選單",
      "活動",
      "裝備",
      "消耗",
      "安裝",
      "其他",
      "寵物",
      "套裝",
      "願望清單",
    ],
    // 主分頁下方子分頁藍條（來自 catalog 分類名，英文）。台版原字：使用方法 / 送禮說明。
    // 以 entry.name 對照，未知者保留原字（見 refreshCashTabs）。
    subtabs: {
      "How to Use the Cashshop": "使用方法",
      "How to Gift": "送禮說明",
    },
    // 背包/倉庫分頁與擴充（Set-Up→安裝、Cash→現金，與台版現金商城一致）。
    bagLabels: ["裝備", "消耗", "安裝", "其他", "現金"],
    // 預覽區操作鈕（aria）。
    buyAvatar: "購買試穿中的道具",
    defaultAvatar: "還原原本造型",
    takeoffAvatar: "脫下所有試穿道具",
    previewSpeech: "對話預覽",
    previewSpeechInput: "對話預覽輸入",
    previewInput: "預覽輸入切換",
    previewScene: "預覽畫面",
    previewBackground: (n) => `預覽背景 ${n}`,
    previewHint: "請輸入 1～70 個可顯示字元作為對話預覽。",
    // 狀態列操作鈕（aria）。
    charge: "儲值點數",
    chargeTooltip: "未連接外部付款服務。本地模擬儲值不在遊戲 UI 內進行。",
    check: "查詢點數餘額",
    coupon: "兌換序號",
    couponTooltip: "序號發放與兌換權限未連接。",
    exit: "離開現金商城",
    search: "搜尋現金商城物品",
    bestRanking: "熱門道具排行",
    bestRankingTooltip: "原始購買排行資料未提供，不會虛構本地排行。",
    // 背包擴充。
    expandInventory: (label) => `擴充${label}欄位`,
    expandStorage: "擴充倉庫",
    expandStorageTooltip: "原始帳號倉庫與其擴充權限未載入。",
    expandPrompt: (label) => `要花費 4,000 楓葉點數擴充${label}欄位 4 格嗎？`,
    // 商品列（可見文字）。
    cashItem: "現金道具",
    nameUnavailable: "原始名稱無法取得",
    priceNx: (n) => `${n} 楓葉點數`,
    priceMeso: (n) => `${n} 楓幣`,
    countDays: (count, days) => `${count} 個 / ${days} 天`,
    buyItem: (name) => `購買 ${name}`,
    giftItem: (name) => `贈送 ${name}`,
    addWish: "加入願望清單",
    removeWish: "從願望清單移除",
    // 工具提示中的現金條款（ui-cash-modal.js）。
    tooltipTerms: (count, price, meso) =>
      `${count} 個 · ${price} ${meso ? "楓幣" : "楓葉點數"}`,
    tooltipDays: (days) => `${days} 天`,
    tooltipExpires: (date) => `到期：${date}`,
    packageItemUnavailable: "原始套裝道具無法取得",
    // 對話框（ui-cash-modal.js / ui-cash-dialogs.js）。
    input: "現金商城輸入",
    dialogBackdrop: "現金商城對話框背景",
    ok: "確定",
    // 付款方式（三種 NX 池；aria）。
    payment: {
      points: "楓葉點數",
      prepaid: "NX 預付",
      credit: "NX 信用",
    },
    commodityNameUnavailable: "原始商品名稱無法取得",
    total: "合計",
    confirmPurchase: "確認購買",
    cancelPurchase: "取消購買",
    buyMesoPrompt: (name, price) => `要花費 ${price} 楓幣購買 ${name} 嗎？`,
    thisItem: "此道具",
    // 贈送禮物。
    hideRecipients: "隱藏收件人",
    giftTo: (name) => `贈送給 ${name}`,
    recipientField: "收件角色，以分號分隔",
    giftMessageFirst: "禮物訊息第一行",
    giftMessageSecond: "禮物訊息第二行",
    friends: "好友",
    guild: "公會",
    confirmGift: "確認贈送",
    cancelGift: "取消贈送",
    // 收取禮物。
    replyToSender: "回覆贈送者",
    replyUnavailable: "原始便箋信件服務未連接；領取此本地禮物不會寄出便箋。",
    giftItemUnavailable: "原始禮物道具無法取得",
    receiveGift: "領取禮物",
    receiveLater: "稍後領取",
    giftItemDetails: "禮物道具詳情",
    giftTitle: "禮物",
    giftRecordUnavailable: "原始禮物商品紀錄無法取得。",
    // 搜尋對話框。
    searchItem: "搜尋物品",
    maxPrice: "最高價格",
    searchAction: "搜尋",
    cancelSearch: "取消搜尋",
    // 操作鈕工具提示（原為 catalog 英文 Title/Desc；此處覆蓋為台版風格繁中，見 help()）。
    // 每項 title 為標題、desc 為說明；某些另於呼叫端附上「本地未連接」前提說明。
    help: {
      BuyAvatar: {
        title: "購買試穿商品",
        desc: "購買目前在預覽中試穿的造型道具。",
      },
      DefaultAvatar: { title: "復原", desc: "將預覽還原為原本的角色造型。" },
      TakeoffAvatar: { title: "脫除", desc: "脫下所有正在試穿的預覽道具。" },
      Charge: { title: "儲值", desc: "儲值點數以購買現金道具。" },
      Check: { title: "查詢點數餘額", desc: "查詢目前持有的點數餘額。" },
      Coupon: { title: "使用序號", desc: "將道具序號兌換成道具。" },
      ExEquip: { title: "擴充裝備欄位", desc: "擴充裝備背包的欄位格數。" },
      ExConsume: { title: "擴充消耗欄位", desc: "擴充消耗背包的欄位格數。" },
      ExInstall: { title: "擴充安裝欄位", desc: "擴充安裝背包的欄位格數。" },
      ExEtc: { title: "擴充其他欄位", desc: "擴充其他背包的欄位格數。" },
    },
  },

  // 邀請 / 請求視窗 (ui-trade-invitation.js)
  invitation: {
    from: (sender) => `來自『${sender}』`,
    accept: (what) => `接受${what}`,
    decline: (what) => `拒絕${what}`,
    fromTooltip: (what, sender) => `${what}（來自『${sender}』）`,
    tradeRequest: "交易請求",
    buddyRequest: "好友邀請",
    partyInvite: "組隊邀請",
    guildInvite: "公會邀請",
    guildCreate: "建立公會",
    allianceInvite: "聯盟邀請",
    allianceCreate: "建立聯盟",
    familyInvitation: "家族邀請",
    familySummon: "家族召喚",
    generic: "一則邀請",
  },

  // 人物檢視 (ui-userinfo.js)
  userInfo: {
    toggle: (show, name) => `${show ? "顯示" : "隱藏"}${name}`,
    modes: { Pet: "寵物", Taming: "騎寵", Collection: "收藏" },
    petExclusions: "寵物撿取排除",
    petExclusionsTooltip: "伺服器投影中無法取得寵物撿取排除紀錄。",
    equippedItems: "已裝備道具",
    wishList: "願望清單",
    family: "家族",
    raiseFame: "提升人氣",
    lowerFame: "降低人氣",
    fameTooltip: "變更人氣需要已連線的角色服務。",
    inviteParty: "邀請入隊",
    localTrade: "本地交易模擬",
    localTradeTooltip: "與選取的已載入本地角色交易。",
    hideEquipped: "隱藏已裝備道具",
    hideWish: "隱藏願望清單",
    gift: (name) => `贈送 ${name}`,
    unknownJob: "職業不明",
  },

  // 遊戲記錄 (ui-game-logs.js)
  gameLogs: {
    title: "遊戲記錄",
    records: "遊戲錯誤記錄",
    empty: "本次工作階段沒有記錄到錯誤。",
    select: "全選",
    close: "關閉",
    closeAria: "關閉遊戲記錄",
    errorRecorded: "已記錄遊戲錯誤",
    openForDetails: "開啟遊戲記錄以查看詳情",
    open: "開啟遊戲記錄",
    dismiss: "關閉遊戲錯誤通知",
  },

  // 強化（傳說之靈）(ui-enhancement.js)
  enhancement: {
    close: "關閉傳說之靈",
    useWhiteScroll: "使用白卷",
    target: "裝備與卷軸目標",
    pending: "強化進行中",
    placeFirst: "請先將裝備放入傳說之靈。",
    success: "卷軸的力量已轉移到道具上。",
    curse: "道具被卷軸破壞了。",
    fail: "卷軸沒有產生任何效果。",
  },

  // 暫時狀態圖示 (ui-temporary-stats.js)
  temporaryStats: {
    effect: "暫時效果",
  },

  // 世界地圖 (ui-worldmap.js)
  worldMap: {
    regionUnavailable: "原始區域圖像無法取得。",
  },

  // 聊天視窗 (ui-chat.js)。聊天頻道名稱同時作為識別鍵，暫不在此翻譯（見 docs）。
  chat: {
    message: "聊天訊息",
    expand: "放大聊天視窗",
    minimize: "縮小聊天視窗",
    resize: "調整聊天視窗大小",
    lengthLimit: "聊天訊息最多 70 個字元。",
    localOnly: "已在本地顯示，未傳送至伺服器。",
    localDelivered: "已傳送給允許的已載入本地角色；未連線任何伺服器。",
    notAccepted: "本地聊天系統未接受這則訊息。",
    tooFrequent: "聊天過於頻繁；請等待 2.8 秒後再發言。",
    // 聊天頻道下拉的顯示文字（順序對齊 ui-chat.js 的 CHAT_CHANNELS；路由仍用英文識別陣列、不受影響）。
    channels: ["好友", "組隊", "隊伍", "公會", "聯盟", "配偶", "密語", "全體"],
    channelCombo: "聊天頻道",
    channelList: "聊天頻道清單",
    channelCurrent: "聊天頻道：",
  },

  // B 類燒字精靈的引擎繪製覆蓋文字（視窗標題列等）。見 docs/ui-text-localization.md。
  // 座標／底色為燒字遮蓋用，需進遊戲核對微調（本工作階段無法實機驗證）。
  caption: {
    titles: {
      Stat: "能力",
      Item: "道具",
      Skill: "技能",
      Equip: "裝備",
      Shop: "商店",
      Trunk: "倉庫",
      Quest: "任務",
      UserInfo: "人物資訊",
      MonsterBook: "怪物圖鑑",
      TradingRoom: "交易",
    },
    // GameMenu / ShortCut 彈出選單的項目（鍵為視窗目標名）。
    menu: {
      Channel: "頻道",
      GameOpt: "遊戲設定",
      SysOpt: "系統設定",
      Quit: "離開遊戲",
      Item: "道具",
      Equip: "裝備",
      Stat: "能力",
      Skill: "技能",
      Friends: "好友",
      Quest: "任務",
      MonsterBook: "怪物圖鑑",
      Messenger: "訊息",
    },
    // 底部 HUD 按鈕的無障礙標籤（鍵為視窗目標名）。文字對齊實機台版燒字圖的可見字樣
    // （購物商場/拍賣/目錄/熱鍵選項），KeyConfig 為圖示鈕、無可見台版文字，取台版視窗名。
    // 供 layoutHud 的 aria-label／tooltip 標題使用（台版 ToolTipHelp 未涵蓋這幾顆時的來源）。
    hud: {
      KeyConfig: "快速鍵設定",
      CashShop: "購物商場",
      NPT: "拍賣",
      GameMenu: "目錄",
      ShortCut: "熱鍵選項",
    },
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
  // 登入木牌英文燒字（Login ID/Password，燒在 MapLogin 底圖、非獨立精靈）的繁中 DOM 疊字
  // （方案 c，見 login.js buildMupaiLabels / online.css .online-login-mupai）。
  loginBoard: { account: "帳號", password: "密碼" },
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
  // 選角角色資訊標籤（台版用詞）。視覺標籤燒在 CharSelect/charInfo（由台版 v113 圖覆蓋），
  // 這組供無障礙 aria-label 使用，與燒字一致。
  characterInfoLabels: {
    job: "職業",
    level: "等級",
    fame: "名聲",
    str: "力量",
    dex: "敏捷",
    int: "智力",
    luk: "幸運",
  },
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
  keepStatsHint: "保留目前能力值，或再擲一次骰子。",
  rollingStats: "正在擲初始能力值…",
  rolling: "擲骰中…",
  nextStep: "下一步",
  genderMale: "男",
  genderFemale: "女",
  preparingOption: "準備中…",
  // 外觀選項無台版命名時的位置計數（本程式自訂字串，非遊戲內容）。
  optionPosition: (title, index, total) => `${title} ${index}／${total}`,
  preparingChoicesNote: "正在從伺服器內容讀取原始的初始選擇…",
  createChoicesNote: (faces, hairs, colours, skins) =>
    `${faces} 種臉型、${hairs} 種髮型搭配 ${colours} 種髮色，以及 ${skins} 種膚色，是原始的初始選擇。`,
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
