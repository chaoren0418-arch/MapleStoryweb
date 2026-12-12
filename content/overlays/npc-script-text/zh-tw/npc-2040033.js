/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2040033 — 訓練師 佛洛德.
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
  target: { source: "original", kind: "npc", id: 2040033 },
  strings: [
    {
      from: "Eh, that's my brother's letter! Probably scolding me for thinking I'm not working and stuff...Eh? Ahhh...you followed my brother's advice and trained your pet and got up here, huh? Nice!! Since you worked hard to get here, I'll boost your intimacy level with your pet.",
      to: "咦,那是我哥哥的信!大概又在罵我,以為我沒在工作之類的……咦?啊……你照我哥哥的建議訓練了寵物,一路上到這裡來了,對吧?不錯!!既然你這麼努力才到這裡,我就來提升你和寵物的親密度。",
    },
    {
      from: "My brother told me to take care of the pet obstacle course, but ... since I'm so far away from him, I can't help but wanting to goof around ...hehe, since I don't see him in sight, might as well just chill for a few minutes.",
      to: "我哥哥叫我看管這條寵物障礙道,可是……離他這麼遠,我忍不住就想偷閒一下……嘿嘿,反正看不到他,乾脆就放鬆個幾分鐘吧。",
    },
    {
      from: "Hmmm ... did you really get here with your pet? These obstacles are for pets. What are you here for without it?? Get outta here!",
      to: "嗯……你真的是帶著寵物到這裡的嗎?這些障礙是給寵物用的。沒帶寵物你來這做什麼??快出去!",
    },
    {
      from: "What do you think? Don't you think you have gotten much closer with your pet? If you have time, train your pet again on this obstacle course...of course, with my brother's permission.",
      to: "你覺得如何?是不是覺得和寵物親近多了?有空的話,再來這條障礙道訓練你的寵物吧……當然,得經過我哥哥的許可。",
    },
  ],
};
