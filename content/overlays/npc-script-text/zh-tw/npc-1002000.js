/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1002000 — 計程車/城鎮導覽(維多利亞港).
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
  target: { source: "original", kind: "npc", id: 1002000 },
  strings: [
    {
      from: "Do you wanna head over to some other town? With a little money involved, I can make it happen. It's a tad expensive, but I run a special 90% discount for beginners.",
      to: "你想前往別的城鎮嗎?只要付一點錢,我就能幫你辦到。是有點貴,不過我對新手有特別的9折優惠喔。",
    },
    {
      from: "There's a lot to see in this town, too. Let me know if you want to go somewhere else.",
      to: "這座城鎮也有很多值得一看的地方。想去別的地方就跟我說一聲。",
    },
    {
      from: "It's understandable that you may be confused about this place if this is your first time around. If you got any questions about this place, fire away.\r\n#L0##bWhat kind of towns are here in Victoria Island?#l\r\n#L1#Please take me somewhere else.#k#l",
      to: "如果你是第一次來,對這個地方感到困惑是很正常的。對這裡有任何問題,儘管問吧。\r\n#L0##b維多利亞島上有哪些城鎮?#l\r\n#L1#請帶我去別的地方。#k#l",
    },
    {
      from: "You don't have enough mesos. With your abilities, you should have more than that!",
      to: "你的楓幣不夠。以你的本事,應該不只這點才對!",
    },
  ],
};
