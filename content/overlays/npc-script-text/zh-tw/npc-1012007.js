/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 1012007 — 弗羅德 Frod(寵物障礙訓練師).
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
  target: { source: "original", kind: "npc", id: 1012007 },
  strings: [
    {
      from: "Eh, that's my brother's letter! Probably scolding me for thinking I'm not working and stuff...Eh? Ahhh...you followed my brother's advice and trained your pet and got up here, huh? Nice!! Since you worked hard to get here, I'll boost your intimacy level with your pet.",
      to: "咦,這是我哥哥的信!大概又是在念我偷懶不工作之類的吧……咦?啊……你是聽了我哥哥的建議,訓練寵物才爬上來的吧?不錯喔!!既然你這麼努力爬上來,我就幫你提升和寵物之間的親密度。",
    },
    {
      from: "My brother told me to take care of the pet obstacle course, but ... since I'm so far away from him, I can't help but wanting to goof around ...hehe, since I don't see him in sight, might as well just chill for a few minutes.",
      to: "哥哥叫我負責看管寵物障礙訓練場,但……我離他這麼遠,實在忍不住想偷懶一下……嘿嘿,反正他又看不到,乾脆就休息個幾分鐘吧。",
    },
    {
      from: "Hmmm ... did you really get here with your pet? These obstacles are for pets. What are you here for without it?? Get outta here!",
      to: "嗯……你真的是帶著寵物上來的嗎?這些障礙是給寵物用的。沒帶寵物來這裡做什麼?快出去啦!",
    },
    {
      from: "What do you think? Don't you think you have gotten much closer with your pet? If you have time, train your pet again on this obstacle course...of course, with my brother's permission.",
      to: "怎麼樣?你不覺得和寵物變得親近許多了嗎?有空的話,再來這個障礙訓練場訓練你的寵物吧……當然,要先得到我哥哥的許可。",
    },
  ],
};
