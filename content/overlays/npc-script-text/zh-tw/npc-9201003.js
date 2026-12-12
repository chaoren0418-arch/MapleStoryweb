/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201003 — 爸爸媽媽 (祝福前置).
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
  target: { source: "original", kind: "npc", id: 9201003 },
  strings: [
    { from: "Hello we're Mom and Dad...", to: "你好,我們是爸爸和媽媽……" },
    {
      from: "Mom, dad, I have a request to do to both of you... I wanna know more about the path you've already been walking since always, the path of loving and caring for someone dear to me.",
      to: "媽,爸,我有個請求想拜託你們兩位……我想更了解你們一直以來走過的那條路,那條去愛、去珍惜我所珍視之人的路。",
    },
    {
      from: "Dear, we need to make sure you are really ready to fall in love with whoever you choose to be your partner, please bring here #b4 #t4031367#'s#k.",
      to: "親愛的,我們得確認你真的準備好,去愛你所選擇的伴侶了,請帶來#b4 個#t4031367##k。",
    },
    {
      from: "#b#h0##k, you made us proud today. You may now have #rour blessings#k to choose whoever you like to be your fiancee. You may now consult #p9201000#, the Wedding Jeweler. Have a sooth, loving and caring journey ahead~~",
      to: "#b#h0##k,你今天讓我們感到驕傲。你現在可以帶著#r我們的祝福#k,去選擇任何你喜歡的人作為你的未婚夫/妻。你現在可以去找結婚珠寶師#p9201000#了。祝你有一段溫柔、充滿愛與關懷的旅程~~",
    },
    {
      from: "My dear! How thoughtful of you asking our help. Surely we will help you out!",
      to: "我的寶貝!你來尋求我們的幫助,真是體貼。我們當然會幫你!",
    },
    {
      from: "Mom... Dad... Thanks a lot for your tender support!!!",
      to: "媽……爸……非常感謝你們溫柔的支持!!!",
    },
    {
      from: "Certainly you must have already seen #rNanas, the fairies of Love#k, around the Maple world. From 4 of them, collect #b4 #t4031367#'s#k and bring them here. This journey shall clear some questions you may have about love...",
      to: "想必你一定已經在楓之谷世界各處見過#r娜娜,愛的妖精#k了。從其中 4 隻身上收集#b4 個#t4031367##k,帶來這裡。這趟旅程將為你釐清一些你對愛可能存有的疑問……",
    },
  ],
};
