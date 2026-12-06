// Preload the bundled Traditional-Chinese face so engine text renders CJK without tofu.
//
// Canvas/Pixi draw text with whatever glyphs are loaded at draw time; a face declared in
// CSS (style.css) is fetched lazily, so the first nameplate/tooltip could cache a fallback
// (tofu) glyph before the CJK face arrives. Forcing the face to load before the scene
// mounts avoids that. The faces live under the "Arial"/"Tahoma" family names (see the
// @font-face rules in style.css), restricted to CJK by unicode-range, so loading them with
// a CJK sample character triggers exactly the bundled woff2.
//
// Best-effort only: if the font is unavailable the game still starts and CJK degrades to the
// platform sans-serif fallback. Never throws, never blocks startup indefinitely.
const SAMPLE = "中"; // 中 — forces the CJK unicode-range face to resolve.
const SPECS = [
  `12px "Arial"`,
  `bold 12px "Arial"`,
  `12px "Tahoma"`,
  `bold 12px "Tahoma"`,
];

export async function ensureCjkFont(timeoutMs = 8000) {
  const fonts = globalThis.document?.fonts;
  if (!fonts?.load) return;
  const timer = new Promise((resolve) => {
    setTimeout(resolve, timeoutMs);
  });
  const loads = SPECS.map((spec) =>
    Promise.resolve()
      .then(() => fonts.load(spec, SAMPLE))
      .catch(() => {}),
  );
  await Promise.race([Promise.allSettled(loads), timer]);
}
