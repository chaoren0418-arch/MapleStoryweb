import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  applySelfTranslatedName,
  tokenSignature,
} from "../tools/tms-quest-strings.js";

const OVERLAY = resolve(
  import.meta.dir,
  "../public/generated/tms-quest-strings.json",
);

function newCoverage() {
  return { selfTranslatedName: 0, tokenMismatches: [] };
}

describe("tokenSignature", () => {
  test("is order-independent and token-sensitive", () => {
    expect(tokenSignature("a #t2# b #t1#")).toBe(tokenSignature("#t1# #t2#"));
    expect(tokenSignature("plain text")).toBe("");
    expect(tokenSignature("#t1#")).not.toBe(tokenSignature("#t2#"));
  });
});

describe("applySelfTranslatedName", () => {
  test("fills a still-English name from the audited set", () => {
    const entry = {};
    const coverage = newCoverage();
    applySelfTranslatedName(
      entry,
      { id: "9999", englishName: "Fresh Start" },
      coverage,
      { "Fresh Start": "嶄新的開始" },
    );
    expect(entry.name).toBe("嶄新的開始");
    expect(coverage.selfTranslatedName).toBe(1);
  });

  test("never overrides a verbatim 台版 name", () => {
    const entry = { name: "台版原名" };
    const coverage = newCoverage();
    applySelfTranslatedName(
      entry,
      { id: "9999", englishName: "Fresh Start" },
      coverage,
      { "Fresh Start": "嶄新的開始" },
    );
    expect(entry.name).toBe("台版原名");
    expect(coverage.selfTranslatedName).toBe(0);
  });

  test("rejects a self-translation that alters reference tokens", () => {
    const entry = {};
    const coverage = newCoverage();
    applySelfTranslatedName(
      entry,
      { id: "4242", englishName: "Plain Name" },
      coverage,
      { "Plain Name": "壞的 #t1#" },
    );
    expect(entry.name).toBeUndefined();
    expect(coverage.tokenMismatches).toEqual([4242]);
  });

  test("ignores a non-CJK self-translation", () => {
    const entry = {};
    const coverage = newCoverage();
    applySelfTranslatedName(
      entry,
      { id: "9999", englishName: "Plain Name" },
      coverage,
      { "Plain Name": "Still English" },
    );
    expect(entry.name).toBeUndefined();
    expect(coverage.selfTranslatedName).toBe(0);
  });
});

describe("committed quest-strings overlay", () => {
  const overlay = JSON.parse(readFileSync(OVERLAY, "utf8"));

  test("localizes a 台版-sourced quest name verbatim", () => {
    expect(overlay.quests["1031"].name).toBe("希娜與莎麗");
    expect(overlay.quests["1000"].name).toBe("借來莎麗的鏡子");
  });

  test("localizes a no-source quest name via self-translation", () => {
    expect(overlay.quests["8000"].name).toBe("嶄新的人生");
    expect(overlay.quests["8020"].name).toBe("尤娜的購物測驗:開始");
  });

  test("no overlay quest name carries a resolving reference token", () => {
    for (const entry of Object.values(overlay.quests)) {
      if (typeof entry.name === "string") {
        expect(tokenSignature(entry.name)).toBe("");
      }
    }
  });
});
