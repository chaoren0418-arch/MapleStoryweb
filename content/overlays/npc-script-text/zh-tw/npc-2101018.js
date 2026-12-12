/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2101018 — 納希競技場挑戰 NPC.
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
  target: { source: "original", kind: "npc", id: 2101018 },
  strings: [
    {
      from: "You're not between level 20 and 30. Sorry, you may not participate.",
      to: "你不在 20 到 30 級之間。抱歉,你不能參加。",
    },
    {
      from: "I have prepared a huge festival here at Ariant for the great fighters of MapleStory. It's called #bThe Ariant Coliseum Challenge#k.",
      to: "我在納希這裡為楓之谷的偉大鬥士們籌辦了一場盛大的慶典。它叫做#b納希競技場挑戰#k。",
    },
    {
      from: "The Ariant Coliseum Challenge is a competition that matches the skills of monster combat against others. In this competition, your object isn't to hunt the monster;  rather, you need to #beliminate a set amount of HP from the monster, followed by absorbing it with a jewel#k. #bThe fighter that ends up with the most jewels will win the competition.#k",
      to: "納希競技場挑戰是一場比拼怪物戰鬥技巧的競賽。在這場競賽中,你的目標不是獵殺怪物;而是要#b削減怪物一定量的 HP,接著用珠寶把牠吸收#k。#b最後持有最多珠寶的鬥士將贏得競賽。#k",
    },
    {
      from: "If you are a strong and brave warrior from #bPerion#k, training under Dances With Balrogs, then are you interested in participating in The Ariant Coliseum Challenge?!\r\n#b#L0# I'd love to participate in this great competition.#l",
      to: "如果你是來自#b勇士之村#k、在與巴洛古共舞門下受訓的強大勇敢戰士,那你有興趣參加納希競技場挑戰嗎?!\r\n#b#L0# 我很樂意參加這場盛大的競賽。#l",
    },
    {
      from: "Okay, now I'll send you to the battle arena. I'd like to see you emerge victorious!",
      to: "好,現在我把你送往戰鬥競技場。我期待看到你凱旋而歸!",
    },
  ],
};
