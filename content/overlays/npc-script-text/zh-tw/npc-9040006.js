/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9040006 — 家臣噴泉試煉 NPC.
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
  target: { source: "original", kind: "npc", id: 9040006 },
  strings: [
    {
      from: "Excellent work. You may proceed to the next stage.",
      to: "做得好。你們可以前往下一關了。",
    },
    {
      from: "This fountain guards the secret passage to the throne room. Offer items in the area to the vassals to proceed. The vassals shall tell you whether your offerings are accepted, and if not, which vassals are displeased. You have seven attempts. Good luck.",
      to: "這座噴泉守護著通往王座廳的祕密通道。在這個區域把道具獻給家臣,即可通行。家臣會告訴你獻禮是否被接受,若不接受,是哪幾位家臣不滿意。你有七次機會。祝你好運。",
    },
    {
      from: "You have failed the test. Please compose yourselves and try again later.",
      to: "你們沒能通過考驗。請重整旗鼓,稍後再試。",
    },
    {
      from: "Please make sure your attempt is properly set in front of the vassals and talk to me again.",
      to: "請確認你的獻禮確實擺放在家臣面前,再來跟我談。",
    },
    {
      from: "Please have your leader speak to me.",
      to: "請讓你的隊長來跟我談。",
    },
  ],
};
