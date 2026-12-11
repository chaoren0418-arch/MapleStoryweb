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
 * Repeatability without accumulation: custom_content is append-only and
 * immutable (infra/sql/005-content.sql forbids UPDATE/DELETE of revisions), and
 * only the first revision of each identity counts toward contentPerOwner
 * (allocateIdentity). This tool therefore publishes under a *stable* project and
 * appends the next revision of each overlay on every run, so the owner's
 * revision=1 count stays fixed at the overlay count — it never grows with the
 * number of runs, and no deletion is needed. Activation replaces the entire
 * world selection; it does not merge with other custom content. The world must
 * be idle when the release is written, so run this while no character is online
 * (typically with the dev server stopped), then restart it.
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
 * must publish under the same project and release in a single pass. Every
 * overlay id is globally unique across kinds, so they coexist under one project.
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

/** Latest revision of each overlay identity under the stable project (0 if new). */
async function latestRevisions(store, projectId) {
  const map = new Map();
  for (let offset = 0; ; offset += 100) {
    const page = await store.list(OWNER, { projectId, offset, limit: 100 });
    for (const row of page) map.set(row.id, row.revision);
    if (page.length < 100) break;
  }
  return map;
}

/** Append and publish the next revision of one overlay; returns its release ref. */
async function saveAndPublish(service, context, row) {
  const { buildId, projectId, prior } = context;
  const expectedRevision = prior.get(row.id) ?? 0;
  const revision = expectedRevision + 1;
  await service.save(OWNER, {
    projectId,
    id: row.id,
    kind: row.kind,
    name: row.name,
    baseAssetBuildId: buildId,
    expectedRevision,
    operationId: crypto.randomUUID(),
    definition: row.definition,
  });
  await service.publish(OWNER, { projectId, id: row.id, revision });
  return { id: row.id, revision };
}

/** Publish every overlay under the stable project and return its release refs. */
async function publishOverlays(service, original) {
  const projectId = PROJECT_ID;
  const context = {
    buildId: original.assetBuildId,
    projectId,
    prior: await latestRevisions(service.store, projectId),
  };
  say(
    `Saving and publishing ${OVERLAYS.length} overlay(s) under stable project "${projectId}" on build ${original.assetBuildId}.`,
  );
  const refs = [];
  for (const row of OVERLAYS) {
    const ref = await saveAndPublish(service, context, row);
    refs.push(ref);
    say(
      `  published ${row.id} rev ${ref.revision} (${row.kind}:${row.definition.target.id}) — ${row.name}`,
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

/** Empty selection flips the head; the superseded revisions stay (append-only). */
async function deactivateRelease(activation, expectedGeneration) {
  say("Clearing the shared-world release (empty selection).");
  const status = await run(activation, {
    projectId: PROJECT_ID,
    refs: [],
    expectedGeneration,
  });
  say(`Deactivated. World release generation is now ${status.generation}.`);
}

/**
 * Re-activation is idempotent and non-accumulating: each overlay is appended as
 * the next revision of a stable identity, so no new revision=1 row is created on
 * a re-run and the owner's identity count (the contentPerOwner budget) stays
 * fixed. The runtime serves the release snapshot, never these rows.
 */
async function activateRelease(
  activation,
  service,
  original,
  expectedGeneration,
) {
  const { projectId, refs } = await publishOverlays(service, original);
  const status = await run(activation, { projectId, refs, expectedGeneration });
  say(
    `Activated world release generation ${status.generation} with ${status.selection.length} selection(s).`,
  );
  say("Done. Restart `server:dev` for the dev server to load the overlay.");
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
      await deactivateRelease(activation, expectedGeneration);
    } else {
      await activateRelease(activation, service, original, expectedGeneration);
    }
    await world.close();
  } finally {
    await database.close();
  }
}

if (import.meta.main) await main();
