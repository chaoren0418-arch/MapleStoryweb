/**
 * 希娜 (NPC 2101) ambient floating-bubble speech — 繁體中文.
 *
 * Positional override of the extracted English manifest speech for NPC 2101 as
 * placed on 楓葉島 map 000000002 (life.template "npc:0002101"): the server still
 * drives the bubble by {actionIndex, lineIndex}; the client substitutes the
 * authored text at the matching index (client/src/npc/npc-world-presentation.js).
 *
 * Text is copied verbatim from Taiwan v113 String.wz Npc.img/2101 (keys
 * n0/n1/n2 for the idle lines; s0/s1/s2, b0, c0 for the per-action lines),
 * which the GMS v83 Npc.wz 0002101.img info/speak + <action>/speak references
 * resolve to. The action order (smile0, smile1, bewildered, cry) matches the
 * extracted manifest. See docs/i18n-npc-dialogue.md.
 */
export default {
  target: { source: "original", kind: "npc", id: 2101 },
  lines: [
    { text: "今天的天氣真不錯～" }, // n0
    { text: "按左邊的 Alt鍵，就可以跳躍。" }, // n1
    { text: "用方向鍵可以移動角色。" }, // n2
  ],
  actions: [
    { lines: [{ text: "噗嗤～！" }] }, // smile0 → s0
    {
      lines: [{ text: "嘿嘿．．．" }, { text: "你的旅遊怎麼樣？肯定不錯吧？" }],
    }, // smile1 → s1, s2
    { lines: [{ text: "哎呀~ 你好像還不太熟悉耶." }] }, // bewildered → b0
    { lines: [{ text: "哎呀...我的皮膚怎麼辦？" }] }, // cry → c0
  ],
};
