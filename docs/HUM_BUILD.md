# BUILDING THE HUM — the contract between the four builders (2026-11-28)

Owner, 2026-11-28: *"Start building the kingdom with its logics and special quests ... First
kingdom gave us the sword, second kingdom gave us the potential to use the shield from the
crocodile and other stuff. As for insects, give me other gadgets. For example, Queen Hornet would
be difficult to beat, would give me Stinger or Venom to apply to my sword. That will cause Venom
effect on enemies. Whenever I hit them, their life will be decreased by the venom. The venom will
do effect for a certain period of time."* And, on art: *"once [Higgsfield] has enough credits, we
can improve those characters graphics ... Can't you do it yourself?"*: **the insects are drawn in
code as STAND-INS now**, built so the Higgsfield art replaces the drawing later without touching
the fight. Design: `docs/INSECT_KINGDOMS.md` (THE HUM is Kingdom 6, zone **F**).

**CHANGED BY THE OWNER, 2026-11-28 (later the same day) — this overrides the hornet queen and the
swarm everywhere below and in the design:** *"You can use also for mini bosses a spider that has
webs as special powers. Reaching it will require me probably cutting through threads. I will be
seeing threads across the screen. Needs to be hit to continue and go. On the floor, some remaining
webs I should avoid standing on because it will give me stuck effect for a couple of seconds.
Spider can come from the roof down using a thread that I will have to hit. Others will walk,
crawling, and the spider boss is either triangular or Black Widow. Also, instead of getting the
poison from wasp, we can make it from a scorpion. So a scorpion fight is a good fight that we can
do instead of a flying insect. Make it epic. Write the code for it. Wait for [Higgsfield]."*
- the SAGE is **VENOMSPIRE, the scorpion** (F7, kind `venomspire`, flag `bossVenomspire`): a
  ground fight, epic, three stages each SAID; it drops the `stinger` (the venom's source). No
  hornet queen.
- mini-boss 2 is **WIDOWLOOM, the black widow** (F5, kind `widowloom`, flag `bossWidowloom`, gives
  `humSeal2`). No swarm.
- **THE WEBS** (`js/webs.js`, the BOSSES builder): `['web', tx, ty, 'thread', tx2, ty2]` a thread
  strung across the way that BLOCKS her until it is cut (a blow parts it); `['web', tx, ty, 'floor',
  wTiles]` a web on the floor that HOLDS her two seconds if she stands in it (she struggles free
  sooner by mashing); WIDOWLOOM strings and lays both in her fight. The rooms to F5 are strung
  with threads and floor webs (the WORLD builder places them).
- two new foes (the FOES builder): `dangler` (a spider that comes down from the roof on its thread
  and swings at her; strike the THREAD and it falls, winded) and `spiderling` (crawls, comes in
  low, in numbers).
- the art waits for Higgsfield; the code-drawn stand-ins play until it lands.

Every builder works in its OWN NEW FILES and touches shared files only where listed. Text goes
through `TEXT_LAYERS.push({...})` in your own file (five languages: en ar tr zh ru), never into
i18n.js. Add your files to `source-files.json` (after `charmenu`). Robot world only: NOSTOS
(`isHero()`) never sees the Hum.

## Names everyone uses

| thing | id |
|---|---|
| zone | `F` (`z_F`: "The Hum") |
| rooms | `F1` overhang road (arrival) · `F2` comb gallery (WICK's cell, a pod) · `F3` WAXWARD's hall · `F4` nectar channels · `FS1`/`FS2`/`FS3` spider cave · `F5` web hall (WIDOWLOOM) · `F6` jelly gallery (hidden: behind a hollow wall, a pod) · `GF1`/`GF1T`/`GF1D` SMOKER's network (a `GROTTOES` row, lair `F7`, flag `bossVenomspire`) · `F7` VENOMSPIRE's chamber |
| enemy kinds | `worker` (honeybee, flies in threes) · `lancer` (wasp, sting-dive, stuck after a miss) · `grub` (larva, floor cell, spits sticking wax) · `nurse` (mends others, keeps away) |
| boss kinds | `waxward` (F3) · `widowloom` (F5) · `venomspire` (F7) — `Boss` kinds, flags `bossWaxward` `bossWidowloom` `bossVenomspire` |
| the agent | SMOKER, in `GF1D`: an `AGENT_ART`/duel row like the others; purified → `sageTame_GF1D` |
| statics | `['nectar', tx, ty, 'v1'|'v2'|'v3']` — vats in F4, F6, GF1T · `['npc', tx, ty, 'wick']` WICK in F2 (sealed in wax until struck) · `['seal', tx, ty]` the two-seal door to GF1 |
| flags | `wickWoke` · `humSeal1` (WAXWARD) `humSeal2` (WIDOWLOOM) · `carrierNote` (SMOKER's fragment) · `stinger` (VENOMSPIRE's drop) · `nectar_v1/v2/v3` · `venomMade` `venomOn` |

## THE SPIDER CAVE (owner, 2026-11-29)

*"the spider arc or chapter should start with the spider cave. Think Lord of the Rings, Shelob's spider
cave with spiders. It should be gloomy, full of threads, background with faded spider moving, sliding down
or up or whatever. Facing all types of spiders until I reach Black Widow. Make sure the webs are well made.
They shouldn't be cartoonish. It's a 3D work, so they should look more like Silk from Silksong, but forming
webs and threads."*

- THE ROOMS (js/hum-world.js): F3 WAXWARD → **F4 the cave mouth** (the hive's west end: vat v1, a wasp; the
  roof comes down into the mountain; the danglers and spiderlings, the first threads and floor webs; the pod
  kept) → **FS1 the silk throat** (the JUMPING SPIDER alone, then a TRAPDOOR alone, then the two) → **FS2 the
  orb hall** (the ORB-WEAVER's wheel across the way, then the HUNTSMAN in a low gallery) → **FS3 the widow's
  throat** (all of them at once, a second wheel, the POD one door before her; the roof lifts into her hall)
  → F5 WIDOWLOOM. Cave rock carved by `hwCave` (no step of more than one tile, floor or roof).
- THE SPIDERS (js/hum-spiders.js; tell → attack → opening, each ≥ 0.4 s of tell): jumper coil → leap → land
  spent; trapdoor lid lifts → burst → out in the open → back under the lid (hidden, it is no target and no
  wall); orb-weaver pluck → flick of sticky silk (holds her or lays a floor web) → mend; ITS WEAK POINT the
  wheel's moorings (cut both on one side: the wheel falls, it drops on its back, then hunts on the floor; cut
  one and it strings it again); huntsman upside down on the roof → poise over her → drop → sprawl → dash and
  spring back up.
- THE LOOK (js/spider-cave.js) and THE SILK (js/webs.js): colder, darker light; the cave's depths hung with
  old silk and the faded spiders living in it; the roof's silk; foreground curtains; Silksong-like strands,
  orb wheels and floor sheets, all drawn with the generated cave set (`tools/spidercave-art.cjs`, keys
  `hsc_*`); the cave's black is lifted only 0.3 of the brightness step (`HSC_LIFT`). The spider bodies are
  still code: `docs/ART_QUEUE.md` §2cl.
- `tests/spider-cave.cjs` holds all of it.

## The way through (the order that tests/story-order.cjs must hold)

the ring into F1 (wakes when the kingdom before it is done) → F2: strike WICK's wax cell, he wakes
(`wickWoke`) and keeps the hive's shop → F3 WAXWARD (`humSeal1`) → F4 → FS1 → FS2 → FS3 → F5 WIDOWLOOM (`humSeal2`)
→ both seals open the door to GF1 → GF1T (a trial and vat v3) → GF1D SMOKER (`carrierNote`: the
map shows the hidden rooms, F6 among them) → F7 VENOMSPIRE (`bossVenomspire`, he drops the
`stinger`, a life for the sage) → THE VENOM FORGE: WICK distils it from the stinger and three
royal nectars (v1, v2, v3) → `venomMade`, `venomOn` → the way on (the Underleaf is not built:
F7's far ring stays dormant, a short card says so).

## Who builds what

| builder | owns (new files) | shared edits allowed |
|---|---|---|
| **WORLD** (helper) | `js/hum-world.js`: the rooms (added to `ROOMS`), the `GROTTOES` row, zone-F rows in every `ZONE_*` table, the map cells, the stand-in LOOK of the zone drawn in code (comb backdrop, wax-and-stone ground plate, hanging comb decks only where they are the way up), the music (an existing track until the hive's own), the door in and its gating | `js/world.js` / `js/game.js` / `js/entities.js` only to register zone F where a table needs it; the gate that leads in |
| **BOSSES** (helper) | `js/hum-bosses.js`, `js/widowloom.js`, `js/venomspire.js`: WAXWARD, WIDOWLOOM, VENOMSPIRE — fights, code-drawn stand-in bodies (plated insect rigs posed by code), their recorded CC0 sounds, `bossScrap`, the stinger drop | `BSTAT`/boss tables in entities.js; `tests/boss-ladder.cjs` rows |
| **FOES** (helper) | `js/hum-foes.js`: worker, lancer, grub, nurse — and SMOKER's duel row and code-drawn plates | the Enemy kind tables; `AGENT_ART` |
| **ROAD** (main session) | `js/venom.js` (the venom on the blade), `js/hum-road.js` (WICK, the seals, the nectar, the forge, the carrier note's map, the order), WICK's stand-in drawing | `js/gear.js` (the Venom row), `js/charmenu.js` |

## Rules every builder checks before saying done (CLAUDE.md ledger)

- a boss is beaten by FIGHTING it on its signature move and its weak point: no move repeated, no
  place to hide, never easy, never long; arena framed 15% in from whole, sliding sideways only
  (`tests/boss-cam.cjs`); sweep it with the gauntlet bots (masher, back-bouncer, heal-trader must
  LOSE; a reader must WIN) and add it to `tests/boss-ladder.cjs` above the kingdom before it
- motion like the real insect (wings beat, legs step in tripod gait, the abdomen curls before a
  sting), a body stands ON the ground, a flier casts nothing that floats
- an enemy is big enough, alive or down visibly, comes for her once it sees her (`js/sight.js`)
- HEARD: real recorded insect sound from a CC0 library, credited in `assets/CREDITS.md`, never
  oscillators, heard over the score
- no light, rim, halo or outline round any body; no comic devices
- terrain is shaped ground: no right angles, no squares (skill `terrain-doors`)
- the word is PURIFY; few words on screen
- `node build.cjs && npm run app:pack`, then the harnesses you touched plus `tests/run.cjs` subsets
  listed in your report. Never weaken a test. Commit on your worktree branch; do not push.
