/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9201007 — 聖堂引座員.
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
  target: { source: "original", kind: "npc", id: 9201007 },
  strings: [
    {
      from: "The guests are gathering here right now. Please wait awhile, the ceremony will start soon enough.",
      to: "賓客們正陸續聚集到這裡。請稍等一下,儀式很快就會開始。",
    },
    {
      from: "Pick your seat over here and good show!",
      to: "在這邊挑個你的座位,好好欣賞!",
    },
    {
      from: "Sorry, only the marrying couple should be talking to me right now.",
      to: "抱歉,現在只有這對結婚的新人才能跟我說話。",
    },
    { from: "Goodbye then.", to: "那就再見了。" },
    {
      from: "You can't leave yet! You need to click High Priest John and get married before I can let you leave.",
      to: "你還不能離開!你必須點擊約翰主教並完成儀式,我才能讓你離開。",
    },
    {
      from: "You don't seem to have a Gold Maple Leaf, engagement ring, or wedding ring. You must not belong here, so I will take you to Amoria.",
      to: "你身上似乎沒有黃金楓葉、訂婚戒指或結婚戒指。你想必不屬於這裡,所以我會帶你回阿摩利亞。",
    },
    {
      from: "Enjoy! Cherish your Photos Forever!",
      to: "好好享受!永遠珍藏你們的照片!",
    },
    {
      from: "Congratulations for the newly-wed! I will escort you to the exit.",
      to: "恭喜這對新人!我會護送你們到出口。",
    },
    {
      from: "The Bride and Groom must receive the blessings of High Priest John to be wed. When you are ready you can click me to go to the Afterparty.",
      to: "新娘和新郎必須接受約翰主教的祝福才能結為連理。準備好後,你可以點擊我前往慶功宴。",
    },
  ],
};
