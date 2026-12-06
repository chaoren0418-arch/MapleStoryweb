import { existsSync } from "node:fs";
import { basename, resolve } from "node:path";
import { deflateSync } from "node:zlib";
import { withWzIV } from "../src/assets/crypto.js";
import { parseImage, at, resolveNode, value } from "../src/assets/image.js";
import { decodeCanvas } from "../src/assets/canvas.js";
import { WzArchive } from "../src/assets/wz.js";
import { parseFlags } from "./source-options.js";

// UI.wz "baked-text" sprites (window title/label bitmaps, shared Bt* buttons)
// are region-localized art: a Taiwan v113 UI.wz carries繁中 glyphs burned into the
// same sprite paths openms already extracts from the GMS v83 UI.wz. This tool reads
// the繁中 sprite bitmaps and emits an override table addressable by the SAME
// `image("UI", <img>)` convergence point + sprite sub-path. It reads only display
// artwork, never gameplay authority. See AGENTS.md, docs/inputs.md and
// docs/ui-text-localization.md ("備用遷移方式") for provenance.
//
// Compatibility gate (the central risk): v83 and v113 sprite geometry can differ
// (text length, region layout). This producer reads BOTH archives and emits a path
// ONLY when the v113 Canvas has the identical width×height as the v83 Canvas at the
// same path. Mismatched or missing sprites are recorded in the report and left
// English, so the consumer never changes a sprite's size and cannot shift layout.
//
// Crypto decoupling: v113 pixels are decoded here, under the v113 IV, and re-encoded
// as a plain-zlib BGRA (format 2, scale 0) data envelope. The consumer (extract.js)
// decodes that envelope under the DEFAULT GMS keystream — it needs no v113 crypto and
// no withWzIV. Decoded RGBA is byte-identical to the original v113 canvas (verified).

const DEFAULT_VERSION = 113;
const DEFAULT_IV = "b97d63e9";
// Bound a single branch walk; UI.wz branches are well under this.
const MAX_NODES_PER_BRANCH = 100000;
const RGBA_FORMAT = 2; // straight BGRA8888 in storage; decodeUnscaled swaps to RGBA.
const RGBA_SCALE = 0; // factor 1: no coordinate expansion.

// Target branch roots per UI.wz image. Every Canvas leaf under a root is a
// candidate; the dimension gate decides which are emitted. Scoped to the B-class
// priorities in docs/ui-text-localization.md (shared Bt* buttons + the windows whose
// titles/labels are baked). Login.img is deliberately excluded: its sign-in buttons
// are DOM (already繁中 via i18n) and its baked art is heavily region-customized
// (geometry mismatch), so the gate would reject it anyway — see the docs findings.
const DEFAULT_TARGETS = {
  "Basic.img": [
    "BtOK",
    "BtOK2",
    "BtCancel",
    "BtCancel2",
    "BtYes",
    "BtNo",
    "BtClose",
    "BtClose2",
    "BtMin",
    "BtMax",
    "BtClaim",
    "BtQGiveup",
    "BtMacro",
    "BtHide",
    "Notice3",
    "Notice4",
    "YesNo3",
  ],
  "UIWindow.img": [
    "Stat",
    "Equip",
    "Shop",
    "Trunk",
    "Quest",
    "SkillMacro",
    "EnchantSkill",
    "TradingRoom",
    "MonsterBook",
    "Title",
    "MiniMap",
    "UserInfo",
  ],
};

/** Build a plain-zlib BGRA (format 2, scale 0) data envelope from straight RGBA.
 * decodeCanvas() reads format-2 storage as B,G,R,A per pixel (canvas.js
 * decodeUnscaled), so we store the swapped order; the standard zlib stream (0x78
 * header) is accepted by compressedBytes() without any keystream XOR. */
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

/** Collect every Canvas leaf under a branch root: path -> resolved Canvas node.
 * Mirrors ui-data.js branchBundle traversal (resolve UOLs; Canvas nodes are leaves).
 * Returns null when the branch root is absent. Deterministic and node-bounded. */
