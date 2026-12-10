import { expect, test } from "bun:test";
import { loadContent } from "../src/content.js";
import { createProfile } from "../../client/src/profile/profile-validation.js";
import { executeNpc } from "../src/interaction-npc.js";
import { resolveNpcRoute } from "../src/interaction-npc-content.js";
import { getInteractionContent } from "../src/interaction-common.js";
import { questChoices } from "../../client/src/quests/quest-dialogue.js";

const content = await loadContent();
// Original Rina: no compiled numeric script and no SQL shop fallback.
const NPC_ID = 1010100;
const ROUTING = {
  routing: {
    nameOverride: {
      operator: "ends-with",
      value: "Maple TV",
      script: "mapleTV",
    },
  },
  namedScripts: { mapleTV: { precedence: "maple-tv-name" } },
};

const PROGRAM = {
  start: 0,
  nodes: [
    {
      id: 0,
      text: "Need anything?",
      options: [
        { label: "Tell me more", next: 1 },
        { label: "Goodbye", next: null },
      ],
    },
    {
      id: 1,
      text: "It is a small island.",
      options: [{ label: "Back", next: 0 }],
    },
  ],
};

/** The loaded content keeps its prototype methods; only the overlay index differs. */
function contentView(dialogues) {
  const view = Object.create(Object.getPrototypeOf(content));
  Object.assign(view, content);
  view.catalog = { ...content.catalog, dialogues };
  return view;
}

function fixture(dialogues = { [NPC_ID]: PROGRAM }, npcId = NPC_ID) {
  const events = [];
  const warps = [];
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
  const npc = { id: "npc:authored", templateId: npcId };
  const world = {
    content: contentView(dialogues),
    actors: new Map([[actor.id, actor]]),
    npc: () => npc,
    publish: (recipient, message) =>
      events.push({ recipient: recipient.id, ...message }),
    // Stand-in for the real field-transition authority; records what the
    // authored warp hands it. A real transition closes the conversation.
    transition(traveller, destination, operation) {
      const outcome = operation.mutate
        ? operation.mutate(traveller.profile)
        : {};
      warps.push({ traveller, destination, operation });
      return {
        status: "committed",
        code: "OK",
        domainRevision: outcome.domainRevision ?? operation.domainRevision,
      };
    },
  };
  return { actor, world, events, warps };
}

function open(probe) {
  return executeNpc(
    probe.actor,
    {
      expectedRevision: probe.actor.revision,
      action: { kind: "npc.open", npcId: "npc:authored" },
    },
    probe.world,
  );
}

function answer(probe, value, step = probe.actor.conversation.step) {
  return executeNpc(
    probe.actor,
    {
      expectedRevision: step,
      action: {
        kind: "npc.answer",
        conversationId: probe.actor.conversation.id,
        step,
        answer: value,
      },
    },
    probe.world,
  );
}

function latest(probe) {
  return probe.events.at(-1).event;
}

/** The published content hash is the only path a client has to authored prose. */
function nodeText(probe) {
  const event = latest(probe);
  return getInteractionContent(probe.world, probe.actor, event.contentId).text;
}

function routeFor(dialogue, reference = null) {
  return resolveNpcRoute(
    {
      routes: reference ? new Map([[NPC_ID, reference]]) : new Map(),
      data: ROUTING,
      shops: new Map(),
    },
    { templateId: NPC_ID },
    {
      dialogues: dialogue,
      // The live catalog's admitted maps gate every authored warp target.
      maps: content.catalog.maps,
      quests: { strings: { npc: { [NPC_ID]: "Rina" } } },
    },
  );
}

function codeFor(run) {
  try {
    run();
    return null;
  } catch (error) {
    return error.code ?? error.message;
  }
}

test("an authored dialogue opens at its start node with bounded choice rows", async () => {
  const probe = fixture();
  expect((await open(probe)).status).toBe("committed");
  expect(probe.actor.conversation.authored).toMatchObject({ start: 0 });
  expect(latest(probe)).toMatchObject({
    kind: "dialogue",
    step: 1,
    npcTemplateId: NPC_ID,
    native: {
      kind: "choice",
      speaker: 0,
      prev: false,
      next: false,
      defaultValue: null,
    },
    choices: [0, 1],
    input: "choice",
    minimum: null,
    maximum: null,
  });
  expect(nodeText(probe)).toBe(
    "Need anything?\r\n#L0# Tell me more#l\r\n#L1# Goodbye#l",
  );
  // The original client parser must recover exactly the published option set.
  expect(questChoices(nodeText(probe))).toEqual(latest(probe).choices);
});

