/**
 * 繁體中文 (zh-TW) script-text overlay for NPC 9201099 — Mo (新葉城/New Leaf City),
 * a shop NPC. SHOP PROOF for the script-text localization mechanism.
 *
 * Mo's compiled script opens his shop when quest 8224 is complete and otherwise
 * speaks a single gruff line. This overlay localizes ONLY that line; it does not
 * replace the script, so the shop (openShopNPC) and the quest-state branch run
 * exactly as before — the non-destructive alternative to the authored-dialogue
 * overlay, which would replace the script and drop the shop.
 *
 * SELF-TRANSLATED (自譯) — new policy 2026-12-12. Scripted NPC, no Taiwan source
 * (TWMSv113 script English; no v113 d0). `from` is the exact GMS v83 literal
 * (infra/gameplay-definitions/npc/9201099.js) the VM renders; `to` is the 台版-tone
 * localization, matched exactly at display time.
 */
export default {
  target: { source: "original", kind: "npc", id: 9201099 },
  strings: [
    {
      from: "Hm, at who do you think you are looking at?",
      to: "哼,你以為你在看誰啊?",
    },
  ],
};
