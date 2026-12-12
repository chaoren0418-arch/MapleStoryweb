/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1002100 — 製作道具 NPC(維多利亞港).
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
  target: { source: "original", kind: "npc", id: 1002100 },
  strings: [
    {
      from: "It's you ... thanks to you I was able to get a lot done. Nowadays I've been making a bunch of items. If you need anything let me know.",
      to: "是你啊……多虧了你,我才能完成好多事。最近我在製作一大堆道具。需要什麼就跟我說。",
    },
    {
      from: "You don't seem strong enough to be able to purchase my potion ...",
      to: "你看起來還不夠強,沒辦法買我的藥水……",
    },
    {
      from: "My dream is to travel everywhere, much like you. My father, however, does not allow me to do it, because he thinks it's very dangerous. He may say yes, though, if I show him some sort of a proof that I'm not the weak girl that he thinks I am ...",
      to: "我的夢想是像你一樣到處旅行。可是我爸爸不准我去,因為他覺得那很危險。不過,如果我能拿出某種證明,讓他知道我不是他想的那個柔弱女孩,他說不定就會答應……",
    },
    {
      from: "I still have quite a few of the materials you got me before. The items are all there so take your time choosing.",
      to: "你之前幫我弄來的材料我還剩不少。道具都在這兒,慢慢挑吧。",
    },
    {
      from: "Thank you for coming. Stuff here can always be made so if you need something, please come again.",
      to: "謝謝你來。這裡的東西隨時都能製作,需要什麼再來吧。",
    },
    {
      from: "Please check and see if you have an empty slot available at your etc. inventory.",
      to: "請確認你的其他(ETC)道具欄是否有空位。",
    },
  ],
};
