import { expect, test } from "bun:test";
import {
  loadManifest,
  resolveManifest,
} from "../src/rendering/manifest-resolve.js";

const hex = (seed) => seed.repeat(64).slice(0, 64);
const ATLAS_AVATAR = hex("a");
const ATLAS_SCENE = hex("b");
const BUNDLE = hex("c");
const clone = (value) => JSON.parse(JSON.stringify(value));

function atlas(sha, bytes) {
  return {
    url: `/generated/atlases/${sha}.png`,
    sha256: sha,
    bytes,
    width: 64,
    height: 64,
  };
}

/** One default character actor whose animation set uses avatar-only textures. */
function characterActor() {
  return {
    id: "character",
    kind: "character",
    x: 0,
    y: -10,
    z: 239997,
    visible: true,
    flip: false,
    opacity: 1,
    order: 1,
    action: "stand1",
    actions: {
      stand1: [
        {
          delay: 180,
          parts: [
            { texture: "t_body", x: -10, y: -30, z: -5 },
            { texture: "t_head", x: 0, y: -46, z: -3 },
          ],
        },
      ],
      walk1: [
        { delay: 120, parts: [{ texture: "t_body", x: -10, y: -30, z: -5 }] },
        { delay: 120, parts: [{ texture: "t_head", x: 0, y: -46, z: -3 }] },
      ],
    },
    avatar: { schemaVersion: 1, skin: 2000, equipment: [] },
  };
}

/** A scenery actor that keeps its own texture, exercising the keep/externalize split. */
function sceneryActor() {
  return {
    id: "backdrop",
    kind: "map",
    x: 0,
    y: 0,
    z: 1,
    order: 0,
    action: "stay",
    actions: {
      stay: [{ delay: 0, parts: [{ texture: "t_scene", x: 0, y: 0, z: 0 }] }],
    },
  };
}

/** A representative inline (schemaVersion 2) manifest. */
function inlineManifest() {
  return {
    schemaVersion: 2,
    id: "000000000",
    source: "Map.wz:Map/Map0/000000000.img",
    bounds: { left: -400, right: 400, top: -300, bottom: 300 },
    camera: { x: -400, y: -370 },
    physics: { schemaVersion: 1, globals: { gravityAcc: 2000 } },
    textures: {
      t_body: { atlas: ATLAS_AVATAR, x: 0, y: 0, width: 20, height: 30 },
      t_head: { atlas: ATLAS_AVATAR, x: 20, y: 0, width: 16, height: 16 },
      t_scene: { atlas: ATLAS_SCENE, x: 0, y: 0, width: 40, height: 40 },
    },
    atlases: {
      [ATLAS_AVATAR]: atlas(ATLAS_AVATAR, 2048),
      [ATLAS_SCENE]: atlas(ATLAS_SCENE, 1024),
    },
    actors: [sceneryActor(), characterActor()],
    regions: [],
    equipment: { weapon: null },
    combat: {},
    reactors: {},
    life: { templates: {}, placements: [] },
  };
}

function texturesOf(actor) {
  const ids = new Set();
  for (const frames of Object.values(actor.actions)) {
    for (const frame of frames) {
      for (const part of frame.parts) ids.add(part.texture);
    }
  }
  return ids;
}

function dropKeys(object, keys) {
  const copy = { ...object };
  for (const key of keys) delete copy[key];
  return copy;
}

/** Mirror of the planned extraction output: externalize the character's actions, avatar,
 *  and the textures/atlases only that actor uses into one content-addressed bundle. */
