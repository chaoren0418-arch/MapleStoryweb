import { expect, test } from "bun:test";
import { loadContent } from "../src/content.js";
import { createProfile } from "../../client/src/profile/profile-validation.js";
import { executeNpc } from "../src/interaction-npc.js";
import {
  resolveNpcRoute,
  npcReferences,
} from "../src/interaction-npc-content.js";
import { getInteractionContent } from "../src/interaction-common.js";

const content = await loadContent();

// Mo (新葉城): a shop NPC. His compiled script opens a shop when quest 8224 is
// complete and otherwise speaks a single gruff line. The proof localizes that
// line via the npc-script-text seam and shows the script — and its shop route —
// is untouched.
const NPC_ID = 9201099;
const GREETING = "Hm, at who do you think you are looking at?";
const ZH = "哼,你以為你在看誰啊?";
const OVERRIDE = { [NPC_ID]: { strings: [{ from: GREETING, to: ZH }] } };

/** The loaded content keeps its prototype methods; only the overlay index differs. */
function contentView(npcScriptText) {
  const view = Object.create(Object.getPrototypeOf(content));
  Object.assign(view, content);
  view.catalog = { ...content.catalog, npcScriptText };
  return view;
}

function fixture(npcScriptText = {}) {
  const events = [];
  const field = { epoch: crypto.randomUUID(), characters: new Map() };
  const actor = {
    id: crypto.randomUUID(),
    accountId: crypto.randomUUID(),
    session: { expiresAt: Date.now() + 60000 },
    state: "active",
    field,
    profile: createProfile({ mapId: "001010000", x: 0, y: 0, facing: 1 }),
    revision: 1,
  };
  field.characters.set(actor.id, actor);
  const npc = { id: "npc:mo", templateId: NPC_ID };
  const world = {
    content: contentView(npcScriptText),
    actors: new Map([[actor.id, actor]]),
    npc: () => npc,
    publish: (recipient, message) =>
      events.push({ recipient: recipient.id, ...message }),
  };
  return { actor, world, events };
}

function open(probe) {
  return executeNpc(
    probe.actor,
    {
      expectedRevision: probe.actor.revision,
      action: { kind: "npc.open", npcId: "npc:mo" },
    },
    probe.world,
  );
}

function dialogue(probe) {
  return probe.events.map((e) => e.event).at(-1);
}

function dialogueText(probe) {
  const event = dialogue(probe);
  return getInteractionContent(probe.world, probe.actor, event.contentId).text;
}

async function routeFor(probe) {
  const references = await npcReferences(probe.world);
  return resolveNpcRoute(
    references,
    { templateId: NPC_ID },
    probe.world.content.catalog,
  );
}

test("the numeric script renders its English line without an overlay", async () => {
  const probe = fixture();
  expect((await open(probe)).status).toBe("committed");
  expect(dialogue(probe).kind).toBe("dialogue");
  expect(dialogueText(probe)).toBe(GREETING);
});

test("a script-text overlay localizes the displayed line", async () => {
  const probe = fixture(OVERRIDE);
  expect((await open(probe)).status).toBe("committed");
  expect(dialogueText(probe)).toBe(ZH);
});

test("the swap is display-only: the script's canonical view text stays English", async () => {
  const probe = fixture(OVERRIDE);
  await open(probe);
  // lease.view is the value the commit-replay comparison uses; it must not move.
  expect(probe.actor.conversation.view.text).toBe(GREETING);
  // The client only ever sees the localized text (via the stored content id).
  expect(dialogueText(probe)).toBe(ZH);
});

test("everything the client receives except the text is identical with and without the overlay", async () => {
  const plain = fixture();
  const localized = fixture(OVERRIDE);
  await open(plain);
  await open(localized);
  // contentId (hash of the text) and conversationId (a per-actor UUID) differ by
  // construction; the text differs by design. Everything else — kind, speaker,
  // choices, input, bounds, step, npcTemplateId — must be byte-identical.
  const strip = (event) => {
    const rest = { ...event };
    delete rest.contentId;
    delete rest.conversationId;
    delete rest.text;
    return rest;
  };
  expect(strip(dialogue(localized))).toEqual(strip(dialogue(plain)));
  expect(dialogue(plain).text).toBe(GREETING);
  expect(dialogue(localized).text).toBe(ZH);
});

test("an overlay never shadows the numeric route, so the shop path is intact", async () => {
  // The override lives in catalog.npcScriptText, never catalog.dialogues, so
  // routing precedence (…→authored-dialogue→numeric-script→shop) is unchanged:
  // when quest 8224 is complete the compiled openShopNPC branch still runs.
  const plain = await routeFor(fixture());
  const localized = await routeFor(fixture(OVERRIDE));
  expect(localized).toEqual(plain);
  expect(localized?.precedence).not.toBe("authored-dialogue");
});

test("a non-matching overlay is inert: unknown text passes through unchanged", async () => {
  const probe = fixture({
    [NPC_ID]: { strings: [{ from: "some other line", to: "不會用到" }] },
  });
  await open(probe);
  expect(dialogueText(probe)).toBe(GREETING);
});
