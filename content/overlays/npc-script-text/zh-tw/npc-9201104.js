/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201104 — 要塞試煉守衛.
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
  target: { source: "original", kind: "npc", id: 9201104 },
  strings: [
    {
      from: "O, brave adventurer. Just by reaching this spot, you are truly distinct among the masses, congratulations. However, #rpay heed#k: on the path ahead, which leads to the mighty fortress of #bCrimsonwood Keep#k, #rdeadly Menhirs#k are deployed as traps for those unaware of the dangers ahead. #rOne hit from it is enough to take you down#k, so beware. If you aim to reach the Keep, follow the trail ahead carefully.",
      to: "喔,勇敢的冒險者。光是抵達這個地點,你就真正地出類拔萃了,恭喜。不過,#r請留意#k:前方這條通往#b緋紅森林要塞#k雄偉堡壘的路上,佈滿了#r致命的石柱陷阱#k,專門對付不知前方危險的人。#r一擊就足以把你放倒#k,所以小心。如果你想抵達要塞,就小心地循著前方的路徑走。",
    },
    {
      from: "You seem worthy now to receive a hint for what lies ahead. Once inside the main room of the Keep, make sure you remember the layout of the statue you see there. That's it.",
      to: "你現在似乎夠格接受一個關於前方情況的提示了。一旦進入要塞的主廳,務必記住你在那裡看到的雕像的佈局。就這樣。",
    },
    {
      from: "You seem worthy now to receive a hint for what lies ahead. Devices known as Sigils are activated by detection when some skills of certain jobs are activated nearby, make sure your team is made whole for when the time comes. That's it.",
      to: "你現在似乎夠格接受一個關於前方情況的提示了。有種叫做魔印的裝置,會在附近某些職業的特定技能發動時被偵測而啟動,務必讓你的隊伍湊齊以備不時之需。就這樣。",
    },
    {
      from: "So far your progress is splendid, good job. However, to make it to the Keep, you must face and accomplish this ordeal, carry on.",
      to: "目前為止你的進展出色,幹得好。不過,要抵達要塞,你必須面對並完成這項試煉,繼續吧。",
    },
  ],
};
