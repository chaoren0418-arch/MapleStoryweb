/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1300013 — 沛沛王/首相頭目入口.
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
  target: { source: "original", kind: "npc", id: 1300013 },
  strings: [
    {
      from: "#L0#Enter to fight #bKing Pepe#k and #bYeti Brothers#k.#l\r\n#L1#Enter to fight #bPrime Minister#k.#l",
      to: "#L0#進入挑戰#b沛沛王#k與#b雪人兄弟#k。#l\r\n#L1#進入挑戰#b首相#k。#l",
    },
    {
      from: "Another party is already challenging the boss in this channel.",
      to: "本頻道已有另一支隊伍正在挑戰頭目。",
    },
    {
      from: "#L1#Enter to fight #bKing Pepe#k and #bYeti Brothers#k.#l",
      to: "#L1#進入挑戰#b沛沛王#k與#b雪人兄弟#k。#l",
    },
  ],
};
