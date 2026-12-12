import { expect, test } from "bun:test";
import { createHash } from "node:crypto";
import {
  characterBundleContent,
  referenceActors,
  withoutKeys,
} from "../tools/packaging.js";
import { loadManifest } from "../src/rendering/manifest-resolve.js";

const hex = (seed) => seed.repeat(64).slice(0, 64);
const ATLAS_AVATAR = hex("a");
const ATLAS_SCENE = hex("b");
const clone = (value) => JSON.parse(JSON.stringify(value));

function atlasDescriptor(sha, bytes) {
  return {
    url: `/generated/atlases/${sha}.png`,
    sha256: sha,
    bytes,
    width: 64,
    height: 64,
  };
}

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
    },
    avatar: { schemaVersion: 1, skin: 2000, equipment: [] },
  };
}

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
      [ATLAS_AVATAR]: atlasDescriptor(ATLAS_AVATAR, 2048),
      [ATLAS_SCENE]: atlasDescriptor(ATLAS_SCENE, 1024),
    },
    actors: [sceneryActor(), characterActor()],
    regions: [],
    equipment: { weapon: null },
    combat: {},
    reactors: {},
    life: { templates: {}, placements: [] },
  };
}

/** Reproduce the per-map rewrite packageMap performs, using the exported split helpers. */
function reduce(manifest) {
  const content = characterBundleContent(
    manifest.actors,
    manifest.textures,
    manifest.atlases,
  );
  const bytes = Buffer.from(JSON.stringify(content.bundle));
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  const actionsRef = {
    url: `/generated/avatar/${sha256}.json`,
    sha256,
    bytes: bytes.length,
  };
  const reduced = {
    ...manifest,
    schemaVersion: 3,
    textures: withoutKeys(manifest.textures, content.textureKeys),
    atlases: withoutKeys(manifest.atlases, content.atlasKeys),
    actors: referenceActors(manifest.actors, actionsRef),
  };
  return { reduced, bundle: content.bundle, actionsRef };
}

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

test("packageMap's split and the client resolver are exact inverses", async () => {
  const inline = inlineManifest();
  const { reduced, bundle, actionsRef } = reduce(inline);
  const mapUrl = `/generated/maps/${hex("d")}.json`;
  const network = {
    async json(descriptor) {
      if (descriptor.url === mapUrl) return clone(reduced);
      if (descriptor.url === actionsRef.url) return clone(bundle);
      throw new Error(`unexpected fetch: ${descriptor.url}`);
    },
  };
  const resolved = await loadManifest(network, {
    url: mapUrl,
    sha256: hex("d"),
    bytes: 100,
  });
  expect(canon(resolved)).toBe(canon(inline));
});

test("the reduced manifest drops the character animation blob and avatar textures", () => {
  const inline = inlineManifest();
  const { reduced, bundle } = reduce(inline);
  const character = reduced.actors.find((a) => a.kind === "character");
  expect(character.actions).toBeUndefined();
  expect(character.avatar).toBeUndefined();
  expect(character.actionsRef.sha256).toMatch(/^[a-f0-9]{64}$/);
  // Avatar-only textures move to the bundle; scenery stays in the map.
  expect(reduced.textures.t_body).toBeUndefined();
  expect(reduced.textures.t_scene).toBeDefined();
  expect(bundle.textures.t_body).toBeDefined();
  expect(Buffer.byteLength(JSON.stringify(reduced))).toBeLessThan(
    Buffer.byteLength(JSON.stringify(inline)),
  );
});

test("the same character yields a byte-identical bundle across maps (one shared file)", () => {
  const a = reduce(inlineManifest());
  const b = reduce({ ...inlineManifest(), id: "999999999" });
  expect(JSON.stringify(a.bundle)).toBe(JSON.stringify(b.bundle));
  expect(a.actionsRef.sha256).toBe(b.actionsRef.sha256);
});

test("a map without a single character actor keeps the inline form", () => {
  expect(characterBundleContent([sceneryActor()], {}, {})).toBeNull();
});