function split(manifest) {
  const char = manifest.actors.find((actor) => actor.kind === "character");
  const charTex = texturesOf(char);
  const shared = new Set();
  for (const actor of manifest.actors) {
    if (actor.kind === "character") continue;
    for (const id of texturesOf(actor)) shared.add(id);
  }
  const bundleTextures = {};
  const bundleAtlases = {};
  for (const id of charTex) {
    if (shared.has(id)) continue;
    bundleTextures[id] = manifest.textures[id];
  }
  const kept = new Set(
    Object.entries(manifest.textures)
      .filter(([id]) => !(id in bundleTextures))
      .map(([, d]) => d.atlas),
  );
  for (const descriptor of Object.values(bundleTextures)) {
    if (!kept.has(descriptor.atlas)) {
      bundleAtlases[descriptor.atlas] = manifest.atlases[descriptor.atlas];
    }
  }
  const bundle = {
    schemaVersion: 1,
    kind: "character-actions",
    actions: char.actions,
    avatar: char.avatar,
    textures: bundleTextures,
    atlases: bundleAtlases,
  };
  const bundleBytes = Buffer.byteLength(JSON.stringify(bundle));
  const reduced = {
    ...manifest,
    schemaVersion: 3,
    textures: dropKeys(manifest.textures, Object.keys(bundleTextures)),
    atlases: dropKeys(manifest.atlases, Object.keys(bundleAtlases)),
    actors: manifest.actors.map((actor) =>
      actor.kind === "character"
        ? {
            ...dropKeys(actor, ["actions", "avatar"]),
            actionsRef: {
              url: `/generated/avatar/${BUNDLE}.json`,
              sha256: BUNDLE,
              bytes: bundleBytes,
            },
          }
        : actor,
    ),
  };
  return { reduced, bundle, bundleBytes };
}

/** Order-insensitive structural equality, so key order never masks a real difference. */
function canon(value) {
  if (Array.isArray(value)) return "[" + value.map(canon).join(",") + "]";
  if (value && typeof value === "object") {
    return (
      "{" +
      Object.keys(value)
        .sort()
        .map((key) => JSON.stringify(key) + ":" + canon(value[key]))
        .join(",") +
      "}"
    );
  }
  return JSON.stringify(value);
}

/** A network whose json() serves the reduced manifest and the shared bundle by URL. */
function stubNetwork(descriptorUrl, reduced, bundle) {
  const fetches = [];
  return {
    fetches,
    async json(descriptor) {
      fetches.push(descriptor.url);
      if (descriptor.url === descriptorUrl) return clone(reduced);
      if (descriptor.url === `/generated/avatar/${BUNDLE}.json`) {
        return clone(bundle);
      }
      throw new Error(`unexpected fetch: ${descriptor.url}`);
    },
  };
}

test("resolving a de-duplicated manifest reproduces the inline manifest exactly", async () => {
  const inline = inlineManifest();
  const { reduced, bundle } = split(inline);
  const descriptor = {
    url: `/generated/maps/${hex("d")}.json`,
    sha256: hex("d"),
    bytes: 100,
  };
  const network = stubNetwork(descriptor.url, reduced, bundle);
  const resolved = await loadManifest(network, descriptor);
  expect(canon(resolved)).toBe(canon(inline));
  expect(network.fetches).toEqual([
    descriptor.url,
    `/generated/avatar/${BUNDLE}.json`,
  ]);
});

test("the reduced manifest is smaller than the inline one it replaces", () => {
  const inline = inlineManifest();
  const { reduced } = split(inline);
  const inlineBytes = Buffer.byteLength(JSON.stringify(inline));
  const reducedBytes = Buffer.byteLength(JSON.stringify(reduced));
  expect(reducedBytes).toBeLessThan(inlineBytes);
});

test("a legacy inline (schemaVersion 2) manifest passes through without a bundle fetch", async () => {
  const inline = inlineManifest();
  const network = {
    async json() {
      throw new Error("legacy manifests must not fetch a bundle");
    },
  };
  const resolved = await resolveManifest(network, inline);
  expect(resolved).toBe(inline);
});

test("a de-duplicated manifest without an actionsRef is rejected", async () => {
  const { reduced } = split(inlineManifest());
  const broken = {
    ...reduced,
    actors: reduced.actors.map((actor) =>
      actor.actionsRef ? dropKeys(actor, ["actionsRef"]) : actor,
    ),
  };
  expect(resolveManifest({ async json() {} }, broken)).rejects.toThrow(
    /actionsRef/,
  );
});

test("a bundle that is not a character-actions bundle is rejected", async () => {
  const { reduced, bundle } = split(inlineManifest());
  const descriptor = {
    url: `/generated/maps/${hex("e")}.json`,
    sha256: hex("e"),
    bytes: 100,
  };
  const network = stubNetwork(descriptor.url, reduced, {
    ...bundle,
    kind: "something-else",
  });
  expect(loadManifest(network, descriptor)).rejects.toThrow(
    /character-actions bundle/,
  );
});