test("authored choices walk the graph, revisit a node, and a null next closes it", async () => {
  const probe = fixture();
  await open(probe);
  const before = structuredClone(probe.actor.profile);
  const conversationId = probe.actor.conversation.id;
  expect((await answer(probe, { kind: "choice", choiceId: 0 })).status).toBe(
    "committed",
  );
  expect(latest(probe).step).toBe(2);
  expect(nodeText(probe)).toBe("It is a small island.\r\n#L0# Back#l");
  expect((await answer(probe, { kind: "choice", choiceId: 0 })).status).toBe(
    "committed",
  );
  expect(nodeText(probe)).toBe(
    "Need anything?\r\n#L0# Tell me more#l\r\n#L1# Goodbye#l",
  );
  expect((await answer(probe, { kind: "choice", choiceId: 1 })).status).toBe(
    "committed",
  );
  expect(probe.actor.conversation).toBeNull();
  expect(latest(probe)).toEqual({
    kind: "dialogue.closed",
    conversationId,
  });
  expect(probe.actor.profile).toEqual(before);
});

test("a final plain node ends the conversation on next", async () => {
  const probe = fixture({
    [NPC_ID]: {
      start: 0,
      nodes: [{ id: 0, text: "Come back later.", options: [] }],
    },
  });
  await open(probe);
  expect(latest(probe)).toMatchObject({
    native: { kind: "say", next: false },
    choices: [],
    input: "next",
  });
  expect(nodeText(probe)).toBe("Come back later.");
  await expect(
    answer(probe, { kind: "choice", choiceId: 0 }),
  ).rejects.toMatchObject({ code: "NOT_ALLOWED" });
  expect((await answer(probe, { kind: "next" })).status).toBe("committed");
  expect(probe.actor.conversation).toBeNull();
});

test("an NPC with quest offers hands its menu talk option to the authored dialogue", async () => {
  const probe = fixture({ 20100: PROGRAM }, 20100);
  expect((await open(probe)).status).toBe("committed");
  expect(probe.actor.conversation.menu.length).toBeGreaterThan(0);
  expect(latest(probe).choices).toContain(0);
  expect((await answer(probe, { kind: "choice", choiceId: 0 })).status).toBe(
    "committed",
  );
  expect(probe.actor.conversation.menu).toBeNull();
  expect(probe.actor.conversation.authored).toMatchObject({ start: 0 });
  expect(latest(probe)).toMatchObject({
    step: 2,
    native: { kind: "choice" },
    choices: [0, 1],
  });
});

test("a choice outside the published option set is refused and cancel closes", async () => {
  const probe = fixture();
  await open(probe);
  for (const choiceId of [2, -1, "0", undefined]) {
    await expect(
      answer(probe, { kind: "choice", choiceId }),
    ).rejects.toMatchObject({ code: "NOT_ALLOWED" });
  }
  await expect(answer(probe, { kind: "next" })).rejects.toMatchObject({
    code: "INVALID_MESSAGE",
  });
  expect(probe.actor.conversation.authored).toMatchObject({ start: 0 });
  expect((await answer(probe, { kind: "cancel" })).status).toBe("committed");
  expect(probe.actor.conversation).toBeNull();
});

test("policy routes and the Maple TV name override outrank an authored dialogue", () => {
  const dialogue = { [NPC_ID]: PROGRAM };
  expect(
    routeFor(dialogue, { status: "blocked", precedence: "duey" }),
  ).toMatchObject({ precedence: "duey" });
  expect(
    routeFor(dialogue, { status: "blocked", precedence: "gachapon" }),
  ).toMatchObject({ precedence: "gachapon" });
  expect(
    resolveNpcRoute(
      { routes: new Map(), data: ROUTING, shops: new Map() },
      { templateId: NPC_ID },
      {
        dialogues: dialogue,
        quests: { strings: { npc: { [NPC_ID]: "Rina Maple TV" } } },
      },
    ),
  ).toEqual({ precedence: "maple-tv-name" });
});

