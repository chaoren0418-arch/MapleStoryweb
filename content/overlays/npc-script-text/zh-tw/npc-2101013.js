/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 2101013 — 海外直達飛行船 (往維多利亞島).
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
  target: { source: "original", kind: "npc", id: 2101013 },
  strings: [
    {
      from: "Aye...are you scared of speed or heights? You can't trust my flying skills? Trust me, I've worked out all the kinks!",
      to: "唉……你是怕速度還是怕高?不相信我的飛行技術?相信我,所有的毛病我都搞定了!",
    },
    {
      from: "I don't know how you found out about this, but you came to the right place! For those that wandered around Nihal Desert and are getting homesick, I am offering a flight straight to Victorial Island, non-stop! Don't worry about the flying ship--it's only fallen once or twice! Don't you feel claustrophobic being in a long flight on that small ship?",
      to: "我不知道你是怎麼打聽到的,不過你找對地方了!對於那些在納希沙漠遊蕩、開始想家的人,我提供一班直達維多利亞島、中途不停的航班!別擔心這艘飛行船——它也才墜落過一兩次而已!搭那種小船飛那麼久,你不覺得很悶嗎?",
    },
    {
      from: "Please remember two things. One, this line is actually for overseas shipping, so #rI cannot gurantee exactly which town you'll land#k. Two, since I am putting you in this special flight, it'll be a bit expensive. The service charge is #e#b10,000 mesos#n#k. There's a flight thats about to take off. Are you interested in this direct flight?",
      to: "請記住兩件事。第一,這條航線其實是跑海外貨運的,所以#r我無法保證你究竟會在哪座城鎮降落#k。第二,既然我讓你搭這班特別航班,價格會稍微貴一點。服務費是#e#b10,000 楓幣#n#k。有一班飛行船快要起飛了。你對這班直達航班有興趣嗎?",
    },
    { from: "Okay, ready to takeoff~", to: "好,準備起飛~" },
    {
      from: "Hey, are you short on cash? I told you you'll need #b10,000#k mesos to get on this.",
      to: "嘿,你是不是錢不夠?我告訴過你,要搭這班需要#b10,000#k楓幣。",
    },
  ],
};
