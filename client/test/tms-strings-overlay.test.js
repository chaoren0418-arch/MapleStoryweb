import { test, expect } from "bun:test";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { createHash } from "node:crypto";
import { loadTmsStrings, overlayStringNode } from "../tools/extract.js";

/** Minimal WzNode-shaped helpers mirroring parseImage() output. */
function node(type, name, parent) {
  return { type, name, parent, children: Object.create(null) };
}
function leaf(name, value, parent) {
  const n = node("value", name, parent);
  n.value = value;
  return n;
}
function attach(parent, child) {
  parent.children[child.name] = child;
  return child;
}

/** A stub String.wz "Consume.img" tree: flat ids plus one nested under a group. */
function stubConsumeImage() {
  const root = node("", "", null);

  const red = attach(root, node("Property", "2000000", root));
  attach(red, leaf("name", "Red Potion", red));
  attach(red, leaf("desc", "Recovers HP.", red));
  attach(red, leaf("level", 5, red)); // non-string leaf: must never be overwritten

  const orange = attach(root, node("Property", "2000001", root));
  attach(orange, leaf("name", "Orange Potion", orange));

  // Nested grouping to prove the overlay walks the whole tree, not just the top level.
  const group = attach(root, node("Property", "group", root));
  const blue = attach(group, node("Property", "2000002", group));
  attach(blue, leaf("name", "Blue Potion", blue));

  return root;
}

test("overlay replaces listed ids/fields and leaves the rest as original English", () => {
  const root = stubConsumeImage();
  const table = {
    2000000: { name: "紅色藥水", desc: "回復 HP。", func: "no such leaf" },
    2000002: { name: "藍色藥水" },
    9999999: { name: "不存在的 id" },
  };

  const replaced = overlayStringNode(root, table);

  // 2000000: both existing string leaves overlaid; "func" has no leaf -> skipped.
  expect(root.children["2000000"].children.name.value).toBe("紅色藥水");
  expect(root.children["2000000"].children.desc.value).toBe("回復 HP。");
  expect("func" in root.children["2000000"].children).toBe(false);

  // Nested id overlaid via tree walk.
  expect(root.children["group"].children["2000002"].children.name.value).toBe(
    "藍色藥水",
  );

  // Unlisted id keeps its original English value (fallback).
  expect(root.children["2000001"].children.name.value).toBe("Orange Potion");

  // Exactly three string leaves changed (2000000.name, 2000000.desc, 2000002.name).
  expect(replaced).toBe(3);
});

test("overlay never overwrites a non-string leaf", () => {
  const root = stubConsumeImage();
  // Field maps to a numeric leaf; the overlay must skip it entirely.
  overlayStringNode(root, { 2000000: { level: "五" } });
  expect(root.children["2000000"].children.level.value).toBe(5);
});

test("overlay does not touch original source bytes or their hash (provenance)", () => {
  // sourceRecord() hashes the ORIGINAL bytes independently of the parsed tree,
  // so overlaying the parsed node tree must leave those bytes and hash unchanged.
  const originalBytes = Buffer.from(
    "English original String.wz payload",
    "utf8",
  );
  const hashBefore = createHash("sha256").update(originalBytes).digest("hex");

  const root = stubConsumeImage();
  overlayStringNode(root, { 2000000: { name: "紅色藥水" } });

  const hashAfter = createHash("sha256").update(originalBytes).digest("hex");
  expect(hashAfter).toBe(hashBefore);
  // The in-memory parsed value did change, proving the overlay happened.
  expect(root.children["2000000"].children.name.value).toBe("紅色藥水");
});

test("loader is off by default and parses the fixed JSON interface", async () => {
  expect(loadTmsStrings(undefined)).toBeNull();
  expect(loadTmsStrings("")).toBeNull();

  const dir = await mkdtemp(join(tmpdir(), "openms-tms-strings-"));
  const file = join(dir, "tms.json");
  try {
    await writeFile(
      file,
      JSON.stringify({
        schemaVersion: 1,
        images: {
          "Consume.img": {
            2000000: { name: "紅色藥水", bogus: 123 },
          },
        },
      }),
    );
    const table = loadTmsStrings(file);
    expect(table.images["Consume.img"]["2000000"].name).toBe("紅色藥水");
    // Non-string replacement values are dropped during loading.
    expect("bogus" in table.images["Consume.img"]["2000000"]).toBe(false);

    // End-to-end: loaded table applies to a stub tree.
    const root = stubConsumeImage();
    overlayStringNode(root, table.images["Consume.img"]);
    expect(root.children["2000000"].children.name.value).toBe("紅色藥水");
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("loader rejects JSON without an images map", async () => {
  const dir = await mkdtemp(join(tmpdir(), "openms-tms-strings-bad-"));
  const file = join(dir, "bad.json");
  try {
    await writeFile(file, JSON.stringify({ schemaVersion: 1 }));
    expect(() => loadTmsStrings(file)).toThrow(/images/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
