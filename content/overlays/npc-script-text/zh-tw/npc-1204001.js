/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1204001 — 傀儡師 法蘭西斯.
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
  target: { source: "original", kind: "npc", id: 1204001 },
  strings: [
    {
      from: "I'm Francis, the Puppeteer of the Black Wings. How dare you disturb my puppets... It really upsets me, but I'll let it slide this time. If I catch you doing it again though, I swear in the name of the Black Mage, I will make you pay for it.",
      to: "我是黑翼軍團的傀儡師,法蘭西斯。你竟敢擾亂我的傀儡……這實在惹惱我了,不過這次我就放你一馬。但如果再讓我逮到你這麼做,我以黑魔法師之名發誓,一定讓你付出代價。",
    },
    {
      from: "#b(The Black Wings? Huh? Who are they? And how is all this related to the Black Mage? Hm, maybe you should report this info to Tru.)#k",
      to: "#b(黑翼軍團?啊?他們是誰?這一切又跟黑魔法師有什麼關係?嗯,或許你該把這個消息回報給特魯。)#k",
    },
  ],
};