test("authored dialogue outranks the compiled script and its absence keeps the script", () => {
  const script = { status: "supported", precedence: "numeric-script" };
  expect(routeFor({ [NPC_ID]: PROGRAM }, script)).toMatchObject({
    status: "supported",
    precedence: "authored-dialogue",
    dialogue: { start: 0 },
  });
  expect(routeFor({}, script)).toMatchObject({ precedence: "numeric-script" });
  expect(routeFor(undefined, script)).toMatchObject({
    precedence: "numeric-script",
  });
  expect(routeFor(undefined)).toBeNull();
});

test("an untrusted authored graph is refused whole as CONTENT_MISMATCH", () => {
  const node = (id, extra = {}) => ({
    id,
    text: "Line",
    options: [],
    ...extra,
  });
  const cases = [
    ["duplicate node ids", { start: 0, nodes: [node(0), node(0)] }],
    ["out-of-range node id", { start: 0, nodes: [node(5)] }],
    ["missing text", { start: 0, nodes: [{ id: 0, options: [] }] }],
    ["empty text", { start: 0, nodes: [node(0, { text: "" })] }],
    ["link markup", { start: 0, nodes: [node(0, { text: "#L0#Line#l" })] }],
    [
      "dependency markup",
      { start: 0, nodes: [node(0, { text: "#t4000019#" })] },
    ],
    [
      "text over 512",
      { start: 0, nodes: [node(0, { text: "x".repeat(513) })] },
    ],
    ["invalid start", { start: 4, nodes: [node(0)] }],
    ["missing nodes", { start: 0 }],
    [
      "sixty-five nodes",
      { start: 0, nodes: Array.from({ length: 65 }, (_, id) => node(id)) },
    ],
    [
      "twenty-five options",
      {
        start: 0,
        nodes: [
          node(0, {
            options: Array.from({ length: 25 }, () => ({
              label: "ok",
              next: 0,
            })),
          }),
        ],
      },
    ],
    [
      "option link markup",
      {
        start: 0,
        nodes: [node(0, { options: [{ label: "#L1#Why#l", next: 0 }] })],
      },
    ],
    [
      "label over 64",
      {
        start: 0,
        nodes: [node(0, { options: [{ label: "y".repeat(65), next: 0 }] })],
      },
    ],
    [
      "dangling next",
      {
        start: 0,
        nodes: [node(0, { options: [{ label: "Why", next: 9 }] })],
      },
    ],
    [
      "missing next",
      {
        start: 0,
        nodes: [node(0, { options: [{ label: "Why" }] })],
      },
    ],
  ];
  for (const [label, dialogue] of cases) {
    expect([label, codeFor(() => routeFor({ [NPC_ID]: dialogue }))]).toEqual([
      label,
      "CONTENT_MISMATCH",
    ]);
  }
});

test("a graph at exactly every authored bound is admitted", () => {
  const max = {
    start: 63,
    nodes: Array.from({ length: 64 }, (_, id) => ({
      id,
      text: "x".repeat(512),
      options: Array.from({ length: 24 }, () => ({
        label: "y".repeat(64),
        next: id,
      })),
    })),
  };
  expect(routeFor({ [NPC_ID]: max })).toMatchObject({
    status: "supported",
    precedence: "authored-dialogue",
    dialogue: { start: 63 },
  });
});

test("formatting markup is admitted while link and dependency markup is refused", () => {
  const formatted = {
    start: 0,
    nodes: [
      {
        id: 0,
        text: "Visit #rPerion#k for #bDances with Balrog#k.",
        options: [{ label: "Become a #bWarrior#k", next: null }],
      },
    ],
  };
  expect(routeFor({ [NPC_ID]: formatted })).toMatchObject({
    precedence: "authored-dialogue",
    dialogue: { start: 0 },
  });
  const codeFor = (dialogue) => {
    try {
      routeFor({ [NPC_ID]: dialogue });
      return null;
    } catch (error) {
      return error.code;
    }
  };
  expect(
    codeFor({
      start: 0,
      nodes: [{ id: 0, text: "Map #m100000000#", options: [] }],
    }),
  ).toBe("CONTENT_MISMATCH");
  expect(
    codeFor({
      start: 0,
      nodes: [
        { id: 0, text: "Hi", options: [{ label: "#L0#go#l", next: null }] },
      ],
    }),
  ).toBe("CONTENT_MISMATCH");
});

