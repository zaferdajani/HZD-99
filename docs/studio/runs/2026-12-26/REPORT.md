# CLAWBYTE senior studio review — 2026-12-26

## Decision: HOLD — progression can be lost on reload

Production `main`, `odyssey`, and `claude/clawbyte-repo-migration-byhyl8` were pinned at
[78656098](https://github.com/zaferdajani/HZD-99/commit/78656098f641ea0dbc2ca9a74c1a524c9724bf84),
unchanged from [December 25](https://github.com/zaferdajani/HZD-99/blob/f02ec0e047904453e24938cfb7d4a982913e2292/docs/studio/runs/2026-12-25/REPORT.md).
The read-only inputs were [`PIPELINE.md`](https://github.com/zaferdajani/HZD-99/blob/78656098f641ea0dbc2ca9a74c1a524c9724bf84/docs/studio/PIPELINE.md),
[`roles.json`](https://github.com/zaferdajani/HZD-99/blob/78656098f641ea0dbc2ca9a74c1a524c9724bf84/docs/studio/roles.json),
their role briefs, the current development authority and owner canon. Older ordering in role 6 and the cave ledger does not override the owner’s later ruling.

Fresh branch `codex/studio-review-2026-12-26` starts at Dec25 `f02ec0e047904453e24938cfb7d4a982913e2292` (tree `ab4e857077c1d38913f453d3ac4120cffb306467`), a clean checkout apart from the new run's evidence and harness files. It retains Dec24 personal/area rescue and Dec25 cure fade / TALLYMAN cue fixes. The two new fixes are at [c33364d](https://github.com/zaferdajani/HZD-99/commit/c33364d04f380d2d818bd07d4630c30a00ab2825) (tree `90917a29f992de77d81b9039ae02d7d5a81b584b`). The collector recorded the parent and the staged source edits at start; its rebuilt files match the source candidate. No merge, deployment, or live-service verification. No art, music or video assets were added, redrawn or replaced.

## Changes verified on the candidate

| Finding | Reproduced on Dec25 parent | Candidate evidence and scope |
|---|---|---|
| `EYE-SETTINGS-TRANSITION-1225` P2 / VFX | Both staged desktop and phone buckets stayed at 320 after Ultra→low and during reduced motion. The isolated draw recorded 320 smoke draws plus two optic draw calls. | `js/infection-eyes.js` enforces the current cap before drawing and on the simulation step, evicts the most aged wisps by lifetime fraction, and drops existing smoke and emitter debt on preference change without clearing optic anchors. Render probe `320 → 90 → 0 → 0`, still one registered purple optic. Source VM also verified OS preference, active-only cap, youngest retained and no old smoke on re-enable. Normal cure still drains naturally. |
| `PURIFY-TOUCH-CUE-1226` P2 / UI | Canvas interception **under** the glyph layer disproved Dec25's literal `{INT}` diagnosis: remapped keycaps rendered on keyboard/Xbox/PS. Touch ARIA had a blank binding in all five locales; on cold draw the visual instruction also omitted the control (English: `Release, then hold  or this button`). | `js/purification.js` names the dedicated hold button in EN/AR/TR/ZH/RU; same text reaches Canvas and ARIA in touch mode, with no icon load dependency. Remapped `J` / `RB` / `L1` still render their images and accessible text in all five locales. Staged `purification-controls` separately exercised an emulated pointer hold/cancel, blur reset, hidden clock, portrait pause, and landscape release. No change to ritual timing, reward or film. |
| Dec24–25 carry | Personal cure versus area-calmed residents, no new wisp after guardian restore, and the obsolete CHIME directions. | Re-passed `sage-quiet`, `story-rescue`, `studio-transitions-contract`, `infection-eyes`, and `panel-continuity`. Post-CHIME TALLYMAN still shows four story panels; legacy pre-CHIME keeps the two guidance panels. No condition on the cure fade depends on the new touch copy. |

Raw before/after: [settings baseline](settings-baseline.log) (exit 1), [settings candidate](automated/studio-settings-contract.log) (exit 0), [browser baseline](capture-baseline.log) (exit 1), [browser candidate](capture-candidate.log) (exit 0). The browser evidence stages room, pose, synthetic smoke, and device, and verifies the rendered text/optic and pool underneath the finished compositor. It does not validate physical hardware.

## Fifteen senior verdicts

Responsibilities were grouped across three independent read-only reviewers (1/3/6/9/13, 4/5/8/10/12, 2/7/11/14/15); the producer consolidated and independently validated the branch.

| # | Responsibility | Verdict and evidence |
|---|---|---|
| 1 | Cinematic Designer | Issues. Candidate improves hold instruction; the forge acquisition film can chain only to Alpha after a later error/skip (`game.js:3223,3246,6573,6695`), leaving no clear fallback confirmation. Ritual audio still unverified. |
| 2 | Player Systems | Issues, P1. Normal free Pack/spare is observed in the route; durable gift snapshots can give neither, or Pack without spare. HUD objective and fallback purchase can contradict. |
| 3 | Mission Designer — Quest Craft | Issues, P2. CV1B survey changes map; CV1 pocket is scrap. Six identical terminal reads across the world, five copies beyond original, not six discoveries. |
| 4 | Principal Encounter Designer | Issues, P1. Exact shared contact predicate reports hits in NULLFANG daze/recover/crouch and TALONHOST swoop warning, despite pass on staged selected timing harnesses. |
| 5 | Boss Designer | Partial. Staged NULLFANG and Alpha show distinct wind-ups and moves. Early Alpha access and complete seeded 30/60/120 Hz fights are not cleared. |
| 6 | Mission Designer — Campaign | Issues, P1. Source and staged gate show CHIME before TALLYMAN; Alpha offer and entry do not require the lion. Fresh Chapter One not certified. |
| 7 | Mission Producer | HOLD. Review candidate only. Robo QA Landing already has an isolated `_land` save but is default visible and has synthetic loadouts and obsolete Alpha order. Not campaign evidence. |
| 8 | Character Artist | Partial. Six gameplay-size frames inspected. Lion head/optic read; feet and contact obscured by A4 plants; Alpha's eye small at phone scale. TALONHOST profile turn volume remains unresolved. |
| 9 | Cinematic Director | Issues. After-CHIME runtime panel fix retained; separate reader pages and stale props still need per-page runtime mapping. Structural image validation is not parity. |
| 10 | VFX Artist | Issues. Both settings paths fixed and bounded fade checks passed. Expanded tests fail on one staged NULLFANG facing and 11 TALONHOST poses; earlier measured/other missing cells remain open. |
| 11 | Technical Director — World Systems | Issues. 25 generated rooms loaded with live overrides; repeated logs and distinct checkpoints identified. Payout/reload not checked everywhere; older B4 wall-key migration and Aerie authored perch discrepancy remain. |
| 12 | Combat Engineer | Partial. Hit feedback and five guardian ritual routes staged; no complete fixed-seed fight parity, listener-side transition mix or hardware vibration. |
| 13 | Gameplay Engineer — Mission | Issues, P1. New pre-wake battery and pre-forge hand-in write gaps reproduced in actual source. Existing Alpha resume/award gaps remain. |
| 14 | Gameplay Engineer — NPC | Issues, P1. Ratchet/Servo battery consumption can survive a crash without waking the NPC. Calm TALLYMAN does not yet perform a persisted authored help sequence. |
| 15 | Lead UI Engineer | Partial. Five-localization Canvas/ARIA touch fix and unaffected remaps verified. Physical touch/assistive tech, wider focus/RTL and forced-colors checks remain. |

## Open findings and acceptance gates

| Finding / severity / owner | Evidence and player consequence | Acceptance |
|---|---|---|
| **`NPC-CELL-COMMIT-1226` P1 / NPC + player systems** | `opening.js:175–179,289–297`, `game.js:588–594,1301–1303`. Actual source with serialized write snapshots: after Ratchet write 1, drawer opened, four board parts, zero cell, dark NPC, `op_letter3` only. After write 2 NPC is awake but repair and release bits absent. Servo write 1: spent spare + dark, then awake without `servoIntro` at write 2. `story-opening.js:141–143` skips current v3 migration. | Commit cell, awake state, board/lesson flags and owed beat together. Inject reload at each durable boundary. Recover only provable incomplete v3 writes, not an uncompleted board or ordinary sleeping NPC. Exactly one battery and one revival story beat; no duplicate spare. |
| **`FORGE-HANDIN-CONSUME-1226` P1 / mission** | `quests.js:194–209,280–294`, `game.js:3223–3229`. Actual first-write snapshot: quest done, bag empty, extraction true, marble no longer live, no blade/camp, Ratchet advances to `ratchet_deep`; lion gate asks for marble. Second write has blade/camp. | Accept a state that still owns material and active errand, or one with blade+camp+quest+IQ committed. Recover only prior extraction evidence, never bypass GRAVEHORN, and never duplicate IQ/weapon. |
| `VOLT-GIFT-SWEEP-1218` / `MISSION-ATOMIC-REWARD-1216` P1 / player + mission | Ratchet gift still has explanation/quest before Pack and Pack before spare (`opening.js:213–228`). Fixture can route told-but-no-Pack to old purchase fallback or told+Pack to flavor with no Servo spare. HUD and route can diverge (`OBJECTIVE-RECALL-1211`). Current run does not equate an ordinary successful grant to fault tolerance. | Atomic free Pack/spare/quest; snapshot recovery and one localized current objective across HUD, map, route and talking to Ratchet. |
| `ALPHA-PRE-NULLFANG-1224` P1 / campaign | `game.js:3242–3246,3362–3363,13137`, `wolves.js:916`. Forge/booth and A2→A10R→A10 only require blade; published order is lion first. Reproduced in the ordinary run: immediately after forge film, Ratchet set `alphaLead` and offered the wolf story with no lion completion. Den entry still source/staged only. | Require `bossGlitch` for new offer/entrances/reminders; preserve safe exits for legacy den occupants. Alpha stays optional, with investigation, distinct wolf fight and a payoff. Resume offer, reward and bow once each (`ALPHA-*-ATOMIC`, `ALPHA-BOW-CONTRACT-INVERTED-1221`). |
| **`CAVE-LOG-REPETITION-1226` P2 / quest craft** | Candidate staged reads show the exact same English `t5` Deaf System log and global `termRead[5]` in CV2, GB1T, GC1T, GD1T, GX1T, GE1T. Only CV2 sets `beacon` in these probes. A door, a shared log, and a static chest tag do not establish a unique payoff. | Keep CV2’s founding log and correct existing lore; give later terminals either authored kingdom-specific intel with distinct read IDs/effects or classify the room transparently as useful transit. Document action, result and revisit without adding filler rooms. |
| `CAVE-OUTCOME-CENSUS-1220` P2 / world & quests | Live inventory advances evidence but is not proof of each reward. `tests/caves-ch1.cjs` credits a `chest:core` even though CV1 pays scrap; `docs/CAVES_CH1.md` still lists a life there, a CV1B rest, and outdated Agent→CHIME order. | Keep useful routes; record preconditions, actual payout, reload/revisit, and narrative relevance. Correct ledger and predicate without relaxing coverage. |
| **`MARBLE-PILLAR-CUE-1226` P2 / tutorial + UI** | [Ordinary-input CV3 frame](campaign-ordinary/frames/008-stuck-CV3.png) after `bossHorn` shows **E — Open** above the raw marble while the unrelated “V — SCRAPPLATE” lesson is below. The required action is a charged claw release. The generic `game.js` near-object label falls through to `open`; no special interact action opens that pillar. | Show the current remapped attack hold/release near the target, gated on GRAVEHORN and charge, and give the critical goal priority over unrelated gear teaching. Verify a newcomer completes normal, gamepad and touch mining; fix the planner's stand-off independently if it still overshoots. No permanent player softlock inferred from the bot. |
| `TALLYMAN-RECOVERY-1211` P1 / NPC and cinematic | Calm state persists; generic calm walk is not authored caregiving. `firstSageRevelation` writes `chimeRevealed` before serving the line. | A visible grounded rise/turn/help with owed presentation that resumes on reload; one map/cell award. Preserve Dec24 nearby-resident split and Dec25 cue suppression. |
| `GENERIC-BODY-CONTACT-1207`, `TALON-TURN-1211`, `BOSS-RATE-PARITY-1211` P1 / combat & art | `entities.js:15654–60` generic overlap includes passive openings. Mocked actual `drawTalon` 60 Hz turn selected cell 0 at absolute width 0.35 for nine consecutive frames across the mirror seam (`talon.js:132–166`). | Positive damaging states and matching volumes, safe passive overlap; authored volume-preserving turn using approved materials. Full fights at 30/60/120 Hz, not horizontal movement only. |
| `EYE-AUTHORITY-GAPS-1214` and **`EYE-ROSTER-FACING-1226`** P1 / VFX | `infection-poses`: TALONHOST reports zero in 11 sampled poses × six frames, art loaded, no trail. `infection-roster`: NULLFANG has purple left anchor, no right anchor in its staged idle; both facings have an anchor in the different pose harness. Same roster failure on parent, so do not infer every in-game right-facing pose is dark or that this settings patch caused it. Prior 120 TALONHOST cells/purple mapping and 20 other cells not integrated. | Port measured data; derive missing anchors from approved art. Identify stage/presentation state and truly drawn facing in the roster case without changing the fail-closed assertion. Validate both facings, finite trails, frozen/fast motion, no body-center anchor. |
| `B4-MIGRATION-1213` / `AERIE-PERCH-PARITY-1218` P1 / world | Old B4 wall-key migration not integrated; Aerie runtime has two dishes versus three perches in brief. | Traverse real serialized v3 saves after reload/death, and match approved playable geometry to art before changing collision rows. |
| `FILM-AUDIO-OWNERSHIP-1213` / `COMBAT-DEVICE-EVIDENCE-1218` P1 / audio & combat | Ritual video is muted at runtime and game owns its separate mix; media-clock and fallback checks are not listeners. | Verify natural tail, skip, decode error and abort: picture fades through black, no abruptly cut score, correct duck/restore, safe input handoff. Test with speakers, phone and controller; preserve approved film/music. |

[Executable snapshot reproduction](reproduce-save-boundaries.cjs) / [Ratchet, Servo and forge JSON](save-boundaries.json). Extracts the actual state transitions, captures JSON after each write, re-enters via current `migrateStory`/dialogue/gates with mocked UI/persistence. This is a staged interruption fixture, not an interrupted run of localStorage or a claim that every player loses an item.

## Cave census and manhwa parity

The [assembled room inventory](cave-inventory.json) covers 25 generated cave IDs, 12 related rooms, and 12 progression-specific re-loads. It calls actual terminals when present in the initial fixture and records the rendered lines and save effects. These are deliberately direct loads, **not** proof that a fresh player reached all rooms or earned each payoff.

| Rooms | What is demonstrated; what remains |
|---|---|
| A5 / A7 / CV1 / CV1B | Magnet/riddle and quarry entrance; A7 has actual `term:20` and read-before-offer staged payout; CV1 chest is scrap (not life); direct CV1B survey sets four charted rooms and offers no Cradle. |
| CV2 / CV3 | CV2 unique beacon activation and a Cradle. CV3’s raw pillar/GRAVEHORN present pre-forge; the return ring is shut on blade alone and open after CHIME in direct loads. Validate actual post-return interaction/reload. |
| GA1 / GA1T / GA1D | Rest, distinct Refuge log, TALLYMAN/map/visible local calm. Once TALLYMAN is done the obsolete lion-to-grotto shortcut is not an earned shortcut; the Chapter Two door is separate. |
| A10 / GA2 / GA2T / GA2D and A11–A13 | Wolf arena and den rest, Warden ledger, LEASH; coin, dash star and Servo log pockets. Distinct inventory and dialogue, not all reward/revisit trajectories. |
| GB1 / GB1T / GB1D | Real Robo sewer override: Rivet/Cradle, shell-or-resolved gate, repeated log, UNDERTOW. Do not audit raw grotto instead of sewer. |
| GC1–GC1D, GD1–GD1D, GX1–GX1D, GE1–GE1D | Separately loaded each rest/tunnel/chamber; later tunnels share exact log; each named Agent visible. Verify each fragment and contextual return before accepting distinct outcomes. |
| FS1–FS3, SW6–SW8 | Spider species and FS3 checkpoint; drowned canal/current/weir approach with SW8 checkpoint. Preserve deliberate traversal; static absence in a canal does not rule out the moving water/platforms. |

| Manhwa beat | Current alignment | Missing release evidence |
|---|---|---|
| Peace, corrupted Song and accident wake | Canon uses sleep, not immunity; the wake is playable and uses the Cradle. | Per-shot world/props/earned gear, caption and exact trigger mapping. |
| Ratchet letter, cell, repair and Pack | Protected survivor and physical circuit board; normal path now gifts Pack/spare. | Reader pages 12–13 still carry incompatible purchase/invoice beats; current v3 recovery not sound. |
| Raw quarry material, forge and first rescue | Staged equipment contract and actual gates; no pre-forge blade in the declared shot and gunmetal lion in meeting. Fresh run earned raw marble, handed it to Ratchet and switched claws→single. | Per-shot prop and actor parity. Suppress Ratchet’s stale “Bring me the marble first” line on the actual hand-in; handle a late forge movie error/skip without losing acquisition confirmation. |
| CHIME → TALLYMAN → NULLFANG | Four runtime TALLYMAN character/story panels remain after CHIME; old up-to-bell directions no longer play. | Reader pages 23–32 still reorder CHIME and Agent or reuse obsolete names; scene/props/equipment must match runnable game. |
| Guardian purification, living gold return, Chapter Two | Staged hold/cancel/impact/extraction and fallback/film return coverage. | Ordinary combat win→deliberate hold→black→movie with audible tail→gold→hatch→teaser on one save. |

## Visual inspection and animation/VFX coverage

Opened all six [candidate frames](frames/) from assembled Chromium at 960×540 and emulated 844×390 landscape. NULLFANG’s head and purple optic stand out, but dense A4 foliage hides his leg line and contact pose, worse on phone. Alpha's outline/paws are better separated; its phone optic is a small bright point. The center phone Purify button stays readable, while the top hint is materially smaller than the desktop. Pose captures do not prove movement quality or hitboxes. The staged Alpha screenshot may show a lion objective because its flags are not a naturally reached Alpha state. The separate [ordinary A2 meeting frame](campaign-ordinary/frames/005-nullfang-meet.png) shows a short purple trace at the eye, player-scale separation, and a readable marble landmark; [the ordinary repair frame](campaign-ordinary/frames/001-repair-board.png) shows the labeled battery, socket, wire and relay controls before placement.

| Subject | Verified here | Not established |
|---|---|---|
| NULLFANG | Staged turn, wind-up/attack recovery and assembled swipe warning; one purple optic. Candidate cure keeps 52 born wisps, no new births or glow, then zero by the lifetime limit. | Full phase-two planted foot/contact footage and ordinary live fight; effect durations are active simulation time, not video or wall time. |
| Alpha / regular pack | Staged Alpha signature moves/roar and purple class; pack wolf leaves red; world-space/teleport/room cleanup tested. | Natural optional hunt/bow chronology and continuous authored gait under interrupted input. |
| MOTHER-V and access settings | Eight purple lens anchors; tested low tier at 90. Candidate mid-trail switch keeps optic but no smoke. | Endgame combat, physical phone performance, sleep/resume device power profile. |
| Other bosses/Agents | Staged cure/disappearance distinctions, resident calm, TALLYMAN cue/eye checks. | Every asset cell/facing, later whole fights and audio/haptics; see targeted coverage results below. |

## Build and gameplay evidence

Node 24, locked `npm ci`: 161 packages, exit 0, optional `ffmpeg-static` install script withheld. Chromium 143.0.7499.0 headless. Build ID `33543199b276`; four HTML entrypoints; pack 2,036 assets + 2 app pages / 304.4 MB. `node tools/validate-comics.cjs` passed (7 chapters, 29 image references). Candidate `index.html` SHA-256 `f7c94a2c76e29b5dc729987298b4d51e3b4bf75762f690fee52cafd72cc336b9`; start/end identity includes five runtime files and the captures used the same index hash. See [results and log hashes](automated/results.json) and [served hashes](automated/served-identity.json).

**18/18 focused harnesses passed**, plus build/pack and two identity checks (22 entries). A [separate four-check extension](companion-gates.log) passed `den-gate` (staged), `pet-motion` (staged restored guardian, no tilt/stretch/lift), `textreveal` (staged typed captions and input sequence), and `campaign-contract` (source certification rules). Two additional staged coverage checks **failed on both parent and candidate**: `infection-roster` sampled 41 kinds with the NULLFANG facing exception; `infection-poses` sampled 105 poses / 630 frames across eight guardians, with missing TALONHOST anchors and smoke in 11 poses. See [candidate coverage log](eye-coverage.log) and [parent coverage log](eye-coverage-baseline.log). None of these runs was the full 364-harness audit. No changed older evidence screenshots were staged.

```sh
CHROMIUM_PATH=/tmp/chromium python tools/studio/audit.py --profile focus \
  --output docs/studio/runs/2026-12-26/automated \
  --tests studio-settings-contract studio-transitions-contract infection-eyes sage-quiet story-rescue \
  caves-ch1 cave-ground tutorial-clarity story-order panel-continuity opening purification \
  purification-controls lion-motion alpha-kit combat-impact-contract speed2 platform
```

### Separate uninterrupted ordinary-input campaign

One new Chromium profile, ordinary Playwright keyboard events only, no injected progress, stats, teleports, checkpoint, or segment/stop flags. It reads game state and used the easiest difficulty chosen via the actual menu. Video off; scene screenshots kept. Some test work overlapped in separate browser contexts, so the wall clock is not an FPS comparison or a phone performance claim.

| Wall time | Observed outcome |
|---|---|
| 00:45–01:22 | Opening and difficulty → W1 Cradle → W2 and A0 gate → Ratchet's booth and letter panels. |
| 01:29–02:26 | Battery, positive wire, ground wire and relay placed; power, wrist release and Ratchet's story. Free Pack and spare awarded; guided Cradle then nearby monument; revived Servo. |
| 02:42–06:36 | A2 meeting and panels watched without early sword. Broke the mouth, entered CV1; broke side rubble, read CV1B quarry survey at 06:24, returned to CV1, entered CV2. Retried the route under combat. |
| 07:58–08:50 | Saved and recharged at CV2 Cradle. Defeated both phases of GRAVEHORN in CV3; he explicitly warned about the Eye's hand. `bossHorn`/`ghWon` and the Scrapplate reward registered. |
| 09:04–09:49 | Pillar positioning retries and the wrong “Open” cue; plain strike gave the hold-attack hint. Charged claw release extracted the marble at 09:46; [the acquired frame](campaign-ordinary/frames/013-done-marble.png) shows the stump and the objective changed to return to Ratchet. Began the return west. |
| 11:03–11:17 | Returned to Ratchet in A0B and spent the observed raw marble on the first Purifier, `claws → single`, then [objective “Silence the bell”](campaign-ordinary/frames/015-done-forge.png). Ratchet briefly asked for marble before acknowledging the handover. After the forge film, **early Alpha offer reproduced** through dialogue and `alphaLead`, before the lion. |
| 11:36–12:40 | Break beat announced at A2. Reached and used the A3 Cradle after crossing hazards, then returned west and entered A8 on the CHIME route. |
| 12:50–13:18 | Entered A9 and fought CHIME, observed 325 → 117 HP. Several nonfatal hits were logged as unknown; the death was specifically `hazard.fall`, not an attributed bell attack. Returned to the A3 Cradle with the bell still undefeated and the objective retained. |

**Result: timeout at 14:00 in A9, CHIME undefeated**, after a return through A2/A8 and re-entry at 13:55. Final objective “Silence the bell”; [final ordinary frame](campaign-ordinary/frames/018-end.png) shows a world-space purple trail tapering behind CHIME. Exit 1, `certified:false`, one death, five planner retries, no page errors. Letter and meeting panels observed; CHIME, TALLYMAN (`sage`), and Chapter Two panels not seen. No TALLYMAN, NULLFANG purification or Chapter Two completion in ordinary play. This is further than Dec25's cutoff at GRAVEHORN's intro: GRAVEHORN was defeated, marble acquired and forge completed on the same save. The timebox and bot’s navigation/fight performance do not prove a permanent game softlock.

Replay command:

```sh
env -u CAMPAIGN_SEGMENT -u CAMPAIGN_STOP -u CAMPAIGN_SKIPFILM \
  CHROMIUM_PATH=/tmp/chromium CAMPAIGN_VIDEO=0 CAMPAIGN_MAX_MIN=14 \
  CAMPAIGN_OUT=docs/studio/runs/2026-12-26/campaign-ordinary \
  SERVED_IDENTITY_EXPECT="$PWD/docs/studio/runs/2026-12-26/automated/served-identity.json" \
  timeout 890 node tests/run.cjs campaign-ch1
```

Read [campaign trace](campaign-ordinary/campaign.log) and [result](campaign-ordinary/result.json). A4 and Alpha art samples, cave inventory and the guardian ritual were staged separately. No complete Chapter One touch run, alternate human-input route, physical phone/controller, listener-side audio/haptics mix, real assistive technology, or complete 30/60/120 Hz boss fight comparison was run. Do not promote based on these results.

Supplemental replay, from the candidate root:

```sh
export CHROMIUM_PATH=/tmp/chromium
export SERVED_IDENTITY_EXPECT="$PWD/docs/studio/runs/2026-12-26/automated/served-identity.json"
node tests/run.cjs campaign-contract textreveal den-gate pet-motion   # exit 0
node tests/run.cjs infection-roster infection-poses                 # exit 1
node docs/studio/runs/2026-12-26/reproduce-save-boundaries.cjs       # exit 0: records defects, not a release gate
```

`capture-staged.cjs` and `census-staged.cjs` accept `GAME_URL` for a local `TEST_PORT=<port> node tests/serve.cjs`; both check HTTP vs disk SHA-256 first. Candidate capture/census exit 0; the baseline capture has expected assertion exit 1. Parent eye coverage was replayed in a detached worktree pinned to `f02ec0e` and SHA-256 `d527a2181a50df4b1e1057920989e890ecf484113f86f1e59711ec179926f488`; only the test URL was changed to use a separate port. Both baseline eye gates exited 1 with the same findings. The prior `PURIFICATION-RAW-BINDING-1225` finding is closed as a false diagnosis, not a desktop patch.
