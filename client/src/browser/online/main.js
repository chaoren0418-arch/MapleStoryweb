import { startGameTab } from "../game-tab.js";
import { initializeProjectBar } from "../project-bar.js";
import { ensureCjkFont } from "../../rendering/cjk-font.js";

initializeProjectBar();
startGameTab(async () => {
  // Load the bundled CJK face before the scene mounts so engine text has glyphs.
  await ensureCjkFont();
  return import("../../online/main.js");
});
