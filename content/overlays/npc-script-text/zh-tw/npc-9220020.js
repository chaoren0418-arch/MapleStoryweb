/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9220020 — MV巢穴關卡 NPC.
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
  target: { source: "original", kind: "npc", id: 9220020 },
  strings: [
    {
      from: "Please let your party leader talk to me for further instructions to proceed to the next stage.",
      to: "請讓你的隊長來跟我談,了解前往下一關的進一步指示。",
    },
    {
      from: "Go through this tunnel for the boss battle.",
      to: "穿過這條隧道去進行頭目戰。",
    },
    {
      from: "You got the letters, great! Now, you can proceed to the room MV is through this tunnel. Be prepared!",
      to: "你拿到信了,太好了!現在,你可以穿過這條隧道前往 MV 所在的房間了。做好準備!",
    },
    {
      from: "Please hand me #r15 secret letters#k.",
      to: "請交給我#r15 封祕密信件#k。",
    },
  ],
};
