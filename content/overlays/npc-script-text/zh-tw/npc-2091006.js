/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2091006 — 太常的公告板.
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
  target: { source: "original", kind: "npc", id: 2091006 },
  strings: [
    {
      from: "#e< Notice >#n\r\nIf there is anyone who has the courage to challenge the Mu Lung Dojo, come to the Mu Lung Dojo.  - Mu Gong -\r\n\r\n\r\n#b#L0#Challenge the Mu Lung Dojo.#l\r\n#L1#Read the notice in more detail.#l",
      to: "#e< 公告 >#n\r\n如果有誰有膽量挑戰桃花仙境道場,就來桃花仙境道場吧。  - 太常 -\r\n\r\n\r\n#b#L0#挑戰桃花仙境道場。#l\r\n#L1#詳細閱讀公告。#l",
    },
    {
      from: "#e< Notice : Take the challenge! >#n\r\nMy name is Mu Gong, the owner of the My Lung Dojo. Since long ago, I have been training in Mu Lung to the point where my skills have now reached the pinnacle. Starting today, I will take on any and all applicants for Mu Lung Dojo. The rights to the Mu Lung Dojo will be given only to the strongest person.\r\nIf there is anyone who wishes to learn from me, come take the challenge any time! If there is anyone who wishes to challenge me, you're welcome as well. I will make you fully aware of your own weakness.",
      to: "#e< 公告:接受挑戰吧! >#n\r\n我名叫太常,是桃花仙境道場的主人。很久以前,我就在桃花仙境修練,直到如今武藝已臻化境。從今天起,我將接受任何想挑戰桃花仙境道場的人。桃花仙境道場的主人之位,只會授予最強的人。\r\n如果有誰想向我學習,隨時來接受挑戰吧!如果有誰想挑戰我,我也歡迎。我會讓你徹底認清自己的弱點。",
    },
    {
      from: "PS:You can challenge me on your own. But if you don't have that kind of courage, go ahead and call all your friends.",
      to: "附註:你可以獨自挑戰我。但如果你沒有那種膽量,那就去把你所有的朋友都叫來吧。",
    },
    {
      from: "(Once I had placed my hands on the bulletin board, a mysterious energy began to envelop me.)\r\n\r\nWould you like to go to Mu Lung Dojo?",
      to: "(當我把手按在公告板上,一股神祕的能量開始將我包圍。)\r\n\r\n你想前往桃花仙境道場嗎?",
    },
    {
      from: "#b(As I took my hand off the bulletin board, the mysterious energy that was covering my disappeared as well.)",
      to: "#b(當我把手從公告板上移開,包覆著我的神祕能量也隨之消失了。)",
    },
  ],
};
