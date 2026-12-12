/**
 * 繁體中文 (zh-TW) npc-script-text overlay for NPC 9102100 — 草叢隱藏道具(寵物任務).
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
  target: { source: "original", kind: "npc", id: 9102100 },
  strings: [
    {
      from: "#b(I didn't touch this hidden item covered in grass)",
      to: "#b(我沒有去碰這個藏在草叢裡的隱藏道具)",
    },
    {
      from: "#b(What's this... eww... a pet's poop was in there!)",
      to: "#b(這是什麼……噁……裡面居然有寵物的便便!)",
    },
    {
      from: "#b(I can see something covered in grass. Should I pull it out?)",
      to: "#b(我看到草叢裡藏著什麼東西。要把它拉出來嗎?)",
    },
    { from: "#b(I couldn't find anything.)", to: "#b(我什麼也沒找到。)" },
    {
      from: "I found the item that Pet Trainer Bartos hid... this note.",
      to: "我找到了寵物訓練師巴托斯藏起來的東西……這張字條。",
    },
  ],
};
