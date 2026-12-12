/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2082003 — 半龍人 (變身為龍).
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
  target: { source: "original", kind: "npc", id: 2082003 },
  strings: [
    {
      from: "If you had wings, I'm sure you could go there.  But, that alone won't be enough.  If you want to fly though the wind that's sharper than a blade, you'll need tough scales as well.  I'm the only Halfling left that knows the way back... If you want to go there, I can transform you.  No matter what you are, for this moment, you will become a #bDragon#k...\r\n #L0##bI want to become a dragon.#k#l",
      to: "如果你有翅膀,我相信你就能去那裡。但是,光靠那樣還不夠。如果你想飛越比刀刃還鋒利的風,你還需要堅韌的鱗片。我是僅存、還知道歸途的半龍人……如果你想去那裡,我可以把你變身。無論你是什麼,此時此刻,你都將化為一條#b龍#k……\r\n #L0##b我想變成一條龍。#k#l",
    },
  ],
};
