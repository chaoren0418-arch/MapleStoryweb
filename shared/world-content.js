/** Apply an authenticated release overlay without altering the extracted catalog. */
function validateOverlay(base, overlay) {
  if (
    overlay?.schemaVersion !== 1 ||
    overlay.baseAssetBuildId !== base.buildId
  ) {
    throw new Error("World release asset build mismatch");
  }
  for (const key of [
    "maps",
    "baseMaps",
    "mapNames",
    "monsters",
    "quests",
    "mobNames",
  ]) {
    validateIndex(overlay[key]);
  }
  for (const key of ["drops", "dialogues", "npcSpeech", "npcScriptText"]) {
    validateTargetIndex(overlay[key] ?? {});
  }
  admitNpcSpeech(overlay.npcSpeech ?? {});
  admitNpcScriptText(overlay.npcScriptText ?? {});
  for (const [key, original] of [
    ["maps", base.maps],
    ["monsters", base.monsters],
    ["quests", base.quests.records],
  ]) {
    for (const id of Object.keys(overlay[key])) {
      if (Object.hasOwn(original, id)) {
        throw new Error("World release overrides an original identity");
      }
    }
  }
}

function validateIndex(value) {
  if (
    !value ||
    typeof value !== "object" ||
    Array.isArray(value) ||
    Object.keys(value).length > 128
  ) {
    throw new Error("World release index exceeds bounds");
  }
  for (const id of Object.keys(value)) {
    if (!/^8\d{8}$/.test(id)) {
      throw new Error("Invalid custom runtime identity");
    }
  }
}

/** Drop tables and conversations address original and custom runtime identities alike. */
function validateTargetIndex(value) {
  if (
    !value ||
    typeof value !== "object" ||
    Array.isArray(value) ||
    Object.keys(value).length > 2048
  ) {
    throw new Error("World release index exceeds bounds");
  }
  for (const id of Object.keys(value)) {
    if (!/^[1-9]\d{1,8}$/.test(id)) {
      throw new Error("Invalid world content target identity");
    }
  }
}

/**
 * Re-validate ambient-speech overlay records at release admission, on both the
 * server and the client (applyWorldContent runs in both). Keep these bounds
 * byte-identical to validateNpcSpeechDefinition in content/src/npc-speech-definition.js:
 * the authoring validator and this admitter are the two copies of one rule, so
 * a release can never seat text the authoring layer would have rejected.
 */
const NPC_SPEECH_BOUNDS = Object.freeze({ lines: 32, actions: 16, text: 256 });

/** A plain object with exactly `keyCount` own keys (no prototype pollution vectors). */
function speechRecord(value, keyCount) {
  return (
    !!value &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    Object.keys(value).length === keyCount
  );
}

function admitNpcSpeech(index) {
  for (const record of Object.values(index)) {
    if (
      !speechRecord(record, 2) ||
      !Array.isArray(record.actions) ||
      record.actions.length > NPC_SPEECH_BOUNDS.actions
    ) {
      throw new Error("Invalid NPC speech overlay record");
    }
    admitSpeechLines(record.lines);
    for (const action of record.actions) {
      if (!speechRecord(action, 1)) {
        throw new Error("Invalid NPC speech action");
      }
      admitSpeechLines(action.lines);
    }
  }
}

function admitSpeechLines(lines) {
  if (!Array.isArray(lines) || lines.length > NPC_SPEECH_BOUNDS.lines) {
    throw new Error("Invalid NPC speech line table");
  }
  for (const line of lines) admitSpeechLine(line);
}

function admitSpeechLine(line) {
  if (line === null) return;
  const text = line?.text;
  if (
    !speechRecord(line, 1) ||
    typeof text !== "string" ||
    text.length < 1 ||
    text.length > NPC_SPEECH_BOUNDS.text ||
    !text.isWellFormed() ||
    text.includes("\u0000")
  ) {
    throw new Error("Invalid NPC speech line");
  }
}

/**
 * Re-validate script-text overlay records at release admission, on both server
 * and client. Keep byte-identical to validateNpcScriptTextDefinition in
 * content/src/npc-script-text-definition.js: the authoring validator and this
 * admitter are the two copies of one rule.
 */
const NPC_SCRIPT_TEXT_BOUNDS = Object.freeze({ entries: 64, text: 4096 });
const LINK_ROW = /#L\d+#/g;

