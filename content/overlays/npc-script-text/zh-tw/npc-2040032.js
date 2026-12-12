/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2040032 — 寵物訓練師.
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
  target: { source: "original", kind: "npc", id: 2040032 },
  strings: [
    {
      from: "This is the road where you can go take a walk with your pet. You can walk around with it, or you can train your pet to go through obstacles here. If you aren't too close with your pet yet, that may present a problem and he will not follow your command as much... So, what do you think? Wanna train your pet?",
      to: "這是一條你可以帶寵物散步的路。你可以帶著牠四處走走,或者在這裡訓練你的寵物穿越障礙。如果你和寵物還不夠親密,可能會有點問題,牠不太會聽從你的指令……那麼,你覺得如何?想訓練你的寵物嗎?",
    },
    {
      from: "Hmmm ... too busy to do it right now? If you feel like doing it, though, come back and find me.",
      to: "嗯……現在太忙沒空做嗎?不過要是你想做了,再回來找我。",
    },
    {
      from: "Get that letter, jump over obstacles with your pet, and take that letter to my brother Trainer Frod. Give him the letter and something good is going to happen to your pet.",
      to: "拿著那封信,帶你的寵物跳過障礙,再把信送到我哥哥訓練師佛洛德那裡。把信交給他,你的寵物就會有好事發生。",
    },
    {
      from: "Ok, here's the letter. He wouldn't know I sent you if you just went there straight, so go through the obstacles with your pet, go to the very top, and then talk to Trainer Frod to give him the letter. It won't be hard if you pay attention to your pet while going through obstacles. Good luck!",
      to: "好,信在這裡。如果你就這樣直接過去,他不會知道是我派你去的,所以帶你的寵物穿越障礙,一路到最頂端,再跟訓練師佛洛德談話把信交給他。只要你穿越障礙時多留意你的寵物,就不會太難。祝你好運!",
    },
  ],
};
