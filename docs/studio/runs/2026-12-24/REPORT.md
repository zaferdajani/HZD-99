# CLAWBYTE senior studio review — 2026-12-24

## Decision: HOLD — P1

The December 24 branch is based on the **latest production/integration source**,
not on yesterday's divergent review branch. At intake `main`, `odyssey`, and
`claude/clawbyte-repo-migration-byhyl8` all resolved to
[`78656098f641ea0dbc2ca9a74c1a524c9724bf84`](https://github.com/zaferdajani/HZD-99/commit/78656098f641ea0dbc2ca9a74c1a524c9724bf84)
(tree `c8591a2e908181715203644cd293a8bcca29329f`). Compared against the
[Dec 23 report](https://github.com/zaferdajani/HZD-99/blob/6cf58754f448825204bb93b116a6880cbe822723/docs/studio/runs/2026-12-23/REPORT.md).
Main has both studio inputs; its role 6 order is stale, so the newer owner
canon and observed runtime order take precedence. Prior review-only fixes were
not assumed present and were not bulk-merged. Live site not checked or deployed.

### Changes since yesterday

| Production commit | What moved | Evidence boundary |
|---|---|---|
| `cfd0356` | Game development reference skills installed | Workflow/documentation, not a renderer or engine migration |
| `4c0c729` | `drawParts` avoids per-frame concatenation; guard shake no longer cuts off stronger shake | Source-confirmed; no tablet profiler session or measured frame-time gain |
| `525b204` | Falling speed capped at 950 px/s for two states against 32 px / 1/30 second discrete tile stepping | Source-confirmed; scope does not imply swept collision or full rate equivalence |
| `7865609` | Directly rescued people linger, fade and do not respawn | Staged game test supports the direct path; also introduced a bystander regression fixed below |

## Implemented and reproduced

Candidate [source commit](https://github.com/zaferdajani/HZD-99/commit/27baccf17eb55f9b771734d6254b3a50bb722f97) (review branch only).

**`AGENT-BYSTANDER-GO-HOME-1224` — P1, fixed on this branch.** Owner:
NPC/mission engineering. In `js/entities.js` `sageTame`, applying room-wide
calm also armed `goHomeStart` for an authored GA1D resident; it vanished after
the linger/fade but had no individual rescue record, so the same bat returned
on reload. The calm update also stopped aging the older hostile body smear.
Staged Chromium baseline (`node tests/run.cjs story-rescue sage-quiet` with
new assertions, unchanged upstream runtime): `story-rescue` passed;
`sage-quiet` failed with `[true,false,false,true,3]` for departure armed,
resident still present at 5.5 s, personal record, resident present on reload,
old body-smear samples. On the candidate the expected vector
`[false,true,false,true,0]` passed. `sageTame` now preserves the resident and
clears the body smear, without purging the independent eye particles or
altering the Agent reward, direct rescue records, boss pets or fixtures.

`tests/story-rescue.cjs` now also checks direct rescue stays solid at two
seconds, fades progressively by four, leaves no wreck, remains absent on
reload, and does not duplicate payment. It passed all 19 checks. Built the
four generated pages from source. No approved asset was changed or regenerated.
This is a staged browser reproduction, not a completed campaign.

## Fifteen role verdicts

Three parallel read-only groups: narrative/mission (1/3/6/9/13), combat/art
(4/5/8/10/12), player/world (2/7/11/14/15). Producer reconciled claims with
the pinned source, tests and gameplay-sized frames.

| # | Role | Verdict and decisive evidence |
|---|---|---|
| 1 | Cinematic Designer | P1 open: ritual video is forced muted; runtime score/fade ownership and audible output unverified. |
| 2 | Player Systems | P1 open: normal free gift witnessed; injected partial v3 save reaches obsolete purchase, HUD/map disagree. |
| 3 | Quest Craft | Partial: 15 staged Chapter One rooms have distinct outcomes; generated/override census not complete. |
| 4 | Encounter Designer | P1 open: shared Boss contact uses broad AABB and exclusions; passive overlap safety not proved. |
| 5 | Boss Designer | P1 open: TALONHOST narrows to 35%; complete fixed-seed fights at 30/60/120 Hz not proved. |
| 6 | Campaign Mission Director | P1 open: CHIME before TALLYMAN, but production offers and opens Alpha early; no end-to-end certificate. |
| 7 | Mission Producer | HOLD: production moved independently of the review branches; default landing QA and synthetic grants need reconciliation. |
| 8 | Character Artist | Partial: lion/wolf recognizable beside Haya at gameplay scale; paw visibility, gait and contact still unapproved. |
| 9 | Cinematic Director | P1 open: manifest references valid; all seven chapters are draft, with invoice, identity and chronology contradictions. |
| 10 | VFX Artist | P1 open: sampled red/purple finite effects pass; TALONHOST remap not on production, other anchors missing, guardian restore cuts active wisps. |
| 11 | World Systems | P1 open: B4 legacy wall keys not migrated and Aerie still maps two perches; no real legacy traversal. |
| 12 | Combat Engineer | Partial: static impact assertions pass; physical audio/haptics and complete rate parity unverified. |
| 13 | Mission Engineer | P1 open: split durable writes persist partial Ratchet or Alpha outcomes; Alpha bow not resumable. |
| 14 | NPC Engineer | Partial: bystander regression fixed; TALLYMAN walk confirmed staged, deliberate recovery/reload still missing. |
| 15 | UI Engineer | P1 open: prior language/root/focus fixes unintegrated; live status/AT, RTL and device touch unverified. |

## Open findings and acceptance

| Finding | Evidence and player effect | Owner and acceptance |
|---|---|---|
| `ALPHA-PRE-NULLFANG-1224` — P1, production/prior fix unintegrated | `game.js:3242–3246,3362–3363,13137`, `wolves.js:916`: forge/Ratchet offers Alpha; A10/A10R needs only blade. Staged production VM with crystal but no `bossGlitch` persists `alphaLead=1` and active quest. | Mission: require NULLFANG at all offers, both entrances, reminders and QA. Verify forbidden pre-lion and reachable optional post-lion from fresh and legacy saves. |
| `VOLT-GIFT-SWEEP-1218` / `MISSION-ATOMIC-REWARD-1216` / `OBJECTIVE-RECALL-1211` — P1 | `opening.js` persists via `qSet` before Pack/spare cell; `story-opening.js` returns early for current version 3. With `ratchetRepaired/opTold/opPod/tut/on_A0B\|ratchet=1`, `heal=0`, staged production VM gets `opPackTalk`, HUD `op_o_marble` versus route `pg_goal_pack`. | Mission/player: atomic free Pack + spare + quest, recover interrupted saves independently of version, one localized `{what,why,destination,room}` resolver; fault injection and normal keyboard/touch route. |
| `ALPHA-OFFER-ATOMIC-1220` / `ALPHA-REWARD-ATOMIC-1218` / `ALPHA-BOW-CONTRACT-INVERTED-1221` — P1 | `wolves.js` persists offer active before display; `game.js` reward persists on battery before equip/scrap; `packcall.js` marks `alphaBowed` at ceremony start. Prior review test codified the latter; it is not a production pass or desired behavior. | Mission: transactional reward, resumable offer and bow, acknowledge at completion; reload at each boundary with no pay duplication. |
| `TALLYMAN-RECOVERY-1211` — P1, diagnosis corrected | Staged `sageTame` and 180 updates show grounded patrol, `sageWalk8` cells and rig `walk`; the generic calm branch precedes the stationary case. x=1048→956.35, accumulated walk 182.21 px; reload resets x to 1048 and duel phase idle. Not a frozen NPC; recovery is immediate generic patrol, not an authored action. | NPC: visible kneel→rise→face→purposeful grounded help, persistent phase and no duplicate reward, captured from real play and after reload. |
| `QA-LANDING-VOLT-DRIFT-1223` — P2 | `landing.js` is enabled by default on this baseline. It sets Pack flags itself and offers Alpha at forge; loading a staged grant cannot validate normal gift handoff. | Producer: explicit QA opt-in and same production grant logic; compare against ordinary progression. |
| `AGENT-NAMING-SWEEP-1222` / `AGENT-NAMING-RESIDUE-1223` — P1, not integrated | Production's role/cave/cast/handoff and localized authority still use some prior wording; `STORY_CANON.md` has conflicting Pack purchase/Agent fate passages. | Narrative: port Dec21–23 focused corrections to latest source, preserve five locales and owner rulings; do not bulk replace runtime IDs. |
| `GENERIC-BODY-CONTACT-1207` / `BOSS-RATE-PARITY-1211` / `TALON-TURN-1211` — P1 | `entities.js` boss body overlap; `talon.js` 0.35 width floor; static inspection is not motion approval. | Combat/art: explicit positive contact states, volume-preserving authored turn; test passive overlaps and per-fight contact/damage/state parity. |
| `EYE-AUTHORITY-GAPS-1214` / `EYE-CURE-CONTRACT-1220` — P1 | Missing TALONHOST 120-cell review-only patch on main; 20 other active wolf/TALLYMAN cells uncovered. Guardian restore purges live particles (`purification.js`); staged generic test does not reproduce this call. VM direct call: one born wisp → zero immediately. | VFX: port purple TALONHOST optic/anchors; measure 20 uncovered frames from approved art. No post-cure emission/glow; existing wisps fade by 1.875 s; retain immediate teleport/removal cleanup. |
| `AERIE-PERCH-PARITY-1218` / `B4-MIGRATION-1213` — P1 | Two authored runtime surfaces; prior third-surface brief unverified in game. Staged production v3 migration preserved eight old B4 keys but created zero widened-wall keys. | World: repin render and collision measurement before changing geometry; port focused migration and walk real serialized v3 B3→B4→B5 and back after reload/death. |
| `FILM-AUDIO-OWNERSHIP-1213` / `COMBAT-DEVICE-EVIDENCE-1218` — P1 | `game.js` ritual force mutes; no speaker, controller, phone or audible departure session. | Audio/combat: preserve approved film and existing material, manage fade/duck/restore for normal end, skip, abort/failure; named device verification. |
| `ACCESSIBILITY-REMAINDER-1220` — P1 | Latest `i18n.js` and canvas do not contain Dec20 root-language/canvas fix; no game-wide live status. | UI: port language/root/focus protection. Check localized non-flooding status, Arabic RTL, forced colors, assistive tech, and phone touch separately. |

## Cave and manhwa evidence

`caves-ch1.log` contains the complete **15-room staged census**: A5/A7;
CV1/CV1B/CV2/CV3; GA1T/GA1/GA1D; A11/A12/A13; GA2/GA2T/GA2D.
`cave-ground` passes 25 generated definitions / 1,004 floor columns; it is
not a 25-outcome census. `CAVE-OUTCOME-CENSUS-1220` remains open: combine
runtime overrides (especially GB1 sewer), actual action, reward, persistence,
revisit and route role, then exercise the unresolved rooms. No cave redesign
or claim that repeating later grotto/tunnel/deep templates are all distinct.

| Slice | Observed staged payoff / gap |
|---|---|
| A5/A7 | Mind Node, Magnet and quarry entry; separately survey terminal 20, read-before-ask payout once |
| CV1/CV1B | Pocket scrap, not a life; side mouth charts the quarry, no save pod, despite older docs |
| CV2/CV3 | Founding log and bench; marble plus return gate tested locked until both forge and CHIME |
| GA1, GA1T, GA1D | Rest/shortcut, refuge log, TALLYMAN/map and visible calming; the resident now stays |
| A11, A12, A13 | Coin behind CHIME; dash return for star; separate Servo log and coin |
| GA2, GA2T, GA2D | Den-connected rest, wardens' log, LEASH/fragment; intended optional after lion, early access still exists on main |

| Manhwa slice | Status |
|---|---|
| Opening/letter | Fresh run can show the five-letter panels; matching actual prop and actions beyond sampled opening unverified |
| Pages 12–13 | Pack fee/invoice and wrong Sage identity; conflict with observed free gift and owner canon |
| Pages 23–26 / 30–32 | Draft Agent panels precede CHIME, unlike intended CHIME→TALLYMAN progression |
| Manifest / gate | 7 chapters / 29 image references valid; structural pass only, no whole-chapter parity or new art approval |

## Gameplay-size inspection and motion/VFX

Opened and inspected all four staged frame composites under `frames/` from
the served build. Desktop 960×540; landscape touch emulation 844×390, not a
physical phone. Same approved imagery, no resynthesis. Test rig places hero
near the enemy and chooses the pose; this does not validate collision alignment.

| Case | What the pixels and tests support | Still unverified |
|---|---|---|
| A4 `swipewarn` | Lion and Haya read as separate silhouettes; one purple optic. Foliage overlaps the lion's lower limbs, especially on mobile. | Full attack anticipation/contact/recovery, ground contact and visually misleading damage windows |
| A10 `prowl` | Wolf profile reads against the dark background; one purple optic, smaller feature detail at the mobile viewport. | Natural starts/stops, ground-contact transitions and recovery at play speed |
| Eye smoke | Staged test distinguishes wolf red, Alpha/lion purple, generic cure fade, reduced-motion glow without wisps; guard cure purges immediately in actual restore function. | Full pose coverage, guardian retirement parity, TALONHOST purple anchors and real-device overdraw |
| Locale, performance and devices | Emulated touch gutters appear alongside both shots; sampled opening ran in headless Chromium. | Physical controls/haptics/audio, Arabic assistive tech and on-device frame-time/memory budgets; no performance gain quantified |

## Verification and publication

Browser: Chromium 143.0.7499.0 headless shell, isolated from project dependencies.
`npm ci`, four-page build and `npm run app:pack` passed (2,036 assets, 2
pages, 304.4 MB). `node tools/validate-comics.cjs` and `git diff --check`
passed. Candidate build ID `6ac973b8600c`; served `index.html` SHA-256
`95bb938bfa3d524b5e7c55e754794e7634b74aea34be4791ebb8b219bdfc332f` matched
both the audit snapshot and the staged capture server. Raw logs are beside
this report.

| Check | Outcome and scope |
|---|---|
| Selected `tools/studio/audit.py` collector | Start identity passed. Build and pack plus eight named harnesses exited 0: `story-rescue`, `sage-quiet`, `story-order`, `caves-ch1`, `cave-ground`, `tutorial-clarity`, `opening`, `opening-order`. The collector was stopped after `opening-order`; no final collector identity or complete-suite pass is claimed. Raw partial `results.json` and logs are preserved. |
| `opening-order` | Real input to Servo on desktop and an emulated phone viewport, including Pack cost, one-control prompts and bench/booth/monument checks. A bounded opening scenario, not a Chapter One completion or physical touch test. |
| Separate priority `tests/run.cjs` | `combat-impact-contract`, `combat-impact-browser`, `purification`, `lion-motion`, `alpha-run`, `ground-fx`, `alpha-kit`, `speed2` completed and passed individually. `terrainrun` did not finish in the allotted run; this batch was stopped in that test. `alpha-run` stages inventory and does not verify the intended post-NULLFANG lock. `speed2` covers horizontal movement at six update rates, not complete fights. |
| `infection-eyes` dedicated recheck | Passed in 45.1 s after the parallel 70 s attempt had timed out. In staged motion: wolf 56 red / 0 purple; Alpha 53 purple / 0 red; lion 52 purple / 0 red. Generic cure went 58 → 58 existing particles mid-fade → 0 by expiry; no new particles/glow, and reduced motion produced glow only. This harness does not test whether live particles survive the real guardian restore transition. |
| Scope not completed | No complete full audit, full enemy pose/roster replay, physical QA, or uninterrupted Chapter One certification. Timed-out probes are not passes or proven gameplay regressions. Existing historical combat test screenshots rewritten in scratch during test execution were excluded from the branch. |

**Uninterrupted attempt, not a completed Chapter One playthrough.** Ran
`CHROMIUM_PATH=/tmp/chromium CAMPAIGN_VIDEO=0 CAMPAIGN_MAX_MIN=5 node
tests/run.cjs campaign-ch1`, separate output `campaign-ordinary/`, with no
segment or mission stop and browser storage cleared. Ordinary keyboard input
on easiest difficulty completed opening, Servo and the first NULLFANG
meeting. It read the letter, placed the battery and wires on the repair board,
received the permanent Pack and spare battery for free, passed the meadow and
entered CV1 via A5. Letter and meeting panels opened. It reached the review's
five-minute wall-clock limit fighting/traversing CV1 before raw marble; no
deaths or page errors. Harness exited 1, certified=false, stopping at 05:03
including final capture. Not a confirmed progression softlock, not forged,
not Chapter Two. The full gameplay/physical-device gates remain open.

Only `codex/studio-review-2026-12-24` is authorized for publication. Local and
remote changed-file bytes must match. No main/integration merge, no deployment.
