/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9000002 — 活動獲勝 NPC (祕密卷軸).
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
  target: { source: "original", kind: "npc", id: 9000002 },
  strings: [
    {
      from: "Bam bam bam bam!! You have won the game from the \r\n#bEVENT#k. Congratulations on making it this far!",
      to: "砰砰砰砰!!你贏得了#b活動#k的遊戲。恭喜你走到這一步!",
    },
    {
      from: "You'll be awarded the #bScroll of Secrets#k as the winning prize. On the scroll, it has secret information written in ancient characters.",
      to: "你將獲得#b祕密卷軸#k作為獲勝獎品。卷軸上用古代文字寫著祕密資訊。",
    },
    {
      from: "The Scroll of Secrets can be deciphered by #rChun Ji#k or \r\n#rGeanie#k at Ludibrium. Bring it with you and something good's bound to happen.",
      to: "祕密卷軸可以交給路迪的#r全智#k或#r吉妮#k解讀。帶著它去,肯定會有好事發生。",
    },
    {
      from: "I think your Etc window is full. Please make room, then talk to me.",
      to: "我想你的其他類道具欄滿了。請空出位子,再來找我。",
    },
  ],
};
