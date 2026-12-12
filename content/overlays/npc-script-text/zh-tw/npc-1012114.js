/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1012114 — 守護犬 (月兔PQ).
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
  target: { source: "original", kind: "npc", id: 1012114 },
  strings: [
    {
      from: "Growl! I am Growlie, always ready to protect this place. What brought you here?\r\n#b#L0# Please tell me what this place is all about.#l\r\n#L1# I have brought #t4001101#.#l\r\n#L2# I would like to leave this place.#l",
      to: "汪!我是守護犬,隨時準備守護這個地方。什麼風把你吹來了?\r\n#b#L0# 請告訴我這個地方是怎麼回事。#l\r\n#L1# 我帶了#t4001101#來。#l\r\n#L2# 我想離開這個地方。#l",
    },
    {
      from: "Growl! I am Growlie, always ready to protect this place. What brought you here?\r\n#b#L0# Please tell me what this place is all about.#l\r\n#L2# I would like to leave this place.#l",
      to: "汪!我是守護犬,隨時準備守護這個地方。什麼風把你吹來了?\r\n#b#L0# 請告訴我這個地方是怎麼回事。#l\r\n#L2# 我想離開這個地方。#l",
    },
    {
      from: "This place can be best described as the prime spot where you can taste the delicious rice cakes made by Moon Bunny every full moon.",
      to: "這個地方最好的形容,就是每逢滿月、能嚐到月兔搗製美味年糕的絕佳去處。",
    },
    {
      from: "Oh... isn't this rice cake made by Moon Bunny? Please hand me the rice cake. Mmmm ... these seems delicious. Please come see me next time for more #b#t4001101##k. Have a safe trip home!",
      to: "喔……這不是月兔做的年糕嗎?請把年糕交給我。嗯~~看起來好好吃。下次再來找我拿更多的#b#t4001101##k。祝你一路平安!",
    },
    {
      from: "I advise you to check and make sure that you have indeed gathered up #b10 #t4001101#s#k.",
      to: "我建議你檢查確認一下,你是不是真的收集齊了#b10 個#t4001101##k。",
    },
    { from: "Are you sure you want to leave?", to: "你確定要離開嗎?" },
    {
      from: "Gather up the primrose seeds from the primrose leaves all over this area, and plant the seeds at the footing near the crescent moon to see the primrose bloom. There are 6 types of primroses, and all of them require different footings. It is imperative that the footing fits the seed of the flower.",
      to: "從這一帶的櫻草葉上採集櫻草種子,再把種子種在新月附近的苗床上,就能看到櫻草綻放。櫻草有 6 種,每一種都需要不同的苗床。種子與花的苗床務必要相配。",
    },
    {
      from: "You better collect some delicious rice cakes for me then, because time is running out, Growl!",
      to: "那你最好幫我收集一些美味的年糕,因為時間快不夠了,汪!",
    },
    {
      from: "When the flowers of primrose blooms, the full moon will rise, and that's when the Moon Bunnies will appear and start pounding the mill. Your task is to fight off the monsters to make sure that Moon Bunny can concentrate on making the best rice cake possible.",
      to: "當櫻草的花朵綻放,滿月就會升起,到那時月兔們就會出現,開始搗臼。你的任務是擊退怪物,確保月兔能專心做出最棒的年糕。",
    },
    {
      from: "I would like for you and your party members to cooperate and get me 10 rice cakes. I strongly advise you to get me the rice cakes within the allotted time.",
      to: "我希望你和你的隊員合作,幫我弄到 10 個年糕。我強烈建議你在規定的時間內把年糕拿給我。",
    },
  ],
};
