/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2101015 — 競技場兌換 NPC.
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
  target: { source: "original", kind: "npc", id: 2101015 },
  strings: [
    {
      from: "Hey, I did not see you on the field during the battle in the arena! What are you doing here?",
      to: "嘿,競技場對戰時我可沒在場上看到你!你在這裡做什麼?",
    },
    {
      from: "Wow, it looks like you got the #b100#k points ready to trade, let's trade?!",
      to: "哇,看來你已經備妥#b100#k點可以交換了,來交換吧?!",
    },
    {
      from: "The main objective of the Battle Arena is to allow the player to accumulate points so that they can be traded honorably for the highest prize: the #bPalm Tree Beach Chair#k. Collect points during the battles and talk to me when it's time to get the prize. In each battle, the player is given the opportunity to score points based on the amount of jewelry that the player has at the end. But be careful! If your points distance from other players #ris too high#k, this will have been all for nothing and you will earn mere #r1 point#k only.",
      to: "戰鬥競技場的主要目標,是讓玩家累積點數,以便光榮地換取最高獎品:#b棕櫚樹海灘椅#k。在對戰中收集點數,等到該領獎時再來找我。每場對戰中,玩家都有機會依照結束時持有的珠寶數量來得分。但要小心!如果你的點數和其他玩家#r差距太大#k,那一切就白費了,你只會賺到區區#r1 點#k。",
    },
  ],
};
