import { t } from "../online/i18n.js";

const MAX_DISPLAY_DENSITY = 4;
const MAX_WIDTH = 2560;
const MAX_HEIGHT = 1440;

/**
 * Whole-screen magnification for the world and the UI so the native 2D pixel art is not drawn
 * 1:1-tiny on large displays. The world and HUD are scaled by this factor through the Pixi
 * stage transform (crisp nearest-neighbour, drawn into the full-resolution backing buffer — not
 * a low-res canvas stretched with CSS), and the game camera / streaming are fed a correspondingly
 * smaller logical viewport so a higher zoom shows less of the field, as expected.
 *
 * 2 is the crispest for pixel art (integer upscale). Adjust to taste — 1.5 / 2 / 2.5. The value is
 * clamped per window by {@link viewportZoom}: a window whose drawable size cannot keep the visible
 * field at least {@link MIN_ZOOM_LOGICAL_WIDTH}×{@link MIN_ZOOM_LOGICAL_HEIGHT} world pixels gets a
 * smaller factor, so an 800×600 minimum window falls back to 1× and stays fully playable.
 */
export const WORLD_ZOOM = 2;
// Smallest logical viewport (world pixels) the zoom may leave visible. Width 800 keeps the
// original minimum window at 1×; height 540 lets a 1920×1080 window reach an exact 2×
// (1080 / 540 = 2). Lower these to let WORLD_ZOOM apply on smaller windows.
const MIN_ZOOM_LOGICAL_WIDTH = 800;
const MIN_ZOOM_LOGICAL_HEIGHT = 540;

/** Effective whole-screen zoom for a drawable size: WORLD_ZOOM, clamped down toward 1 on small
 * windows so the visible field never shrinks below the minimum logical viewport. Never below 1. */
export function viewportZoom(width, height) {
  if (
    !Number.isFinite(width) ||
    !Number.isFinite(height) ||
    width <= 0 ||
    height <= 0
  ) {
    throw new RangeError("Viewport zoom requires a positive drawable size.");
  }
  const ceiling = Math.min(
    width / MIN_ZOOM_LOGICAL_WIDTH,
    height / MIN_ZOOM_LOGICAL_HEIGHT,
  );
  return Math.max(1, Math.min(WORLD_ZOOM, ceiling));
}

/** Backing density changes pixels, never logical field or native-window coordinates.
 * The backing store is snapped to an INTEGER multiple of the logical plane. The camera
 * advances in whole logical pixels (camera.js trunc), so an integer resolution maps every
 * frame's world offset onto a whole backing-pixel row; a fractional resolution (Windows
 * 125/150/175% → devicePixelRatio 1.25/1.5/1.75) instead lands integer offsets on an uneven
 * backing grid, so nearest-sampled texel rows swap thickness as the view scrolls — the
 * travelling horizontal-line flicker and the uneven pixel-row blur. ceil (never below the
 * device ratio) supersamples: the world is drawn crisp on an even 1×/2× grid and the fractional
 * remainder to physical pixels becomes a single scroll-independent compositor rescale, absorbed
 * smoothly by #scene-canvas (style.css) rather than reshuffled per frame. At integer ratios
 * (1.0/2.0) backing equals physical, so this is a no-op. */
function displayDensity() {
  const density = window.devicePixelRatio;
  if (
    !Number.isFinite(density) ||
    density <= 0 ||
    density > MAX_DISPLAY_DENSITY
  ) {
    throw new RangeError("Display density must be positive and at most 4.");
  }
  return Math.min(MAX_DISPLAY_DENSITY, Math.ceil(density));
}

/** Both authority modes own the same WebGL surface, native coordinate plane and canvas focus. */
export async function initializeBrowserSurface(app, viewport) {
  await app.init({
    preference: "webgl",
    preferWebGLVersion: 2,
    width: 1,
    height: 1,
    resolution: displayDensity(),
    autoDensity: true,
    antialias: false,
    background: "#101820",
    autoStart: false,
    sharedTicker: false,
    preserveDrawingBuffer: true,
  });
  app.stage.sortableChildren = true;
  app.canvas.id = "scene-canvas";
  app.canvas.tabIndex = 0;
  app.canvas.setAttribute("aria-label", t.sceneAria);
  viewport.prepend(app.canvas);
  resizeBrowserSurface(app, viewport);
}

/** Bound drawable dimensions and background repetition identically in both modes. */
export function resizeBrowserSurface(app, viewport) {
  app.renderer.resize(
    Math.max(1, Math.min(MAX_WIDTH, viewport.clientWidth)),
    Math.max(1, Math.min(MAX_HEIGHT, viewport.clientHeight)),
    displayDensity(),
  );
}
