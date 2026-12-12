/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201109 — 法師殿堂 NPC.
 *
 * SELF-TRANSLATED (自譯, 2026-12-12 政策). Scripted (effect) NPC: the compiled
 * numeric script still runs — shop/quest/job/warp/grant unaffected — and only
 * its display text is swapped (server/src/interaction-npc.js localizeScriptText,
 * matched on exact English source). `from` is the verbatim string the script
 * hands to cm.send*; `to` is the 台版新楓之谷 localization. Dynamic/interpolated
 * lines are omitted (left English). Generated scaffold:
 * client/tools/npc-script-text-overlays.js.
 */
export default {
  target: { source: "original", kind: "npc", id: 9201109 },
  strings: [
    {
      from: "As a powerful Elite Mage, Ridly knew the value of intelligence, the hallmark quality of a wizard. Thus, the Mage Chamber is a twisting maze of devious conception--the Teleport skill is the only skill you can use inside to get around, and Magic Claw is the only skill that will break the statues. You must also kill numerous monsters within. After you solve the maze and defeat all the foes within it, deduce which Mage Statue hides the Staff of First Magic and break it open to claim it! Good luck!",
      to: "身為一名強大的精英法師,瑞德利深知智慧的價值,那是巫師的標誌性特質。因此,法師殿堂是一座構思刁鑽的扭曲迷宮——瞬間移動是你在裡頭唯一能用來移動的技能,而魔法爪是唯一能打破雕像的技能。你還必須殺掉裡頭的眾多怪物。解開迷宮、打敗其中所有敵人之後,推斷哪座法師雕像藏著初始魔法之杖,把它打破來奪取!祝你好運!",
    },
    {
      from: "A name forever remembered, Rafael was an exceptionally skilled sorcerer, and the foremost master of mental magic powers, telekinesis and telepathy. In addition to that, he was one of the 'Elite Mages' who mastered all the elements. He was last seen looking for the 'Temple of the Elementals' to turn the tide against the invading Krakian Army...",
      to: "一個永遠被人銘記的名字,拉斐爾是一位技藝超群的術士,也是精神魔法、念力與心電感應方面的首席大師。除此之外,他還是精通所有元素的『精英法師』之一。他最後一次被人看見,是在尋找『元素神殿』,想藉此扭轉戰局、對抗入侵的克拉奇亞大軍……",
    },
    { from: "Good job.", to: "做得好。" },
    {
      from: "Make room on your ETC inventory first.",
      to: "請先在你的其他類道具欄空出位子。",
    },
    {
      from: "The weapon inside this room has already been retrieved.",
      to: "這個房間裡的武器已經被取走了。",
    },
    { from: "Eliminate all monsters.", to: "消滅所有怪物。" },
  ],
};
