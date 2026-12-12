/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1012006 — 寵物障礙訓練師(弓箭手村).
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
  target: { source: "original", kind: "npc", id: 1012006 },
  strings: [
    {
      from: "Do you have any business with me?\r\n#L0##bPlease tell me about this place.#l\r\n#L1#I'm here through a word from Mar the Fairy...#k#l",
      to: "你找我有什麼事嗎?\r\n#L0##b請告訴我這個地方的事。#l\r\n#L1#我是聽了妖精瑪爾的話才來的……#k#l",
    },
    {
      from: "Hmmm ... too busy to do it right now? If you feel like doing it, though, come back and find me.",
      to: "嗯……現在太忙沒空嗎?等你想做的時候,再回來找我吧。",
    },
    {
      from: "Get that letter, jump over obstacles with your pet, and take that letter to my brother Trainer Frod. Give him the letter and something good is going to happen to your pet.",
      to: "拿到那封信,帶著你的寵物越過障礙,再把信送去給我的弟弟訓練師弗羅德。把信交給他,你的寵物就會有好事發生喔。",
    },
    {
      from: "This is the road where you can go take a walk with your pet. You can just walk around with it, or you can train your pet to go through the obstacles here. If you aren't too close with your pet yet, that may present a problem and he will not follow your command as much... So, what do you think? Wanna train your pet?",
      to: "這條路可以讓你帶著寵物一起散步。你可以單純地四處走走,也可以訓練寵物通過這裡的障礙。如果你和寵物還不夠親近,可能會有點麻煩,牠不太會聽從你的指令……怎麼樣?想訓練你的寵物嗎?",
    },
    {
      from: "Hey, are you sure you've met #bMar the Fairy#k? Don't lie to me if you've never met her before because it's obvious. That wasn't even a good lie!!",
      to: "喂,你真的見過#b妖精瑪爾#k嗎?要是你根本沒見過她,可別想騙我,一眼就看穿了。那謊話也太拙劣了吧!!",
    },
    {
      from: "Ok, here's the letter. He wouldn't know I sent you if you just went there straight, so go through the obstacles with your pet, go to the very top, and then talk to Trainer Frod to give him the letter. It won't be hard if you pay attention to your pet while going through obstacles. Good luck!",
      to: "好,信在這裡。要是你直接走過去,他不會知道是我派你去的,所以帶著寵物越過障礙,走到最頂端,再和訓練師弗羅德說話、把信交給他。越過障礙時只要多留意你的寵物,就不會太難。祝你好運!",
    },
  ],
};
