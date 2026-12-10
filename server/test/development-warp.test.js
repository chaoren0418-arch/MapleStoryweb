import { expect, test } from "bun:test";
import { developActor, developmentAction } from "../src/field-development.js";
import { loadContent } from "../src/content.js";
import { createProfile } from "../../client/src/profile/profile-validation.js";

const content = await loadContent();

// 維多利亞港 / Lith Harbor — a confirmed live catalog map, as the authored-warp
// pilot destination also uses.
const WARP_MAP = 104000000;
// 999999998 is the dev "map" switch upper bound and is absent from the catalog.
const ABSENT_MAP = 999999998;

function fixture() {
  const receipts = new Map();
  const warps = [];
  const field = { epoch: "field", characters: new Map() };
  const actor = {
    id: "developer",
    role: "developer",
    state: "active",
    field,
    revision: 0,
    developmentReceipts: new Map(),
    connection: { data: { epoch: "connection", ready: true } },
    simulation: { x: 200, y: 100, facing: 1 },
    profile: createProfile({ mapId: "000050000", x: 200, y: 100, facing: 1 }),
  };
  field.characters.set(actor.id, actor);
  const world = {
    content,
    development: true,
    participants: { busy: () => false, signalIdle() {} },
    database: {
      receipt: async (_, operation) => receipts.get(operation.operationId),
    },
    transition(traveller, destination, operation) {
      const receipt = { status: "committed", code: "OK", domainRevision: 1 };
      warps.push({ traveller, destination, operation });
      return receipt;
    },
  };
  return { world, actor, warps };
}

function warp(probe, action, operationId = crypto.randomUUID()) {
  return developActor(probe.world, probe.actor, {
    action,
    operationId,
    connectionEpoch: "connection",
  });
}

test("a developer warp to a catalog map commits the byte-identical cm.warp destination", async () => {
  expect(Object.hasOwn(content.catalog.maps, String(WARP_MAP))).toBe(true);
  const probe = fixture();
  const receipt = await warp(probe, {
    kind: "warp",
    mapId: WARP_MAP,
    portal: 0,
  });
  expect(receipt.status).toBe("committed");
  expect(probe.warps).toHaveLength(1);
  expect(probe.warps[0].traveller).toBe(probe.actor);
  // Identical to the authored-dialogue warp lowering (applyAuthoredWarp).
  expect(probe.warps[0].destination).toEqual({
    kind: "warp",
    mapId: WARP_MAP,
    portal: 0,
  });
});

test("an authored portal name is carried through to the field-transition authority", async () => {
  const probe = fixture();
  await warp(probe, { kind: "warp", mapId: WARP_MAP, portal: "west00" });
  expect(probe.warps[0].destination).toEqual({
    kind: "warp",
    mapId: WARP_MAP,
    portal: "west00",
  });
});

test("a developer warp without a portal travels to a random spawn", async () => {
  const probe = fixture();
  await warp(probe, { kind: "warp", mapId: WARP_MAP });
  expect(probe.warps[0].destination).toEqual({
    kind: "warp",
    mapId: WARP_MAP,
    randomSpawn: true,
  });
});

test("a short map id is zero-padded before the live-catalog membership check", async () => {
  // Prove padStart(9) matching: a real catalog key with leading zeros resolves
  // from its bare numeric id the console passes.
  const paddedKey = Object.keys(content.catalog.maps).find((key) =>
    key.startsWith("0"),
  );
  expect(paddedKey).toBeDefined();
  const bareId = Number(paddedKey);
  const probe = fixture();
  await warp(probe, { kind: "warp", mapId: bareId, portal: 0 });
  expect(probe.warps[0].destination.mapId).toBe(bareId);
});

test("a map id absent from the live catalog is refused and never reaches the authority", async () => {
  expect(Object.hasOwn(content.catalog.maps, String(ABSENT_MAP))).toBe(false);
  const probe = fixture();
  await expect(
    warp(probe, { kind: "warp", mapId: ABSENT_MAP }),
  ).rejects.toMatchObject({ code: "NOT_FOUND" });
  expect(probe.warps).toHaveLength(0);
});

test("an ordinary player cannot warp", async () => {
  const probe = fixture();
  probe.actor.role = "player";
  await expect(
    warp(probe, { kind: "warp", mapId: WARP_MAP }),
  ).rejects.toMatchObject({ code: "NOT_ALLOWED" });
  expect(probe.warps).toHaveLength(0);
});

test("the warp request schema admits only a bounded map id and portal selector", () => {
  expect(developmentAction({ kind: "warp", mapId: WARP_MAP })).toEqual({
    kind: "warp",
    mapId: WARP_MAP,
  });
  expect(developmentAction({ kind: "warp", mapId: 0, portal: 0 })).toEqual({
    kind: "warp",
    mapId: 0,
    portal: 0,
  });
  expect(
    developmentAction({ kind: "warp", mapId: 1, portal: "sp" }),
  ).toMatchObject({ portal: "sp" });

  const refusals = [
    { kind: "warp" }, // mapId missing
    { kind: "warp", mapId: WARP_MAP, extra: 1 }, // unknown key
    { kind: "warp", mapId: -1 }, // below range
    { kind: "warp", mapId: 1000000000 }, // above range
    { kind: "warp", mapId: 1.5 }, // non-integer
    { kind: "warp", mapId: WARP_MAP, portal: -1 }, // portal below range
    { kind: "warp", mapId: WARP_MAP, portal: 2147483648 }, // portal above range
    { kind: "warp", mapId: WARP_MAP, portal: "" }, // empty name
    { kind: "warp", mapId: WARP_MAP, portal: "x".repeat(129) }, // over-long name
    { kind: "warp", mapId: WARP_MAP, portal: true }, // wrong type
  ];
  for (const action of refusals) {
    expect(() => developmentAction(action)).toThrow();
  }
});
