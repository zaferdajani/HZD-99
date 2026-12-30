# CLAWBYTE senior studio review — 2026-12-30

**Decision: HOLD Chapter One and art sign-off.** The review branch is not an integration or a deployment.

## Source pins and change since Dec 29

At intake, [main](https://github.com/zaferdajani/HZD-99/tree/main), [integration](https://github.com/zaferdajani/HZD-99/tree/claude/clawbyte-repo-migration-byhyl8), and `odyssey` still shared [`78656098`](https://github.com/zaferdajani/HZD-99/commit/78656098f641ea0dbc2ca9a74c1a524c9724bf84); no divergence or new production change since Dec 29. Read the pipeline and all 15 roles on that main pin, development authority, story canon and owner ledger, plus the cave, art and panel ledgers. Compared the previous [report](../2026-12-29/REPORT.md), [ordinary run](../2026-12-29/ordinary/campaign.log), and [test evidence](../2026-12-29/checks/). Based this incremental review on `9098b57072ebd17ca96fed9f1706ea37a708baf3` (Dec 29 remote tree `14da3e03e1fbc410da295df970961bdc2956724f`), so the verified cut-seek and forge-confirmation changes are retained, not claimed as new or integrated.

[Candidate source `633461b8`](https://github.com/zaferdajani/HZD-99/commit/633461b8b705d09797324276ee48551958616a89), tree `7ee08c45645a7ef11af25b111265e725c0048e71`; [served-byte identity](checks/candidate-identity.json) is build `22968fead051`, index SHA-256 `9342a8d0e53894048f8c5e39c8b5f656d3ac7d273c17e7297ae605b1ac2598cb`. Node build, package and Chromium tested this candidate, not production. No art, animation, audio, cinematics, gameplay balance, save flags or map gates changed.

## Verified change: CV1B quarry chart disclosure

**`CV1B-SURVEY-MAP-COPY-1229` — P2, Quest Craft / UI, fixed on review branch.** In revised Chapter One, the CV1B terminal records four rooms, but the map belongs to the Eye’s first Agent; the player gets it after purifying TALLYMAN. The old toast said “The quarry is on your map” even while that feature was inaccessible. In `js/progress.js`, choose the toast using the existing `mapUnlocked()` predicate. If locked, tell the player that the chart is saved and will appear after unlocking the map; if already open, retain the existing text. Add all five translations without changing the terminal payoff, its one-time flag or four room IDs. Update the ledger to call CV1B a survey and shortcut, not a Cradle.

- **Before:** [parent fixture](checks/survey-parent.log) fails on the exact English copy and records the same misleading promise in Arabic, Turkish, Simplified Chinese and Russian. [1280×720 parent capture](visual/survey-before.png).
- **After:** [candidate fixture](checks/survey-candidate.log) covers both map states in all five languages, duplicate-read suppression, real M and System/Pause keys, and emulated touch before/after the staged earned flag. Checks that the map tab and touch button stay hidden pre-Agent. The old cave test manually forced the MAP state; it now explicitly checks that reading does not unlock it, supplemented by the separate browser-input fixture.
- **Ordinary corroboration:** the runner interacted with the survey at 05:24 and got the corrected toast; the [game-written save summary](checks/survey-ordinary-save.log) has all four rooms, the survey-read flag, and no Agent reward or forged sword. This is real persistence after the chart read, not a reload or a storage-failure test.
- **Player-size inspection:** [1280×720 corrected toast](visual/survey-after.png), [844×390 emulated phone](visual/survey-phone.png), and [desktop map opened after staged Agent reward](visual/survey-unlocked.png). Text does not overlap the objective, controls or actor in these English captures. Phone text is small in the letterboxed game area; that is not a physical-device readability pass. No full ordinary TALLYMAN completion is inferred from the staged flag.

## Fifteen role verdicts

Three grouped read-only reviewers assessed the pinned source, prior gameplay-sized evidence and gaps; producer synthesized the candidate tests. Historical captures are identified as such.

| Role | Verdict and evidence |
|---|---|
| Senior Cinematic Designer | **Partial.** Prior fix distinguishes seek waiting from buffering. Exact fault fixture and real film flow are separate. Check measured moving dissolve and use audible physical testing before sign-off. |
| Senior Game Designer — Player Systems | **Partial.** One unplug, four-part board, free Pack/spare are intended. Prior ordinary tests recovered with real heals; older optional 12-scrap shop fixture is not what the fresh opening charges. |
| Senior Mission Designer — Quest Craft | **Improved.** CV1B cue reflects the persisted chart and existing map gate. [Fresh CV3 frame](ordinary/frames/013-pillar-claws.png) reproduces false E/Open and competing V/Scrapplate beside the correct charge instruction. |
| Principal Encounter Designer | **Issues.** Prior normal run took CHIME body damage in ring warning and rest. Current isolated no-projectile probe reproduces it. The intentional two-core Toll is distinct and must remain. |
| Senior Boss Designer | **Partial.** Staged lion yaw and distinct Alpha rend/leap/fury are not full fights or physical audio/haptics. Prior lion front yaw had all 16 cells, no mid-turn launch or one-frame flashes, but an 8.6px maximum centroid jump. |
| Senior Mission Designer — Campaign | **Issues.** Owner route GRAVEHORN → marble/forge → CHIME → TALLYMAN → NULLFANG. Current ordinary run again set `alphaLead` and played the offer early at 18:08; code can separately persist its flag before a competing errand replaces lines. Do not confuse first lion meeting with the final fight. |
| Senior Mission Producer | **HOLD.** Local build check not a production claim, no broad history import, no automatic merge, and uninterrupted and staged results separated below. |
| Senior Character Artist | **Partial.** Fresh [1280×720 meeting](ordinary/frames/005-nullfang-meet.png) distinguishes hero and lion and shows the purple optic and trail. Grass/debris obscures the near contact; the [turn frame](ordinary/frames/006-nullfang-meet-turn.png) has a visible translucent overlapping pose. Compare temporal blend and planted contacts, not just these stills, before considering redraws. |
| Senior Cinematic Director | **Issues.** Manhwa p5/p11/p12/p24–32 lack complete action/equipment and environment parity. A loaded comic image cannot stand in for a playable pose or prop. |
| Senior VFX Artist | **Partial.** Verify finite decay independently from complete optic placement. The ordinary roster right sample changes `dir/faceVis` but not `face` and can activate yaw; neither actual 16-cell front/back strip has measured anchor coverage. |
| Senior Technical Director — World Systems | **Issues.** Cave census confirms different authored outcomes, not exhaustive normal routes. `questRead` still keys `termRead[term]`; shared text must not mark all repeated local t5 instances complete. Preserve legacy migration and exits. |
| Senior Gameplay Engineer — Combat | **Partial.** CHIME generic projectiles omit useful `src` attribution; staged delayed-bot timing is not actual device/event parity. Do not rebalance from automated deaths. |
| Senior Gameplay Engineer — Mission | **Partial.** Verify the earned blade and atomic first hand-in even on cinematic skip/error. Alpha lead requires both a shown offer and proper post-lion gate; no duplicate reward. |
| Senior Gameplay Engineer — NPC | **Issues.** `opening.js` separates Ratchet's cell debit, wake and owed release, and separately Servo’s debit/wake/owed intro. Failure between writes may strand a save; prior healthy writes passed, no real corruption claimed. |
| Lead UI Engineer | **Improved / issues.** CV1B clearer; today’s [lion turn](ordinary/frames/006-nullfang-meet-turn.png) and [pillar](ordinary/frames/013-pillar-claws.png) reproduce F covering part of scrap. Recheck remapped keyboard, controllers and RTL at varying count widths. |

## Cave, manhwa, and motion priorities

| Area | Scope and acceptance |
|---|---|
| A5/A7, CV1, CV1B | A5 crest + downward route; A7 letter/survey evidence and Ratchet relic payment only after read, not after visiting; CV1 scrap; CV1B chart and bypass. Do not unify the two surveys or add a Cradle to CV1B. |
| CV2/CV3 | Cradle and founding log are separate; GRAVEHORN guards the raw marble; neutral attack does not substitute for charged release. Return must show a changed pillar and a purposeful maintenance passage once CHIME is down. Remove false E/Open, show hold/release for the actual binding, temporarily defer rather than discard the owed lesson. |
| GA1/T/D, A10/GA2/T/D, A11–13 and exit | Presence differs from payoff: audit TALLYMAN map/rest/refuge and post-cure state, optional Alpha, deep relic/cache outcomes and gate reverse access. Keep deliberate shared lore, store separate read completion per room/instance, never migrate all copies from one global read. The older cave ledger prose elsewhere still places the bell after the Agent; owner Nov 25 and runtime govern. |
| Canon & per-panel proof | Accidental surge wakes a sleeping (not immune) robot; a single later owner-approved unplug, Ratchet’s own cell, free Pack at opening, raw stone before forging, Chapter One proper story order, deliberate hold to purify the lion rather than a kill. Compare Draft 2/Draft 3 and actual acts for p5 reserve, p11 receiver cable, p12 Pack, p24–32 post-forge order, cooperative cable and case. Record per-panel hash, room, visible prop, gear, action, and live-game frame; don’t invent gameplay to match stale boards. |
| Animation & VFX | Before approving lion’s plant/turn/recovery, inspect two actual 16-cell approved yaw strips and aligned straight profiles separately. Record occluded lenses explicitly. During adjacent-cell blends emit once per visible optic; keep standard red minor/purple boss, preserve authored rage highlights, finite decay, reduction and caps. Prior tiny touch prompt and foreground occlusion remain art/UI gaps, not a reason to regenerate accepted assets. Existing Alpha recordings should not be replaced because an old ledger entry mentions oscillators. |

### CHIME triage — current staged measurement and prior ordinary losses

**`CHIME-CONTACT-WINDOWS-1230` — P1 for encounter review, no gameplay edit.** The [staged A9 probe](probe-chime-contact.cjs) logs nine one-tick, zero-projectile samples on the real boss. Same-position overlap cost one core attributed to `chime.body` in idle, ring warning, note warning, Toll warning and ordinary rest; Toll recovery had no hit. Landing cost two cores attributed to `chime.toll` at 0 and 63px offsets, but none at 65px. [Raw observations](checks/chime-contact.log). This reproduces a damaging overlap and isolates it from notes and from the committed Toll, but does not decide whether the design intended every passive hit. Resolve that against tracked active frames and full-fight human readability before changing it.

Five A9 defeats: 13:32 unattributed, 14:35 `chime.toll`, 15:31 `hazard.fall`, 16:50 unattributed with nearby shot after the 48 HP attempt, and 17:55 unattributed. `Proj.update` already supplies `src` to damage; generic `Boss.shoot` does not attach it to several CHIME spawn patterns. Label the notes/ring/chord/peal at creation and test identity without changing parameters. Separately stage same-location body overlap during dormant, warning, recovery, committed toll and toll recovery; require independent proof of the real 64px/two-core toll, not a blanket nerf. The standard runner scores a mostly flat projected floor, clamps to whole-room limits rather than the arena, and adds pit jumps after choosing a dodge; the five losses are not a useful human balance sample.

**`GRAVEHORN-PARRY-COPY-1230` — P2, UI / Encounter Design, new open finding.** At 08:25 the ordinary run got “Hit the horn as it rises”, landed the timed attack, set `parryTold` and caused stagger. The queued reward toast later said “PARRY! Guard as the green glint lands”. `ghParry()` explicitly sends `'strike'` to `parryClash()` but the latter’s one-time message is independent of that input. A perfect guard is also valid; the issue is that success from ATTACK gives feedback naming a different action. Keep both mechanics. Use control-aware confirmation of the method that just succeeded and keep the general guard lesson available until its own appropriate moment. Verify both methods with clean profiles, control remaps, and all five locales. Separately, the campaign runner often makes jump/parry decisions in a narrow late window; log observation and contact times before treating its misses as a balance defect.

## Validation with scope

Build: Node v24.24.0, exact checked-in lockfile via `npm ci --ignore-scripts`, Chromium 143.0.7499.0. [All four HTML outputs](checks/build.log), [native asset pack](checks/pack.log) (2,037 assets plus two pages, 304.5 MB), [comic manifest](checks/comics.log) (seven chapters, 29 assets), and served identity passed. Comic manifest pass does not certify drawn page parity. The first focused set passed 13 of 15 checks, with both failures retained below; the independent CV1B before/after run and CHIME diagnostic are separate.

| Check | Result |
|---|---|
| CV1B staged `survey-map-controls` and [cave census](checks/caves-ch1.log) | Pass on candidate; expected before-copy failure on parent. The first harness attempt accidentally selected the default Crest menu via Escape; corrected the harness to select System through its remembered section and exercise actual keys. Final parent/candidate runs used the same corrected fixture. |
| [Story order](checks/story-order.log), [battery](checks/story-battery.log), [atomic forge](checks/studio-forge-save-contract.log), [seek/forge callback](checks/cut-rewind-contract.log) | Pass in stated staged or exact-source fixture. No claim that all Ratchet/Servo writes are atomic. |
| [Eye lifetime](checks/infection-eyes.log) | Pass: ordinary red, bosses purple, no new wisps on cure, no permanent residuals, caps and reduced motion. |
| [Staged guardian pose sweep](checks/infection-poses.log) | Pass: 105 poses / 630 sampled frames; worst optic-to-solid-art distance 1.9px. This sweep aligns direction, facing and visual facing; it does not clear the yaw/roster issue. |
| [Full eye roster](checks/infection-roster.log) | Fail: NULLFANG `BOSS:glitch`, missing right sample among 41 placed kinds. `dir/faceVis` mismatch can enter yaw; this is not proof that an aligned right profile is blank. |
| [Concurrent real film flow](checks/filmflow.log) | Fail moving dissolve threshold on one transition (intro4 printed as 0.80s after rounding); all nine clips decoded and no black/caption gap or page errors. Keep the failure; contention is plausible, not established as its sole cause. |
| [Lion motion](checks/lion-motion.log), [Alpha kit](checks/alpha-kit.log) and [panel continuity](checks/panel-continuity.log) | Pass for staged scenarios. Lion launched 12 times in phase one and 10 in phase two without a launch mid-turn or one-frame flashes; Alpha staged hit, warning, leap, wave and audio-event checks passed. No claim about all player routes or audibility. |
| [Touch wake](checks/touch-wake.log), [purification controls](checks/purification-controls.log), [platform](checks/platform.log) | Pass in this emulated run; unlike the first Dec 29 attempt, no hold-cancel assertion reproduced. Emulation and packaged-page parity do not certify physical devices. |
| [Isolated film flow repeat](checks/filmflow-repeat.log) | Same build, same threshold failure, now reported on intro8 (printed 0.80s after rounding). Again nine shots and no black, caption restart or page error. This removes the concurrent runner as a necessary condition, not all device or sampling variability. |
| [Current-environment Dec 29 parent film](checks/filmflow-parent.log) | Failed the same duration criterion on intro8 at 0.57s, with all nine shots and no black or caption gap. The [served index hash](checks/film-parent-identity.log) matched the Dec 29 source artifact; assets are unchanged across the two review builds. Dec 29’s earlier pass is still valid for that sample, but the newer failure is reproduced without today’s quarry fix. |

```sh
npm ci --ignore-scripts
node build.cjs
node tools/pack-www.cjs
node tools/validate-comics.cjs
node tests/serve.cjs       # isolated local server on 8220
node tests/served-identity.cjs --write /tmp/studio-identity.json
export CHROMIUM_PATH=/tmp/chromium SERVED_IDENTITY_EXPECT=/tmp/studio-identity.json
node tests/run.cjs survey-map-controls caves-ch1 story-order story-battery studio-forge-save-contract cut-rewind-contract
node tests/run.cjs filmflow infection-eyes infection-roster infection-poses lion-motion alpha-kit panel-continuity touch-wake purification-controls platform
node docs/studio/runs/2026-12-30/probe-chime-contact.cjs
env -u CAMPAIGN_SEGMENT -u CAMPAIGN_STOP -u CAMPAIGN_SKIPFILM \
  CAMPAIGN_MAX_MIN=20 CAMPAIGN_VIDEO=0 CAMPAIGN_OUT=/tmp/studio-ordinary \
  timeout 1250 node tests/run.cjs campaign-ch1
```

The [source-only campaign certificate contract](checks/campaign-contract.log) passed its positive and fail-closed cases (missing/misordered panels, browser errors, segment and developer stops). This does not certify the following run. The full audit profile, full ordinary cave/reload census, physical phone/controller/audio/haptics, and live 30/60/120Hz parity were not certified.

## Fresh ordinary keyboard route

The runner started a new cleared Chromium profile at 1280×720, selected the easiest legitimate difficulty from the menu, and sent normal keyboard events throughout. Read-only state informed steering. No checkpoint, save, flags, abilities, position or inventory were injected; no segment or stop override and no movie skip. Any deaths below use game-owned checkpoint recovery in the same profile. This is not a human run.

| Time | Ordinary evidence |
|---|---|
| 00:51–01:24 | Opening completed to difficulty and woke at W1; one unplug at 01:05, contextual jump/claw and first enemy, first gate. |
| 01:51–03:11 | Ratchet letter and four-part simulated electrical board used through keys; board powered at 01:57. Real free Pack/spare, monument and Servo errands followed. Servo revived and introduced himself. |
| 03:35–05:27 | First lion meeting and its panels, A5 strike route, CV1 fight/cache, CV1B survey and corrected toast. Save carries charted rooms before the map fragment. |
| 05:50–07:54 | CV2 hoppers and several charge-funded heals; reached real Cradle without a death and saved at 07:49. Founding terminal proximity is not evidence that its log was read. |
| 07:56–09:46 | CV3 entry, GRAVEHORN’s Eye/Song dialogue, parry/toss/charge, phase two, death from named horn toss and natural CV2 respawn. |
| 09:54–14:58 | Re-entered CV3, died twice more (11:36 and 12:47), then beat GRAVEHORN on attempt four. His ordinary warning names the Eye’s hand; `bossHorn` and `ghWon` set and Scrapplate awarded. The objective became “Find the raw marble.” Headless frame readings dipped while staged tests were running; compare outcomes, not timing, with the Dec 29 run. |
| 15:47–16:06 | Plain strike did not open pillar. Ordinary hold-and-release extracted marble at 15:58 (`pl_cshard`, bag); [the objective switched to the hand-in](ordinary/frames/015-done-marble.png), and the runner carried it back into CV2. |
| 16:06–18:14 | Returned through CV2/CV1/A5, actually gave the marble to Ratchet. At 17:56 his stale “Bring me the marble first” line was spoken despite the hand-in, then the proper acknowledgement followed. At 17:59 `crystal` and `ratchetCamp` set, material was consumed, claws switched to single, objective changed to “Silence the bell”, and the healthy gift cut returned to dialogue. Ratchet offered Alpha prematurely at 18:08; [forge mission completed](ordinary/frames/018-done-forge.png) at 18:13. Separate fixtures show fallback/skip behavior; the ordinary route did not encounter a failed forge cut. |
| 18:14–19:19 | The runner headed toward the A3 Cradle before CHIME; the scripted A2 NULLFANG break began at 18:34, not his final fight. The runner died to teeth in A2 at 19:16 and respawned normally at the saved CV2 Cradle. |

**Result: timed out at 20:01; not certified.** Four deaths (three in CV3, one in A2), zero browser page errors. At cutoff the runner had the earned sword and the “Silence the bell” objective, and the last gameplay reading was A5 at 6/7 cores and 44 volts after returning through CV2 and CV1. Saw the `letter` and `meet` manhwa sequences, not `chime`, `sage` or `ch2`. Unlike Dec 29, today’s run did not reach A9. Neither run verified TALLYMAN, the final NULLFANG fight/purification and restored walk, or the gate and Chapter Two teaser with uninterrupted input. This is not an assertion that these steps are broken.

[Chronological trace](ordinary/campaign.log) · [certificate result](ordinary/result.json) · [last frame](ordinary/frames/021-end.png) · [runner exit](checks/ordinary-runner.log) · [final served-byte recheck](checks/identity-end.log).

The [single Claude handoff](CLAUDE_PROMPT.md) links the work and ordered remaining acceptance. No message was sent to Claude.
