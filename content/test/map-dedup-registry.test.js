import { expect, test } from "bun:test";
import { AssetRegistry } from "../src/index.js";

// Every content-side map read flows through AssetRegistry.map (compile-map base,
// monster detail, scene assets, runtime validation). It must reconstruct a
// de-duplicated (schema-3) manifest from the shared character-actions bundle before
// the schema-2 invariant, and leave a legacy schema-2 manifest untouched.

const clone = (value) => JSON.parse(JSON.stringify(value));
const bundleSha = "c".repeat(64);
const bundleUrl = `/generated/avatar/${bundleSha}.json`;
const mapSha = "d".repeat(64);
const mapUrl = `/generated/maps/${mapSha}.json`;

function catalog() {
  return {
    schemaVersion: 2,
    buildId: "a".repeat(64),
    maps: { "000010000": { url: mapUrl, sha256: mapSha, bytes: 256 } },
    mapNames: {},
  };
}

function bundle() {
  return {
    schemaVersion: 1,
    kind: "character-actions",
    actions: {
      stand1: [
        { delay: 180, parts: [{ texture: "t_body", x: 0, y: 0, z: 0 }] },
      ],
    },
    avatar: { schemaVersion: 1, skin: 2000, equipment: [] },
    textures: { t_body: { atlas: "av", x: 0, y: 0, width: 2, height: 2 } },
    atlases: {
      av: {
        url: "/generated/atlases/e.png",
        sha256: "e".repeat(64),
        bytes: 16,
        width: 2,
        height: 2,
      },
    },
  };
}

function schema3Map() {
  return {
    schemaVersion: 3,
    id: "000010000",
    source: "Map.wz:Map/Map0/000010000.img",
    bounds: { left: 0, top: 0, right: 10, bottom: 10 },
    camera: { x: 0, y: 0 },
    atlases: {
      sc: {
        url: "/generated/atlases/f.png",
        sha256: "f".repeat(64),
        bytes: 16,
        width: 2,
        height: 2,
      },
    },
    textures: { t_scene: { atlas: "sc", x: 0, y: 0, width: 2, height: 2 } },
    actors: [
      {
        id: "character",
        kind: "character",
        x: 0,
        y: 0,
        z: 1,
        order: 1,
        action: "stand1",
        actionsRef: { url: bundleUrl, sha256: bundleSha, bytes: 512 },
      },
    ],
    regions: [],
  };
}

test("AssetRegistry.map reconstructs a schema-3 manifest from the shared bundle", async () => {
  const reads = [];
  const registry = new AssetRegistry({
    catalog: catalog(),
    readJson: async (descriptor) => {
      reads.push(descriptor.url);
      if (descriptor.url === mapUrl) return clone(schema3Map());
      if (descriptor.url === bundleUrl) return clone(bundle());
      throw new Error(`unexpected read: ${descriptor.url}`);
    },
  });

  const manifest = await registry.map("000010000");
  expect(manifest.schemaVersion).toBe(2);
  const character = manifest.actors.find((a) => a.kind === "character");
  expect(character.actionsRef).toBeUndefined();
  expect(Object.keys(character.actions)).toEqual(["stand1"]);
  expect(character.avatar).toEqual({
    schemaVersion: 1,
    skin: 2000,
    equipment: [],
  });
  expect(manifest.textures.t_body).toBeDefined();
  expect(manifest.atlases.av).toBeDefined();
  // Exactly one map read, then one bundle read.
  expect(reads).toEqual([mapUrl, bundleUrl]);
});

test("AssetRegistry.map leaves a legacy schema-2 manifest untouched and fetches no bundle", async () => {
  const legacy = {
    ...schema3Map(),
    schemaVersion: 2,
    actors: [
      {
        id: "character",
        kind: "character",
        x: 0,
        y: 0,
        z: 1,
        order: 1,
        action: "stand1",
        actions: bundle().actions,
        avatar: bundle().avatar,
      },
    ],
    textures: {
      t_scene: { atlas: "sc", x: 0, y: 0, width: 2, height: 2 },
      t_body: bundle().textures.t_body,
    },
    atlases: { sc: schema3Map().atlases.sc, av: bundle().atlases.av },
  };
  const reads = [];
  const registry = new AssetRegistry({
    catalog: catalog(),
    readJson: async (descriptor) => {
      reads.push(descriptor.url);
      if (descriptor.url === mapUrl) return clone(legacy);
      throw new Error(
        `unexpected read (no bundle expected): ${descriptor.url}`,
      );
    },
  });
  const manifest = await registry.map("000010000");
  expect(manifest.schemaVersion).toBe(2);
  expect(reads).toEqual([mapUrl]);
});
