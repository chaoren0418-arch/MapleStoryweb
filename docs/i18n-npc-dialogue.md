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

| Bound        | Value | Note                             |
| ------------ | ----- | -------------------------------- |
| nodes        | ≤ 64  | dense, ordered ids `0..n-1`      |
| options/node | ≤ 24  | a `sendSimple` menu can be large |
| text/node    | ≤ 512 | characters                       |
| label/option | ≤ 64  | characters                       |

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

## Effects schema (warp)

The base overlay carries prose only, so an NPC whose upstream script has a
gameplay effect kept its English numeric script (see Eligibility). The **effects
schema** lets an option declare a bounded gameplay effect, localizing a
service NPC **without dropping the effect**. The first effect is `warp` — a
field transition — the most common one (ferry/tutorial exits, job-instructor
rooms, taxis, Free Market entrances). Other effects (`gainItem`, `gainMeso`,
`startQuest`, shop, job, hair) remain out of schema until warp proves the shape.

**Shape (additive, optional).** An option may carry one optional `effect`:

```js
{ label: "好,送我過去", next: null, effect: { kind: "warp", mapId: 104000000, portal: 0 } }
```

| Field  | Bound                                          | Note                                             |
| ------ | ---------------------------------------------- | ------------------------------------------------ |
| kind   | `"warp"`                                       | the only admitted effect                         |
| mapId  | int `0..999999999`                             | a catalog map id                                 |
| portal | optional: int `0..2147483647`, or string ≤ 128 | portal id / authored name; absent = random spawn |

An option carrying an effect is **terminal** (`next: null`): choosing it hands
the player to the warp authority and the conversation ends. This mirrors the
numeric `cm.warp(mapId, portal)` / `cm.warp(mapId)` 1-vs-2-argument distinction
(`client/src/npc/npc-script-authority.js` `warpEffect`). Because the schema is
additive, the 114 existing effect-free overlays stay valid unchanged.

**Security — two enforced layers, plus the authority.** The warp is never
trusted from the overlay:

1. **Shape/bounds**, enforced byte-identically in the authoring validator
   (`validateOptionEffect`) and the runtime admitter
   (`admittedWarpEffect` in `interaction-npc-authored.js`) — exactly the lockstep
   the markup rule already uses.
2. **Legal map id**, re-validated at the admission layer
   (`admitAuthoredDialogue` via a `mapExists` predicate built from
   `catalog.maps` in `resolveNpcRoute`) and again before travel
   (`applyAuthoredWarp`). An illegal `mapId` is refused as `CONTENT_MISMATCH`.
3. **Authority**, the same path the numeric script uses: the admitted warp
   lowers to the identical destination `{ kind:"warp", mapId, portal|randomSpawn }`
   and commits through `world.transition` → `server/src/field-transition.js`,
   which prepares the destination field and resolves the portal (an unreachable
   target is refused there). The overlay carries no map/XY and bypasses nothing.

Tests cover both directions: an overlay warp lowers to the same authority call
and destination shape as `cm.warp`, and an illegal `mapId` / malformed /
non-terminal effect is refused (`content/test/dialogue.test.js`,
`server/test/npc-authored-dialogue.test.js`).

**Pilot — NPC 2101 (希娜 / Heena).** Maple Road, lower level of the training
camp; her script asks a yes/no, then on yes shows a confirmation line and
`cm.warp(3, 0)` to map 3 (菇菇村訓練所出口). The overlay
(`content/overlays/dialogue/zh-tw/npc-2101.js`) is the first to carry a warp
effect: declining reproduces her sendOk line, accepting warps via the authority.

