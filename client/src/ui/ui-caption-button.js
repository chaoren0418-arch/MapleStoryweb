/**
 * Reusable 繁中 caption button.
 *
 * MapleStory bakes short button captions (OK / CANCEL / confirm) into the UI.wz sprite
 * (e.g. Basic.img/BtOK2, BtCancel2). Swapping those for a Taiwan-baked image forces a
 * fixed-width English-sized bitmap and leaves residual pixels when the 繁中 caption has
 * a different width. Instead this renders the caption as a real DOM <button> over the
 * window frame: the text is live (localized from i18n), auto-sizes to any language, and
 * stays crisp at every UI scale. Colours/metrics mirror the v83 Basic.img amber confirm
 * button (sampled: face #ff9955→#dd7711, hover #ffaa55→#ff7711, press #996633→#995533,
 * text #ffeedd, 1px #000 border, 47×18); the bundled CJK @font-face renders 繁中 through
 * the same Tahoma family the rest of the UI uses. No sprite, no geometry gate.
 *
 * Returns a control exposing setDisabled, matching UIControl so existing refresh code
 * (e.g. refreshMesoDialog) is unchanged.
 */

const DEFAULT_WIDTH = 47;
const DEFAULT_HEIGHT = 18;

/** Native tooltip ownership mirrors UISurface.hit: show on hover/focus, hide on leave/blur/dispose. */
function wireCaptionTooltip(surface, button, tooltip) {
  const show = (event) => {
    const content = typeof tooltip === "function" ? tooltip() : tooltip;
    if (!content) return;
    const box = button.getBoundingClientRect();
    const point = surface.owner.logicalPointer(
      event.type === "focus" ? { clientX: box.left, clientY: box.top } : event,
    );
    surface.owner.showTooltip(content, point.x, point.y, button);
  };
  surface.listen(button, "pointerenter", show);
  surface.listen(button, "focus", show);
  surface.listen(button, "pointerleave", () => surface.owner.hideTooltip());
  surface.listen(button, "blur", () => surface.owner.hideTooltip());
  surface.cleanups.push(() => {
    if (surface.owner.tooltipAnchor === button) surface.owner.hideTooltip();
  });
}

/** @param {import('./ui-surface.js').UISurface} surface */
export function captionButton(surface, config) {
  const {
    x,
    y,
    label,
    action,
    width = DEFAULT_WIDTH,
    height = DEFAULT_HEIGHT,
    variant = "amber",
    disabled = false,
    ariaLabel,
    tooltip,
  } = config;
  const button = document.createElement("button");
  button.type = "button";
  button.className = `maple-ui-caption-btn maple-ui-caption-btn--${variant}`;
  button.textContent = String(label);
  if (ariaLabel) button.setAttribute("aria-label", ariaLabel);
  button.disabled = Boolean(disabled);
  button.style.cssText = `left:${x}px;top:${y}px;width:${width}px;height:${height}px;`;
  surface.listen(button, "click", () => {
    if (button.disabled) return;
    surface.owner.sound("BtMouseClick");
    action();
  });
  surface.listen(button, "pointerenter", () => {
    if (!button.disabled) surface.owner.sound("BtMouseOver");
  });
  if (tooltip) wireCaptionTooltip(surface, button, tooltip);
  surface.element.append(button);
  return {
    element: button,
    setDisabled(value) {
      button.disabled = Boolean(value);
    },
  };
}
