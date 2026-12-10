import { test, expect } from "bun:test";
import { existsSync } from "node:fs";
import { keyStream, withWzIV } from "../src/assets/crypto.js";
import { extractTmsStrings } from "../tools/tms-strings.js";

// Portable crypto-mechanism checks: no original WZ required.
test("withWzIV scopes a non-default string IV and restores the default keystream", () => {
  const gms = Buffer.from(keyStream(64).subarray(0, 64));
  const tms = withWzIV("b97d63e9", () => {
    const stream = keyStream(64).subarray(0, 64);
    // A different seed produces a different output-feedback stream.
    expect(Buffer.from(stream).equals(gms)).toBe(false);
    return Buffer.from(stream);
  });
  // The default (GMS) path is byte-identical before and after the scoped call.
  expect(Buffer.from(keyStream(64).subarray(0, 64)).equals(gms)).toBe(true);
  // The scoped stream is cached per seed and stays stable across entries.
  withWzIV("B97D63E9", () => {
    expect(Buffer.from(keyStream(64).subarray(0, 64)).equals(tms)).toBe(true);
  });
});

test("withWzIV returns the callback result and restores on throw", () => {
  expect(withWzIV("b97d63e9", () => 42)).toBe(42);
  expect(() =>
    withWzIV("b97d63e9", () => {
      throw new Error("boom");
    }),
  ).toThrow("boom");
  // Default keystream still works after a throwing scoped call.
  expect(keyStream(16).length).toBeGreaterThanOrEqual(16);
});

test("withWzIV rejects a malformed IV seed", () => {
  expect(() => withWzIV("xyz", () => 0)).toThrow(/Invalid WZ string IV/);
  expect(() => withWzIV("b97d63e", () => 0)).toThrow(/Invalid WZ string IV/);
});

// Taiwan (TMS) v113 String.wz lives outside the repo on the integration machine
// (see docs/inputs.md and the reference-assets layout). Skip cleanly where it is
// absent so the suite stays portable.
const TMS_SOURCE = "D:/楓之谷web/參考資源/v113";
const HAS_TMS = existsSync(`${TMS_SOURCE}/String.wz`);

test.skipIf(!HAS_TMS)(
  "extractTmsStrings reads known 繁中 names from v113 under the TMS IV",
  () => {
    const report = extractTmsStrings({ source: TMS_SOURCE });
    expect(report.schemaVersion).toBe(1);
    expect(report.iv).toBe("b97d63e9");
    expect(report.version).toBe(113);
    expect(report.images["Consume.img"]["2000000"].name).toBe("紅色藥水");
    expect(report.images["Eqp.img"]["1302000"].name).toBe("劍");
    expect(report.images["Skill.img"]["1001004"].name).toBe("魔天一擊");
    // Npc.img records carry a nested `speak` object of ambient speak-bubble lines
    // (idle n0…, per-action s0/f0/w0…, default-talk d0/d1) for the overlay generator.
    const sera = report.images["Npc.img"]["2100"];
    expect(sera.name).toBe("莎麗");
    expect(sera.speak.n0).toBe("要晒的衣服怎麼這麼多呀～");
    expect(sera.speak.a0).toBe("希娜為什麼不幫我晒衣服呢？");
    const peter = report.images["Npc.img"]["9101001"];
    expect(peter.speak.w2).toBe(
      "我們兄弟都是教官，大哥羅傑，老三洛賓和我一起工作。",
    );
    // Schema-shape and coverage invariants.
    expect(report.coverage.total).toBe(
      Object.keys(report.images).reduce(
        (sum, img) => sum + Object.keys(report.images[img]).length,
        0,
      ),
    );
    expect(report.coverage.total).toBeGreaterThan(10000);
  },
);

// GMS v83 regression: the default keystream still decrypts the openms reference WZ.
const GMS_WZ = "D:/楓之谷web/參考資源/Maplestory-Client/String.wz";
test.skipIf(!existsSync(GMS_WZ))(
  "default GMS keystream still decrypts the reference v83 String.wz",
  async () => {
    const { WzArchive } = await import("../src/assets/wz.js");
    const { parseImage, at, value } = await import("../src/assets/image.js");
    const archive = new WzArchive(GMS_WZ, 83);
    try {
      const root = parseImage(archive.imageReader("Consume.img"));
      expect(value(at(root, "2000000"), "name", null)).toBe("Red Potion");
    } finally {
      archive.close();
    }
  },
);
