import { test, expect } from "bun:test";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { deflateSync } from "node:zlib";
import { loadTmsUi, overlayUiNode } from "../tools/extract.js";
import { decodeCanvas } from "../src/assets/canvas.js";

/** Minimal WzNode-shaped helpers mirroring parseImage() output. */
function node(type, name, parent) {
  return { type, name, parent, children: Object.create(null) };
}
function attach(parent, child) {
  parent.children[child.name] = child;
  return child;
}
/** A Canvas node as parseImage would produce (English original). */
function canvas(name, parent, { width, height, format, scale, data, origin }) {
  const c = node("Canvas", name, parent);
  Object.assign(c, { width, height, format, scale, data });
  if (origin) {
    const o = node("Shape2D#Vector2D", "origin", c);
    o.value = origin;
    c.children.origin = o;
  }
  return c;
}

/** Straight RGBA -> plain-zlib BGRA (format 2) envelope, as tms-ui.js emits. */
function encodeBgraZlib(rgba) {
  const bgra = Buffer.alloc(rgba.length);
  for (let i = 0; i < rgba.length; i += 4) {
    bgra[i] = rgba[i + 2];
    bgra[i + 1] = rgba[i + 1];
    bgra[i + 2] = rgba[i];
    bgra[i + 3] = rgba[i + 3];
  }
  return deflateSync(bgra);
}

/** A stub UIWindow.img tree: one window background canvas + one nested button state. */
function stubImage() {
  const root = node("", "", null);
  const shop = attach(root, node("Property", "Shop", root));
  attach(
    shop,
    canvas("backgrnd", shop, {
      width: 2,
      height: 1,
      format: 1,
      scale: 0,
      data: Buffer.from([1, 2, 3]),
      origin: { x: 0, y: 0 },
    }),
  );
  // A property node that is NOT a canvas: must never be overwritten.
  const info = attach(shop, node("Property", "info", shop));
  info.value = 7;
  return root;
}

test("overlayUiNode replaces canvas storage + origin, decodes to the繁中 RGBA", () => {
  const root = stubImage();
  // Target繁中 pixels for a 2x1 sprite: two opaque pixels.
  const rgba = Buffer.from([10, 20, 30, 255, 40, 50, 60, 255]);
  const table = {
    "Shop/backgrnd": {
      width: 2,
      height: 1,
      format: 2,
      scale: 0,
      origin: { x: 3, y: 4 },
      data: encodeBgraZlib(rgba),
    },
  };
  const replaced = overlayUiNode(root, table);
  expect(replaced).toBe(1);

  const bg = root.children.Shop.children.backgrnd;
  expect(bg.format).toBe(2);
  expect(bg.width).toBe(2);
  expect(bg.children.origin.value).toEqual({ x: 3, y: 4 });
  // The decoded pixels must be the straight RGBA we started from.
  const decoded = decodeCanvas(bg);
  expect(decoded.width).toBe(2);
  expect(Buffer.compare(decoded.rgba, rgba)).toBe(0);

  // Non-canvas sibling untouched.
  expect(root.children.Shop.children.info.value).toBe(7);
});

test("overlayUiNode skips paths missing or not resolving to a Canvas", () => {
  const root = stubImage();
  const table = {
    "Shop/missing": { width: 1, height: 1, format: 2, scale: 0, data: "" },
    "Shop/info": { width: 1, height: 1, format: 2, scale: 0, data: "" },
    "Nope/x/y": { width: 1, height: 1, format: 2, scale: 0, data: "" },
  };
  // None of these are Canvas leaves; nothing replaced, nothing thrown.
  expect(overlayUiNode(root, table)).toBe(0);
  expect(root.children.Shop.children.info.value).toBe(7);
});

test("loadTmsUi returns null without a path and parses a valid table", async () => {
  expect(loadTmsUi(undefined)).toBe(null);
  const dir = await mkdtemp(join(tmpdir(), "tms-ui-"));
  try {
    const rgba = Buffer.from([1, 2, 3, 255]);
    const file = join(dir, "ui.json");
    await writeFile(
      file,
      JSON.stringify({
        schemaVersion: 1,
        images: {
          "UIWindow.img": {
            "Shop/backgrnd": {
              width: 1,
              height: 1,
              format: 2,
              scale: 0,
              origin: { x: 0, y: 0 },
              data: encodeBgraZlib(rgba).toString("base64"),
            },
          },
        },
      }),
    );
    const loaded = loadTmsUi(file);
    const sprite = loaded.images["UIWindow.img"]["Shop/backgrnd"];
    expect(sprite.width).toBe(1);
    expect(Buffer.isBuffer(sprite.data)).toBe(true);
    expect(sprite.origin).toEqual({ x: 0, y: 0 });
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("loadTmsUi rejects a malformed sprite entry", async () => {
  const dir = await mkdtemp(join(tmpdir(), "tms-ui-"));
  try {
    const file = join(dir, "bad.json");
    await writeFile(
      file,
      JSON.stringify({
        images: { "UIWindow.img": { "Shop/backgrnd": { width: 1 } } },
      }),
    );
    expect(() => loadTmsUi(file)).toThrow(/invalid sprite/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
