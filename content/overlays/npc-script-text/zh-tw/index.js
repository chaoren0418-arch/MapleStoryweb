/**
 * zh-TW script-text overlay catalogue.
 *
 * Each record localizes the display strings a compiled numeric NPC script
 * produces, without replacing the script (server/src/interaction-npc.js
 * localizeScriptText). Consumed by server/tools/activate-dialogue-overlay.js
 * under kind "npc-script-text"; the definition's `target.id` selects the NPC
 * whose rendered dialogue text is overlaid. Add a new NPC by dropping a
 * `npc-<id>.js` module beside this file and appending it here.
 *
 * Unlike the authored-dialogue overlay (which replaces the whole script and so
 * carries no effect but warp), this seam keeps every gameplay effect — shop,
 * quest, job, grant, storage — because the original script still runs.
 */
import npc9201099 from "./npc-9201099.js";

export const PROJECT_ID = "zh-tw-npc-script-text";

// batch — 2026-12-12 訓練中心/船夫 batch 1
import npc2100 from "./npc-2100.js";
import npc22000 from "./npc-22000.js";
import npc9101001 from "./npc-9101001.js";

export const NPC_SCRIPT_TEXT_OVERLAYS = [
  // scripted shop NPC self-translation proof (無台版源,自譯) 2026-12-12
  {
    id: "npc-script-text-9201099",
    name: "Mo(新葉城商店)",
    definition: npc9201099,
  }, // batch — 2026-12-12 訓練中心/船夫 batch 1
  { id: "npc-script-text-2100", name: "Se(新手訓練中心)", definition: npc2100 },
  {
    id: "npc-script-text-22000",
    name: "夏克斯(前往維多利亞島的船夫)",
    definition: npc22000,
  },
  {
    id: "npc-script-text-9101001",
    name: "Pete(訓練場)",
    definition: npc9101001,
  },
];
