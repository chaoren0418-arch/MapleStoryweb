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
