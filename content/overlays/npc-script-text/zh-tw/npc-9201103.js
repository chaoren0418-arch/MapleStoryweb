/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201103 — 緋紅森林要塞 嚮導.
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
  target: { source: "original", kind: "npc", id: 9201103 },
  strings: [
    {
      from: "Expeditions are frequently being held inside the Crimsonwood Keep by adventurers like you, where many people from many parties cooperate together, solving puzzles therein and taking down strong enemies, being able to get many prizes in the process. To find more info about this, go ahead inside the keep at the top-right room there.",
      to: "像你這樣的冒險者,經常在緋紅森林要塞裡舉行遠征,許多來自各隊伍的人齊心協力,解開其中的謎題、擊倒強敵,過程中還能獲得許多獎品。想了解更多相關資訊,就往要塞裡右上方的房間去吧。",
    },
    {
      from: "Inside the Keep, expeditions can be formed to attempt the Crimsonwood Keep PQ, which requires maplers from level 100 or more. It seems you are not suitable for attempting it yet, train some more if you want to attempt it.",
      to: "在要塞裡,可以組成遠征隊來挑戰緋紅森林要塞組隊任務,它要求 100 級以上的玩家。看來你還不適合挑戰,如果你想挑戰,就再多鍛鍊一些。",
    },
  ],
};