function admitNpcScriptText(index) {
  for (const record of Object.values(index)) {
    if (
      !speechRecord(record, 1) ||
      !Array.isArray(record.strings) ||
      record.strings.length < 1 ||
      record.strings.length > NPC_SCRIPT_TEXT_BOUNDS.entries
    ) {
      throw new Error("Invalid NPC script-text overlay record");
    }
    const seen = new Set();
    for (const entry of record.strings) {
      admitScriptTextString(entry);
      if (seen.has(entry.from)) {
        throw new Error("Duplicate source string in script-text overlay");
      }
      seen.add(entry.from);
    }
  }
}

function admitScriptTextString(entry) {
  if (!speechRecord(entry, 2)) {
    throw new Error("Invalid NPC script-text entry");
  }
  for (const value of [entry.from, entry.to]) {
    if (
      typeof value !== "string" ||
      value.length < 1 ||
      value.length > NPC_SCRIPT_TEXT_BOUNDS.text ||
      !value.isWellFormed() ||
      value.includes("\u0000")
    ) {
      throw new Error("Invalid NPC script-text string");
    }
  }
  const links = (value) => value.match(LINK_ROW)?.length ?? 0;
  if (links(entry.from) !== links(entry.to)) {
    throw new Error("Script-text replacement changes #L link rows");
  }
}

export function applyWorldContent(base, overlay) {
  validateOverlay(base, overlay);
  const presentation = inheritedMapPresentation(base, overlay);
  return {
    ...base,
    ...presentation,
    maps: { ...base.maps, ...overlay.maps },
    mapNames: { ...base.mapNames, ...overlay.mapNames },
    monsters: { ...base.monsters, ...overlay.monsters },
    drops: mergedDrops(base, overlay.drops ?? {}),
    dialogues: { ...(base.dialogues ?? {}), ...overlay.dialogues },
    npcSpeech: { ...(base.npcSpeech ?? {}), ...overlay.npcSpeech },
    npcScriptText: {
      ...(base.npcScriptText ?? {}),
      ...overlay.npcScriptText,
    },
    quests: {
      ...base.quests,
      records: { ...base.quests.records, ...overlay.quests },
      strings: {
        ...base.quests.strings,
        mob: { ...base.quests.strings.mob, ...overlay.mobNames },
      },
    },
    communityMaps: Object.keys(overlay.maps).map((id) => ({
      id: Number(id),
      name: overlay.mapNames[id],
    })),
  };
}

/** Authored rows extend the original table or replace it wholesale for that target. */
function mergedDrops(base, overlay) {
  const mobs = { ...base.drops?.mobs };
  for (const [id, entry] of Object.entries(overlay)) {
    const inherited = base.drops?.mobs?.[id];
    const rows =
      entry.mode === "replace"
        ? entry.rows
        : [...(inherited?.rows ?? []), ...entry.rows];
    mobs[id] = { ...inherited, rows };
  }
  return { schemaVersion: base.drops?.schemaVersion ?? 1, ...base.drops, mobs };
}

function inheritedMapPresentation(base, overlay) {
  const minimaps = { ...base.ui.minimaps };
  const audioMaps = { ...base.audiovisual.maps };
  for (const [id, baseId] of Object.entries(overlay.baseMaps)) {
    if (
      !/^\d{9}$/.test(baseId) ||
      !Object.hasOwn(base.maps, baseId) ||
      !Object.hasOwn(overlay.maps, id)
    ) {
      throw new Error("Invalid custom map base identity");
    }
    const minimap = base.ui.minimaps[baseId];
    if (minimap) {
      minimaps[id] = {
        ...minimap,
        mapName: overlay.mapNames[id],
        namesMapId: Number(id),
      };
    }
    audioMaps[id] = base.audiovisual.maps[baseId];
  }
  if (
    Object.keys(overlay.baseMaps).length !== Object.keys(overlay.maps).length
  ) {
    throw new Error("Missing custom map base identity");
  }
  return {
    ui: { ...base.ui, minimaps },
    audiovisual: { ...base.audiovisual, maps: audioMaps },
  };
}

/** Both handshake directions pin the selected world release independently of the base build. */
export function sameWorldIdentity(message, content) {
  return (
    message.rulesHash === content.rulesHash &&
    message.assetBuildId === content.assetBuildId &&
    message.worldContentHash === content.worldContent?.sha256
  );
}
