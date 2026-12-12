/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9220019 — MV 寶藏室 NPC.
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
  target: { source: "original", kind: "npc", id: 9220019 },
  strings: [
    { from: "Hi, I'm #p9220019#.", to: "嗨,我是#p9220019#。" },
    {
      from: "Hi there, #h0#. This is the MV's treasure room. Use the time you have here to do whatever you want, there are a lot of things to uncover here, actually. Or else you can use the portal here to #rgo back#k to the entrance.",
      to: "你好,#h0#。這裡是 MV 的寶藏室。好好利用你在這裡的時間,想做什麼都行,其實這裡有很多東西等著你發掘。不然你也可以用這裡的傳送門#r回到#k入口。",
    },
    {
      from: "Are you sure you want to return? By returning now you are leaving your partners behind, do you really want to do it?",
      to: "你確定要回去嗎?現在回去就等於把你的夥伴留下,你真的要這麼做嗎?",
    },
  ],
};