function collectCanvases(root, branch) {
  let start;
  try {
    start = branch ? at(root, branch) : root;
  } catch {
    return null;
  }
  const out = Object.create(null);
  const stack = [{ node: start, path: branch }];
  let visited = 0;
  while (stack.length) {
    if (++visited > MAX_NODES_PER_BRANCH) {
      throw new Error(`UI branch exceeds node budget: ${branch}`);
    }
    const { node: raw, path } = stack.pop();
    let node;
    try {
      node = resolveNode(raw);
    } catch {
      continue; // unresolved UOL: skip, never fabricate
    }
    if (node.type === "Canvas") {
      out[path] = node;
      continue;
    }
    for (const [name, child] of Object.entries(node.children)) {
      stack.push({ node: child, path: path ? `${path}/${name}` : name });
    }
  }
  return out;
}

/** Open and parse one UI.wz image, optionally under a scoped IV. Returns the parsed
 * root node, or null when the image is absent. The caller closes nothing; the archive
 * is opened and closed within this call. */
function openImage(archivePath, version, iv, imageName) {
  const read = () => {
    const archive = new WzArchive(archivePath, version);
    try {
      if (!archive.entries.has(imageName)) return null;
      return parseImage(archive.imageReader(imageName));
    } finally {
      archive.close();
    }
  };
  return iv ? withWzIV(iv, read) : read();
}

/** @param {string} source @returns {string} resolved path to a UI.wz */
function resolveUiWz(source) {
  return basename(source).toLowerCase() === "ui.wz"
    ? resolve(source)
    : resolve(source, "UI.wz");
}

/** Gate one GMS canvas against its TMS counterpart and, when the geometry matches,
 * build the overlay entry (decoded under the already-active TMS IV). Records every
 * outcome in `ctx.report`. Returns the entry or null.
 * @param {{imageName:string, path:string, report:object}} ctx */
function buildEntry(ctx, gmsNode, tmsNode) {
  const { imageName, path, report } = ctx;
  if (!tmsNode) {
    report.missingInTms.push(`${imageName}/${path}`);
    return null;
  }
  if (gmsNode.width !== tmsNode.width || gmsNode.height !== tmsNode.height) {
    report.sizeMismatch.push(
      `${imageName}/${path} (v83 ${gmsNode.width}x${gmsNode.height} vs v113 ${tmsNode.width}x${tmsNode.height})`,
    );
    return null;
  }
  const decoded = decodeCanvas(tmsNode);
  const origin = value(tmsNode, "origin", { x: 0, y: 0 });
  return {
    width: decoded.width,
    height: decoded.height,
    format: RGBA_FORMAT,
    scale: RGBA_SCALE,
    origin: { x: origin.x, y: origin.y },
    data: encodeBgraZlib(decoded.rgba).toString("base64"),
  };
}

/** Build the overlay table for one UI.wz image across its target branches.
 * @param {{imageName:string, gmsRoot:object, tmsRoot:object, iv:string, report:object}} ctx */
function buildImageTable(ctx, branches) {
  const { imageName, gmsRoot, tmsRoot, iv, report } = ctx;
  const table = Object.create(null);
  for (const branch of branches) {
    const gmsCanvases = collectCanvases(gmsRoot, branch);
    if (!gmsCanvases) continue; // branch absent in GMS: not our target
    // Decode the TMS canvases for this branch under the scoped IV in one pass.
    withWzIV(iv, () => {
      const tmsCanvases = collectCanvases(tmsRoot, branch);
      for (const [path, gmsNode] of Object.entries(gmsCanvases)) {
        const entry = buildEntry(
          { imageName, path, report },
          gmsNode,
          tmsCanvases?.[path],
        );
        if (entry) {
          table[path] = entry;
          report.replaced.push(`${imageName}/${path}`);
        }
      }
    });
  }
  return table;
}

/**
 * Read a Taiwan (TMS) UI.wz and build the繁中 sprite override table, gated by
 * geometry against a GMS (v83) UI.wz.
 * @param {{source:string, gms:string, version?:number, iv?:string, targets?:Record<string,string[]>}} options
 */
