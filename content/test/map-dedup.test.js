import { expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { mkdir, mkdtemp, writeFile, realpath } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { OriginalContent } from "../src/original.js";

// The server loads maps through content/src/original.js, a path distinct from the
// browser's. These tests prove that path reconstructs a de-duplicated (schema-3)
// manifest from the shared character-actions bundle on disk before validation, and
// that a legacy inline (schema-2) manifest still passes straight through.

const sha = (text) => createHash("sha256").update(text).digest("hex");
const clone = (value) => JSON.parse(JSON.stringify(value));

function atlas(id, bytes) {
  return {
    url: `/generated/atlases/${id}.png`,
    sha256: id,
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

const ATLAS_AVATAR = "a".repeat(64);
const ATLAS_SCENE = "b".repeat(64);

function inlineManifest() {
  return {
    schemaVersion: 2,
    id: "000000000",
    source: "Map.wz:Map/Map0/000000000.img",
    bounds: { left: -400, right: 400, top: -300, bottom: 300 },
    camera: { x: -400, y: -370 },
    physics: {
      schemaVersion: 1,
      globals: { gravityAcc: 2000 },
      portals: [
        { id: 0, name: "sp", type: 0, targetMap: 999999999, x: 0, y: 0 },
      ],
    },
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

/** Order-insensitive structural equality, so key order never masks a difference. */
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

/** Externalize the character's actions, avatar and avatar-only atlas into a bundle,
 *  mirroring the extraction output. Returns the schema-3 manifest and the bundle JSON. */
function split(inline) {
  const char = inline.actors.find((actor) => actor.kind === "character");
  const bundle = {
    schemaVersion: 1,
    kind: "character-actions",
    actions: char.actions,
    avatar: char.avatar,
    textures: {
      t_body: inline.textures.t_body,
      t_head: inline.textures.t_head,
    },
    atlases: { [ATLAS_AVATAR]: inline.atlases[ATLAS_AVATAR] },
  };
  const bundleJson = JSON.stringify(bundle);
  const bundleSha = sha(bundleJson);
  const reduced = {
    ...inline,
    schemaVersion: 3,
    textures: { t_scene: inline.textures.t_scene },
    atlases: { [ATLAS_SCENE]: inline.atlases[ATLAS_SCENE] },
    actors: inline.actors.map((actor) => {
      if (actor.kind !== "character") return actor;
      const rest = { ...actor };
      delete rest.actions;
      delete rest.avatar;
      return {
        ...rest,
        actionsRef: {
          url: `/generated/avatar/${bundleSha}.json`,
          sha256: bundleSha,
          bytes: Buffer.byteLength(bundleJson),
        },
      };
    }),
  };
  return { reduced, bundleJson, bundleSha };
}

/** Write a manifest JSON under generated/<dir> at its own content hash; return a descriptor. */
async function publish(root, dir, text) {
  const id = sha(text);
  await mkdir(join(root, dir), { recursive: true });
  await writeFile(join(root, dir, `${id}.json`), text);
  return {
    url: `/generated/${dir}/${id}.json`,
    sha256: id,
    bytes: Buffer.byteLength(text),
  };
}

async function makeContent() {
  const root = await realpath(await mkdtemp(join(tmpdir(), "openms-dedup-")));
  const content = new OriginalContent(root);
  return { root, content };
}

test("server loadMap reconstructs a schema-3 manifest from the shared bundle on disk", async () => {
  const inline = inlineManifest();
  const { reduced, bundleJson } = split(inline);
  const { root, content } = await makeContent();
  await publish(root, "avatar", bundleJson);
  const mapDescriptor = await publish(root, "maps", JSON.stringify(reduced));
  content.catalog = { maps: { "000000000": mapDescriptor } };

  const manifest = await content.map("000000000");
  expect(manifest.schemaVersion).toBe(2);
  const character = manifest.actors.find((actor) => actor.kind === "character");
  expect(character.actionsRef).toBeUndefined();
  expect(Object.keys(character.actions)).toEqual(["stand1"]);
  expect(manifest.textures.t_body).toBeDefined();
  expect(manifest.atlases[ATLAS_AVATAR]).toBeDefined();
  // The reconstructed manifest is byte-for-byte the inline form it replaced.
  expect(canon(manifest)).toBe(canon(inline));
});

test("server loadMap passes a legacy schema-2 manifest straight through (no bundle)", async () => {
  const inline = inlineManifest();
  const { root, content } = await makeContent();
  // No avatar/ directory at all: a passthrough must not reach for a bundle.
  const mapDescriptor = await publish(root, "maps", JSON.stringify(inline));
  content.catalog = { maps: { "000000000": mapDescriptor } };

  const manifest = await content.map("000000000");
  expect(manifest.schemaVersion).toBe(2);
  expect(canon(manifest)).toBe(canon(clone(inline)));
});

test("a schema-3 manifest whose bundle is absent fails closed", async () => {
  const inline = inlineManifest();
  const { reduced } = split(inline);
  const { root, content } = await makeContent();
  // Publish the map but NOT its avatar bundle.
  const mapDescriptor = await publish(root, "maps", JSON.stringify(reduced));
  content.catalog = { maps: { "000000000": mapDescriptor } };
  await expect(content.map("000000000")).rejects.toThrow();
});
