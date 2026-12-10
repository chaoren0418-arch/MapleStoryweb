/**
 * Compile one authored ambient-speech table into the immutable overlay record
 * for its NPC. The record is a positional override: lines[i] / actions[a].lines[i]
 * replace the extracted manifest text at the same index when the NPC renders,
 * and are inert for any NPC absent from the selected world (the client only
 * consults catalog.npcSpeech when a matching template speaks). The release
 * admitter (shared/world-content.js admitNpcSpeech) re-validates these bounds
 * on both server and client before the overlay reaches the catalog.
 */
export function compileNpcSpeech(row) {
  const value = row.definition;
  return {
    kind: "npc-speech",
    npcId: value.target.id,
    lines: value.lines,
    actions: value.actions.map((action) => ({ lines: action.lines })),
  };
}
