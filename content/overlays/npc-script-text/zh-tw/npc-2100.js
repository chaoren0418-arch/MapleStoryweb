/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2100 — Se(新手訓練中心).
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
  target: { source: "original", kind: "npc", id: 2100 },
  strings: [
    {
      from: "Welcome to the world of MapleStory. The purpose of this training camp is to help beginners. Would you like to enter this training camp? Some people start their journey without taking the training program. But I strongly recommend you take the training program first.",
      to: "歡迎來到楓之谷的世界。這座訓練中心是專門為了幫助新手而設立的。你要進入訓練中心嗎?雖然有些人不接受訓練就直接踏上旅程,但我強烈建議你先完成訓練課程。",
    },
    {
      from: "This is the image room where your first training program begins. In this room, you will have an advance look into the job of your choice.",
      to: "這裡是你第一階段訓練課程開始的影像室。在這個房間裡,你可以事先體驗自己想選擇的職業。",
    },
    {
      from: "Do you really want to start your journey right away?",
      to: "你真的想要立刻踏上旅程嗎?",
    },
    {
      from: "Please talk to me again when you finally made your decision.",
      to: "等你做好決定之後,再來找我談吧。",
    },
    {
      from: "Ok then, I will let you enter the training camp. Please follow your instructor's lead.",
      to: "好的,那我就讓你進入訓練中心。請跟著教官的指示行動。",
    },
    {
      from: "It seems like you want to start your journey without taking the training program. Then, I will let you move on to the training ground. Be careful~",
      to: "看來你想要不接受訓練就直接踏上旅程呢。那麼,我就送你前往訓練場。路上要小心喔~",
    },
    {
      from: "Once you train hard enough, you will be entitled to occupy a job. You can become a Bowman in Henesys, a Magician in Ellinia, a Warrior in Perion, and a Thief in Kerning City...",
      to: "只要你努力訓練,就有資格選擇一份職業。你可以在弓箭手村成為弓箭手、在魔法森林成為魔法師、在勇士之村成為劍士,在墮落城市成為盜賊……",
    },
  ],
};