export function extractTmsUi({
  source,
  gms,
  version = DEFAULT_VERSION,
  iv = DEFAULT_IV,
  targets = DEFAULT_TARGETS,
}) {
  const tmsWz = resolveUiWz(source);
  const gmsWz = resolveUiWz(gms);
  if (!existsSync(tmsWz)) throw new Error(`TMS UI.wz not found at ${tmsWz}`);
  if (!existsSync(gmsWz)) throw new Error(`GMS UI.wz not found at ${gmsWz}`);

  const images = Object.create(null);
  const report = { replaced: [], sizeMismatch: [], missingInTms: [] };
  const coverage = Object.create(null);
  let total = 0;

  for (const [imageName, branches] of Object.entries(targets)) {
    const gmsRoot = openImage(gmsWz, 83, null, imageName);
    if (!gmsRoot) continue;
    // The whole TMS archive read runs under its IV: entry names AND canvas chunks.
    const tmsRoot = withWzIV(iv, () =>
      openImage(tmsWz, version, iv, imageName),
    );
    if (!tmsRoot) continue;
    const table = buildImageTable(
      { imageName, gmsRoot, tmsRoot, iv, report },
      branches,
    );
    const count = Object.keys(table).length;
    if (count) {
      images[imageName] = table;
      coverage[imageName] = count;
      total += count;
    }
  }
  coverage.total = total;
  report.replaced.sort();
  report.sizeMismatch.sort();
  report.missingInTms.sort();
  return {
    schemaVersion: 1,
    source: `${source} (TMS v${version})`,
    gms,
    iv,
    version,
    images,
    coverage,
    report,
  };
}

async function main() {
  const flags = parseFlags(process.argv.slice(2), {
    source: { type: "string" },
    gms: { type: "string" },
    out: { type: "string" },
    version: { type: "string", default: String(DEFAULT_VERSION) },
    iv: { type: "string", default: DEFAULT_IV },
    help: { type: "boolean" },
  });
  if (flags.help || !flags.source || !flags.gms || !flags.out) {
    console.log(
      "bun client/tools/tms-ui.js --source DIR --gms DIR --out FILE [--version 113] [--iv b97d63e9]\n" +
        "Reads a Taiwan (TMS) UI.wz and writes a繁中 sprite override table for extract.js --tms-ui.\n" +
        "--source: Taiwan client dir containing UI.wz (or the .wz path itself).\n" +
        "--gms: GMS v83 client dir containing UI.wz (the same --assets extract.js uses); geometry gate.\n" +
        "--out: output JSON path (keep outside docs/validation; use a scratch/ignored path).",
    );
    if (!flags.help) process.exitCode = 1;
    return;
  }
  const version = Number(flags.version);
  if (!Number.isInteger(version) || version < 1 || version > 1000) {
    throw new Error(`Invalid --version ${flags.version}`);
  }
  if (!/^[0-9a-fA-F]{8}$/.test(flags.iv)) {
    throw new Error(`Invalid --iv ${flags.iv} (expected eight hex digits)`);
  }
  const result = extractTmsUi({
    source: flags.source,
    gms: flags.gms,
    version,
    iv: flags.iv.toLowerCase(),
  });
  await Bun.write(resolve(flags.out), JSON.stringify(result, null, 2) + "\n");
  console.log(`TMS UI sprites → ${resolve(flags.out)}`);
  for (const imageName of Object.keys(result.images)) {
    console.log(`  ${imageName.padEnd(16)} ${result.coverage[imageName]}`);
  }
  console.log(`  ${"replaced".padEnd(16)} ${result.report.replaced.length}`);
  console.log(
    `  ${"sizeMismatch".padEnd(16)} ${result.report.sizeMismatch.length}`,
  );
  console.log(
    `  ${"missingInTms".padEnd(16)} ${result.report.missingInTms.length}`,
  );
}

if (import.meta.main) await main();