// 維多利亞港 / Lith Harbor — the warp pilot's destination (NPC 2007).
const WARP_MAP = 104000000;
const WARP_PROGRAM = {
  start: 0,
  nodes: [
    {
      id: 0,
      text: "Board?",
      options: [
        {
          label: "Go",
          next: null,
          effect: { kind: "warp", mapId: WARP_MAP, portal: 0 },
        },
        { label: "Stay", next: 1 },
      ],
    },
    { id: 1, text: "Safe travels.", options: [] },
  ],
};

test("an authored warp option commits through the field-transition authority", async () => {
  expect(Object.hasOwn(content.catalog.maps, String(WARP_MAP))).toBe(true);
  const probe = fixture({ [NPC_ID]: WARP_PROGRAM });
  await open(probe);
  const receipt = await answer(probe, { kind: "choice", choiceId: 0 });
  expect(receipt.status).toBe("committed");
  expect(probe.warps).toHaveLength(1);
  expect(probe.warps[0].traveller).toBe(probe.actor);
  // The destination is byte-identical to the numeric cm.warp(104000000, 0) path
  // (client/src/npc/npc-script-authority.js warpEffect), never a trusted jump.
  expect(probe.warps[0].destination).toEqual({
    kind: "warp",
    mapId: WARP_MAP,
    portal: 0,
  });
  // Optimistic lock on the current step; the committed revision advances past it.
  expect(probe.warps[0].operation.domainRevision).toBe(1);
  expect(receipt.domainRevision).toBe(2);
});

test("an authored warp without a portal travels to a random spawn", async () => {
  const probe = fixture({
    [NPC_ID]: {
      start: 0,
      nodes: [
        {
          id: 0,
          text: "Away?",
          options: [
            {
              label: "Go",
              next: null,
              effect: { kind: "warp", mapId: WARP_MAP },
            },
          ],
        },
      ],
    },
  });
  await open(probe);
  expect((await answer(probe, { kind: "choice", choiceId: 0 })).status).toBe(
    "committed",
  );
  expect(probe.warps[0].destination).toEqual({
    kind: "warp",
    mapId: WARP_MAP,
    randomSpawn: true,
  });
});

test("a non-warp option in an effect graph still walks the graph", async () => {
  const probe = fixture({ [NPC_ID]: WARP_PROGRAM });
  await open(probe);
  expect((await answer(probe, { kind: "choice", choiceId: 1 })).status).toBe(
    "committed",
  );
  expect(probe.warps).toHaveLength(0);
  expect(nodeText(probe)).toBe("Safe travels.");
});

test("an illegal warp map id is refused at admission", () => {
  const absent = 999999998;
  expect(Object.hasOwn(content.catalog.maps, String(absent))).toBe(false);
  expect(
    codeFor(() =>
      routeFor({
        [NPC_ID]: {
          start: 0,
          nodes: [
            {
              id: 0,
              text: "Board?",
              options: [
                {
                  label: "Go",
                  next: null,
                  effect: { kind: "warp", mapId: absent },
                },
              ],
            },
          ],
        },
      }),
    ),
  ).toBe("CONTENT_MISMATCH");
  // The legal destination is admitted.
  expect(routeFor({ [NPC_ID]: WARP_PROGRAM })).toMatchObject({
    precedence: "authored-dialogue",
  });
});

test("a malformed or non-terminal warp effect is refused at admission", () => {
  const warp = (effect, next = null) => ({
    [NPC_ID]: {
      start: 0,
      nodes: [
        { id: 0, text: "Board?", options: [{ label: "Go", next, effect }] },
        { id: 1, text: "Stay.", options: [] },
      ],
    },
  });
  const cases = [
    ["string effect", warp("warp")],
    ["unknown kind", warp({ kind: "gainMeso", mapId: WARP_MAP })],
    ["missing map id", warp({ kind: "warp" })],
    ["extra key", warp({ kind: "warp", mapId: WARP_MAP, amount: 1 })],
    ["out-of-range map id", warp({ kind: "warp", mapId: 1000000000 })],
    ["negative portal", warp({ kind: "warp", mapId: WARP_MAP, portal: -1 })],
    ["empty portal", warp({ kind: "warp", mapId: WARP_MAP, portal: "" })],
    [
      "non-terminal effect",
      warp({ kind: "warp", mapId: WARP_MAP, portal: 0 }, 1),
    ],
  ];
  for (const [label, dialogue] of cases) {
    expect([label, codeFor(() => routeFor(dialogue))]).toEqual([
      label,
      "CONTENT_MISMATCH",
    ]);
  }
});
