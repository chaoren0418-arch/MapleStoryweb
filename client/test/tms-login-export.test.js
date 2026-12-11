import { test, expect } from "bun:test";
import { blit, cloneDecoded } from "../tools/tms-login-export.js";

/** A tiny decoded-image shape {width,height,rgba} filled with one solid colour. */
function solid(width, height, [r, g, b, a]) {
  const rgba = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    rgba[i * 4] = r;
    rgba[i * 4 + 1] = g;
    rgba[i * 4 + 2] = b;
    rgba[i * 4 + 3] = a;
  }
  return { width, height, rgba };
}
function pixel(d, x, y) {
  const i = (y * d.width + x) * 4;
  return [d.rgba[i], d.rgba[i + 1], d.rgba[i + 2], d.rgba[i + 3]];
}

test("blit overwrites only the destination rect, leaving the rest intact", () => {
  // Mirrors the avatarSel composite: a 200x17-style base with a narrow label box.
  const dst = solid(10, 3, [255, 221, 187, 255]); // v83 tan
  const src = solid(6, 3, [238, 221, 187, 255]); // v113 box
  blit(dst, src, { sx: 0, sy: 0, w: 4, h: 3, dx: 0, dy: 0 });
  // Pasted region takes the source colour.
  expect(pixel(dst, 0, 0)).toEqual([238, 221, 187, 255]);
  expect(pixel(dst, 3, 2)).toEqual([238, 221, 187, 255]);
  // Beyond the rect the base is untouched.
  expect(pixel(dst, 4, 0)).toEqual([255, 221, 187, 255]);
  expect(pixel(dst, 9, 2)).toEqual([255, 221, 187, 255]);
});

test("blit copies from a source offset and respects {dx,dy}", () => {
  const dst = solid(4, 4, [0, 0, 0, 0]);
  const src = solid(4, 4, [1, 2, 3, 255]);
  // Mark one source pixel so we can see which column was read.
  src.rgba.set([9, 9, 9, 255], (0 * src.width + 2) * 4);
  blit(dst, src, { sx: 2, sy: 0, w: 1, h: 1, dx: 1, dy: 1 });
  expect(pixel(dst, 1, 1)).toEqual([9, 9, 9, 255]);
  expect(pixel(dst, 0, 0)).toEqual([0, 0, 0, 0]);
});

test("blit clips writes that fall outside the destination bounds", () => {
  const dst = solid(3, 3, [10, 10, 10, 255]);
  const src = solid(5, 5, [20, 20, 20, 255]);
  // Rect larger than dst placed near the edge: must not throw, only in-bounds change.
  blit(dst, src, { sx: 0, sy: 0, w: 5, h: 5, dx: 2, dy: 2 });
  expect(pixel(dst, 2, 2)).toEqual([20, 20, 20, 255]);
  expect(pixel(dst, 0, 0)).toEqual([10, 10, 10, 255]);
});

test("cloneDecoded copies pixels without aliasing the source buffer", () => {
  const base = solid(2, 1, [5, 6, 7, 255]);
  const copy = cloneDecoded(base);
  copy.rgba[0] = 99;
  expect(base.rgba[0]).toBe(5); // original untouched
  expect(copy.width).toBe(2);
  expect(copy.height).toBe(1);
});
