/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1101008 — 皇家騎士團引導員.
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
  target: { source: "original", kind: "npc", id: 1101008 },
  strings: [
    {
      from: "Wait! You'll figure the stuff out by the time you reach Lv. 10 anyway, but if you absolutely want to prepare beforehand, you may view the following information.\r\n\r\n Tell me, what would you like to know?\r\n#b#L0#About you#l\r\n#L1#Mini Map#l\r\n#L2#Quest Window#l\r\n#L3#Inventory#l\r\n#L4#Regular Attack Hunting#l\r\n#L5#How to Pick Up Items#l\r\n#L6#How to Equip Items#l\r\n#L7#Skill Window#l\r\n#L8#How to Use Quick Slots#l\r\n#L9#How to Break Boxes#l\r\n#L10#How to Sit in a Chair#l\r\n#L11#World Map#l\r\n#L12#Quest Notifications#l\r\n#L13#Enhancing Stats#l\r\n#L14#Who are the Cygnus Knights?#l",
      to: "等等!反正等你到 10 級自然就會搞懂這些,但如果你非常想事先做好準備,可以瀏覽以下的資訊。\r\n\r\n 告訴我,你想知道什麼?\r\n#b#L0#關於你#l\r\n#L1#迷你地圖#l\r\n#L2#任務視窗#l\r\n#L3#道具欄#l\r\n#L4#普通攻擊狩獵#l\r\n#L5#如何撿取道具#l\r\n#L6#如何裝備道具#l\r\n#L7#技能視窗#l\r\n#L8#如何使用快捷欄#l\r\n#L9#如何打破箱子#l\r\n#L10#如何坐在椅子上#l\r\n#L11#世界地圖#l\r\n#L12#任務通知#l\r\n#L13#強化能力值#l\r\n#L14#皇家騎士團是什麼?#l",
    },
    {
      from: "I serve under Shinsoo, the guardian of Empress Cygnus. My master, Shinsoo, has ordered me to guide everyone who comes to Maple World to join Cygnus Knights. I will be assisting and following you around until you become a Knight or reach Lv. 11. Please let me know if you have any questions.",
      to: "我侍奉神獸,也就是女皇西格諾斯的守護者。我的主人神獸命我引導每一位來到楓之谷世界、想加入皇家騎士團的人。在你成為騎士或達到 11 級之前,我都會協助並跟隨著你。如果有任何問題,請告訴我。",
    },
    {
      from: "The Black Mage is trying to revive and conquer our peaceful Maple World. As a response to this threat, Empress Cygnus has formed a knighthood, now known as Cygnus Knights. You can become a Knight when you reach Lv. 10.",
      to: "黑魔法師正企圖復活,征服我們和平的楓之谷世界。為了回應這個威脅,女皇西格諾斯組成了一支騎士團,如今稱為皇家騎士團。你在達到 10 級時就能成為騎士。",
    },
    {
      from: "There is no need for you to check this info now. These are basics that you'll pick up as you play. You can always ask me questions that come up after you've reached Lv. 10, so just relax.",
      to: "你現在不需要查看這些資訊。這些都是你在遊玩過程中自然會學會的基礎。等你到了 10 級後,隨時都能問我冒出來的問題,所以放輕鬆就好。",
    },
  ],
};
