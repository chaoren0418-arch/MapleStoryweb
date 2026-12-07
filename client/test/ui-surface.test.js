import { expect, test } from "bun:test";
import { UISurface } from "../src/ui/ui-surface.js";

function artwork() {
  return {
    container: {
      scale: {
        set(x, y) {
          this.x = x;
          this.y = y;
        },
      },
    },
    setPosition(x, y) {
      this.x = x;
      this.y = y;
    },
  };
}

function buttonPanel() {
  const asset = (width, height, x = 0, y = 0) => ({
    width,
    height,
    origin: { x, y },
  });
  return {
    controls: [],
    assets: {
      "Button/normal/0": asset(47, 18),
      "Button/mouseOver/0": asset(47, 18),
      "Button/mouseOver/1": asset(55, 20, 2, 1),
      "Button/pressed/0": asset(47, 18),
      "Button/keyFocused/0": asset(41, 20, 1, 1),
    },
    stateImage: artwork,
    listen() {},
    element: { append() {} },
  };
}

test("focus art and hit plane encompass later state frames after repositioning", () => {
  const previous = globalThis.document;
  globalThis.document = {
    createElement: () => ({ style: {}, dataset: {}, setAttribute() {} }),
  };
  try {
    const panel = buttonPanel();
    const button = UISurface.prototype.button.call(panel, "Button", 100, 40, {
      label: "OK",
    });
    button.position(200, 80);
    expect(button.element.style.left).toBe("198px");
    expect(button.element.style.top).toBe("79px");
    expect(button.element.style.cssText).toContain("width:55px;height:20px");
    const focus = button.states.keyFocused;
    const left = focus.x - focus.container.scale.x;
    const top = focus.y - focus.container.scale.y;
    expect(left).toBeCloseTo(197);
    expect(top).toBeCloseTo(78);
    expect(left + 41 * focus.container.scale.x).toBeCloseTo(254);
    expect(top + 20 * focus.container.scale.y).toBeCloseTo(100);
    button.focused = true;
    button.hover = true;
    button.render();
    expect(button.states.keyFocused.container.visible).toBe(true);
    expect(button.states.mouseOver.container.visible).toBe(true);
  } finally {
    globalThis.document = previous;
  }
});

// swapButtonArt 的幾何閘門：寬不符或高差 >1px、或 images 無該狀態 → 不換該狀態、不丟錯、
// 原貼圖不動（原物件不建 Pixi 貼圖，故此測不觸碰 Pixi）。相符狀態的實際換圖以進遊戲驗證。
function swapControl(states) {
  const control = { states: {} };
  for (const [name, [w, h]] of Object.entries(states)) {
    control.states[name] = { sprites: [{ texture: { width: w, height: h } }] };
  }
  return control;
}

test("swapButtonArt rejects mismatched geometry and keeps English art", () => {
  const panel = { cleanups: [] };
  const control = swapControl({
    normal: [54, 34],
    mouseOver: [54, 34],
    disabled: [54, 34],
  });
  const original = {
    normal: control.states.normal.sprites[0].texture,
    mouseOver: control.states.mouseOver.sprites[0].texture,
  };
  const image = { tms: true };
  const swapped = UISurface.prototype.swapButtonArt.call(panel, control, {
    normal: { image, w: 60, h: 34 }, // 寬不符 → 拒
    mouseOver: { image, w: 54, h: 37 }, // 高差 3px (>1) → 拒
    // disabled 無台版圖 → 跳過
  });
  expect(swapped).toBe(0);
  expect(control.states.normal.sprites[0].texture).toBe(original.normal);
  expect(control.states.mouseOver.sprites[0].texture).toBe(original.mouseOver);
  expect(panel.cleanups.length).toBe(0);
});

// swapImageArt 的防呆：無台版圖、精靈無 texture、無精靈、animation 為 null → 回 false、不丟錯、
// 不建 Pixi 貼圖（故此測不觸碰 Pixi）。實際換貼圖 + 置中位移以進遊戲驗證（WorldMap/MiniMap 標題）。
test("swapImageArt skips when art or sprite texture is missing", () => {
  const panel = { cleanups: [] };
  const swap = (animation, art) =>
    UISurface.prototype.swapImageArt.call(panel, animation, art);
  const art = { image: { tms: true }, w: 56, h: 14 };
  expect(swap({ sprites: [{ texture: { width: 53, height: 5 } }] }, null)).toBe(
    false,
  );
  expect(swap({ sprites: [{}] }, art)).toBe(false);
  expect(swap({ sprites: [] }, art)).toBe(false);
  expect(swap(null, art)).toBe(false);
  expect(panel.cleanups.length).toBe(0);
});

// swapLinkArt（WorldMap MapLink 高亮貼圖）：換台版貼圖 texture，並以 origin 差 (v83−台版) 位移
// container——而非 swapImageArt 的置中。高亮圖以 origin 點釘在地圖 anchor，故此位移才能讓台版
// origin 點仍落在 anchor。origin 相同者位移 0、尺寸差者正確對位。只動貼圖與位移，不碰 visible
// （hover 顯示由 ui-worldmap hoverLink 控制）、不碰命中用的 alphaMask。
function linkSprite(w, h, px, py) {
  return {
    sprites: [{ texture: { width: w, height: h } }],
    container: { position: { x: px, y: py } },
  };
}

test("swapLinkArt swaps TMS art and shifts container by (v83origin - TMS origin)", () => {
  const panel = { cleanups: [] };
  const image = { tms: true };
  // WorldMap020：v83 origin(94,125) → 台版 origin(94,222)、278x217 → 353x314。
  // x 位移 94-94=0；y 位移 125-222=-97。anchor 固定、台版 origin 點對齊。
  const animation = linkSprite(278, 217, 100, 50);
  const ok = UISurface.prototype.swapLinkArt.call(
    panel,
    animation,
    { image, w: 353, h: 314, ox: 94, oy: 222 },
    { x: 94, y: 125 },
  );
  expect(ok).toBe(true);
  expect(animation.sprites[0].texture.source.resource).toBe(image); // 貼的是台版圖
  expect(animation.container.position.x).toBe(100); // 0 位移
  expect(animation.container.position.y).toBe(-47); // 50 + (125-222)
  expect(panel.cleanups.length).toBe(1); // texture 釋放已登記
});

test("swapLinkArt keeps origin-matched art in place (zero shift)", () => {
  const panel = { cleanups: [] };
  const animation = linkSprite(262, 254, 200, 120);
  const ok = UISurface.prototype.swapLinkArt.call(
    panel,
    animation,
    { image: { tms: true }, w: 262, h: 254, ox: 282, oy: 34 },
    { x: 282, y: 34 },
  );
  expect(ok).toBe(true);
  expect(animation.container.position).toEqual({ x: 200, y: 120 });
});

test("swapLinkArt skips (no swap, no shift) when art, sprite or origin is missing", () => {
  const panel = { cleanups: [] };
  const art = { image: { tms: true }, w: 353, h: 314, ox: 94, oy: 222 };
  const origin = { x: 94, y: 125 };
  const swap = (a, r, o) =>
    UISurface.prototype.swapLinkArt.call(panel, a, r, o);
  expect(swap(linkSprite(278, 217, 10, 20), null, origin)).toBe(false);
  expect(swap({ sprites: [{}] }, art, origin)).toBe(false);
  expect(swap({ sprites: [] }, art, origin)).toBe(false);
  expect(swap(null, art, origin)).toBe(false);
  expect(swap(linkSprite(278, 217, 10, 20), art, null)).toBe(false);
  expect(panel.cleanups.length).toBe(0);
});
