# CLAWBYTE senior studio review — 2026-12-28

**Decision: HOLD Chapter One.** This is a review branch, not a release. No production merge, deploy, or live-version claim.

## Pins and change from Dec27

Read [pipeline](https://github.com/zaferdajani/HZD-99/blob/78656098f641ea0dbc2ca9a74c1a524c9724bf84/docs/studio/PIPELINE.md), [roles](https://github.com/zaferdajani/HZD-99/blob/78656098f641ea0dbc2ca9a74c1a524c9724bf84/docs/studio/roles.json), repository authority, Story Canon, current art/panel ledgers, and the [Dec27 report](../2026-12-27/REPORT.md). Production `main`, integration `claude/clawbyte-repo-migration-byhyl8`, and mirror `odyssey` all still point to `78656098f641ea0dbc2ca9a74c1a524c9724bf84`; no new integration movement. Fresh Dec28 branch starts from Dec27 `82ddf5377afa5ce82286919ab4565d1be779c2b2` (tree `8016f1ff64534e310bd6f6599004842b9f074825`). Retained the Dec27 atomic forge and TALONHOST optic work and prior rescue, trail and prompt changes. No approved media was changed or regenerated.

## Verified changes and exact limits

| Finding | Before | Review branch / acceptance |
|---|---|---|
| `FURNACE-PREVIEW-CROP-1228`, P1, VFX/Artist | `drawFurnaceBody` cropped every frame as 382×260, including the real quarter-size 764×65 eight-cell sheet. With a 3056×260 source rectangle basis, cell 7 begins beyond the preview's edge; the optic still reports. Baseline Chromium: 16/16 low-preview facing/cell comparisons failed while the full sheet rendered. | Compute the crop in loaded image pixels; preserve the authored destination and eye. Apply full-size tint/core masks only on full strips so the preview cannot cache stale masks. Candidate fixture checks both facings, eight cells each, both real tiers, body opacity within 3 px of the reported eye and identical transformed optics. [Baseline log](furnace-parent.log), [before frame](furnace-parent.jpg), [after frame](furnace-candidate.jpg). No change to damage, art, geometry or eye coordinates. The display is an isolated body comparison at render scale, not a fight. The eye highlight baked in those sheets is not itself proof of the live trail hue. |
| `POST-LION-CAMP-HATCH-1227`, P2, Camera/UI/Mission | Old fallback said camp hatch; the active short-text override said only “his door.” The first candidate changed the fallback, but the assembled locale test proved all five actual lines still came from `text-lite.js`. | Updated the short and the fallback copy in EN/AR/TR/ZH/RU. Name the ring beneath NULLFANG's rock, then the frontier road into the Data Conduits. Staged tests verify the exact selected translations and preserve the real lock → roar → A14 → B1 route. `js/i18n.js`, `js/text-lite.js`, `tests/story-order.cjs`. No room or gate logic changed. |
| `CV2-QA-APPROACH-1227`, QA only, Player Systems | Prior ordinary trace had a 47 px near-edge gap with 25 HP crawler, zero horizontal speed and an approach-only 40 px attack threshold. The generic threat fork renewed the navigation stall clock. Fixed 1.5 wall-second heals also under-held at ~0.49× simulation rate. | The runner now retries at a stable crawler approach after 2.5 s (first try a grounded strike; otherwise try legal jump/attack or retreat), and computes a capped heal hold from observed simulation pace. [Exact runner fixture](probe-runner.cjs) at the previous 47 px approach holds Right, retries with Attack and jump/Attack, and resets on damage. At 0.49× it plans a 2245 ms heal hold ([trace](runner-fixture.log)). Evidence of planned inputs, not an encounter win. Uses existing keyboard events and read-only observations; no changes to player, collision, enemy or save state. |

## Senior sign-off

Three read-only reviewers covered cinematics/quest/campaign (1/3/6/9/13), encounters/art/combat/VFX (4/5/8/10/12), and player/world/production/UI (2/7/11/14/15). Separate verdicts:

| # | Responsibility | Verdict and evidence |
|---|---|---|
| 1 | Senior Cinematic Designer | **Issues.** New deterministic seek-fault reproduction below; gift movie finish/skip still lacks a guaranteed earned-blade notice. |
| 2 | Senior Game Designer — Player Systems | **Partial.** One instruction at a time on tested opening path; distinguish runner hold time from core economy. Free Pack/spare still span separate saves. |
| 3 | Senior Mission Designer — Quest Craft | **Issues.** CV1B survey is useful and distinct. CV3 misstates the actual extraction input; late repeated terminals don't give unique outcomes. |
| 4 | Principal Encounter Designer | **Issues.** Source still permits passive body overlap for some lion rests and TALONHOST warning states. Test actual contact and avoidance; no hit rules changed today. |
| 5 | Senior Boss Designer | **Partial.** Lion, wolf and dragon have distinct authored moves; no full rate-parity or complete-fight proof. NULLFANG turn coverage remains open. |
| 6 | Senior Mission Designer — Campaign | **Issues.** Rock-ring directions corrected; Alpha order and silent offer remain. Canon: GRAVEHORN → forge → CHIME → TALLYMAN → NULLFANG → A14/B1; Alpha after NULLFANG. |
| 7 | Senior Mission Producer | **HOLD.** No approval, no production write. Keep source/play evidence and staged/ordinary/physical claims separate. |
| 8 | Senior Character Artist | **Partial.** Forced Furnace crop no longer drops silhouette; no art regenerated. Prior pinned mobile lion paws partly occluded by foreground, Alpha optic small; static evidence not professional movement approval. |
| 9 | Senior Cinematic Director | **Issues.** Letter and lion meeting observable, but full manhwa-to-game staging not proven. Runtime overlays and full reader remain different scopes. |
| 10 | Senior VFX Artist | **Partial.** Existing red ordinary/purple boss rules retained; low/full Furnace body fix checked separately from temporal wisps; TALONHOST prior measured art/finite cure retained. Lion front/back turn eye data absent. |
| 11 | Senior Technical Director — World Systems | **Issues.** Staged cave geometry and branches are not a unique-outcome/payout/reload census. Do not alter collision to accommodate a bot. |
| 12 | Senior Gameplay Engineer — Combat | **Partial.** Focused staged combat gates, no physical haptics/audio or seeded 30/60/120 Hz fights. Skilled TALONHOST reader still needs reaction delay observed rather than inferred. |
| 13 | Senior Gameplay Engineer — Mission | **Partial.** Dec27 forge transaction carries over; denied write leaves reward retryable and duplicate cannot pay again. Movie, NPC durability and Alpha offering still have gaps. |
| 14 | Senior Gameplay Engineer — NPC | **Issues.** Ratchet and Servo consume → wake → save owed scene across writes. Zero spare cells cannot identify which actor should be revived by migration. |
| 15 | Lead UI Engineer | **Issues.** Actual post-lion localized lines tested; CV3 wrong Interact prompt, HUD F/currency overlap on prior CV2 frame, physical touch/RTL still separate. |

## Open findings and acceptance

| Finding / severity | Supporting evidence and next acceptance |
|---|---|
| `CUT-REWIND-STALL-1228` P1 | [Exact-source fixture](probe-cut-rewind.cjs) and [trace](cut-rewind.log): ready gift and patient intro video objects ignore one rewind, stay in black `CUT/hold` at 32.65 seconds after fade, no play, no skip progress despite input. Real decoder failure not observed. `updateCut`'s unconditional return prevents its 4/14s hold deadline taking effect. Add bounded rewind fallback (and async seek grace), resume owed story/input and earned blade notice exactly once without playing a stale timestamp; test ready, unready, normal seeking, skip and error. |
| `NPC-CELL-COMMIT-1226`, `VOLT-GIFT-SWEEP-1218` P1 | `opRatchetRestored`, `opServo`, and the Pack gift persist before owed beat/spare. Fault each boundary; atomically persist consumption + wake + owed event and Pack + spare. Retry without cost/duplication. Use real repair part IDs `cell,positive,negative,bridge`; never infer a wake from zero generic cells. |
| `ALPHA-PRE-NULLFANG-1224`, `ALPHA-OFFER-HIDDEN-1227` P1 | Source and historical trace still allow pre-lion offer; active deep errand can overwrite offer while saving active. Keep optional Alpha after NULLFANG; gate A2→A10R→A10 with lion+blade, align UI, preserve safe exits and earned state, prove visible activation and one payout/bow. Existing story-order assertion does not certify this even when green. |
| `EYE-ROSTER-FACING-1226`, `EYE-AUTHORITY-GAPS-1214` P1 | The lion's forced “right idle” really selects an unmapped front turn when intent/facing disagree. Both 16-cell measured sheets need their own authored maps; do not reuse the older 24-cell map. Pending wolf roll/sit and TALLYMAN hit. If Furnace sweep remains load/sequence dependent, log exact move, frame, tier and native yaw state at the assertion rather than relax it. |
| `GENERIC-BODY-CONTACT-1207`, `BOSS-RATE-PARITY-1211`, `TALON-TURN-1211` P1 | Test positive active contact vs inert telegraphs, physiologically readable creature motion, planted feet, and actual frame-rate parity. TALONHOST's narrow turn, cached recolor profile, B4 legacy wall and missing Aerie perch are not addressed. |
| `MARBLE-PILLAR-CUE-1226`, `HUD-HEAL-SCRAP-OVERLAP-1228` P2 | CV3 shows generic E Open / touch Interact and an unrelated queued arm lesson although extraction is charged Attack release after GRAVEHORN. Teach remapped hold/release, retire wrong prompt, preserve queued lessons and locked/collected lifecycle. Suppress Ratchet's contradictory ask during a valid hand-in. Prior CV2 and the [fresh end frame](ordinary/frames/011-end.png) show F across scrap again (log has 174; glyph obscures the first digit). Source places the conditional heal hint at x=66 and scrap at x=76, both y=66 (`js/game.js:15983,16103`). Verify a shared non-overlapping layout with actual remapped glyph widths on desktop, touch and RTL; visual overlap is verified on desktop only. |
| `CAVE-LOG-REPETITION-1226`, `CAVE-OUTCOME-CENSUS-1220` P2 | CV2 and five later tunnels share literal `t5` and `termRead[5]`; only CV2 probe sets its beacon. Distinguish intentional transit from activity rooms. Verify clue/action, payoff, revisit/reload and no repeat awards. |
| `FILM-AUDIO-OWNERSHIP-1213`, `TALLYMAN-RECOVERY-1211` P1 | Purification film/game mixer end, skip, error and abort still need audible/physical tests. Keep approved score. Capture TALLYMAN rise/turn/help and persist its recovery separately from payout. |

## Cave and manhwa parity

| Area / scene | Evidence and gap |
|---|---|
| Cradle, Ratchet and Servo | Current W1 accident is a tested staging, not innate immunity. Later owner staging in `wakeroom.js` asks once while seated then performs the descent; older two-press wording in canon/runner comments needs reconciliation rather than an invented press. Draft page 12 and old `STORY_SCRIPT` still assume paid Pack; this tested route gives it and a spare freely. |
| A5, A7, CV1 and CV1B | A5 magnet/quarry route, A7 read-before-ask, CV1 scrap despite `chest:core`, CV1B charts four rooms and has no Cradle. Separate action and payoff; geometry alone is not completion. |
| CV2 and CV3 | CV2 founding log/beacon and Cradle are functional landmarks. GRAVEHORN guards the raw pillar, not a premade sword. Post-CHIME quarry route changes: blade alone does not open the Agent's ring. The old caves harness also directly stages GA1D without CHIME for compatibility, not real chronological evidence. |
| GA1/T/D, A10→GA2/T/D, A11–13 | Rest, Refuge/Warden, map from TALLYMAN and LEASH, relics/Servo log. Prior 25-room staged census not rerun in full; meaningful exit/reward and return/reload per room remain unproven. |
| GB1 and later networks | Live Robo sewer override with Rivet's shell-gated passage and UNDERTOW. Keep useful transit (FS3/SW6–8); differentiate repeated late rooms. |
| Panels and last act | Letter/meeting are staged structurally and can be observed in the ordinary trace below. Draft 23–32 old Agent/CHIME sequence, cable/lift/placement and case-open props lack verified playable equivalent. Require owned gear + interaction + actual screenshot per panel, and rock-ring A14/B1 teaser after purification. No new panel artwork required to document those gaps. |

## Build and gameplay evidence

Locked npm install from the identical `package-lock.json` blob `0eb6759ac27c98085f6d2655d2dfb4ab4acfdbf6`; Chromium 143.0.7499.0. Built four HTML entrypoints on the initial and final trees. No source media changes. Pack passed separately for each.

| Scope | Source tree | Served index |
|---|---|---|
| Initial candidate, focused sweep and uninterrupted route | [`10415a6`](https://github.com/zaferdajani/HZD-99/commit/10415a68ad011bdd23b394c82c63e146a49738b3), tree `63b64adbb371e692d3aaa63c6d48c5161bfb2288` | Build `5087737037da`, SHA-256 `37a4bc280d36b0707f51909c41ecee83a430816af29deba06c6d9682a44be588`; [identity](checks-first/served-identity.json). |
| Final candidate, short-dialogue correction + final word cap | [`3e59233`](https://github.com/zaferdajani/HZD-99/commit/3e592337e7c1f949f622843293938ca7700b485b), tree `d16502e58ca7710974d7737e33a24fbe27a6ad09` | Build `70a6f063be85`, SHA-256 `43616f2beb933ddb3b78ad5abd84f3467911303c232bfcb86415903ca0363d25`; [identity](checks-final/served-identity.json). |

Final controlled retest: [story order/five active lines](checks-final/story-order.log), [spoken-line ceiling](checks-final/text-budget.log), [text reveal](checks-final/textreveal.log) and [platform](checks-final/platform.log) all passed. The interim route candidate deliberately exposed a [14-word English line](checks-final/text-budget-prebudget.log); final is 12 words, no threshold change. `node tools/validate-comics.cjs` passed [7 chapters, 29 references](comics.log); this is reference integrity, not artistic parity.

On the final byte-pinned build, an [isolated full-size Furnace pose sweep](checks-final/atlas-only.log) passed 18 poses / 108 frames, worst optic-to-solid distance 1.4 px, with purple and newest wisps born on the eye. This complements the forced low/full preview test and is not the unfiltered guardian sweep.

The initial candidate's [unfiltered guardian pose sweep](checks-first/infection-poses.log) also passed **105 poses / 630 frames across eight guardians**, worst optic-to-solid distance 1.9 px. Furnace idle had 6/6 optics and at most 0.3 px from solid pixels; TALONHOST retained all sampled poses. Yesterday's same sweep found three left Furnace idle samples with no opaque pixel; this is now a demonstrated low-tier defect and a clean repeat, not proof that yesterday's exact sequence picked the low tier (no image identity was recorded then). The [roster sweep](checks-first/infection-roster.log) timed out at the harness's 240s internal limit before reaching a result; do not convert the known NULLFANG turn failure into a pass.

The initial candidate's [staged trail lifecycle test](checks-first/infection-eyes.log) passed: the moving ordinary wolf reported 56 red/0 purple, Alpha 53 purple/0 red, NULLFANG 52 purple/0 red. A cured lion stopped new births and active infected eye glow immediately, retained existing particles, then reached 0 inside the lifetime cap. The emulated phone MOTHER-V check reached but did not exceed its 90-particle cap; reduced motion retained the optic but emitted no wisps. These are specific tested entities, not full pose or roster certification.

Initial collector: **18/20 named checks pass**, both served identity checks pass, pack passes (2,037 assets + two pages, 304.5 MB). [Collector summary](checks-first/AUTOMATED.md), [machine results](checks-first/results.json). Of the two failures, the initial localized story assertions were corrected and independently passed on final; the full roster timeout is still open. The `furnace`, `lion-motion`, `alpha-kit`, `caves-ch1`, `den-gate`, `repair-browser`, `panel-continuity`, `studio-forge-save-contract`, `one-scope` and `platform` checks passed in the initial scope. `touch-wake` passed real emulated taps from unfocused title into language selection on both builds, not a touch campaign. No aggregate full-suite pass is implied.

Replay (use separate checkouts for the two source pins, never rebuild the tree an active harness is serving):

```sh
CHROMIUM_PATH=/tmp/chromium python3 tools/studio/audit.py --profile focus --output /tmp/hzd28-focus \
  --tests furnace-preview-tier story-order campaign-contract studio-forge-save-contract talon-eye-contract \
  den-gate repair-browser touch-wake caves-ch1 cave-ground panel-continuity textreveal alpha-kit lion-motion \
  infection-eyes infection-roster infection-poses furnace one-scope platform
CHROMIUM_PATH=/tmp/chromium python3 tools/studio/audit.py --profile focus --output /tmp/hzd28-final \
  --tests story-order text-budget textreveal platform
INFPOSE_ONLY='^atlas$' CHROMIUM_PATH=/tmp/chromium \
  SERVED_IDENTITY_EXPECT=/tmp/hzd28-final/served-identity.json node tests/run.cjs infection-poses
# On the initial candidate and its pinned server:
env -u CAMPAIGN_SEGMENT -u CAMPAIGN_STOP -u CAMPAIGN_SKIPFILM \
  CHROMIUM_PATH=/tmp/chromium CAMPAIGN_VIDEO=0 CAMPAIGN_MAX_MIN=18 \
  SERVED_IDENTITY_EXPECT=/tmp/hzd28-focus/served-identity.json CAMPAIGN_OUT=/tmp/hzd28-ordinary \
  timeout 1125 node tests/run.cjs campaign-ch1
```

The full registered suite, physical phone/controller, audible on-device film fades, long fights at three frame rates, human blind play and whole-chapter touch play were not certified. The fixture renders captured pixels; it does not certify pose quality.

Visually inspected the 960×540 Furnace comparisons: the preview on the parent is empty at idle cell 7; with the crop fix the same pose fills the left frame with matched shape and feet, visibly softer than full as intended. The [ordinary repair board](ordinary/frames/001-repair-board.png) at 1280×720 has a clearly placed first-part focus, readable part/socket/two terminal labels and no part overlay on the instruction line. In the [ordinary lion encounter](ordinary/frames/005-nullfang-meet.png) hero and lion silhouette/scale are distinct and the purple eye is readable; grass still crosses the paws and the quarry clue is already over the entrance moment. These are desktop readability observations, not motion judging, manual drag or physical touch QA.

### One uninterrupted ordinary keyboard route

One clean Chromium profile, menu's easiest preset, simulated keyboard events only and read-only state used to guide inputs. No injected save, flags, teleport, loadout, or stop segment. This is not a human test. The run pinned the first build containing the final Furnace and runner logic; the final build only changes text read after NULLFANG plus the corresponding assertion. Separate identity files make the difference explicit.

| Wall time | Confirmed by trace |
|---|---|
| 02:08; 03:48–04:05 | Actual unplug in W1, single seated prompt; movement/jump/claw/gate lessons, then Ratchet's letter 5/5. |
| 04:23–05:37 | Four-part repair, wake and workshop lines, free Pack and Servo cell, Cradle and heal lesson. |
| 06:07–07:33 | Volt Burst needed repeated holds under low host simulation rate before `burstDone`; ordinary run recovered, completed monument and exited to meadow. |
| 09:03–09:50 | Servo accepted the spare and delivered his own dialogue; NULLFANG's first appearance + 3/3 panels and authored departure. |
| 10:21–13:02 | Opened quarry and CV1B rubble; at CV1B, confirmed `termRead`, `pgSurvey`, map toast and “end of the third gallery.” Earlier “READ” log entries were attempts, not payouts. |
| 13:56–15:02 | Entered CV2 normally. At 14:02 the rate-adjusted hold was 3211 ms; 4→5 cores and 99→66 volts followed. Later 4400 ms holds still needed retries before another heal. The host was roughly 0.24–0.36× during sections of the opening/quarry; this is a QA runtime limitation, not measured game FPS on a player device. |

**Timed out in CV2 at 18:03 (log), 18:04 after browser close (machine result), exit 1.** The [trace](ordinary/campaign.log), [result](ordinary/result.json), and [final 1280×720 frame](ordinary/frames/011-end.png) show “Find the raw marble,” 3/7 cores and last sampled 44 volts, with a nearby hopper down to 20 HP at 17:57. Three milestones cleared (`opening`, `servo`, `first-meeting`); no deaths, no page errors, three navigation retries (CV1, CV1B, CV2). The red hopper plume is visible in the final frame. No CV3, GRAVEHORN, forge, CHIME, TALLYMAN, final NULLFANG fight, purification, A14/B1 nor teaser. Yesterday reached farther inside CV2 and stuck beside a 25 HP crawler. Today repeated hopper evasion and near-exit retreats before the Cradle and did not trigger the new claw retry in the fresh trace. This does not establish a player softlock, prove the retry clears the old route in game, or certify Chapter One.

See the [one integration prompt](CLAUDE_PROMPT.md) for the ordered recovery plan. No messages were sent to Claude.
