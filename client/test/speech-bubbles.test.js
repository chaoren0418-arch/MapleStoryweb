import { expect, test } from "bun:test";
import { Container } from "pixi.js";
import {
  SpeechBubbles,
  speechLineEnd,
} from "../src/rendering/speech-bubbles.js";

const advances = new Uint16Array(95).fill(10);

/** Minimal scene adapter mirroring CashAvatarPreview.speechScene (ui-cash-preview.js). */
function previewScene() {
  const root = new Container({ label: "preview-root" });
  return {
    root,
    container: root,
    overlays: root,
    camera: { x: 0, y: 0 },
    destroyed: false,
    addWorldContainer: (container, z) => {
      container.zIndex = z;
      root.addChild(container);
    },
    removeWorldContainer: (container) => container.removeFromParent(),
  };
}

test("setScene mounts the speech root via the preview's scene adapter", () => {
  // Regression: the detached cash-preview scene must expose addWorldContainer /
  // removeWorldContainer, or SpeechBubbles.setScene throws a TypeError and the
  // whole CashShop window fails to mount.
  const speech = new SpeechBubbles(null, null);
  const scene = previewScene();
  expect(() => speech.setScene(scene)).not.toThrow();
  expect(speech.root.parent).toBe(scene.container);
  expect(speech.scene).toBe(scene);
  speech.destroy();
});

test("re-setScene detaches the speech root from the previous scene adapter", () => {
  const speech = new SpeechBubbles(null, null);
  const first = previewScene();
  const second = previewScene();
  speech.setScene(first);
  speech.setScene(second);
  expect(first.container.children).not.toContain(speech.root);
  expect(speech.root.parent).toBe(second.container);
  speech.destroy();
});

test("ordinary word fitting keeps native punctuation at the overflowing boundary", () => {
  // Canvas.dll 50005430..500054a9 can include one overflowing glyph and its following punctuation.
  const text = "a bcd,ef";
  const end = speechLineEnd(text, 0, 40, advances);
  expect(text.slice(0, end)).toBe("a bcd,");
  expect(text.slice(end, speechLineEnd(text, end, 40, advances))).toBe("ef");
});

test("word fitting backs up at spaces but hard-splits an unbroken long word", () => {
  const words = "a bcdef";
  const end = speechLineEnd(words, 0, 40, advances);
  expect(words.slice(0, end)).toBe("a ");
  expect(words.slice(end, speechLineEnd(words, end, 40, advances))).toBe(
    "bcde",
  );
  // Without a prior word boundary, the final overflowing glyph is not retained.
  expect(speechLineEnd("WWWWW", 0, 40, advances)).toBe(4);
});
