/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2032002 — 札昆礦坑試煉 NPC.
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
  target: { source: "original", kind: "npc", id: 2032002 },
  strings: [
    {
      from: "...#b\r\n#L0#What am I supposed to do here?#l\r\n#L1#I brought items!#l\r\n#L2#I want to get out!#l",
      to: "……#b\r\n#L0#我在這裡該做什麼?#l\r\n#L1#我帶道具來了!#l\r\n#L2#我想出去!#l",
    },
    {
      from: "You completed this ordeal, now receive your prize.",
      to: "你完成了這項試煉,現在領取你的獎品吧。",
    },
    {
      from: "To reveal the power of Zakum, you'll have to recreate its core. Hidden somewhere in this dungeon is a #b\"Fire Ore\"#k which is one of the necessary materials for that core. Find it, and bring it to me.\r\n\r\nOh, and could you do me a favour? There's also a number of #bPaper Documents#k lying under rocks around here. If you can get 30 of them, I can reward you for your efforts.",
      to: "想讓札昆的力量現形,你就得重新打造牠的核心。這座地城的某處藏著一塊#b「火之礦石」#k,是打造那核心的必要材料之一。找到它,帶來給我。\r\n\r\n喔,還有,能幫我個忙嗎?這附近的岩石底下還躺著一些#b紙本文件#k。如果你能弄到 30 份,我就能獎勵你的辛勞。",
    },
    {
      from: "Please let your leader bring the materials to me to complete this ordeal.",
      to: "請讓你的隊長把材料帶來給我,以完成這項試煉。",
    },
    {
      from: "Please bring the #bFire Ore#k with you.",
      to: "請把#b火之礦石#k帶在身上。",
    },
    {
      from: "So, you brought the fire ore with you? In that case, I can give to you and to each member of your party a piece of it, that should be more than enough to make the core of Zakum. Make sure your whole party has room in their inventory before proceeding.",
      to: "所以,你把火之礦石帶來了?既然如此,我可以給你和你每一位隊員一塊,那應該綽綽有餘,足以打造札昆的核心了。繼續之前,請確認你整支隊伍的道具欄都有空位。",
    },
    {
      from: "So, you brought the fire ore and the documents with you? In that case, I can give to you and to each member of your party a piece of it, that should be more than enough to make the core of Zakum. As well, since you #rbrought the documents#k with you, I can also provide you a special item which will #bbring you to the mine's entrance at any time#k. Make sure your whole party has room in their inventory before proceeding.",
      to: "所以,你把火之礦石和文件都帶來了?既然如此,我可以給你和你每一位隊員一塊,那應該綽綽有餘,足以打造札昆的核心了。而且,既然你#r把文件帶來了#k,我也可以給你一件特殊道具,讓你#b隨時都能回到礦坑入口#k。繼續之前,請確認你整支隊伍的道具欄都有空位。",
    },
    {
      from: "Are you sure you want to exit? If you're the party leader, your party will also be removed from the mines.",
      to: "你確定要離開嗎?如果你是隊長,你的隊伍也會一併被移出礦坑。",
    },
    {
      from: "Make sure you have room in your inventory before proceeding.",
      to: "繼續之前,請確認你的道具欄有空位。",
    },
    {
      from: "You have already received your share. You can now exit the mines through the portal over there.",
      to: "你已經領過你的份了。你現在可以從那邊的傳送門離開礦坑。",
    },
  ],
};
