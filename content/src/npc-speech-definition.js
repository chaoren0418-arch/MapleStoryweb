import {
  enumeration,
  integer,
  list,
  record,
  requireContent,
  text,
} from "./validation.js";

/**
 * An NPC ambient-speech overlay localises the floating bubble lines an NPC
 * utters on its own (server/src/field-npcs.js advanceNpc/setSpeech), without
 * touching the wire protocol: the server still sends only {actionIndex,
 * lineIndex}; the client resolves the bubble text locally and, when this
 * overlay is present for the NPC, reads the authored text at the same index
 * instead of the extracted manifest line (client/src/npc/npc-world-presentation.js).
 *
 * The overlay is positional and inert beyond the manifest: lines/actions that
 * have no manifest counterpart are never read, and a `null` entry keeps the
 * original line. Bounds below are re-checked at release admission by
 * admitNpcSpeech (shared/world-content.js); keep the two rules identical.
 */
const NPC_SPEECH_LIMITS = Object.freeze({
  identity: 999999999,
  lines: 32,
  actions: 16,
  text: 256,
});

/** Authored ambient speech keeps a bounded, index-aligned text table for one NPC. */
export function validateNpcSpeechDefinition(value) {
  record(value, ["target", "lines", "actions"]);
  record(value.target, ["source", "kind", "id"], [], "target");
  enumeration(value.target.source, ["original"], "target/source");
  enumeration(value.target.kind, ["npc"], "target/kind");
  integer(value.target.id, 1, NPC_SPEECH_LIMITS.identity, "target/id");
  validateSpeechLines(value.lines, "lines");
  const actions = list(value.actions, NPC_SPEECH_LIMITS.actions, "actions");
  for (const [index, action] of actions.entries()) {
    const path = `actions/${index}`;
    record(action, ["lines"], [], path);
    validateSpeechLines(action.lines, `${path}/lines`);
  }
  requireContent(
    value.lines.length > 0 || actions.some((action) => action.lines.length > 0),
    "NPC speech overlay carries no lines",
  );
}

/** A positional override table: each entry is a {text} replacement or null to keep the original. */
function validateSpeechLines(value, path) {
  const lines = list(value, NPC_SPEECH_LIMITS.lines, path);
  for (const [index, line] of lines.entries()) {
    if (line === null) continue;
    record(line, ["text"], [], `${path}/${index}`);
    text(line.text, NPC_SPEECH_LIMITS.text, `${path}/${index}/text`);
  }
}
