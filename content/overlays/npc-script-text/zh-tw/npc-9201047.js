/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201047 — 阿摩利亞挑戰魔法鏡 NPC.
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
  target: { source: "original", kind: "npc", id: 9201047 },
  strings: [
    {
      from: "So, are you going to leave this place?",
      to: "那麼,你要離開這個地方嗎?",
    },
    {
      from: "You retrieved the #t4031595#, splendid! You may report to Amos about your success on this task.",
      to: "你取回了#t4031595#,太棒了!你可以向阿摩斯回報你完成這項任務的消息。",
    },
    {
      from: "The fierry appeared! Defeat it to get the #b#t4031596##k!",
      to: "火精靈出現了!打敗牠來取得#b#t4031596##k!",
    },
    {
      from: "Your task is to recover a shard of the Magik Mirror. To do so, you will need a #b#t4031596##k, that drops on a fierry that appears when all other mobs are killed. To access the rooms the mobs are, pick the portal corresponding to your gender and kill all mobs there. Ladies take the left side, gentlemen the right side.",
      to: "你的任務是取回魔法鏡的一塊碎片。要做到這點,你會需要一個#b#t4031596##k,它會從所有其他怪物被殺後出現的火精靈身上掉落。要進入怪物所在的房間,選擇與你性別相符的傳送門,殺光那裡所有的怪物。女士走左側,男士走右側。",
    },
    {
      from: "Your task is to recover a shard of the Magik Mirror. Defeat the fierry to get the #b#t4031596##k.",
      to: "你的任務是取回魔法鏡的一塊碎片。打敗火精靈來取得#b#t4031596##k。",
    },
    {
      from: "Your task is to recover a shard of the Magik Mirror. To do so, you will need a #b#t4031596##k, that drops on a fierry that appears when all other mobs are killed. To access the rooms the mobs are, pick the portal corresponding to your gender and kill all mobs there. Ladies take the left side, gentlemen the right side. #bYour leader#k must bring the #b#t4031595##k to have my pass.",
      to: "你的任務是取回魔法鏡的一塊碎片。要做到這點,你會需要一個#b#t4031596##k,它會從所有其他怪物被殺後出現的火精靈身上掉落。要進入怪物所在的房間,選擇與你性別相符的傳送門,殺光那裡所有的怪物。女士走左側,男士走右側。#b你的隊長#k必須把#b#t4031595##k帶來,才能取得我的通行證。",
    },
  ],
};
