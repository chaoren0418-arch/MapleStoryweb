/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201098 — 暴風術士 (守衛約爾).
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
  target: { source: "original", kind: "npc", id: 9201098 },
  strings: [
    {
      from: "We, defenders of Yore, are currenly meeting at the Inner Sactum inside the Keep, about to start an offensive against the Twisted Masters and their army. Join us there anytime.",
      to: "我們這些約爾的守護者,目前正在要塞內的內殿集會,即將對扭曲主宰及其軍隊發動攻勢。隨時歡迎你來那裡加入我們。",
    },
    {
      from: "Please make a slot on your SETUP ready for the key I have to give to you. It is fundamental to enter the Inner Sanctum, inside the Keep.",
      to: "請在你的裝飾道具欄備好一個空位,來放我要給你的鑰匙。它是進入要塞內內殿的關鍵。",
    },
    {
      from: "So you did lost your key, right? Very well, I will craft you another one, but please don't lose it again. It is fundamental to enter the Inner Sanctum, inside the Keep.",
      to: "所以你把鑰匙弄丟了,對吧?好吧,我再幫你做一把,但請別再弄丟了。它是進入要塞內內殿的關鍵。",
    },
    {
      from: "O, brave adventurer. The Stormcasters house, from which I belong, guards the surrounding area of Yore, this landscape, from the forces of the Twisted Masters' guard that daily threathens the citizens. Please help us on the defense of Yore.",
      to: "喔,勇敢的冒險家。我所屬的暴風術士一族,守護著約爾周遭的這片土地,抵禦那些日日威脅居民的扭曲主宰守衛勢力。請幫助我們守衛約爾。",
    },
  ],
};
