# CLAWBYTE senior studio review — 2026-12-29

**Decision: HOLD Chapter One.** Review branch only; no production merge, deployment, or live-version assertion.

## Pins and delta from Dec28

The Dec29 opening read pins `main`, `claude/clawbyte-repo-migration-byhyl8`, and `odyssey` to the same unchanged [commit `78656098`](https://github.com/zaferdajani/HZD-99/commit/78656098f641ea0dbc2ca9a74c1a524c9724bf84). [Pipeline](https://github.com/zaferdajani/HZD-99/blob/78656098f641ea0dbc2ca9a74c1a524c9724bf84/docs/studio/PIPELINE.md) and [roles](https://github.com/zaferdajani/HZD-99/blob/78656098f641ea0dbc2ca9a74c1a524c9724bf84/docs/studio/roles.json) are already on main. Compared [Dec28's report](../2026-12-28/REPORT.md) with its owner canon references, evidence and source; applied repository authority and the more recent owner story order where older documentation disagrees. Clean candidate starts at Dec28 `900cdcc663497fde3d24b917398c72666775ce78` (tree `db73d65b35cd55c58cd11e404adbdf74534a759a`). Production did not pick up prior review branches. No character, animation, music, or cinematic assets changed or were regenerated.

## Changes — proof and limits

| Finding / owner | Parent evidence | Candidate and acceptance |
|---|---|---|
| `CUT-REWIND-STALL-1228`, P1, Cinematic Design / Mission Engineering | Ready intro/gift clip ignoring a rewind stays in `CUT/hold`. The same source already had a separate fast path that played a ready successor parked at 1.25s; a failed unstarted clip could still paint its stale frame in the fade-out. | `js/game.js` applies one start gate to both paths; waits for the seek, never plays from a stale timestamp, and uses the original 4s / 14s hold budgets including the seek. Existing fade then hands back to gameplay or comic fallback. A healthy, already-zero successor still starts immediately and dissolves over the outgoing shot; a previously running patient shot resumes without rewinding. Promise rejection is scoped to that clip. |
| `FORGE-CUT-CONFIRM-1229`, P1, Mission Engineering | If the forge movie started but failed/skipped afterward, the existing callback only continued the chain and gave no blade confirmation. | Reuse the ordinary blade card on skip, failure or no playable frames; a natural, successful film serves as its own confirmation. Cut callback is cleared before dispatch. No weapon, IQ, material, quest or save semantics changed. No gallery-replay payout. |

Same exact-source fixture: [Dec28 parent](rewind-parent.log) failed 11 of 13; [candidate](rewind-candidate.log) passed 13 of 13. For an ignored seek the normal gift returns to PLAY after 301 steps (~5.02s including fades) and the patient intro to CINE after 900 (~15.00s including fades), zero play calls at stale time. Checked metadata-only, thrown seek, asynchronous seek with zero time still marked pending, outgoing caption and dissolve state, stale promise rejection, and the forge skip/error/natural paths. The fault fixture drives simulated video objects, not a real decoder failure on a phone. The existing forge persistence contract separately verifies that a rejected write does not consume marble or pay twice.

## Fifteen responsibility verdicts

Grouped across three independent read-only reviewers, consolidated by production against final source/test evidence.

| # | Responsibility | Dec29 verdict |
|---|---|---|
| 1 | Cinematic Designer | **Improved.** One bounded startup gate; preserved forward dissolve and caption handoff on healthy clips. Real browser film result below; iOS/media audio not certified. |
| 2 | Senior Game Designer — Player Systems | **Partial.** Today's clean route repeated the free Pack/spare and demonstrated pace-adjusted healing in CV2 and A9. Staged storage safety of first forge doesn't imply safe Ratchet/Servo wake writes. |
| 3 | Mission Designer — Quest Craft | **Issues.** CV1B does chart four distinct rooms but promises a map still locked until TALLYMAN. CV3 still names the wrong interaction and has competing lesson UI. |
| 4 | Principal Encounter Designer | **Issues.** Generic trailing AABB damage still uses exclusions; lion daze/recover/crouch and TALONHOST `swoopwarn` lack explicit exclusions. This is a code-risk trace, not an actual measured hit in every state. |
| 5 | Boss Designer | **Partial.** Existing lion, Alpha and Furnace retain distinct kits. Need planted contact, audible wind-up, clean active windows, and repeated complete fights across timing. |
| 6 | Mission Designer — Campaign | **Issues.** Runtime requires GRAVEHORN → marble/forge → CHIME → TALLYMAN → NULLFANG; optional Alpha lead can still activate too early and be overwritten. Corrected prior rock-ring directions remain present. |
| 7 | Mission Producer | **HOLD.** Review-only branch. Role coverage does not replace campaign/release evidence. |
| 8 | Character Artist | **Partial.** Prior gameplay-size desktop lion clearly differs from hero, but turf hides paws; emulated-phone Alpha's optic is small. Existing Furnace preview fix retained; no new generation. |
| 9 | Cinematic Director | **Issues.** Runtime letter/first meeting and full reader parity are distinct. Reader page 12 paid-Pack staging and older Agent/CHIME sequence still differ from the adopted gameplay; cable, lift/case and placement lack matching runtime proof. |
| 10 | VFX Artist | **Partial.** Same-build 630-frame sweep passed and TALONHOST’s 120 measured anchors carried. NULLFANG’s actual 16-cell front/back turn optics remain unmapped; a green main pose sweep does not exercise yaw. |
| 11 | Technical Director — World | **Issues.** Separate cave outcomes, independent per-instance reads, old-save behavior, and old B4 wall/perch still open. Do not change geometry to help bot steering. |
| 12 | Gameplay Engineer — Combat | **Partial.** Staged samples are not full-fight timing QA; TALONHOST reader uses live state rather than 250ms delayed input. Actual phone/controller audio, haptics and 30/60/120Hz parity unverified. |
| 13 | Gameplay Engineer — Mission | **Improved.** Forge acquisition confirmation remains visible when its film can't tell it. Original rejected storage / retry / single-award contract retained; other NPC write chains still split. |
| 14 | Gameplay Engineer — NPC | **Issues.** Verify Ratchet cell consumption + wake + owed scene and Servo’s errand as transactions; old common spare count is not migration proof. |
| 15 | Lead UI Engineer | **Issues.** Current 1280×720 forge/A2 frames show F obscuring scrap; source anchors share y=66, only 10px apart. Remapped/controller/touch/RTL layout and physical input certification open. |

## Cave, manhwa and presentation matrix

| Surface | Evidence / remaining work |
|---|---|
| Sleep storage / opening | Succeed through one seated unplug prompt and automatic descent on the later owner staging; older two-press prose in Story Canon is stale. Use earned gear on every frame, no assumption that cut fallback was shown in ordinary playback. |
| A5 / A7 / CV1 / CV1B | Magnet, read-before-ask, CV1 scrap despite the chest tag; CV1B survey persists CV1/CV1B/CV2/CV3 charting and a later cache, not a pod. **`CV1B-SURVEY-MAP-COPY-1229`**: fresh ordinary toast said “The quarry is on your map” at 04:20. [Exact-source gate probe](survey-map.log) confirms four rooms charted with map still locked until `sageTame_GA1D` opens it. Cue should say the chart is saved for later; never grant map early. Existing staged cave test manually draws MAP; add locked keyboard/touch tests and visible post-Agent chart in all locale paths. |
| CV2 / CV3 | CV2 foundational log and Cradle are distinct outcomes. CV3 needs GRAVEHORN and charged Attack-release to extract raw marble, and changes on return; blade-only does not open the TALLYMAN ring, CHIME is required. **`MARBLE-PILLAR-CUE-1226`**: the [08:25 ordinary frame](ordinary/frames/008-pillar-claws.png) shows the correct temporary “hold ATTACK, then let go” toast, but also falsely shows E — Open directly over the marble and puts the unrelated V — SCRAPPLATE lesson below it. Use one persistent remapped/touch cue, retire the misleading E, and defer (not discard) the owed lesson. Suppress the stale marble request only during accepted hand-in. |
| GA1/T/D, A10/GA2/T/D, A11–13, GB1 and later | Preserve Rest/Refuge/Warden clues, TALLYMAN map, LEASH, local relics, Rivet's shell-gated sewer and purposeful transit. **`CAVE-LOG-REPETITION-1226`**: preserve deliberate shared lore but use separate local read/outcome keys for repeated `t5`; don't migrate old global `termRead[5]` into all rooms. No exhaustive ordinary cave census, unique payout/revisit or save proof. |
| Manhwa | Existing staged chapter references and pacing are not per-panel parity. Map old Draft 2 p12, p24–32 to actual free Pack, CHIME-before-Agent, interacting pose, room, gear, props and captures. Do not force staging just to satisfy an old document. |
| Visual motions/VFX | Distinct NULLFANG and Alpha bodies; sampled main atlas poses do not stage front/back 16-cell turns. **`EYE-ROSTER-FACING-1226`**: measure actual new cells, avoid duplicating eyes when adjacent frames are alpha-blended, don't reuse the old 24-cell map. Validate red small enemies/purple shared boss trail, decay after cure, authored red rage/dash tint separately. Conduct real fights with no unwanted damage on tells. |

## More open blockers

- **`NPC-CELL-COMMIT-1226` / `VOLT-GIFT-SWEEP-1218`:** test durable consumption/wake/owed dialogue and Pack/spare as single retryable transactions. Preserve the solved four-part board upon failed save, and give visible retry. Integrator should fault-inject each boundary and verify fresh loads/no duplicate effects.
- **`ALPHA-PRE-NULLFANG-1224` / `ALPHA-OFFER-HIDDEN-1227`:** today's ordinary trace re-triggered the early offer at 10:52, immediately after the forge and before CHIME, with `alphaLead` set and voiced. That is new current-build route proof, not only source or old evidence. Gate both forward legs after actual lion purification + blade, keep safe legacy exits and earned states, and never save an offer that is overwritten by the next deep errand. The overwritten-offer variant wasn't observed in this run.
- **`TALON-TURN-1211` / `GENERIC-BODY-CONTACT-1207` / `BOSS-RATE-PARITY-1211`:** measure width/feet, avoid passive wind-up damage, run complete fights with actually delayed observations. Physical haptics/audio and audible cut-exit fade tests remain separate.
- **`HUD-HEAL-SCRAP-OVERLAP-1228`:** reproduced on the current build in [ordinary A2 at 11:11](ordinary/frames/014-nullfang-break.png), where the F glyph covers the left side of the scrap count. Test disjoint layout for dynamic glyphs and 1/3/6-digit scrap. No production HUD work today.

## Build, staged tests and visual inspection

Built the four HTML entrypoints on the [Dec29 source commit `0ebbdce`](https://github.com/zaferdajani/HZD-99/commit/0ebbdce8db263c204c1c53afc68cd8dafdda7fa0), tree `f3dd6fe0d6598be298f5f376709926f93e8d41b6`. Candidate build ID `0a2a7d73d689`; [served snapshot](checks/served-identity.json) pins index SHA-256 `c1060dc14ba6bd7e403478e88b57af2fd04835c679f2be211cc283e36e1171cf` and matching assets. Locked npm packages were installed against the checked-in lockfile. Chromium 143.0.7499.0. No source rebuild between browser runs. [Pack](checks/pack.log) and [platform](checks/platform.log) pass; [comic manifest](checks/comics.log) validates seven chapters and 29 asset references, not manhwa staging.

- Healthy real Chromium [filmflow](checks/filmflow.log): all nine shots in order, same caption across the two Sage sections, no black between shots, no stopped gap sampled, each overlap ~0.98–1.08s, and no page errors. [Cut skip](checks/cutskip.log) also passes the intentional hold/start behavior. Both are browser scenarios, not a fresh Chapter One run or physical audio proof.
- Initial focused set: 15/16 passed. [Emulated purification control](checks/purification-controls.log) first retained 0.5167s of hold immediately after touchCancel; [same-build rerun](checks/retry-purification-controls.log) passed touch-cancel, focus loss, orientation and saved guardian. Keep both results; cancellation timing is not certified or proven related to the rewind patch. This fixture is staged at the hold step, before movie playback.
- [Infection lifecycle](checks/infection-eyes.log) passed ordinary wolf red, Alpha/NULLFANG purple, no new smoke after cure, remaining particles fading within lifetime, phone cap of 90 and reduced-motion smoke-off. [Furnace preview fixture](checks/furnace-preview-tier.log) passed its 16 real asset cases. [Lion](checks/lion-motion.log), [Alpha](checks/alpha-kit.log), [caves](checks/caves-ch1.log), [story order](checks/story-order.log), [opening battery](checks/story-battery.log), [panels](checks/panel-continuity.log), [one-scope](checks/one-scope.log) and [touch wake](checks/touch-wake.log) passed for their stated scenarios.
- [Staged purification](checks/extra-purification.log) passed deliberate hold, cancellation fixture, choreography, restore and one reward; [stage presentation](checks/extra-purify-stage.log) passed 64 sampled frames with camera staying in-room and no full body rings or false blade overlays. These scenarios don't override the first emulated touch-cancel failure or prove a physical-device movie fade.

The [41-kind roster](checks/retry-infection-roster.log) completed this time and reproduced the Dec27 `BOSS:glitch` missing right-side sample in A4; other checks do not close the actual turn gap. Unlike Dec28 this is an assertion failure, not a timeout.

The [unfiltered staged guardian pose test](checks/retry-infection-poses.log) passed all 105 poses / 630 frames across eight built guardians, worst optic-to-body distance 1.9 px, no page errors. As in Dec28, its setup aligns `dir`, `face`, and `faceVis`, so its pass cannot close the lion's unmapped real yaw. [Full-media replay](checks/extra-film.log) decoded all nine opening clips without still fallback and repeated New Game playback twice; [first-sage-route](checks/extra-first-sage-route.log), [ch2-road](checks/extra-ch2-road.log), and [campaign certificate rules](checks/extra-campaign-contract.log) also passed, independently of the uninterrupted route. [Opening capture](visual/staged-opening-shot.png) shows full-width composition and gradually revealed legible caption at 960×540. It does not test audio or the timing of the fault path.

Replay the same candidate without rebuilding over an active server:

```sh
npm ci
node build.cjs
node tools/pack-www.cjs
node tools/validate-comics.cjs
node tests/serve.cjs       # own terminal, then verify localhost bytes
node tests/served-identity.cjs --write /tmp/hzd29-identity.json
export CHROMIUM_PATH=/tmp/chromium SERVED_IDENTITY_EXPECT=/tmp/hzd29-identity.json
node tests/run.cjs cut-rewind-contract filmflow cutskip story-order studio-forge-save-contract \
  story-battery caves-ch1 panel-continuity touch-wake purification-controls infection-eyes \
  furnace-preview-tier lion-motion alpha-kit one-scope platform
node tests/run.cjs infection-roster infection-poses
env -u CAMPAIGN_SEGMENT -u CAMPAIGN_STOP -u CAMPAIGN_SKIPFILM \
  CAMPAIGN_VIDEO=0 CAMPAIGN_MAX_MIN=18 CAMPAIGN_OUT=/tmp/hzd29-ordinary \
  timeout 1125 node tests/run.cjs campaign-ch1
```

The full suite, physical controllers/phone, audible on-device fades, complete cave outcome/reload census, and human animation sign-off were not covered.

Visually examined the fresh 1280×720 [repair board](ordinary/frames/001-repair-board.png): socket, battery, plus/minus targets and first keyboard focus are legible against the metal; inactive pieces are intentionally subdued. In the fresh [NULLFANG meeting](ordinary/frames/005-nullfang-meet.png), hero and lion silhouette, scale, and purple optic read clearly; the ordinary enemy on the far right has a red optic, and grassy foreground/debris still partly hides the lion's near paw. The quarry clue is on-screen over the encounter without covering the creatures. In the [staged 844×390 touch frame](visual/staged-purify-phone.png), the hold button stays off the actors and is legible; the release-then-hold instruction is noticeably smaller, and foliage obscures much of the lion's lower body. Neither set of stills certifies full animation or actual phone readability.

## Separate uninterrupted keyboard route

Clean browser and ordinary keyboard events in the easiest menu preset, with read-only state used to guide the runner; no checkpoint injection, warp, loadout or skip-film override. This is not a human playthrough.

| Time | Confirmed in the ordinary trace |
|---|---|
| 00:45–02:23 | Opening reel hands to difficulty, W1 accidental wake/one unplug, contextual movement/jump/claw/gate, Ratchet letter and repair, free Pack/spare, monument and Servo. |
| 02:40–04:20 | Lion's first appearance and all three `meet` panels; entered quarry, opened CV1B and earned survey/chart. |
| 04:33–05:21 | Entered CV2; hopper encounter hurt and finally defeated the player despite two real heals. Normal game-run respawn at A0B, same browser; reclaimed dropped scrap returning in CV2 at 06:13. |
| 07:00–07:17 | Reached and rested at the CV2 Cradle on real Interact, save-point change confirmed, health/volts restored; entered CV3 and saw GRAVEHORN's dialogue and tells. This is farther than Dec28, though the optional CV2 founding log wasn't read on that approach. |
| 08:19–08:45 | GRAVEHORN defeated, his flags and Scrapplate earned. First plain strike at the pillar then low charge forced a real backtrack to the CV2 Cradle; no material granted by the plain strike. |
| 09:38–09:59 | Hold and release of Volt Burst produced `pl_cshard` and the raw marble at 09:40; [objective changed](ordinary/frames/010-done-marble.png) to “Bring Ratchet the marble”. Returned to CV2, then CV1, with earned material. The log shows proximity to the founding terminal; no read/payout for it is claimed. |
| 10:42–10:56 | Ratchet's real hand-in removed the marble, set `crystal` and `ratchetCamp`, changed the weapon from claws to single, and ran the gift cut's normal route [back to Ratchet](ordinary/frames/013-done-forge.png). Observed the early Alpha offer before the CHIME mission. Deliberate-skip/fault fallback cards are demonstrated only by separate fixtures. |
| 11:11 | Runner recorded the scripted NULLFANG break as active in A2; the frame was taken at the start. This is not the fight, purification or proof that every break panel opened. |
| 12:02–12:50 | Reached camp A3 and rested, navigated the A2↔A8 seam after several recrossings, entered A9 and activated CHIME in the expected route order. |
| 13:32–16:50 | Four A9 defeats and normal returns from A3 in the same profile; the fourth CHIME attempt got it down to 48/325 HP. A toll dealt two cores in one logged hit (14:35); another loss came from a fall in the arena (15:13, nonlethal). These are input-run observations, not human difficulty tuning data. |

**Result: timed out at 18:00, not certified.** Five CHIME attempts ended in defeats (six deaths total including CV2), followed by normal respawns. The [last frame](ordinary/frames/017-end.png) catches a room transition at cutoff with “Silence the bell” still active; the final logged playable room was A3 with 7/7 cores and 33 volts. No browser page errors. Ordinary readers opened `letter` and `meet`, but `chime`, `sage` and `ch2` were not reached. TALLYMAN/map unlock, the final NULLFANG fight, purification, the restored Sage's walk, the gate and the chapter-two teaser remain unverified by uninterrupted play. A staged check covering one of these steps does not fill that gap.

[Chronological trace](ordinary/campaign.log) · [certification result](ordinary/result.json) · [harness exit](checks/ordinary-runner.log) · [final served-byte recheck](checks/identity-end.log).

The [single Claude integration prompt](CLAUDE_PROMPT.md) records the highest-priority next actions. No message was sent to Claude.
