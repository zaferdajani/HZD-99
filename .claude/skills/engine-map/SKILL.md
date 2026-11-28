---
name: engine-map
description: The map of the engine — what lives in each file of js/, the row for every system (bosses, the pack, the cats, the agents, the map, the shop, the gear screen, rings, decks, the rig), how build.cjs concatenates the sources and what that breaks, global state, rendering, audio, style, testing and character art classes. Load before editing any file in js/ or tools/, when looking for where something lives, and when a build boots to a black page.
---

# The engine, file by file

Moved from `CLAUDE.md` on 2026-11-17, unedited. **Keep it current**: a change
to a system updates its row here in the same commit, as it always did.

## How the build works, and why it matters when editing

`build.cjs` **concatenates** `js/*.js`, in the order of the `files` array, into
one `<script>` inside each page. Consequences that will bite you:

- **One shared scope.** A `const` or `function` in `entities.js` is visible in
  `game.js`. There are no modules and no `import`/`export` — adding one breaks
  the build.
- **Name collisions are silent until they aren't.** Two files declaring the
  same `const` throws `Identifier has already been declared` and the *entire*
  script fails to parse — the game boots to a black page with one console
  error. This has happened twice. `node --check js/<file>.js` after editing,
  and `node build.cjs` before believing anything.
- **Order matters for top-level execution, not for functions.** Function
  declarations hoist across the whole concatenated file, so `game.js` may call
  something defined later in `touch.js`. Top-level `const` does not: it is in
  the temporal dead zone until its line runs.

Assets are **not** inlined. `build.cjs` scans `assets/music`, `assets/video`
and `assets/vox` and hands the page a manifest, so adding a track is: drop the
file in, rebuild. Nothing in code may name a file that is not on disk.

It also compiles in **`assets/roomassets.json`** — which art each room needs,
measured by `tools/roomassets.cjs` actually playing every room, because that
cannot be read off the source (it depends on zone, enemy list, boss, NPCs and
ceiling tier). `js/preload.js` uses it to fetch ahead over the room graph.
**Regenerate it whenever rooms or art change** — serve the repo, then
`node tools/roomassets.cjs && node build.cjs`. It is not fatal if it is stale or
missing: prefetch simply does less, and the lazy map behaves as it always did.

**A loaded sheet is not a decoded sheet** (measured 2026-11-15, after the owner
reported the APK lagging "to point of a second"). The first canvas draw of a
sheet decodes it on the main thread, in that frame: 50–190 ms each on a desktop
CPU, several times that on a phone. `img.decode()` does NOT help a canvas, and
`createImageBitmap(<img>)` blocks for the whole decode; only
`createImageBitmap(Blob)` is both off the main thread and cheap to draw.
`js/media.js` (DECODED BEFORE IT IS DRAWN) does that — in a Worker, so it holds
on iOS's WebKit too, which cannot be run in this environment — for every sheet
that is wanted or within a door of her, under a per-device memory ceiling, and
one patched `drawImage` uses the bitmap. `docs/DELIVERY.md` §5.2 has the table;
`tests/decode-ahead.cjs` measures it. Do not read a canvas back (`getImageData`
on the frame) in the play loop either: on a phone's GPU that stalls the frame.

**The package is two different problems and the numbers decide everything**
(measured 2026-08-15): 132 MB total, of which **100 MB is music and video that
is STREAMED and must never be preloaded**, and 32 MB is art — 11.6 MB of shared
boot set plus 18.9 MB spread over 43 rooms, 24 of which add nothing at all. So
the whole prefetch problem is 32 MB, small enough that on a good connection the
right end state is "all of it". `sw.js` counts art and streams in separate
buckets for the same reason: one ceiling let a handful of 4 MB tracks evict the
entire art set, and the next open bought the same bytes twice.

And there is a **quarter-scale copy of nearly all of that art** —
`tools/lowres.cjs`, 68 webp files, **0.55 MB for 24.2 MB of sheets**. It is
front-loaded ahead of everything, so within a second or two every room in the
game can be drawn correctly rather than falling back to the procedural
renderer, and the full sheets sharpen it from behind. Six sheets are excluded
and must stay excluded: the guardian parts atlases are addressed by **absolute
pixel rect**, so a smaller copy assembles the boss out of the wrong quarter of
itself. `tests/lowres.cjs` re-derives that rule from the source rather than
trusting the list. **The whole delivery path is `docs/DELIVERY.md`; regenerate
the tier with `node tools/lowres.cjs && node build.cjs` whenever art changes.**

## Architecture

