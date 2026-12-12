/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9040003 — 沙蓮尼安公會任務 老者.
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
  target: { source: "original", kind: "npc", id: 9040003 },
  strings: [
    {
      from: "After what I thought would be an immortal sleep, I have finally found someone that will save Sharenian. I can truly rest in peace now.",
      to: "在我以為會是永眠之後,我終於找到了能拯救沙蓮尼安的人。我現在真的可以安息了。",
    },
    {
      from: "After what I thought would be an immortal sleep, I have finally found someone that will save Sharenian. This old man will now pave the way for you to finish the quest.",
      to: "在我以為會是永眠之後,我終於找到了能拯救沙蓮尼安的人。這個老頭現在就為你鋪好完成任務的路。",
    },
    {
      from: "I need the leader of your party to speak with me, nobody else.",
      to: "我需要你隊伍的隊長來跟我談,其他人都不行。",
    },
  ],
};
