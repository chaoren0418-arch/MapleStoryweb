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

## Proper-noun reconciliation (繁中 terminology)

Dialogue proper nouns use canonical Taiwan 新楓之谷 names, reconciled against the
Taiwan v113 `String.wz` display names (the names the data-text 繁中化 work
brings on-screen — classic town/NPC content IDs are shared, so the v113 labels
are authoritative). The locked set used across every overlay:

| Concept        | Classic id | 繁中 (active)  | Older romanized (avoid) |
| -------------- | ---------- | -------------- | ----------------------- |
| Southperry     | map 60000  | 楓之港          | 南港                     |
| Lith Harbor    | 104000000  | 維多利亞港       | —                        |
| Henesys        | 100000000  | 弓箭手村         | 奇幻村                   |
| Ellinia        | 101000000  | 魔法森林         | —                        |
| Perion         | 102000000  | 勇士之村         | 佩里恩                   |
| Kerning City   | 103000000  | 墮落城市         | —                        |
| Athena Pierce  | npc 10200  | 赫麗娜           | 雅典娜‧派兒              |
| Grendel        | npc 10201  | 漢斯             | 格蘭帝斯                 |
| Dances w/Balrog| npc 10202  | 武術教練         | 向達奇                   |
| Dark Lord      | npc 10203  | 達克魯           | 黑暗之王                 |
| Black Magician | —          | 黑魔法師         | —                        |

**Pilot alignment.** The pilot (2003) originally used the older romanized set
(佩里恩 / 奇幻村 / 南港 / 雅典娜‧派兒 / 格蘭帝斯 / 黑暗之王). This batch rewrote
those proper nouns to the active names above so Robin and the NPCs a player
meets next (e.g. Rain) name towns and instructors identically. Only proper
nouns changed; the tutorial prose is unchanged.

**Maple Island local towns** have no stable v113 label (the v113 map ids were
reused after Big Bang), so Amherst (map 1010000, referenced by Rain / 12101) is
rendered phonetically as #b亞美斯#k. Revisit if a canonical label is adopted.

## Coverage — batch 2 (Maple Island / Maple Road + Henesys 弓箭手村)

Scope was derived authoritatively from `Map.wz` life placements (type `n`) on
continent 0 (Maple Island) and the 1000xxxxx maps (Henesys), intersected with
the NPCs that have a compiled script (only those can be overlaid — a scriptless
NPC shows only its ambient `String.wz` speak lines, a different seam). Each NPC
below was screened by reading its upstream script for non-dialogue effects.

### Localized this batch

| NPC id  | 繁中 name       | Location          | Notes                                   |
| ------- | --------------- | ----------------- | --------------------------------------- |
| 2003    | 羅賓            | Maple Road        | pilot; proper nouns realigned           |
| 12101   | 瑞恩            | Maple Road:Amherst| 3-page talk about the island            |
| 9000000 | 珀爾            | Maple Road:楓之港 | event menu + 6-game submenu (13 nodes)  |
| 1012116 | 弓箭手村草叢    | 弓箭手村          | hidden-street hint (1 node)             |
| 9010002 | 羅亞            | 弓箭手村          | self-intro; inlined name (dropped `#p`) |
| 9010021 | 狼魂‧萊克       | 弓箭手村          | event line                              |
| 2041017 | 飯輪‧鐵男       | 弓箭手村          | patissier; inlined item (dropped `#t`)  |
| 9000040 | 達利額          | 弓箭手村          | disabled-feature line                   |
| 9000041 | 繳納箱          | 弓箭手村          | disabled-feature line                   |

### Ineligible (keep numeric script) — effect the overlay cannot carry

| NPC id  | 繁中 name          | Effect                        |
| ------- | ------------------ | ----------------------------- |
| 2007    | 楓之谷管理者       | warp (維多利亞港)             |
| 2100    | 莎麗               | warp                          |
| 2101    | 希娜               | warp                          |
| 10200   | 赫麗娜             | warp (job instructor)         |
| 10201   | 漢斯               | warp (job instructor)         |
| 10202   | 武術教練           | warp (job instructor)         |
| 10203   | 達克魯             | warp (job instructor)         |
| 10204   | 卡伊琳             | warp (job instructor)         |
| 11000   | 賽德               | shop                          |
| 22000   | 桑克斯             | warp + item/meso grant        |
| 9101001 | 彼特               | warp + gainExp                |
| 1012000 | 弓手村計程車       | warp (transport)              |
| 1012002 | 比休斯             | item maker (gainItem/meso)    |
| 1012005 | 科洛伊             | gainItem (pet master)         |
| 1012006 | 寵物訓練師巴特斯   | gainItem (pet)                |
| 1012007 | 寵物訓練師巴羅德   | gainItem / gainTameness       |
| 1012008 | 凱茜               | gainItem (minigame)           |
| 1012009 | 倉庫李老闆         | storage                       |
| 1012100 | 赫麗娜             | job change + startQuest       |
| 1012103 | 美髮師娜塔麗       | setHair                       |
| 1012104 | 伯麗特             | setHair                       |
| 1012105 | 沃美妮             | setSkin                       |
| 1012112 | 達爾利             | warp + gainItem (party quest) |
| 1012115 | 弓箭手村草叢       | forceCompleteQuest            |
| 1012117 | 大頭沃爾德         | setHair                       |
| 1012119 | 王年海             | warp (training entrance)      |
| 1022101 | 露妮               | warp                          |
| 1032114 | 王年海             | warp (Ellinia entrance)       |
| 1052004 | 黛瑪院長           | setFace                       |
| 1052005 | 差不多醫生         | setFace                       |
| 1061009 | 次元之門           | starts party-quest instance   |
| 9000017 | 可可               | shop (sendDefault)            |
| 9000020 | 史匹奈爾           | warp + gainMeso (world tour)  |
| 9000021 | 加加               | warp                          |
| 9000036 | 幹員 E             | shop (sendDefault)            |
| 9010022 | 次元之鏡           | warp (dimensional mirror)     |
| 9102100 | —                  | gainItem (quest)              |
| 9102101 | —                  | gainItem (quest)              |
| 9200100 | Dr. Lenu           | setFace (lens)                |
| 9201001 | Nana               | quest start/complete + grants |
| 9201022 | 湯瑪斯             | warp (wedding)                |
| 9201132 | —                  | warp                          |
| 9209000 | 亞都蘭             | dynamic skill-book listing    |
| 9209001 | 美美               | warp (Free Market entrance)   |

Henesys-proper resident NPCs are almost all service NPCs (job / shop / storage /
hair / skin / cab / party-quest), so this seam localizes little there; the
eligible 弓箭手村 entries above are event/utility NPCs placed on those maps.
