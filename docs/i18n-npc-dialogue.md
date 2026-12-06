# NPC dialogue localization (繁體中文 / zh-TW)

How openms NPC conversation text is localized to Traditional Chinese, the
translation source behind it, and the repeatable path for localizing the
remaining NPCs. For data-text names (items, skills, maps, NPCs, mobs) see the companion String.wz
data-text conversion work (`docs/i18n-string-conversion.md`, landing
separately); this document is only about the **conversation sentences** an NPC
speaks.

## Where NPC dialogue actually lives

NPC dialogue sentences are **not** in any WZ file. The Taiwan v113 `String.wz`
supplies NPC/item/map/skill/mob **names** only — it carries no conversation
text. Every spoken line originates as an English string literal inside the
hash-pinned Cosmic/HeavenMS scripts under
[`infra/gameplay-definitions/npc/`](../infra/gameplay-definitions/npc/) (708
files), which [`client/tools/npc-script-compiler.js`](../client/tools/npc-script-compiler.js)
lowers into an executable interaction program.

Those scripts are **byte-for-byte hash-pinned** against
[`infra/gameplay-definitions/manifest.json`](../infra/gameplay-definitions/manifest.json).
Editing them breaks the provenance contract and must be redone on every
upstream re-import, so they are never touched for localization.

## Translation source: decision

**Translate the English script literals to 繁體中文 (machine-translate, then
human-review) and author them through the dialogue overlay.** The overlay seam
replaces an NPC's compiled dialogue without touching the pinned upstream bytes.

Why not source a ready-made 繁中 script pack:

- The WZ client gives names, not dialogue — so it cannot be the source.
- Taiwan/Chinese private-server forks that ship translated `cm.send*` scripts
  are an unreliable source: they are typically Simplified Chinese, partial or
  diverged from this v83 Cosmic baseline, and of uncertain licensing and
  provenance. Importing them would also force re-deriving the hash-pinned
  script identities, defeating the provenance contract.
- If a **Simplified** `cm.send*` pack is ever located, convert it with the
  deterministic OpenCC pipeline from that companion work
  (`client/tools/opencc-convert.js`, `s2twp` variant) before authoring it as
  overlay text. This is the documented fallback, not the primary path.

The pilot (Robin, NPC 2003) was hand-translated using canonical Taiwan
MapleStory (新楓之谷) terminology. Proper nouns (town, job and NPC names) should
be reconciled against the active `String.wz` localization so dialogue mentions
match the localized name labels.

## The overlay seam

The authored-dialogue overlay replaces one original NPC's conversation:

- Author a closed definition validated by
  [`content/src/dialogue-definition.js`](../content/src/dialogue-definition.js).
- [`content/src/compile-dialogue.js`](../content/src/compile-dialogue.js)
  compiles it into the overlay record `catalog.dialogues[npcId]`.
- The server ranks the overlay **above** the compiled numeric script in
  [`resolveNpcRoute`](../server/src/interaction-npc-content.js) (precedence
  `duey → gachapon → maple-tv-name → authored-dialogue → numeric-script →
  standard-shop-fallback`). The untrusted overlay is re-validated whole by
  [`admitAuthoredDialogue`](../server/src/interaction-npc-authored.js) before it
  is served.

Nothing under `infra/gameplay-definitions/` changes; the overlay is a separate
release snapshot stored in PostgreSQL (see
[custom content](server/content.md)).

### Schema (extended for genuine dialogue)

| Bound           | Value | Note                                  |
| --------------- | ----- | ------------------------------------- |
| nodes           | ≤ 64  | dense, ordered ids `0..n-1`           |
| options/node    | ≤ 24  | a `sendSimple` menu can be large      |
| text/node       | ≤ 512 | characters                            |
| label/option    | ≤ 64  | characters                            |

**Markup.** Node text and option labels may carry only the renderer's
dependency-free colour/weight codes: `#b` `#g` `#r` `#d` `#k` `#e` `#n`. Every
other `#` token is rejected by both the authoring validator and the runtime
admitter, because:

- **Link rows** (`#L…#` / `#l`) are composed by the runtime from the option
  set; allowing them in text would let the client's choice parser desync from
  the server's declared choices.
- **Dependency-bearing tokens** (`#t #i #v #z #c` items, `#m` maps, `#p #@`
  NPCs, `#o` mobs, `#u #y #a` quests, `#f`/`#F` images, `#h`) would require a
  catalog dependency closure that the overlay does not perform.

Both bounds and the markup rule are enforced identically in the authoring
validator (`content/src/dialogue-definition.js`) and the runtime security
boundary (`server/src/interaction-npc-authored.js`). Keep them in lockstep.

## Eligibility: which NPCs can be overlaid

Only NPCs whose upstream script is **pure dialogue and navigation** —
`cm.sendNext` / `sendPrev` / `sendNextPrev` / `sendOk` / `sendSimple` /
`sendYesNo` / `sendAcceptDecline`, branching on the player's selection.

An NPC is **not** eligible if its script has gameplay effects the overlay
cannot carry: warps (`cm.warp`), item/meso grants, quest start/complete, shops
(`openShopNPC`), storage (`sendStorage`), job changes, etc. Overlaying such an
NPC would silently drop the effect. Example: NPC 2007 on Maple Road warps to
Lith Harbor, so it keeps its numeric script (English) until the overlay gains
an effects schema. Robin (2003) is pure text, so it is overlaid in full.

## Repeatable path (per NPC)

1. **Check eligibility** — read the upstream
   `infra/gameplay-definitions/npc/<id>.js`; confirm it only sends dialogue and
   branches. If it has any effect, stop (keep the numeric script).
2. **Translate** the literals to 繁中. Keep `#b/#g/#r/#d/#k/#e/#n` formatting;
   turn each `#L<n>#…#l` menu row into an entry in the node's `options` array;
   drop any dependency markup.
3. **Author** `content/overlays/dialogue/zh-tw/npc-<id>.js` exporting a
   definition `{ target: { source: "original", kind: "npc", id }, start, nodes }`
   within the bounds above. Model paged answers (`sendNextPrev`) as a follow-up
   node reached by a "繼續" option; loop terminal answers back with a
   "回到選單" option, matching the native menu loop.
4. **Register** it in
   [`content/overlays/dialogue/zh-tw/index.js`](../content/overlays/dialogue/zh-tw/index.js).
5. **Activate** against the local database:
   ```sh
   bun server/tools/activate-dialogue-overlay.js
   ```
   The tool saves, publishes and activates the overlays as the shared-world
   release. Run it while the world is idle (no character online). The
   schema-extended server must be deployed — an older build rejects
   >16-node or markup overlays as `CONTENT_MISMATCH`. Use `--deactivate` to
   clear the overlay release.
6. **Restart** `server:dev` (it loads the active release at startup) and
   `client:dev`, then open the NPC in game.

## Pilot

- **Robin, NPC 2003** — Beginner Helper, Maple Road: Snail Hunting Ground I
  (map 40000). The full 17-entry tutorial menu with its paged answers is
  translated in
  [`content/overlays/dialogue/zh-tw/npc-2003.js`](../content/overlays/dialogue/zh-tw/npc-2003.js)
  (27 nodes). A brand-new character's first helper now speaks 繁中.

The remaining Maple Road talking NPC a new character meets, 2007, is a
warp prompt and is intentionally not overlaid (see Eligibility).
