/**
 * Compile one authored script-text table into the immutable overlay record for
 * its NPC. The record is an exact-source-keyed replacement table: at runtime the
 * server swaps a numeric script's rendered view text for `to` when the produced
 * text equals `from`, leaving the compiled script — and every gameplay effect it
 * dispatches — untouched. It is inert for any NPC absent from the selected world
 * and for any text that never matches. The release admitter
 * (shared/world-content.js admitNpcScriptText) re-validates these bounds on both
 * server and client before the overlay reaches the catalog.
 */
export function compileNpcScriptText(row) {
  const value = row.definition;
  return {
    kind: "npc-script-text",
    npcId: value.target.id,
    strings: value.strings.map((entry) => ({ from: entry.from, to: entry.to })),
  };
}
