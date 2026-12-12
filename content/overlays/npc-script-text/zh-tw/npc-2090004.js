/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2090004 — 藥草師 (桃花仙境).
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
  target: { source: "original", kind: "npc", id: 2090004 },
  strings: [
    {
      from: "Oh, talk to me when you have decided what you want from me. I am very busy right now.",
      to: "喔,等你決定好要我幫什麼忙再來找我。我現在非常忙。",
    },
    {
      from: "Oh, the boy wanted you to bring him a #t4031554#? No problem, I was on his debt anyway. Now, tell him I am repaying the debt, OK?",
      to: "喔,那孩子要你帶一個#t4031554#給他?沒問題,反正我本來就欠他人情。好,告訴他我這是在還人情,好嗎?",
    },
    {
      from: "Oh, the boy wanted you to bring him a #t4031554#? Make room at your ETC inventory first.",
      to: "喔,那孩子要你帶一個#t4031554#給他?請先空出你的其他類道具欄。",
    },
    {
      from: "If you want to make a medicine, you must study the Book on Herbal Medicine first. Nothing is more dangerous than practicing a medicine without proper knowledge.",
      to: "如果你想製作藥品,必須先研讀藥草醫學書。沒有正確的知識就動手製藥,是再危險不過的事了。",
    },
    {
      from: "Please make sure you are neither lacking ingredients or lacking space in your use inventory.",
      to: "請確認你既不缺材料,消耗道具欄也有足夠的空間。",
    },
    {
      from: "Please make sure you are neither lacking ingredients or lacking space in your etc inventory.",
      to: "請確認你既不缺材料,其他類道具欄也有足夠的空間。",
    },
  ],
};