Per the dialogue-source rule (prefer the Taiwan **TWMSv113** script's actual
繁中 wording; see [Translation source](#translation-source-decision)), 希娜's
text is copied verbatim from `參考資源/TWMSv113/scripts/npc/2101.js`, which already
ships her lines in 繁體中文 — only the yes/no choice labels are authored (the
native buttons carry no script text). NPC 2007 (楓之谷管理者) was the first
candidate, but its v113 script is an empty `cm.dispose()` (removed post-Big-Bang),
so it has no 台版 text to copy; 希娜 was chosen because her v113 lines are intact.
The remaining warp NPCs (莎麗 2100, job instructors 10200–10204, taxis, Free
Market entrances) can follow this pattern.

## Ambient floating-bubble speech (`npc-speech` overlay)

The overlay above covers **click dialogue** (`catalog.dialogues`). It does **not**
cover an NPC's **ambient floating speech** — the bubbles an idle NPC pops on its
own. That text does not live in the catalog: it is in each map manifest at
`life.templates["npc:<padded id>"].speech` (`lines[]` plus per-action
`actions[].lines[]`, each `{ index, key, text }`). The server never sends the
text; `server/src/field-npcs.js` picks an index and sends only
`{ actionIndex, lineIndex }`, and the **client** resolves the text from its own
manifest copy (`client/src/npc/npc-world-presentation.js` `prepareLines`).

**Approach — Option C, no wire-protocol change.** A new `npc-speech` content
kind carries a per-NPC override table into `catalog.npcSpeech[<npc id>]` through
the same release path as dialogues (`applyWorldContent`). At bubble resolution
the client, for an NPC that has an override, substitutes the authored text at
the matching `(line index)` / `(action index, line index)`; otherwise it keeps
the extracted manifest line. The override is **positional and inert**: a `null`
entry keeps the original line, and any entry with no manifest counterpart is
never read (iteration is driven by the manifest). Because the server still
drives the bubble by index, no packet changes.

**Shape.** The authored definition mirrors the manifest, text only:

```js
{
  target: { source: "original", kind: "npc", id: 2101 },
  lines: [{ text: "今天的天氣真不錯～" }, null, ...],        // positional, index-aligned
  actions: [{ lines: [{ text: "噗嗤～！" }] }, ...],          // in manifest action order
}
```

| Field   | Bound                               | Note                                      |
| ------- | ----------------------------------- | ----------------------------------------- |
| lines   | array ≤ 32; each `{text}` or `null` | idle lines; `null` keeps the original     |
| actions | array ≤ 16; each `{ lines }`        | per-action lines, same bounds, same order |
| text    | string 1..256, well-formed          | the 繁中 replacement line                 |

**Security — same three-layer model as warp.** The overlay is untrusted:

1. **Shape/bounds**, enforced byte-identically in the authoring validator
   (`validateNpcSpeechDefinition`, `content/src/npc-speech-definition.js`) and
   the release admitter (`admitNpcSpeech` in `shared/world-content.js`).
2. **Admission on both sides**: `applyWorldContent` runs `admitNpcSpeech` on the
   server when the release is built **and** on the client when it loads the
   catalog, so neither trusts the other. The top-level key is re-checked as a
   bounded target identity (`/^[1-9]\d{1,8}$/`, ≤ 1024).
3. **No new authority**: ambient speech grants nothing (no warp/item/quest), so
   the client only swaps display text at an index the manifest already drives;
   the utterance budget (`MAX_UTTERANCES`) still applies.

Keying note: the overlay keys by the **unpadded numeric** NPC id (e.g. `2101`),
the same key `resolveNpcRoute` uses for `catalog.dialogues`; the client
normalises the padded manifest `originalId` (`"0002101"`) with `Number(...)`.

**Pilot — NPC 2101 (希娜 / Heena), 楓葉島 map `000000002`.** Her idle/action
bubbles are localized by `content/overlays/npc-speech/zh-tw/npc-speech-2101.js`.
Text is copied **verbatim** from Taiwan v113 `String.wz` `Npc.img/2101` speak
keys (`n0`/`n1`/`n2`; `s0`/`s1`/`s2`, `b0`, `c0`) — the keys the GMS v83
`Npc.wz` `0002101.img` `info/speak` + `<action>/speak` references resolve to —
with action order `smile0, smile1, bewildered, cry` matching the manifest. This
is independent of her **dialogue** overlay (`npc-2101`, warp): an NPC may carry
both, so the ids are namespaced `npc-speech-<id>` to avoid a release collision.

**Activation.** `server/tools/activate-dialogue-overlay.js` seats **both**
kinds in one world release (activation replaces the whole selection, so they
must publish together). The ambient catalogue is
`content/overlays/npc-speech/zh-tw/index.js` (`NPC_SPEECH_OVERLAYS`).

**Source-tool follow-up.** `client/tools/tms-strings.js` extracts only `Npc.img`
`name`/`func`; the ambient speak keys (`n*`/`s*`/`b*`/`c*`) are not yet
extracted by it. The pilot was authored by reading v113 `String.wz`/`Npc.wz`
directly. Extending `tms-strings.js` to emit the speak-key table for batch
authoring is a follow-up.

Tests: `content/test/npc-speech.test.js` (validator + compile), and the
`npcSpeech` cases in `server/test/world-content.test.js` (admission bounds and
the full save → publish → release → catalog path).

## Eligibility: which NPCs can be overlaid

Only NPCs whose upstream script is **pure dialogue and navigation** —
`cm.sendNext` / `sendPrev` / `sendNextPrev` / `sendOk` / `sendSimple` /
`sendYesNo` / `sendAcceptDecline`, branching on the player's selection.

An NPC is **not** eligible if its script has gameplay effects the overlay
cannot carry: item/meso grants, quest start/complete, shops
(`openShopNPC`), storage (`sendStorage`), job changes, etc. Overlaying such an
NPC would silently drop the effect. Robin (2003) is pure text, so it is
overlaid in full.

The one effect the overlay **can** now carry is **warp**: an NPC whose only
effect is `cm.warp` is localizable through the [Effects schema](#effects-schema-warp)
above. NPC 2101 (希娜) on Maple Road is the warp pilot; NPC 2007 was the blocked
example but its v113 script is empty, so 希娜 (intact v113 lines) was chosen.
NPCs with any other effect (or warp _plus_ a grant/quest, e.g. 22000, 9101001, 1012112) still keep their numeric script until that effect enters the schema.

### Deterministic eligibility scan

Eligibility is decided by a reproducible scanner,
[`docs/tools/classify-npc-dialogue.js`](tools/classify-npc-dialogue.js), run over
all 708 upstream scripts (it never modifies them):

```sh
bun docs/tools/classify-npc-dialogue.js \
  --src infra/gameplay-definitions/npc --out <scratch>/npc-classify.json
```

A script is **eligible** only if every effect signal is absent. The scanner
checks three surfaces, because effects do not only appear as `cm.<method>`:

- **`cm.<method>` calls** — any state-mutating / shop / storage / special-UI /
  free-input / audiovisual / event-machinery method disqualifies (warp,
  gainItem, gainMeso, startQuest, openShopNPC, sendStorage, teachSkill,
  changeJobById, setHair/Face/Skin, doGachapon, sendGetNumber/Text, message,
  getEventManager, …). Pure display (`send*`) plus read-only queries remain.
- **Non-`cm` calls** on the objects a script reaches via
  `cm.getPlayer()`/`getClient()`/`getMap()` — e.g. `.levelUp()`, `.sendPacket()`,
  `.changeMap()`, `.spawnMonsterOnGroundBelow()`, `.destroyNPC()`, guild
  mutators. These are invisible to a `cm.`-only scan; the hardened scanner
  matches them as bare `.method(` tokens.
- **`Java.type(` escape hatch** — any raw-engine access disqualifies.

Scripts that only read player/world state (`getLevel`, `haveItem`,
`isQuestStarted`, …) are split out as `eligible-statebranch`: their dialogue
may branch on state a static graph cannot reproduce, so they are deferred, not
overlaid. The measured distribution over 682 numeric scripts: **102
eligible-clean, 8 eligible-statebranch, 31 no-dialogue, 541 ineligible, 0
unknown-method** (the scanner categorises every `cm` method, so an uncovered
method would surface rather than pass silently).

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
   > 16-node or markup overlays as `CONTENT_MISMATCH`. Use `--deactivate` to
   > clear the overlay release.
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

| Concept         | Classic id | 繁中 (active) | Older romanized (avoid) |
| --------------- | ---------- | ------------- | ----------------------- |
| Southperry      | map 60000  | 楓之港        | 南港                    |
| Lith Harbor     | 104000000  | 維多利亞港    | —                       |
| Henesys         | 100000000  | 弓箭手村      | 奇幻村                  |
| Ellinia         | 101000000  | 魔法森林      | —                       |
| Perion          | 102000000  | 勇士之村      | 佩里恩                  |
| Kerning City    | 103000000  | 墮落城市      | —                       |
| Athena Pierce   | npc 10200  | 赫麗娜        | 雅典娜‧派兒             |
| Grendel         | npc 10201  | 漢斯          | 格蘭帝斯                |
| Dances w/Balrog | npc 10202  | 武術教練      | 向達奇                  |
| Dark Lord       | npc 10203  | 達克魯        | 黑暗之王                |
| Black Magician  | —          | 黑魔法師      | —                       |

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

| NPC id  | 繁中 name    | Location           | Notes                                   |
| ------- | ------------ | ------------------ | --------------------------------------- |
| 2003    | 羅賓         | Maple Road         | pilot; proper nouns realigned           |
| 12101   | 瑞恩         | Maple Road:Amherst | 3-page talk about the island            |
| 9000000 | 珀爾         | Maple Road:楓之港  | event menu + 6-game submenu (13 nodes)  |
| 1012116 | 弓箭手村草叢 | 弓箭手村           | hidden-street hint (1 node)             |
| 9010002 | 羅亞         | 弓箭手村           | self-intro; inlined name (dropped `#p`) |
| 9010021 | 狼魂‧萊克    | 弓箭手村           | event line                              |
| 2041017 | 飯輪‧鐵男    | 弓箭手村           | patissier; inlined item (dropped `#t`)  |
| 9000040 | 達利額       | 弓箭手村           | disabled-feature line                   |
| 9000041 | 繳納箱       | 弓箭手村           | disabled-feature line                   |

### Ineligible (keep numeric script) — effect the overlay cannot carry

| NPC id  | 繁中 name        | Effect                                                                                   |
| ------- | ---------------- | ---------------------------------------------------------------------------------------- |
| 2007    | 楓之谷管理者     | warp — v113 script empty (no 台版 text)                                                  |
| 2100    | 莎麗             | warp (eligible for the warp schema)                                                      |
| 2101    | 希娜             | warp — **now localized** (warp-effect pilot, see [Effects schema](#effects-schema-warp)) |
| 10200   | 赫麗娜           | warp (job instructor)                                                                    |
| 10201   | 漢斯             | warp (job instructor)                                                                    |
| 10202   | 武術教練         | warp (job instructor)                                                                    |
| 10203   | 達克魯           | warp (job instructor)                                                                    |
| 10204   | 卡伊琳           | warp (job instructor)                                                                    |
| 11000   | 賽德             | shop                                                                                     |
| 22000   | 桑克斯           | warp + item/meso grant                                                                   |
| 9101001 | 彼特             | warp + gainExp                                                                           |
| 1012000 | 弓手村計程車     | warp (transport)                                                                         |
| 1012002 | 比休斯           | item maker (gainItem/meso)                                                               |
| 1012005 | 科洛伊           | gainItem (pet master)                                                                    |
| 1012006 | 寵物訓練師巴特斯 | gainItem (pet)                                                                           |
| 1012007 | 寵物訓練師巴羅德 | gainItem / gainTameness                                                                  |
| 1012008 | 凱茜             | gainItem (minigame)                                                                      |
| 1012009 | 倉庫李老闆       | storage                                                                                  |
| 1012100 | 赫麗娜           | job change + startQuest                                                                  |
| 1012103 | 美髮師娜塔麗     | setHair                                                                                  |
| 1012104 | 伯麗特           | setHair                                                                                  |
| 1012105 | 沃美妮           | setSkin                                                                                  |
| 1012112 | 達爾利           | warp + gainItem (party quest)                                                            |
| 1012115 | 弓箭手村草叢     | forceCompleteQuest                                                                       |
| 1012117 | 大頭沃爾德       | setHair                                                                                  |
| 1012119 | 王年海           | warp (training entrance)                                                                 |
| 1022101 | 露妮             | warp                                                                                     |
| 1032114 | 王年海           | warp (Ellinia entrance)                                                                  |
| 1052004 | 黛瑪院長         | setFace                                                                                  |
| 1052005 | 差不多醫生       | setFace                                                                                  |
| 1061009 | 次元之門         | starts party-quest instance                                                              |
| 9000017 | 可可             | shop (sendDefault)                                                                       |
| 9000020 | 史匹奈爾         | warp + gainMeso (world tour)                                                             |
| 9000021 | 加加             | warp                                                                                     |
| 9000036 | 幹員 E           | shop (sendDefault)                                                                       |
| 9010022 | 次元之鏡         | warp (dimensional mirror)                                                                |
| 9102100 | —                | gainItem (quest)                                                                         |
| 9102101 | —                | gainItem (quest)                                                                         |
| 9200100 | Dr. Lenu         | setFace (lens)                                                                           |
| 9201001 | Nana             | quest start/complete + grants                                                            |
| 9201022 | 湯瑪斯           | warp (wedding)                                                                           |
| 9201132 | —                | warp                                                                                     |
| 9209000 | 亞都蘭           | dynamic skill-book listing                                                               |
| 9209001 | 美美             | warp (Free Market entrance)                                                              |

Henesys-proper resident NPCs are almost all service NPCs (job / shop / storage /
hair / skin / cab / party-quest), so this seam localizes little there; the
eligible 弓箭手村 entries above are event/utility NPCs placed on those maps.

## Coverage — batches 3–4 (full deterministic scan)

Batches 3–4 scale the overlay from the 9 pilots to **100 NPCs** total, covering
**all but 2 of the 102 `eligible-clean` NPCs** found by the deterministic scan
above. Translation reconciles proper nouns against the Taiwan v113 `String.wz`
(extracted with [`client/tools/tms-strings.js`](../client/tools/tms-strings.js));
dependency tokens (`#p` NPC, `#t` item, `#m` map) are inlined as the canonical
繁中 name. Each overlay is validated by `validateDialogueDefinition` and the
content/server dialogue tests (max node text 391/512, max label 15/64).

### Localized (100 NPCs, by area)

- **楓之港→維多利亞 船上/難民:** 1096001 打掃中的船員 · 1100005 奇里盧 · 1100006 奇盧 · 1200005/1200006 噗洛 · 1209001/1209002/1209004/1209005 難民 · 1209003 難民三人組
- **維多利亞島城鎮/物件:** 2003 羅賓 · 12101 瑞恩 · 1032110 魔法圖書館角落 · 1052109/1052110/1052112 地鐵垃圾桶 · 1092015 淨水器 · 1094000 巴爾特
- **耶雷弗 (Cygnus):** 1102002 奇里督 · 1103000 優納米斯
- **靜默群眾 (map 1104xxx):** 1104202 那因哈特 · 1104203 米哈逸 · 1104204 奧茲 · 1104205 伊麗娜 · 1104206 伊卡勒特 · 1104207 鷹眼
- **企鵝婚禮:** 1300001 企鵝國王 · 1300006 蘇佩王子
- **楓之島/聖誕/玩具城:** 2001000 克里夫 · 2012012 麗莎 · 2040030 小精靈(寵物指南) · 2040031 文件捆 · 2040041 海藍氣球 · 2041017 飯輪‧鐵男 · 2041024 造型物 · 2041029 可玲 · 2082004 安迪 · 2096000 練習紀錄表
- **納希綠洲城 (Ariant):** 2101000 西琳 · 2101001 吉優勒 · 2101002 艾里斯卡 · 2101003 亞廷 · 2101004 提肯 · 2101005 巴伊倫 · 2101006 小王子 · 2101007 雅莉達 · 2101008 沙惠拉吉德 · 2101009 阿都拉八世 · 2101011 米奇里
- **瑪迦提亞 (Magatia):** 2111001 麥德 · 2111004 菲莉亞 · 2111005 琪妮 · 2111007 仲介商 · 2111008 派登 · 2111009 勒塞倫
- **新城創立者/妖精:** 2131000 赫麗娜 · 2131002 優莉絲 · 2131004 好睡小子 · 2132000 卡德倫 · 2132001 克魯 · 2132002 拉爾斯 · 2132003 希德里恩
- **新葉城 (New Leaf City):** 9201013 瑪格麗特修女 · 9201051 強 貝瑞加德 · 9201052 福斯魏德教授 · 9201054 莉塔 羅莉絲 · 9201071 日見石墓穴 · 9201072 月長石墓穴 · 9201073 墓碑 · 9201082/9201083/9201093/9201094/9201102/9201143 市民 · 9201106 遠征隊招募者 · 9201111 禁忌之槍傳說 · 9201142 惡夢守衛
- **沙蓮尼安公會任務:** 9040002 杉峰 · 9040007 威廉公爵的遺書 · 9040011 留言板 · 9040012 騎士盔甲
- **弓箭手村/妖精自介:** 1012116 弓箭手村草叢 · 1002006 吉夫 · 9010001 提亞 · 9010002 羅亞 · 9010003 莉亞 · 9010004 咪亞 · 9010021 狼魂‧萊克
- **活動/世界 NPC:** 9000000 珀爾 · 9000007 千吉 · 9000008 權達開 · 9000009 百京 · 9000013 東尼(三週年活動說明) · 9000040 達利額 · 9000041 繳納箱 · 9120023 光晏 · 2120003 美伊德 · 9270031 大衛&艾瑞絲 · 9310058 聖誕老公公

### Deferred `eligible-clean` (2) — dependency-heavy reward boards

| NPC id  | 繁中 name | Why deferred                                                |
| ------- | --------- | ----------------------------------------------------------- |
| 1052015 | 比利      | Cafe-PQ reward board: lists ~180 item ids per tier via `#t` |
| 9000038 | 幹員 昂   | Ariant-PQ reward board: same pattern                        |

Both are pure display (no grant), but faithful reproduction would inline
hundreds of item names across 6 tiers, risking the 512-char node bound for
little value. Revisit if the schema gains a server-resolved item-name token.

### Deferred `eligible-statebranch` (8) — dialogue branches on player/world state

2040052 · 2111014 · 9201100 · 9201103 · 9201104 · 9201105 · 9209000 · 9209100.
These read quest/level/map/skill-book state to choose what to say; a static
overlay graph cannot reproduce the branch faithfully, so they keep their numeric
script until the overlay schema can express a state guard. Each was re-read for
batch 5: all eight genuinely gate their text on `isQuestCompleted` /
`getLevel` / `getMapId` / player position / `getAvailableSkillBooks`, so they
remain deferred.

With batches 3–4 the **scripted** eligible pool is effectively exhausted: 100 of
102 `eligible-clean` NPCs are overlaid and the remaining 2 (reward boards) plus
all 8 `eligible-statebranch` are deferred for the reasons above. Further scripted
growth needs either an effects schema or a state-guard schema. The next
increment therefore came from a different source — see batch 5.

## Coverage — batch 5 (scriptless beginner "default-talk" NPCs)

Batch 5 opens a second overlay source: **scriptless NPCs' String.wz default-talk
lines**. Some NPCs a brand-new character meets have **no** server script under
`infra/gameplay-definitions/npc/`; their only conversation is the original
`String.wz` `Npc.img/<id>/d0,d1,…` default-talk lines. The original Nexon client
cycles these as sequential pages (Cosmic/`LifeFactory298-300` reduces this to the
single `d0` consumed by `sendDefault`, and openms currently makes a scriptless
no-shop NPC a **click no-op** — `server/src/interaction-npc.js` returns early when
there is no route and no quest offer). Earlier batches noted this as "a different
seam"; batch 5 shows the authored-dialogue overlay **can** serve it, because
`resolveNpcRoute` keys an overlay on `templateId` + a valid name string and needs
no numeric script. Registering an overlay restores the original client's page
talk in 繁中 with **no gameplay effect to drop** (these NPCs have no script and
no shop/duey/gachapon route — verified against `infra/sql/data/101-shops-data.sql`
and the compiled route policy).

### Translation source and scope

- **Source:** the GMS v83 `String.wz` `Npc.img/<id>/d0,d1` lines (read with the
  default GMS IV `4d23c72b`), translated faithfully. Where the Taiwan v113
  `String.wz` ships matching `d0/d1`, the v113 wording is reconciled in; where
  v113 diverges (e.g. Roger's v113 `d1` is a different inventory tip) the v83
  source is translated directly, never the divergent v113 line.
- **Scope bound:** the Maple Island / beginner-town flavour cohort — every
  scriptless NPC with a `d0` line whose id is below `100000` (480 scriptless
  NPCs carry a `d0` globally; the 14 below are the entire sub-`100000` set, i.e.
  the NPCs a new player meets before leaving Maple Island). Dependency tokens
  (`#p` NPC, `#m` map) are inlined to the canonical 繁中 name; only `#b/#r/#k`
  highlights are kept. A 2-line NPC is modelled as node 0 (`d0`) → "繼續" →
  node 1 (`d1`, terminal). NPC 2006 (identical `d0`=`d1`) collapses to one node.

### Localized this batch (14 NPCs)

| NPC id | 繁中 name | Role / source note                                             |
| ------ | --------- | -------------------------------------------------------------- |
| 2000   | 羅傑      | **Roger** — the first helper a new character meets (map 20000) |
| 2001   | 桑        | Sen — hungry boy                                               |
| 2004   | 扥德      | Todd — points newcomers around; mentions 羅賓                  |
| 2005   | 桑姆      | Sam — mentions 麥加 (GMS "Mia" = NPC 12100)                    |
| 2006   | 迪昂克    | Tienk — salesman (identical d0/d1 → single node)               |
| 2102   | 妮娜      | Nina — inlines #p2001# → 桑                                    |
| 2103   | 瑪麗亞    | Maria — inlines #m1010000# → 亞美斯                            |
| 10000  | 皮奧      | Pio — Amherst collector; job-advance guidance                  |
| 12000  | 路卡斯    | Lucas — inlines #p2103# → 瑪麗亞                               |
| 12100  | 麥加      | Mai — trainer                                                  |
| 20000  | 約翰      | John — flower errand                                           |
| 20001  | 白瑞德    | Bari — Pio's nephew (v113 ships no d0/d1; v83 translated)      |
| 20002  | 比格斯    | Biggs — saving for a business                                  |
| 20100  | 尤娜      | Yoona — Red Snail→嫩寶, Orange Mushroom→菇菇寶貝, Maya→瑪亞    |

This raises the total authored overlay count to **114**. Each overlay is
validated by `validateDialogueDefinition` and re-admitted by
`admitAuthoredDialogue` (max node text 391/512, max label 15/64). The remaining
466 scriptless-`d0` NPCs (ids ≥ 100000, mostly Victoria-Island and later town
flavour) are out of scope for the beginner cohort and left for a future batch.

## Coverage — batch 6 (Victoria-Island mainland town default-talk NPCs)

Batch 6 extends the scriptless-`d0` seam from the sub-`100000` beginner cohort
into the Victoria-Island mainland towns a player spends the most time in. The
candidate pool is derived deterministically: a scan of `Npc.img/<id>/d0,d1`
(GMS v83 IV `4d23c72b`, version 83) intersected with "no upstream script file"
(`infra/gameplay-definitions/npc/<id>.js` absent), "not a shop"
(`infra/sql/data/101-shops-data.sql`), and "no duey/gachapon route" — leaving
**464** scriptless, routeable-as-talk candidates with id ≥ 100000. Adding an
authored-dialogue overlay is non-destructive for both pure-flavour and
quest-giver scriptless NPCs: `publishNpcMenu` appends a `#L0#` talk row beside
any quest offers (choice 0 → the authored dialogue), so a quest-giver keeps its
offers and simply gains a localized 閒聊 option (verified in
`server/src/interaction-npc.js` / `interaction-npc-menu.js`). No effect is
dropped.

### Translation source and proper nouns

**Source priority (user ruling, 2026-12-10): the Taiwan v113 `String.wz`
`Npc.img/<id>/d0,d1` line is the _first_ source and is copied verbatim
(台版原文照抄) — on-screen text must be what Taiwan already ships, never a
self-made translation.** Translating the GMS v83 English line is only a fallback
for an id the v113 `String.wz` has **no** `d0/d1` for (in this batch only
坤/1002101). Where v113 ships a bare `...` placeholder (Wing/1032106) that
placeholder is reproduced verbatim rather than invented around. Taiwan source
typos (e.g. 1010100 「營建地」「就可以以去見」, 1020000 「整修一翻」, 1022002
「不在叫」, 1022100 「希望你的好好利用」) are kept as-is under the verbatim rule.

Proper nouns and embedded dependency tokens use the v113 name: tokens are inlined
to the v113 繁中 name and the token markup dropped, keeping only `#b/#r/#k`
highlights — `#p1012100#`→赫麗娜, `#p1012101#`→瑪亞, `#p1012102#`→皮亞,
`#t4031006#`→奇怪的藥水, `#t4031004#`→閃耀的石頭, `#o2220100#`→藍菇菇,
`#o4230101#`→天使猴, `#m100000000#`→弓箭手村. Taiwan fullwidth punctuation is
preserved; only separator whitespace is stripped.

### Localized this batch (28 NPCs, by town)

- **維多利亞港 (Lith Harbor):** 1002001 特奧 · 1002101 坤(v83 Olaf) · 1002102 伊爾斯 · 1002103 領袖阿爾 · 1002104 特魯
- **弓箭手村 (Henesys):** 1010100 麗娜 · 1012003 長老斯坦 · 1012101 瑪亞 · 1012102 皮亞 · 1012106 明明夫人 · 1012107 猶塔 · 1012108 卡蜜拉 · 1012109 傑伊 · 1012110 小安 · 1012111 布魯斯
- **勇士之村 (Perion):** 1020000 酋長 · 1022002 麥吉 · 1022006 溫斯頓 · 1022007 義安 · 1022100 索非亞 · 1022102 遺跡發掘隊佈告欄
- **魔法森林 (Ellinia):** 1032101 妖精 羅雯 · 1032104 蓓蒂 · 1032105 艾斯達 · 1032106 妖精維英 · 1032107 利普 · 1032108 利普 · 1032112 說話的樹

This raises the total authored overlay count to **142**. Each overlay is
validated by `validateDialogueDefinition` and re-admitted by
`admitAuthoredDialogue` (whole-catalogue max node text 391/512, max label
15/64; no duplicate target ids). The ~436 remaining scriptless-`d0` town NPCs
(墮落城市/自由市場/地鐵站 and later continents) are left for future batches.
(伊爾斯/1002102 was subsequently removed — the v83 build has no portrait for it,
so activation rejects it; see the portrait rule in batch 7.)

## Coverage — batch 7 (Maple Island / 菇菇村訓練營 click dialogue)

Batch 7 finishes the click (point-and-talk) dialogue for Maple Island itself —
the Mushroom Town Training Camp and Maple Road village (maps 0–5). The NPC roster
was read authoritatively from GMS v83 `Map.wz` life (type `n`) for maps
0/1/2/3/10000/20000/30000/30001/40000/50000; most were already localized in
batches 2 and 5, so this batch covers the scripted / training-camp remainder.

**Portrait gate (new activation rule).** An overlay only activates for an NPC the
v83 build has a dialogue portrait for (`catalog.ui.npcPortraits`); a portrait-less
NPC is rejected at admission (this is why 1002102 was pulled). Every id below was
confirmed present in `catalog.ui.npcPortraits`.

**Source priority (unchanged).** ① Taiwan `TWMSv113/scripts/npc/<id>.js` actual
中文 → ② v113 `String.wz` `d0/d1` verbatim → ③ translate GMS v83, aligned to 台版
wording. The warp effect (`effect:{kind:"warp",…}`, see Effects schema) now lets a
transport NPC be localized without dropping its field transition.

### Localized this batch (3)

| NPC id  | 繁中 name    | Source / note                                                                            |
| ------- | ------------ | ---------------------------------------------------------------------------------------- |
| 2007    | 楓之谷管理者 | warp → 維多利亞港 (104000000); 台版 script is a BB no-op + no v113 d0, so v83 translated |
| 9101002 | 扥德         | scriptless; node1 = v113 `d1` verbatim, node0 = v83 `d0` translated                      |
| 9101003 | 彼特         | scriptless twin of 9101001; node1 = v113 `d1` verbatim, node0 = v83 `d0` translated      |

### Deferred / excluded this batch (3)

| NPC id  | 繁中 name   | Why not overlaid                                                                                                                                                                                                                                                                                |
| ------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2002    | 彼特        | No script, no `d0` in either region — there is no conversation to localize                                                                                                                                                                                                                      |
| 9101001 | 彼特        | Scripted `cm.warp(40000,0)` **+ `cm.gainExp(3)`** — the warp effect cannot carry the EXP grant; defer until an EXP-grant effect exists                                                                                                                                                          |
| 2100    | 莎麗 (Sera) | Click-script branches on `getMapId()` (maps 0/3 greeter with two warp targets vs the map-1 image room) and 台版 ships no script and no v113 `d0`; a single static graph can't reproduce the map branch without inventing text. Its ambient `d0` bubble is a separate (speech-bubble) workstream |

This raises the total authored overlay count to **145**. Validated by
`validateDialogueDefinition`, re-admitted by `admitAuthoredDialogue`, and the
content/server dialogue test suites (`content/test/dialogue.test.js`,
`server/test/npc-authored-dialogue.test.js`) pass against the live extraction.

## Ambient speech — tooled batch (楓之谷島/菇菇村訓練營)

The ambient floating-bubble overlays (`npc-speech`) above started with a single
hand-authored pilot (2101). This batch replaces per-NPC hand authoring with a
deterministic generator so the whole early cohort is produced from the Taiwan
source verbatim.

### Tooling

- **`client/tools/tms-strings.js`** — extended so each `Npc.img/<id>` record also
  carries a nested `speak` object of the ambient speak-bubble leaves (idle
  `n0/n1…`, per-action `s0/f0/w0/h0…`, default-talk `d0/d1`) copied verbatim from
  the Taiwan v113 String.wz. The object is non-string, so the `extract.js` String
  overlay consumer ignores it (it overlays only `name`/`func` string leaves); only
  this generator reads it. Key count is bounded (`MAX_SPEAK_KEYS`).
- **`client/tools/npc-speech-overlays.js`** — reads the authoritative speech
  **structure** from the generated catalog's per-map
  `life.templates["npc:*"].speech` (built by `client/tools/life-data.js` from the
  GMS v83 `Npc.wz` `info/speak` + `<action>/speak` references) and overlays the
  Taiwan text per key. A key the Taiwan table lacks stays `null` (keeps the
  original English); an NPC the Taiwan table localizes nothing for is skipped.
  Because the structure comes from the same manifest the client resolves bubbles
  against, the positional override is index-aligned by construction. Explicit
  flags: `--catalog --tms-strings (--maps | --all-maps) --out-dir [--report]
[--force] [--update-index] [--label]`. `--all-maps` scans every map in the
  catalog (whole world) instead of an explicit `--maps` list; `--update-index`
  appends the newly-written rows to `index.js`, preserving every existing import
  and registration. Writing is idempotent (existing `npc-speech-<id>.js` kept
  unless `--force`).

### Localized this batch (11 NPCs, maps 0/1/2/3/10000/20000/30000/30001/40000/50000)

All text is Taiwan v113 `String.wz Npc.img/<id>` speak keys, verbatim.

| NPC id  | 繁中 name | Keys localized (idle / per action)                      |
| ------- | --------- | ------------------------------------------------------- |
| 2000    | 羅傑      | n0–n2 / finger f0–f2, wink w0–w2                        |
| 2001    | 桑        | n0–n1                                                   |
| 2002    | 彼特      | n0–n2 / finger, wink, heart                             |
| 2003    | 羅賓      | n0–n3 / finger f0–f2, wink w0–w1, heart h0              |
| 2004    | 扥德      | n0–n3 / finger f0–f2, wink w0–w1, heart h0              |
| 2005    | 桑姆      | n0–n3 / finger f0–f2, wink w0–w1, heart h0              |
| 2100    | 莎麗      | n0–n3 / angry a0, smile s0, image i0, alert l0, hair h0 |
| 2102    | 妮娜      | n0 / shy s0                                             |
| 9101001 | 彼特      | n0–n2 / finger f0–f1, wink w0–w2                        |
| 9101002 | 扥德      | n0–n3 / finger f0, wink w0, heart h0                    |
| 9101003 | 彼特      | n0–n1 / wink w0–w2, heart h0–h1                         |

2101 (希娜) keeps its earlier hand-authored pilot. 2007 (楓之谷管理者) is skipped —
the Taiwan `Npc.img/2007` has a name only, no ambient speak keys.

Note on **2100 / 9101001 click dialogue**: left English on purpose, not pending.
2100 has no Taiwan click script and no v113 `d0`; 9101001's Taiwan click script is
itself English (`cm.warp(40000)+gainExp(3)`). Per the 台版-verbatim policy there is
nothing to localize for the click — only their ambient bubbles, now covered here.

Validated by `content/test/npc-speech-overlays.test.js` (every row schema-valid,
unpadded numeric ids, verbatim spot-checks) and the generator unit test
`client/test/npc-speech-overlays.test.js`.

### Ambient speech — all-world sweep (全區)

A single `--all-maps --update-index` run enumerates every placed NPC across all
~1005 catalog maps and localizes every one that (a) carries a `template.speech`
structure in the generated catalog and (b) has matching speak keys in the Taiwan
v113 `String.wz Npc.img/<id>` table. This covers the remaining continents past
楓之谷島/維多利亞島: 奧爾比斯/天空之城, 冰原雪域/艾納斯, 水世界, 武陵桃園,
娜希沙漠, 魯塔比斯, 時間神殿, 玩具城, 各獵場有對話的 NPC, and shared/功能 NPCs.

- **479 new** overlays this sweep → **608 npc-speech overlays total** registered
  in `content/overlays/npc-speech/zh-tw/index.js`.
- **Skipped — 台版無字 (~252 ids)**: the Taiwan speak table carries no key for
  these NPCs, so their original English bubbles stay (not pending work). These
  are mostly mob-announcer / functional NPCs (e.g. `2007`, a run of `9201xxx`,
  `9250xxx`, `1063xxx`, `2111xxx`); the full id list is the generator's
  `skipped (台版無字)` report line.
- Text is Taiwan `String.wz` speak verbatim; nothing invented or translated.
  `--all-maps` dedups an NPC that appears on several maps and rejects a divergent
  speech structure across maps (none occurred in the full sweep).

### Ambient speech — 無源自譯補完 (全 in-scope, REMAINING=0)

The verbatim sweep above leaves every NPC the Taiwan speak table does not
localize in English. Per the 2026-12-12 policy (see
`scripted-npc-dialogue-no-tms-source`), those no-source floating bubbles are now
**self-translated** into 繁體中文 rather than kept English. An authoritative scan
across all 1005 catalog maps found **872** NPC templates carrying a `speech`
record, **678** of which have non-empty bubble text; the verbatim sweep covered
608, leaving **70** in-scope NPCs with English bubbles and no Taiwan source. The
other 194 speech-record NPCs carry no text at all (empty `lines`/`actions`, e.g.
taxis) and are correctly out of scope. Self-translating the 70 brings ambient
coverage to **678 overlays — REMAINING=0**.

- **Tool:** `client/tools/npc-speech-selftranslate.js` — the self-translation
  twin of `npc-speech-overlays.js`. It reuses the same catalog structure
  (`collectSpeechTemplates` / `buildSpeechOverlay`) and the same positional
  override contract; the only difference is the text source. It reads each
  NPC's extracted **English** speak leaf and maps it through
  `client/tools/npc-speech-selftranslate-data.js` (`SELF_TRANSLATIONS`, keyed by
  the exact English string). A manifest English line with no dictionary entry is
  a hard error, so nothing is silently left English. Explicit flags: `--catalog
  --out-dir (--ids | --all-remaining) --label [--report] [--force]
  [--update-index]`. It is only ever run for NPCs the verbatim tool skips.
- **Scope (70 NPCs):** 新葉城演藝廣場演員 (1052116–1052125), 騎士拉烏爾 2081007,
  蕭公 2091005, 寵物科學家迦爾努斯 9102001, 隱形眼鏡醫生 9200100–9200102, 婚禮/
  節慶活動 (Nana 系列・助理・司儀等, 9201001–9201042), 活動/TCG/怪盜/Nexon 卡
  促銷 (9201082–9201102), 轉職雕像・傳送門・劇情 NPC (9201118–9201143), 聖誕活動
  (9250051/9250053/9250054). Grouped into one commit per region.
- 來源政策: 台版 v113 有源一律 verbatim (那批歸 `npc-speech-overlays.js`);此工具
  僅處理確無台版源者,品質用台版術語、通順像在地化。純點點「....」靜默氣泡渲染為
  「……」。本批文字中無 `#`-token 與 `#L` 選單,無需保留處理。

### Localized next — 維多利亞島五大城鎮 (117 NPCs)

Same generator, same policy. Scope = every placed NPC bearing a speak record
across the five Victoria-island main towns and their sub-maps: 維多利亞港
(`104000xxx`), 弓箭手村 (`100000xxx`), 魔法森林/艾麗妮亞 (`101000xxx`), 勇士之村
(`102000xxx`), 墮落城市 (`103000xxx`). 117 overlays written (ids 2006, 20000,
1001000–1052106 town residents, plus shared town NPCs 9000001/9000008/9000017/
9000020/9000021/9000036/9000040/9000069, 9010000–9010014, 9020000, 9200000,
9201022/9201023/9201057, 9209000/9209001/9209008, 9250052, 9270041, 2041017,
2042002). All text verbatim from Taiwan v113 `String.wz Npc.img/<id>` speak keys;
50 placed NPCs skipped because the Taiwan table localizes none of their speak
keys (kept English). The same `--report` scan drives the exact set.

Click dialogue for these towns needed **no additions**: every pure-text scripted
town NPC already carries an authored-dialogue overlay (batch 6), and the
remaining scripted candidates are all ineligible for a static text graph —
storage/shops/job-instructors/boat-and-subway warps, server-driven function NPCs
with no overlayable script, or the dynamic skill-/mastery-book-drop announcer
亞都蘭 (9209000), which builds its lines from runtime drop data. Classified
deterministically with `docs/tools/classify-npc-dialogue.js`
(`eligible-clean` ∩ Victoria-town ∩ missing-overlay = ∅).

## Coverage — batch 8 (全區 scriptless click dialogue, tooled)

Batch 8 finishes the scriptless-`d0` seam for the **whole world**: every
remaining scriptless NPC whose Taiwan v113 `String.wz Npc.img/<id>` carries
Chinese default-talk pages, generated deterministically rather than hand-authored
(batches 5–7 did Maple/Victoria by hand). This raises authored dialogue overlays
from **145 to 384** (239 new). Projected world release selection count:
384 dialogue + 608 `npc-speech` = **992** (cap 1024).

### Tooling

- **`client/tools/npc-dialogue-overlays.js`** (new) — the click-dialogue twin of
  `npc-speech-overlays.js`. Reads the generated catalog (portraits, names,
  shop/duey/gachapon route precedence) and the `tms-strings.js` v113 table
  (`Npc.img/<id>` `d0,d1,…` plus the `Map.img`/`Mob.img`/item name tables), and
  emits one verbatim 繁中 dialogue overlay per eligible scriptless NPC. Pages are
  linked linearly (node `d_i` → 「繼續」 → `d_{i+1}`, last terminal; an identical
  `d0===d1` collapses to one node). Dependency tokens are inlined **in place** to
  their v113 繁中 name (`#p`→npc, `#m`→`mapName`, `#t/#i/#v/#z/#c`→item, `#o`→mob),
  dropping the token markup and keeping only `#b/#g/#r/#d/#k/#e/#n`. Explicit
  flags: `--catalog --tms-strings --infra-npc --out-dir [--report] [--force]
  [--update-index] [--label]`. Writing is idempotent (existing `npc-<id>.js`
  registrations are skipped); `--update-index` appends one dated batch block to
  `index.js`, preserving every prior row. The d-keys were already emitted by
  `tms-strings.js` (it collects all `/^[a-z]\d+$/` speak leaves), so no extractor
  change was needed.

### 台版原字政策 (enforced by the generator, nothing invented)

Text is copied **verbatim** from the Taiwan v113 `String.wz`; no GMS-v83 English
fallback is produced here. An NPC is skipped — never translated — when: its v113
d-keys carry no Chinese (`台版無中文`), it has no d-keys, a dependency token's id
cannot be resolved in the v113 tables, any non-colour markup survives inlining,
or a node would exceed 512 chars. **Safety:** an authored-dialogue overlay
outranks the shop fallback, so shop / duey / gachapon NPCs are excluded (an
overlay would shadow the real route); scripted NPCs (numeric-script route or an
infra script file) and Maple-TV name overrides are excluded too.

### Result (239 new) and skip breakdown

| Outcome                                   | Count | Note                                             |
| ----------------------------------------- | ----- | ------------------------------------------------ |
| **written**                               | 239   | scriptless, portrait-bearing, v113 Chinese d0    |
| skipped 有腳本 (scripted)                 | 478   | numeric-script route / infra file — not this seam |
| skipped shop/duey/gachapon (遮蔽)         | 98    | overlay would shadow the real route              |
| skipped Maple-TV 名稱覆寫                  | 20    | name override outranks authored dialogue         |
| skipped 台版無中文                         | 3     | `1092004 · 9001001 · 9001005` (v113 d0 non-CJK)  |
| skipped 無 d 鍵                            | 127   | v113 table has no `d0` — nothing to localize     |
| skipped 無法解析 token                     | 1     | `2041022` (`#t1012109#` absent from v113 tables) |
| skipped 無頭像 / 無名稱                    | 651   | no `catalog.ui.npcPortraits` / no name entry     |

The single unresolvable-token NPC (`2041022`, 玩具城輔佐官) and the 3 台版無中文
NPCs are left English (no invention); revisit `2041022` only if item `1012109`
gains a v113 name.

### Category B (scripted pure-linear) — exhausted, nothing new

Re-ran `docs/tools/classify-npc-dialogue.js`: **102 `eligible-clean`**, of which
**100 already have an overlay**. The 2 remaining (`1052015` 比利, `9000038` 幹員昂)
are dependency-heavy PQ reward boards (inline ~180 item names across 6 tiers) and
stay deferred (512-char node risk, no gameplay value). The 8 `eligible-statebranch`
NPCs (`2040052 · 2111014 · 9201100 · 9201103 · 9201104 · 9201105 · 9209000 ·
9209100`) branch on player/world state a static graph cannot reproduce, so they
keep their numeric script. No safe pure-linear script conversion remains.

Validated by `client/test/npc-dialogue-overlays.test.js` (generator pure
functions) and `content/test/dialogue-overlays-index.test.js` (every registered
overlay schema-valid, unique ids, verbatim spot-checks). Activation is left to the
coordinator session.