| file | what lives there |
|---|---|
| `game.js` | loop, room loading, camera, HUD, menus, the opening film, tutorials, map — and (2026-11-27) THE GROUND GOES ON DOWN: `drawGroundBelow` carries the room's ground body below its last row to the frame's foot when a fight's whole-arena zoom shows past the floor (an open bottom column stays a hole), `tests/arena-ground.cjs`; the HUD's guardian bar is worn by an AGENT too (`hudAgent`, `agentBarName`: named, measured to its 30% lock floor, then the purification), `G.hudBar` says what was drawn, `tests/foe-bar.cjs` |
| `entities.js` | Player, Enemy, Boss, MovingPlat, SawRig — physics and combat |
| `audio.js` | the synth engine, the SFX vocabulary, music streaming, NPC voices — and the VOICE BUS: every synth helper connects to `sfxDest()`, and a sound named in `SFX_VOICE` goes through a gain, a soft saturator, a presence shelf and a limiter so a guardian is heard over the score on a phone speaker; `SFX_DIP`/`musDip` step the stream back under a roar; `musKick` wakes a suspended context, rebuilds a dead stream and hands a dying one to the next candidate (`tests/voice-heard.cjs`) — and THE FIGHT IS RECORDED (2026-11-27): `FIGHT_VOICE` (the Alpha's floor, feet and tell, the pack, the cats, her clash/whiff/hurt, scrap, a machine dying, the hollow knock) and `ALPHA_VOICE` play a recording or NOTHING — never the oscillators — and a struck animal's cry over its plate is a recorded yelp/hiss; her crystal blades swing recorded swords (`fl_swing*`), her jump and landing are CC0 recordings (`hz_jump`/`hz_land`); cuts by `tools/fight-audio.py` from `assets/source/audio/fight/`; `tests/fight-foley.cjs` |
| `tools/faststart.cjs`, `tools/defringe.cjs` | derive-with-a-tool for what a phone and the owner's eye need: every track and film a plain index-first MP4 (`tests/media-container.cjs`); no plate with a cyan rim on its outer edge (`tests/no-rim-baked.cjs`) |
| `beast/eagle/glaciere/furnace/prism/mother.js` | one guardian's art and moves each |
| `world.js` | every room: tile grid, entity list, exits |
| `touch.js` | the on-screen controller, the power wheel, layout editor |
| `preload.js` | room-graph prefetch and the low tier: see `docs/DELIVERY.md` |
| `i18n.js` | all six languages. Never hard-code display text |
| `trials.js` | the puzzle games (memory / cubes / balances) and Mind Nodes |
| `braid.js` | THE BRAID — the run's ledger and what it changes |
| `atlas.js` | sprite-atlas slicing and the colour/light grade |
| `media.js` | the lazy asset manifest |
| `packs.js` | campaign packs: `?pack=<id>` loads `packs/<id>/pack.json` over the world — see `docs/PACKS.md` |
| `editor.js` | THE FORGE (owner's editor) — only in `forge*.html`, never the game pages. `docs/PACKS.md` |
| `solid.js` | she cannot walk through a hostile body: the wall round each one, built from `assets/bodybox.json` (`tools/bodybox.cjs`) |
| `sight.js` | THEY SEE HER (owner, 2026-11-25): every ordinary machine ROAMS until it SEES her — in front of it inside `SIGHT.range`, near its level, and no solid tile on the line between its eye and her (`sightClear`, a DDA over the tile grid, once every `SIGHT.look` s per machine) — then ALERTS (turns, stands `SIGHT.alert`, a recorded take: `notice*` in audio.js HIT_BANK; never a light round it), then COMES: a walker along the ground at `SIGHT_CHASE`× its patrol, holding at an edge or a wall it cannot step (`foeChase`); a flier homes in; a turret and the plumbed machines aim/arm only. Out of sight `SIGHT.memory` s it forgets her; a blow from behind tells it. State on the body: `aware` 0/1/2, `seen`, `lostT`, `alertN`. The pack and the cats keep their own hunts and take only the wall from here (`foeLOS`). `groundAhead` reads a spike bed as no ground (E2's walker used to walk into one). THE SHIELD-WALKER is `GUARD.size` (3.0) times its measured self (`sizeK`, like `CAT_SIZE`), hurt box its whole drawn height (`hurtBoxOf`), stride scaled by `sizeK` (`tests/enemy-sight.cjs`, `tests/foescale.cjs`) |
| `packtree.js` + `wolfmount.js` THE PACK LADDER | the rungs (`PACK_TREE`, `G.save.packLv`, `flags.alphaRide`): THE PACK (small wolf) → A STRONGER WOLF → CALL THE ALPHA → THE ALPHA'S HOWL on Ratchet's ONE shelf row (`ptNextRatchet`, `ptShelfCost`, `ptBuy`), RIDE THE ALPHA on the Tinker's shelf (`TINKER_SHOP`, `shopList`/`G.shopWho` in game.js) after his harness task (quests.js `patch_harness`, `lv: 3`; only the called Alpha's kills count). From packLv 3 `packCall` brings the ALPHA (`alcCall`/`alcStep`/`alcDraw`, `ALPHA_SIDE`): the boss's box (`BSTAT.alpha`) and draw scale (`ALPHA_PX`), his filmed claw and howl, not in G.enemies (cannot hurt or be hurt). The ride (`wolfmount.js`) draws ONLY whole-rider strips (`RIDE_ART`: `alRideGallop/Leap/Rear`, each cell's feet on the floor line), never her body or his; no strips in the manifest, no ride (`ptRideArt`). The called wolf/Alpha is drawn in HER layer, after the grade, just before her body (game.js); riding, the camera band holds the drawn ride, not her box (`wmDrawTop`, engine.js updateCam). THE SKILL TREES SCREEN: `G.state 'TREE'`, `ptOpen`/`updateTree`/`drawTree`, one geometry `ptLayout`/`ptBoxes` for drawing and touch (`ptTap`); Pause ▸ Skill trees, key O (`KEYB.TREE`), touch corner `VTREE`; CC0 frame/sockets `ptFrame`/`ptSocket`/`ptCard`. Prices: `tools/shardincome.cjs`, docs/OWNER_ORDERS.md. `tests/wolf-mount.cjs`, `alpha-call.cjs`, `pack-tree.cjs`, `pack-prices.cjs` |
| `packcall.js` HER CALLED WOLF | the pack arm (`PACK_CALL`, `packStat`; `packMind` the dance). THE BITE IS A SHARE (owner, 2026-11-27: "super weak ... hit it so many times without any real damage"): against an ordinary machine a bite takes a fifth of what it started with (three tenths upgraded, `PACK_BITE`), through its plate (`packBiteRaw` inverts `combatDamage`), never less than the flat 14/22; a guardian, sage or agent takes the flat bite (`packBigFoe`). `packBite` lands it from the jaws' side (a shield-walker's plate is honest), flashes, knocks, folds. It springs up at a quarry up to `PACK_BITE.upReach` above it, keeps a leaping cat as its quarry, does not re-look at one it lost a moment ago, jumps as high as the climb asks, and is called inside the room. IT COMES WITH HER: `loadRoom` hands its remaining stay to `G.packCarry` (`packCarryOut`), each crossing (applyTransition, vlinkHandover, the gate walk, the sewer hatch) calls `packCarryArm` once she is placed, and `packArrive` brings the wolf or the called Alpha (`alcCall(p, {quiet})`) in behind her shoulder on her ground once her feet are down; a respawn or load clears it. `tests/pack-bite.cjs`, `tests/pack-follow.cjs`, `tests/wolf-mind.cjs` |
| `armlesson.js` A NEW ARM TEACHES ITSELF | every arm she gains (`armLessonStart`, called at each grant: the Alpha's pack, GRAVEHORN's horn-star, `onBossDead`'s suits) and the bought ride is owed a lesson (`G.save.armLes`); when nothing else is up (`alBusy`) a `tutCard` chip names ONE control in her own scheme (`ctlName`: G/V, L1/R2, the phone's `✦ ▸ ⬡` / `✦ ▸ ◎` wheel seats — rung via `TOUCH.hi`/`TOUCH.hiSeat`), waits for it, ticks, then the next: WEAR IT (the wheel is turned one notch back so one press wears it) then USE IT (first cast paid: volts topped up; `G.armCast` counts casts in `fireArm`). Done is `les_arm_<id>`. `armWear` (types.js) wears an arm by its seat (the wheel is in ARMS order). The HUD shows ◎ fire and ⬡ switch beside the worn arm (`G.hudArmCtl`); card lines fill `{CAST}`/`{ARM}` (`ctlFill` in `showItem`). `tests/arm-lesson.cjs` |
| `wolfhunt.js` | the pack hunts: a wolf notices her, shows its teeth, charges, stalks, bites from the distance its lunge covers, thrashes a bite that lands, and rolls under her finisher (`tests/wolf-hunt.cjs`). A HILL IS NOT A LEDGE: the charge's brake-length probe walks the ground between (`huntGround`) and a walker steps DOWN what it steps up (`STEP_DOWN` 34), so a hunter crosses a heap instead of standing penned on its crest. THE RUN (`A10R`, world.js) is the road to the Wolf King — hulks, a tooth-pit, the pack posted along it, and his call the whole way (`alphaCall`); `tests/alpha-run.cjs` |
| `wolfmind.js` | THE WOLF'S MIND (owner, 2026-11-26: "they roam around without any self-awareness"): a wild pack wolf (`wolfMindOn`: pack zones, not tamed, not hers, never inside a guardian's fight — the Alpha's summons keep `wolfHunt`) lives CALM (sits on the sit take recoloured wild by `wildArt`, sniffs on the pant take, stands, short prowls near home pulled to its pack) → LOOK (frozen on a held idle cell, comes round; the first to see her BARKS `wolf_bark` — the recorded bark pitched up — and every packmate stops and looks, `wmCall`) → DISPLAY (the snarl, then in to `reach + ring` and held AT BAY; each further wolf on her side holds `ringStep` further out (Muro et al. 2011); a rear wolf goes over her head to an empty far side `wmFlank`; the front one FEINTS — dart, stop short, snap, back-step on its reversed stalk) → COMMIT (one at a time, `wmGrant`: `stagger` 0.45 s between tells, a pincer only from her other side; the crawler's own coil/lunge/thrash/winded run unchanged) → the biter drops to the back of the line (`yield`); she standing inside its bite past `crowd` (0.5 s) makes it bite at once (full tell); the room's clock is the wolves' own (`WM.t`, advanced by a lead wolf) so a harness stepping one body keeps time; a blow sends it back facing her (`shy`), badly hurt it pants, the last of a pack bays. A leaping wolf rests the same way and never gathers on another's tell (`wolfTellOK`). Her small wolf (packcall.js `packMind`, `PACK_MIND`) does the same dance at her quarry — and keeps a PROMISE: `must` (2.0 s) after its quarry is within `near` it rushes in and bites from the quarry's own level, a miss presses straight in again, its jaw is the drawn head (`jaw` box), and its leap is aimed up a bank; it keeps its chosen quarry while that one fights, and lopes a few strides before vanishing off-frame (`tests/wolf-mind.cjs` K: 20 seeded runs, cat and blob, a bite every run inside 4 s). `tests/wolf-mind.cjs`; sources in the file's header |
| `cheetahhunt.js` | the cats hunt like cats: the long creep that freezes when she looks at it (and a patience that runs out), the sprint from far enough out to reach full speed, the skid when it overshoots, and ON GUARD between bites — it backs up FACING her (its stride run backwards, `wolves.js`) and never walks with its back to her (owner, 2026-11-16); a cornered cat comes sooner; the leaping cat keeps the same guard. No warning is shortened anywhere (`tests/cheetah-hunt.cjs`) |
| `alphakit.js` | the Wolf King's own moves — the REND, the FURY, the fury leap's QUAKE — the effect every Alpha move wears (`tests/alpha-kit.cjs`), and what makes it a test of skill: the HIDE (a blow thrown into its attack lands at two fifths), the SPRING out of a mash, the SKYBITE at anyone bouncing on its back, the fury's chained pounces (`tests/boss-skill.cjs`: a masher and a pogo bot must LOSE, a bot that reads it must WIN) — the spring's counter and the fury's chained pounces only where they reach (`ALPHA_REACH`, wolves.js); the fury's head-back plays the recorded howl |
| `sewer.js` | THE SEWER (owner, 2026-11-24): in the robot world UNDERTOW's caves GB1/GB1T/GB1D are a sewer (`SW_ROOMS`; `sewerApply` swaps them in per save, clears their grids, and the hero's world keeps the caves). The relay gallery's door is a floor HATCH (`GATE_STORY.B6`, `style: 'hatch'`): `swHatchBegin`/`swHatchStep`/`swHatchDrawHer` ride the gate walk — she opens it from the side she came from in her own eight-cell strip (mirrored from the east, never a flip), the lid's four cells follow her hands, creak and clang are CC0 recordings — then she falls in at the top of GB1's shaft onto `SwLift`, which takes her down. RIVET the pipe-smith (`swsmith` static, filmed loop) asks for MIREJAW's shed skin (`swSkinDrop`, from `onBossDead`), forges the HIDE SHELL (`swForge`, on the game clock), and holds the tunnel shut until then. The shell (`flags.shellOn`, a Gear row): `swShellSpeedK` ×0.86, `swShellTurn` turns blows from behind with heat like the brace (never water or teeth), `swShellCut` takes a core off a heavy blow; drawn BEHIND her at her back, measured per cell off the cell itself (`swBackOf`). The channels are water (`SW_WATER`). A locked door that is not a ring opens when its flag is set (`ringAsleep`). The rooms carry `grotto: 1`, which the door code reads as it reads `cave` (the kingdom's monument outside, a ring inside, the mouth as a loading stand-in); a styled door keeps its own look. A room's air (the swamp's frogs, the sewer's water) is streamed and looped by `ambPlay`/`ambStop` (audio.js, `MEDIA_SRC.amb`), never decoded. The hatch opens only from the floor it is in (`swHatchReach`), and it is a HOLE in broken floor: the plate's slab line sits on the floor line and the shaft hangs below it (`SW_HATCH.artFloor`, `flat`); a styled door never takes the cave-mouth or monument branch. `tests/sewer.cjs` |
| `gravehorn.js` | GRAVEHORN, the Eye's rhino (CV3): a parts rig wearing fired plates cut and anchored by `tools/ghparts.cjs`; the charge, the toss and its one-clean-strike parry, the horn missiles, the rear kick, the BUCK that answers anyone on his back (`tests/gravehorn.cjs`, `tests/boss-skill.cjs`, `docs/combat/BOSS_GRAVEHORN.md`). His floor runs to the back wall and the stone stands at the end of it (no ground he cannot reach); the stone does not break while he lives (`ghHoldsStone`), a win is recorded as `ghWon`, and `ghMigrate` puts right a save where the marble was taken mid-fight (`tests/gravehorn-ground.cjs`). He TURNS through fired three-quarter and head-on plates (`GH_TURN`, `ghTurnView`, cut by `tools/ghturn.cjs`) — never a mirrored squash — and every second turn goes round AWAY from the camera through the rear and tail-on plates (`b.turnAway`) (`tests/turn-roar.cjs`) — the BUCK answers the air over his back and throws a floor shock both ways (`b.shocks`, `GH.quake*`) and ends in no opening; the flying horn's hit is its drawn length (`ghMissilePts`) and it cuts on the way home too. Player side: a down-strike on any Boss is counted in a five-second MEMORY (`POGO_FADE` whole/half/nothing, `POGO_MEMORY`, entities.js) and a blow that rings off plate gives no rebound (`tests/boss-skill.cjs` mash/pogo/hop bots) |
| *(entities.js)* NULLFANG'S STAGES | three, each SAID: at half the midpoint stagger then a break ROAR that bends the frame (`breakRoar`, `roarBig`, `nf_break1`), at a quarter the `fury` (no ledge, `nfPace` 240/330, `nf_break2`). No tell is shortened in any stage. On the perch a blow, or her standing under it, ends the wait and he dives with the full warning. `tests/turn-roar.cjs`, `docs/combat/BOSS_NULLFANG.md` — HIS ROAR HOLDS HER (2026-11-27): every roar of his (the meeting, the wake, the fight, the break) freezes her where she stands, in the air too (`playerAwe`, `Player.aweT`), no shove, no shaken or bent frame — a hit-stop beat instead; a roar's floor shock waits at his feet until she is free (`nfShock` `wait`); `tests/roar-hold.cjs` — HE IS NEVER THE HOLD WHILE HIS TAKES ARE HERE (2026-11-28): the parts sheet has no low copy and lands last on a slow phone; until it does `drawBeast` draws him from his filmed strips alone and `beastStrip` stands him in on his idle take (`beastTakeReady`, `beastImgReady`) for any state whose strip is still in flight; `drawBossHold` only with neither; `tests/nf-phase2.cjs` §5 |
| `boss-fx.js` | the guardians' shared effect beats — a wind-up gathers light, the strike that follows fires one at the body, a hard landing goes through the ground — for every sage and micro-boss but NULLFANG and the Alpha, which place their own (`tests/boss-fx.cjs`) |
| `ripple.js` | a shock that bends the screen: the finished frame redrawn through ring-shaped windows so the picture itself bows as a wave passes, with a soft wash, a shimmer behind the front, a frame nudge and an optional step back — the Alpha's howl, roar and fury (`shockRipple`) |
| *(game.js)* THE MAP | each room is charted from its AIR — the cavity, six pixels a tile, softened and cut back to a clean wandering line (`roomMini`, `MINI_S`); no frames; YOU ARE HERE is her helmet in a beating ring at one screen size at any zoom; the errand's room wears a gold mark (`pgGoalRoom`). `tests/map-read.cjs` |
| *(game.js)* THE SHOP | `shopOpen(ask)` opens as a QUESTION when a conversation leads into it, nothing can be bought for half a second or by a key that was already down (`shopGuard`, `shopArmed`), and one row is Ratchet's pick with a reason (`shopPick`, `SHOP_PICK_ORDER`). Guardians pay `bossScrap` however they go. `tests/shop-ask.cjs` |
| *(entities.js)* A PURIFIED MACHINE GIVES SOMETHING BACK | `finishCleanse` pays through `pureGift`: the FIRST machine she purifies gives a core she keeps, and the ladder pays again at 3, 6, 10 and 15 (`PURE_GIFTS`); every purification says the count and how many to the next gift. The verb is PURIFY in every language — never "free" (docs/STORY_CANON.md). `tests/pure-gift.cjs` |
| `gear.js` THE GEAR SCREEN | the one place that says what she has and how to use it: equipment, her BLADES (Enter equips one she owns), the SUITS guardians leave her (`arm:<id>` rows — Enter wears, again takes off) and, on every part she has, the key that uses it in her own bindings (`gearHow`, `howToOpen`). The Inventory points at it and its key opens it from there; a new part's card says where it lives. `tests/gear-how.cjs` |
| *(wolves.js)* THE BODY LIES ALONG THE GROUND | `drawBeastPlate` reads the slope under a wolf's or cat's fore and hind paws and pitches the plate to it about the paws, eased (`BEAST_TILT_MAX`, `e._tilt`). The collider already stood on the curve; the picture had stayed level |
| *(wolves.js)* THE WOLF KING THROWS ONLY WHAT REACHES | (owner, 2026-11-27) `ALPHA_REACH`/`alphaReach`: each move is begun only from where it reaches her (roar 230 of its 260 stun, claw/bite 200, leap 300, rend its run), else it walks in for it (twice, open time) and then throws the move that does; its body hurts only while it strikes (`ALPHA_SOFT`: rest, turn, walk, every wind-up are soft). The road's call (`alphaCall`, `ALPHA_CALL`) is once a room then every 22-40 s, never within 14 s of another howl (`G.alphaHowlAgo`, `alphaHowlHeard`). `tests/alpha-reach.cjs`, `tests/howl-pace.cjs` |
| *(entities.js)* THE DASH | every echo is HER — the cell she was drawn with that frame (`HERO_ECHO`, recorded in `drawStripCell` while her body is drawn), as light cooling white→cyan→violet — behind a launch ring (`shockRipple`) and a wake of ribbons (`dashFx`). Never a stand-in silhouette |
| *(game.js)* SHE STEPS OUT OF A RING ONTO ITS PAD | `gateSetDown` sets her on the ground under the far ring when a door walk lands (it used to keep the y of the room she left, which buried her a tile deep outside every guardian chamber and the quarry). ONE RING TO A FRAME: no two rings of a room stand within 640 px (the haul ring beside the marble is withdrawn; the Alpha's dormant ring is at the far end of his floor). `tests/ring-pads.cjs` F and B |
| *(game.js)* SHE STEPS UP INTO A RAISED DOOR | through a machine ring she climbs over its sill and into the swamp's culvert she hops (`GATE_STEP`, `gateStepKind`, `gateStepKey`; `G.gateWalk.stepKey`): after the turn, the step strip of her weapon tier plays at the door (cells 0-5), then her stride on top (6-7) while she recedes; `gateWalkDur` gives a step 1.4 s. Strips cut by `tools/stepstrip.cjs`, which keeps the height she gains. `tests/gate-step.cjs` |
| *(game.js)* AN NPC WEARS ITS FILMED BODY | `NPC_TALL` — the Oracle draws his strip everywhere he is, at a merchant's stature (flat-lined screen while unpowered), never the old atlas wisp; `tools/shroudback.cjs` derives the strip from its keyed master by backing the robe. Unpowered he rests on his own plate (`rest`), and speaking he goes between his talking pair (`talk`, `beat`) |
| *(wolves.js)* THE CATS | `CAT_SIZE` 1.5 — body, wall and drawing together, set in Enemy's constructor (`sizeK`); a cat her blow binds plays its own filmed FOLD (`CHEETAH_ART.down`, six cells over `fall` seconds from `e._fallAt`) and lies in the last cell, breathing — never the warning plate |
| *(sage-motion.js)* THE AGENTS ARE NOT ONE BODY | `AGENT_ART` keys each agent's own eight plates by its chamber (TALLYMAN GA1D, LEASH GA2D, UNDERTOW GB1D, SLAGFATHER GC1D, REDACTOR GD1D, LAPIDARY GX1D, PUPIL GE1D — `assets/characters/agents/<name>/`); `agentKey` swaps the picture, `agentHeight`/`AGENT_H` is the ONE size table both drawings read (the duel's and `drawSage`'s), `agentLeft` turns the left-facing art toward her. A chamber with no row keeps the shared set. Each walk strip is ONE stride of its take (the period measured off the take; `assets/source/agents/jobs.json`). `tests/fired-art.cjs` |
| `agentrig.js` AN AGENT POSED FROM PARTS (a proof, OFF) | the other way to draw an agent: ONE fired sheet of parts (`tools/agentparts.cjs` cuts it and measures every joint as a fraction of its part into `rig/rig.json`, which `build.cjs` compiles in), a move as a ROW of numbers (`AGENT_POSE`), every number on a spring so one move flows into the next (`agentRigStep`), the stride/breath/robe as overlays, the tell as ember INSIDE the cloth (`agentRigEmber`). Only TALLYMAN (GA1D) has a rig and it draws only with `?rig=1` or `G.agentRig`; the plates stay the shipped drawing until the owner says convert. `tests/agent-rig.cjs`; the method is the `rig-animation` skill |
| `agent-duel.js` THE AGENT'S DUEL (GA1D, TALLYMAN) | the chapter-one agent as a real fight (boss ladder, 2026-11-24): a state machine on `e.tSt` that WRAPS sage-motion.js's duel — moves (lunge chain, ember ring, the count's ember bolts, the sighting's fire pillar, the vault and its ground waves, the overhead sweep, the greed spin, the backstep), the hide (`hideK` 0.08 acting / 0.15 neutral / 1 in the exhale), greed, phase two. It writes its state back into the OLD timers (`coilT lungeT gatherT windedT sageReplantT ringR`) after every step and reads any timer set from outside as a forced pose, so contact damage, drawing and every older harness see the same fight. GA1D only: the later agents keep their own profiles. Constants: `AGENT_DUEL` — its ground waves and the ember ring's two crests ride the surface (`agentGroundY`) and end where it ends, `tests/ground-fx.cjs` |
| `nullfang-duel.js` NULLFANG HARD (A4) | wraps `Boss.prototype.update/draw` for NULLFANG only (`NF_DUEL`): the hide, the rake (both sides), the rear-up, the bite, the null bolts, the floor shocks, shorter openings, daze by whole blows only (`dazeWhole`, types.js). New states map onto ranges of the filmed takes (`BEAST_STRIP`). THE AMBUSH FROM THE LEAVES (`NF_AMB`, 2026-11-25): coverwarn -> coverin -> lurk -> lurkwarn (the clump nearest her shakes) -> lurkpounce -> lurkland, on its own clock (`coverCD`, the perch dive keeps `ambushCD`); hidden (`nfHidden`, `NF_HID`) he is skipped by every target list, the body contact and the solid wall, and `hideK` is 0; the burst hurts with the drawn body (`NF_LEAP_BOX`, `nfMeasureLeapBox`, `tools/nfleapbox.cjs`). `tests/nf-ambush.cjs` |
| `nfcover.js` NULLFANG'S COVER (A4) | the metal banana clumps of his arena (`ROOMS.A4.cover`/`coverBack`, art cut by `tools/nfcover.py`): the plate swayed in bands from its foot, four leaves on springs bent band by band; parted by his entry, thrashed by the tell, thrown open by the burst, brushed aside by her. Front pass after the grade, before her (game.js); back pass after the flora. Springs stepped on the frame clock like the grass. Also his camera: `NF_CAM`/`nfCamZoom` (engine.js updateCam) frames his fight at 1.0-0.88 |
| `bossvfx.js` THE BOSSES' ATTACKS AS GENERATED LIGHT | `BOSS_VFX` (13 strips in `assets/fx/boss/`, cut by `tools/vfxstrip.py` from the Seedance clips in `assets/source/vfx/boss-2026-11-24/`): `bossVfx(name, x, y, {h, flip, rot, wk, seg})` plays a one-shot, `drawBossVfxLoop/Cell` draw a looping strip by the owner's clock (bolts, waves, shocks). Always 'lighter' (black adds nothing), never round a body. A `Proj` with `.vfx`/`.vfxEnd` wears a strip and bursts one where it ends. `tests/boss-vfx.cjs`, `tests/no-body-light.cjs` — a strip that runs along the floor (`ground`: the landing, the fire wave, the floor shock) is drawn as sheared columns lying along the surface curve and ends where the ground ends (`drawBossVfxCell`, `VFX_DRAPE`); a pillar stands at its point, `tests/ground-fx.cjs` |
| *(game.js)* ONE GROUND BODY UNDER ONE SURFACE | `groundBandSteps` (run inside `surfaceCurveSteps`, before the crest is stroked): along every run of rolling ground (no cliff, deck lip, loose rock) it cuts back what stands proud of the curve and lays the band under it again in the zone's own rock plate at its world position, down past the deepest tile top near it on a smooth line that feathers into the body (`GROUND_BAND`). The edge grammar's crest and cracks start at the curve, the anti-tiling tone is a slow field over the whole layer (never per tile), and the buried shade and NOSTOS's flat stone take their tone from a field too. The grass grows on the curve wherever its tile is the curve's ground (`paintFringe`), and its card is drawn on below its foot into the soil, darkening and thinning (`grassCard`, `GRASS_ROOT`). `tests/ground-seamless.cjs` (owner, 2026-11-26: "squares stuck together") |
| *(game.js)* A DECK IS AN OBJECT | `PLAT_OBJ` (city gantry, cave shelf, Conduits tray; rows printed by `tools/platobj.cjs`) and `platObjFinish`, which runs LAST in the tile bake: it clears what the terrain passes made of each `=` run and lays the object with its surface on the curve. Never indoors, in a `decks` room or in NOSTOS; a zone without a set keeps the old deck. `tests/fired-art.cjs` |
| `tools/plate.cjs` | one fired still into a plate: keyed (chroma or a black flood), trimmed, seated on the cell floor, webp. `PLATE_SCALE` gives a SET one scale; `PLATE_KEY`/`PLATE_DESPILL=edge` for a subject near the screen's hue |
| `conduits-road.js` | KINGDOM 2'S ROAD (owner, 2026-11-21): the seals from the Conduits' fights (`K2_MINI_SIGIL`, UNDERTOW's in `SAGE_GIFT`), the Prowler's second sword (`k2GiveSecondSword`), TALONHOST away until the throw (`k2BossAway`), the save migration (`k2Migrate`), the goal order (`k2Goal`). THE SILT MIRE (rooms SW1-SW5 in world.js): drain-culvert doors (`style: 'culvert'`), Bilge's raft (`K2Raft`, a platform he poles) and his offer (`G.state 'FERRY'`: a high fare or his errand), the water (`K2_WATER`: open rows over a solid bed, a body below the surface is rescued), the insects. The armour chain's order per world is `BOSS_ORDER` in types.js. `tests/ch2-road.cjs`, `tests/story-order.cjs` |
| `mirejaw.js` | MIREJAW, the swamp crocodile (SW3): his own machine, like GRAVEHORN's — the ambush from the water, the death roll (2 cores), the hide and its weak points (`e.hideAt`, read by dealDmg), the bellow at half. `docs/combat/BOSS_MIREJAW.md`, `tests/mirejaw.cjs` He stands ON the islands: posed from the ground under his fore and hind paws (`mjSeat`, `mjPoseStep`; the hind legs go under the surface past a bank), and he surfaces on the slant, swimming forward as he rises (`MJ.glide`). His WHOLE move set is drawn (`MJ_ART`; `assets/movesets.json`, `tests/species-moveset.cjs`): notice, swim/idle in the water, the rise then the coil, the leap with the bite's slam, land then gape, walk back (phase 1) or turn and run (phase 2), daze, roll, down; every moving strip turns over by distance (`MJ_STRIDE`, `M.trav`). In the death roll SHE is drawn by him: her held sheet for her weapon tier (`MJ_HELD`, `mjHeldKey`) at his grip in each roll cell (`MJ_ROLL_JAW`), his snout band redrawn across her waist, and her ordinary body skipped (`mjHoldsHer`, game.js) |
| *(game.js)* A LONG BODY STANDS ON THE GROUND UNDER ITS FEET | `groundSeat(cx, footY, xA, xB, tiltMax, belly)`: the pitch and drop that put both ends of a level-drawn plate on the curve under them, held up only as far as the belly clears a crest. NULLFANG wears it in `drawBeast` (paws measured off his takes); the wolves and cats have their own (`BEAST_TILT_MAX`). `tests/stand-ground.cjs` |
| *(game.js)* A LONG PALM TRUNK IS ONE BODY | the meadow's palm ledges (`PLAT_OBJ.A`, `drawPlatPalm`): a trunk longer than 1.9× its art is `palmTrunkLong` — the collar and the flared foot where the art put them, the ringed middle between them laid in 2 px rows on ONE straight line at ONE easing width (`palmTrunkShape` measures each source row's centre and width off the alpha, once per palm), cached per palm in `PALM_TRUNK_CACHE` at the art's resolution so the after-the-grade pass draws one image per trunk. It used to be the middle stamped at one x, a stack of offset pieces on a leaning trunk (owner, 2026-11-27). `tests/palm-trunk.cjs` |
| *(game.js)* THE MARBLE CATCHES THE EYE | the raw marble (CV3 `pillar`, story v2 robot world): `marbleGlint` draws a breathing glow, a glint band and twinkles into a small layer cut by the plate's own alpha (`destination-in`), added onto the stone; `marbleMotes` lets motes rise off it. No `lightAt` is laid on the raw marble any more (it washed the stone to a white blob). Nothing round it: `tests/marble-glint.cjs` |
| *(entities.js)* A STRUCK POD IS A USED POD | a swing that meets a save pod (`bench`) and nothing else calls `doInteract` on it — rest, recharge, save, "rested" — unless a hostile is within `POD_STRIKE_CLEAR` or a guardian's fight is on (then a spark and a refusal). Her blows' volts are unchanged (`gainVolts(11)`). `tests/pod-strike.cjs` |
| `perf.js` THE STANDARD IS LOW | `QDEFAULT` 'low' and held (not auto-promoted) for a player who has not chosen; `qualRestore` keeps a picked tier, and 'auto' only with `save.qualMine` (set by `qualCycle`) — the adaptor used to write 'auto' into every save. `tests/qual-default.cjs` |
| `venom.js` + `hum-road.js` THE HUM'S GADGET AND ROAD | (owner, 2026-11-28; Kingdom 6, zone F, `docs/HUM_BUILD.md`) THE VENOM: `dealDmg` is wrapped so a blow of her BLADE (`VENOM_MOVES`, a sword held, `venomActive`) that lands lays a dose on the body (`e.venom`: `VENOM.dur` 4 s, a bite every `tick`, up to `maxStack` 3, refreshed by every blow, a share `perStack` of the laying blow); `venomStep` bites on the game's step (from `humUpdate`); a guardian takes `bossK` and never goes below `bossFloor` of its life; agents, pets, the tamed pack and the protected never (`venomCanTake`); an ordinary machine it finishes `die`s. `foeDraw` is wrapped to draw green beads and drips ON the body (`venomDrawOn`), the first dose plays `FIGHT_VOICE.venom` (a recorded hiss pitched up). THE ROAD: statics `wick` (sealed in wax until a blow — `humStrike` from the swing — or INTERACT opens him) and `nectar` v1/v2/v3 (`humTakeNectar`); `humInteract` is Wick's talk and THE VENOM FORGE (`flags.stinger` from VENOMSPIRE + three nectars → `venomMade`, `venomOn`, the card); `carrierNote` charts `HUM_HIDDEN` on the map; the Gear row `venom` (gear.js). Wick and the vats are code-drawn stand-ins (`humDrawWick`, `humDrawVat`). `tests/venom.cjs` |
| `warp.js` | `?room=<id>` — the owner's jump into any room, behind the Forge's own passphrase. Inert without the query string; its own save slot |
| `hum-world.js` THE HUM'S ROOMS AND DOORS (kingdom 6, zone F) | the rooms F1-F7 and SMOKER's network GF1/GF1T/GF1D (a `GROTTOES` row built here, since world.js turned the rows into rooms before this file runs), their map island, zone F in every zone table (`PAL_ROBO.F`, `ZONE_K/ATK`, `FOE_ZONE_LV`, `ZONE_LIGHT`, `TERRAIN_THEME`, `FRINGE_KIND`, `TRAP_SKIN`, `RECORDED_TRACKS.F`; `COMBAT_ZONE_ARMOR` is frozen and has no F row). The doors: GLACIERE's grotto GD1 holds the ring in (`lock: bossZero`, woken), F5's ring to GF1 needs BOTH hive seals (`lockAll`, read by the wrapped `gateLocked`), F5's far side waits for SMOKER (`sageTame_GF1D`), F7's far ring to the Underleaf is dark (`to: 'G1'`, no such room yet), F7's east wall is hollow into F6 and holds while VENOMSPIRE fights (`hwPlugShut`, asked by tileAt). THE NEST WAITS FOR THE HUM: `hwNestShut` (robot world) keeps D3's floor shut until `bossVenomspire` too — every reader of that seal asks `d3KernelShut()` (entities.js). NOSTOS never sees the ring (wrapped `gateDoorsAll`). Until their builders' files land, a Hum room drops a boss kind with no `BSTAT` row and skips an undefined static/machine (wrapped `loadRoom`, `spawnStatic`). The look is a code-drawn stand-in: comb in the backdrop only (wrapped `drawMachineBG`), wax run into the zone's rock (wrapped `rockTex`). Globals are `hw`/`HW_`. `tests/hum-world.cjs` |

**State.** One global `G` holds the run (`G.state`, `G.enemies`, `G.save`,
`G.roomId`…), plus a handful of loose top-level globals: `player`, `cam`,
`keys`/`keysP`, `parts`, `TOUCH`, `MUS`, `AC`, `LANG`. `G.save` is the only
thing that persists; `persist()` writes it.

## Rendering — and the correction worth making

Mostly **procedural Canvas 2D**: characters, effects, terrain and UI are drawn
with paths, gradients and composite modes. But it is **not** sprite-free — the
game also composites authored art from `assets/characters/` (an 11×8 turnaround
atlas, per-boss parts atlases, backgrounds, tile decks). Both paths are real
and both matter; a change that assumes "no sprite sheets" will break bosses.

There is no WebGL in the shipped build. `vendor-three.js` + `model3d.js` are an
**offline tool** that baked the driller model down to a sprite atlas; they are
deliberately excluded from the `files` array. Do not re-add them.

## Audio

Synthesized through Web Audio: oscillators, noise buffers, biquads. Music is
**streamed** through `<audio>` (never `decodeAudioData` — that turned 2 MB into
60 MB of resident PCM); short SFX are decoded into buffers.

Two rules learned the hard way:

- **A GainNode holds its default of 1.0 until its first scheduled event.** Any
  layer given a delay must set `.value` as well as `setValueAtTime`, or it runs
  at full gain through the block where its source starts.
- **Sound is testable.** Render it through an `OfflineAudioContext` and measure
  it — onset, peak, note pitches, band energy. `tests/cuepitch.cjs` checks that
  the notes coming out are the notes written; `tests/voxmeas.cjs` caught a
  voice chain that was clipping at 1.28 while claiming to filter.

## Style

- Vanilla ES6. No npm packages **in the game** — `package.json` exists only for
  the native shell and the test harnesses, and nothing it installs is shipped.
- No TypeScript, no frameworks, no bundler beyond `build.cjs`.
- The loop runs a fixed step: `update()` may be called several times per frame
  (see `SIM_STEP`/`SIM_MAX`), so all motion must be `dt`-scaled.
- Keep the loop allocation-light: reuse scratch canvases, cap particle counts.
- Comments explain **why**, especially why something is not the obvious way.

## Characters and their art — read `ART_BIBLE.md` first

Every character is one of four classes (live-drawn protagonist, parts-rig
guardian, atlas creature, standing NPC) and the class decides everything else.
All authored character art is generated through **Higgsfield**; if the connector
looks unavailable, the bible's §0 has the diagnostic procedure and it is not
"tell the user to toggle it".

The rules that can be measured **are** measured, by `tests/artbible.cjs`:
silhouettes must differ between states, wind-ups must raise the telegraph amber
above that guardian's own rest, feet must be on the floor, and declared art must
actually be drawn. If that harness is green the bible was followed — which is
the point of it being a test and not a document.

`G.artProbe` is the one measurement hook in the game: it suppresses
ground-anchored decoration so the harness measures feet rather than the
shockwave under them. New ground FX must respect it.

## Testing

Harnesses in `tests/` drive the real build in a real browser. They exist
because reading this code is not enough — each one caught something reasoning
had missed (music playing over itself, a rig deleted the frame it spawned, a
blade that rendered as a white star, the game running in slow motion below
30 fps). Add one when you fix something you could not see.


## Boss fights are measured by players (2026-11-24)

`tests/gauntlet/` is the recorder five player agents used (`lib.cjs`: one set of metrics for every
boss, a human's 250 ms reaction) and their bots. `tests/boss-ladder.cjs` holds the order: the rhino
is the floor, nothing after him falls to the masher, the back-bouncer or the heal-trader, each costs
a skilled player more and is open less, and rhino -> NULLFANG -> the Wolf King -> the agent never gets
easier. Change a boss, run it (`node tests/run.cjs boss-ladder`, ~25 min).
