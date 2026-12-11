/**
 * Development-only tool: compile the authored zh-TW NPC-dialogue overlays
 * (content/overlays/dialogue/zh-tw) and activate them as the shared-world
 * release in the local PostgreSQL database.
 *
 * It drives the same authoring pipeline the Studio dashboard and the
 * /api/v1/custom-content routes use — save → publish → world/activate — but
 * directly against the configured database so a developer can localize NPC
 * dialogue without clicking through the UI. The dev server reads the active
 * release at startup (loadWorldContent), so after running this tool, restart
 * `server:dev` to see the overlay in game.
 *
 * Each run saves the overlays under a fresh project namespace, so the tool is
 * safely repeatable. Activation replaces the entire world selection; it does
 * not merge with other custom content. The world must be idle when the release
 * is written, so run this while no character is online (typically with the dev
 * server stopped), then restart it.
 *
 * Usage:
 *   bun server/tools/activate-dialogue-overlay.js
 *   bun server/tools/activate-dialogue-overlay.js --deactivate   # clear overlay
 */
import { loadEnvironment } from "../../shared/environment.js";
import { serverConfig } from "../src/config.js";
import { loadContent } from "../src/content.js";
import { openDatabase } from "../src/database.js";
import { createContentService } from "../src/content-authoring.js";
import { loadWorldContent, WorldActivation } from "../src/world-content.js";
import { OnlineWorld } from "../src/world.js";
import { logPrefix } from "../../shared/development-log.js";
import {
  DIALOGUE_OVERLAYS,
  PROJECT_ID,
} from "../../content/overlays/dialogue/zh-tw/index.js";
import { NPC_SPEECH_OVERLAYS } from "../../content/overlays/npc-speech/zh-tw/index.js";
import { NPC_SCRIPT_TEXT_OVERLAYS } from "../../content/overlays/npc-script-text/zh-tw/index.js";

/**
 * One world release seats every zh-TW overlay kind together: activation
 * replaces the whole selection, so dialogue, ambient speech and script-text
 * must publish under the same project and release in a single pass.
 */
const OVERLAYS = [
  ...DIALOGUE_OVERLAYS.map((row) => ({ ...row, kind: "dialogue" })),
  ...NPC_SPEECH_OVERLAYS.map((row) => ({ ...row, kind: "npc-speech" })),
  ...NPC_SCRIPT_TEXT_OVERLAYS.map((row) => ({
    ...row,
    kind: "npc-script-text",
  })),
];

const OWNER = "zh-tw-dialogue-overlay";

function say(...parts) {
  console.log(logPrefix("overlay"), ...parts);
}

async function saveAndPublish(service, buildId, projectId, row) {
  await service.save(OWNER, {
    projectId,
    id: row.id,
    kind: row.kind,
    name: row.name,
    baseAssetBuildId: buildId,
    expectedRevision: 0,
    operationId: crypto.randomUUID(),
    definition: row.definition,
  });
  await service.publish(OWNER, { projectId, id: row.id, revision: 1 });
  return { id: row.id, revision: 1 };
}

/** Publish every overlay under one fresh project and return its release refs. */
async function publishOverlays(service, original) {
  const projectId = `${PROJECT_ID}-${Date.now().toString(36)}`;
  say(
    `Saving and publishing ${OVERLAYS.length} overlay(s) under project "${projectId}" on build ${original.assetBuildId}.`,
  );
  const refs = [];
  for (const row of OVERLAYS) {
    refs.push(
      await saveAndPublish(service, original.assetBuildId, projectId, row),
    );
    say(
      `  published ${row.id} (${row.kind}:${row.definition.target.id}) — ${row.name}`,
    );
  }
  return { projectId, refs };
}

async function run(activation, { projectId, refs, expectedGeneration }) {
  return activation.activate(
    OWNER,
    { projectId, refs, expectedGeneration, operationId: crypto.randomUUID() },
    () => {},
  );
}

export async function main() {
  const environment = loadEnvironment("server");
  if (
    environment.OPENMS_MODE === "production" ||
    process.env.NODE_ENV === "production"
  ) {
    throw new Error("This authoring tool must not run against production");
  }
  const deactivate = process.argv.includes("--deactivate");
  const config = serverConfig({ ...environment, OPENMS_MODE: "development" });
  const original = await loadContent({ root: config.contentRoot });
  const database = await openDatabase({
    url: config.databaseUrl,
    items: original.items,
  });
  try {
    const service = createContentService(database, original);
    await service.initialize(original.catalog);
    const content = await loadWorldContent(database, original);
    const world = new OnlineWorld({ content, database, publish() {} });
    const activation = new WorldActivation({ database, content, service });
    activation.bind(world, { joining: new Set() });

    const expectedGeneration = content.release?.generation ?? 0;
    if (deactivate) {
      say("Clearing the shared-world release (empty selection).");
      const status = await run(activation, {
        projectId: PROJECT_ID,
        refs: [],
        expectedGeneration,
      });
      say(`Deactivated. World release generation is now ${status.generation}.`);
    } else {
      const { projectId, refs } = await publishOverlays(service, original);
      const status = await run(activation, {
        projectId,
        refs,
        expectedGeneration,
      });
      say(
        `Activated world release generation ${status.generation} with ${status.selection.length} selection(s).`,
      );
      say("Done. Restart `server:dev` for the dev server to load the overlay.");
    }
    await world.close();
  } finally {
    await database.close();
  }
}

if (import.meta.main) await main();
