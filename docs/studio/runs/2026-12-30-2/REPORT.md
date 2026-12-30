# CLAWBYTE senior studio review — December 30, 2026 (follow-up)

**Decision: HOLD Chapter One and professional animation sign-off.** This is a bounded review candidate, not an integration, release or deployment.

## Pins and difference from the earlier review

Main, `claude/clawbyte-repo-migration-byhyl8` and the `odyssey` mirror again matched [`78656098`](https://github.com/zaferdajani/HZD-99/commit/78656098f641ea0dbc2ca9a74c1a524c9724bf84). Read the studio pipeline and all 15 role mandates on main; no amended production or integration direction was found. The new review branch is `codex/studio-review-2026-12-30-2`, based on the earlier verified review tip [`6b9473ec`](https://github.com/zaferdajani/HZD-99/commit/6b9473ecf3a833611d048f5623593a9269131078), tree `e62cd3992c61b477b188fd4fbfb159b4e41e0701`. Compared the [earlier report](../2026-12-30/REPORT.md), its gameplay trace/screens and role gaps. Old unstaged purification test outputs were left in their original checkout; the new candidate used a separate Git worktree. No media or artwork was regenerated or changed.

The [served identity](checks/identity.json) pins candidate build `6aa6f8a9ac91`, index SHA-256 `72720815d7fa1fb1a89fe3c35b302fcc326fc599dfdcb1110f9ef5e20da37dde`, [source commit `74b362c3`](https://github.com/zaferdajani/HZD-99/commit/74b362c3abaec12cd99cf46abdae3bfb062637b0) tree `636d73b9b110a03467a3d068c92481f90babb31e`.

## Bounded fix: acknowledge the horn strike, not a locked ability

**`GRAVEHORN-PARRY-COPY-1230` — P2, Player Systems/UI/Combat, fixed on review branch.** Earlier ordinary play got “Hit the horn as it rises,” turned the toss with ATTACK, and then saw “Guard as the green glint lands.” This is worse than simply naming another valid method: `js/weapons.js::guardUnlocked` requires the first sword (outside NOSTOS), and normal CV3 requires GRAVEHORN before the sword. The old shared `parryClash` also consumed the one-time Guard lesson on a strike.

- `js/parry.js`: the shared effect still staggers GRAVEHORN and opens the counter; the strike branch now shows “Parry! Your strike turned the horn toss.” Its own one-shot flag does not consume `parryTold` or change the separate first-toss hint `ghParryTold`. Guard still uses the existing lesson. No changed hitbox, damage, recovery, wind-up, guard unlock, art or input binding. New feedback is plain localized text with no hardcoded key.
- [Before](checks/parry-parent.log) (exit 1 on expected copy): with Guard locked, a strike queued the Guard text and set the Guard flag. [After](checks/parry-candidate.log) (exit 0): English, Arabic, Turkish, Simplified Chinese and Russian, desktop and emulated-touch contexts, both orderings, repeat attempts, existing `parryTold` saves, actual Guard-parry callback after staging eligibility, counter preservation and GRAVEHORN’s stagger. This is a staged feedback fixture, not a no-hints fight or physical-controller test.
- **Ordinary corroboration:** at 10:24 in pre-blade CV3, a keyboard strike set `parryStrikeTold`, with GRAVEHORN sampled in stagger and the new toast displayed at 10:31. The [game-written save evidence](checks/ordinary-parry-save.log) records the strike flag and no Guard flag or owned blade. Two cores of named toss damage were also reported in the 10:24 sample; the driver polled those observations together but cannot order simulation frames within that interval. No claim that this particular exchange was damage-free. The staged timed-strike case separately confirms a clean no-damage clash.
- [Parent desktop](visual/parent-desktop.png) vs [candidate desktop](visual/candidate-desktop.png) at 1280×720. The confirmation sits above the field without covering either actor or the health bar. GRAVEHORN reads distinctly from the tiny hero at the boss camera’s wider scale. On the [844×390 emulated landscape phone](visual/candidate-phone.png), the confirmation still fits separately from the controls, though text is small inside the letterbox. No physical-phone readability claim.

## Fifteen senior responsibilities

Three grouped read-only reviewers covered the roles; the producer consolidated source, builds, probes and ordinary evidence. No one role certifies another role’s open tests.

| Role | Verdict and basis |
|---|---|
| Senior Cinematic Designer | **Issues.** Earlier parent and candidate both fell short of the 0.8 s moving overlap; nine shots, order and shared caption still worked. The handoff starts with at most 1.1 s left and successor rewind consumes some of that budget. Instrument both decoded-frame clocks and outgoing time left; don’t loosen the assertion. |
| Senior Game Designer — Player Systems | **Improved / issues.** Pre-blade horn feedback no longer asks for a locked control. Keep free Pack/spare, real healing, actual acquisition order and acknowledged retries. |
| Senior Mission Designer — Quest Craft | **Issues.** Prior CV1B four-room chart/locked-map fix retained. [Fresh ordinary CV3](ordinary/frames/011-pillar-claws.png) still shows E/Open and the owed Scrapplate instructional chip beside the correct attack advice; Ratchet’s stale marble request is prepended by a standing line after the real hand-in branch in `game.js`. Suppress that line only on a successful hand-in. |
| Principal Encounter Designer | **Improved / issues.** Timing and staggers unchanged by feedback. Earlier CHIME probe separated warning/rest overlap from deliberate two-core Toll; passive-contact design still needs a decision. |
| Senior Boss Designer | **Partial.** Prior staged lion and Alpha pose/kit checks are useful; real fights, attack readability and physical haptics still open. Retain the distinctive existing Alpha recordings. |
| Senior Mission Designer — Campaign | **Issues.** Owner order remains GRAVEHORN → stone/forge → CHIME → TALLYMAN → NULLFANG, then pack. The earlier ordinary Alpha offer was premature. Gate both `forgeCrystal→alphaQuestOffer` and the generic Ratchet path, and only persist the shown offer; forward den legs must not strand older saves. |
| Senior Mission Producer | **HOLD.** Scoped branch, no automatic changes to production, report distinguishes staged, ordinary and unverified outcomes. |
| Senior Character Artist | **Partial.** Current boss capture separates hero and GRAVEHORN. The [staged Alpha rest frame](visual/alpha-desktop.png) makes the narrow wolf silhouette and purple optic distinguishable from the hero at gameplay size; one resting frame cannot check feet under motion. Today's [A2 lion frame](ordinary/frames/006-nullfang-meet-turn.png) has a distinct right-looking purple optic and foreground grass over some ground contact. The earlier run also captured a doubled contour from overlapping poses. Measure temporal blend before an asset request. |
| Senior Cinematic Director | **Issues.** Comic action parity remains unresolved: receiver separation on p11, shared cable on p27/28/32, literal case on p31. P12 paid-Pack and older Agent-before-CHIME wording are not current canon. Reconcile authored pages to playable gear/room/pose with per-panel evidence. |
| Senior VFX Artist | **Partial.** [Candidate midpoint sample](checks/nullfang-yaw.log) reports one marker in each aligned idle profile and zero in the sampled cell 7 of each actual 16-frame turn. Existing atlas only has the old 24-cell turn map. Some angles may intentionally hide optics. Never duplicate smoke births from the two blended layers; don’t copy the old map. |
| Senior Technical Director — World Systems | **Issues.** [Exact-source probe](checks/opening-faults.log) found that a GB1T terminal 5 read satisfies a synthetic room-scoped CV2 terminal 5 quest because the saved key is just `t5`/5. This is not proof an existing paid A7 quest is wrongly complete. Use stable per-room/instance completion keys and conservative migration. |
| Senior Gameplay Engineer — Combat | **Improved / issues.** Correct feedback semantics without changing cadence or hits. Tests keep the timed strike and no pre-sword Guard. Broad GRAVEHORN fixture and physical timing are reported separately. |
| Senior Gameplay Engineer — Mission | **Issues.** Forge’s accepted hand-in stays atomic (previous candidate); Alpha’s two early write paths and cave instance keys remain open. |
| Senior Gameplay Engineer — NPC | **Issues.** The [injected write/reload probe](checks/opening-faults.log) persists Pack and `opTold`, refuses the subsequent spare write, then reloads without a servo cell or explicit retry at the next approach. This is a staged fault reproduction, not observed ordinary save corruption. |
| Lead UI Engineer | **Improved / issues.** Success copy now names the method used while leaving Guard’s lesson intact. Earlier footage still shows false E/Open and the heal prompt over the scrap count; actual touch/controller/RTL bounds were not certified. |

## Cave, story and animation acceptance

- **A5/A7/CV1/CV1B:** keep A5 crest and passage, A7 optional read-before-pay and CV1 cache separate. The CV1B survey saves a chart, not map access or a Cradle. Recheck actual new-game access and old saves.
- **CV2/CV3 and deep route:** CV2 is the real Cradle plus distinct founding log; CV3 delivers the raw marble through a charged release *after* the rhino. Return material to Ratchet, then CHIME before TALLYMAN and the lion. Party/gauntlet fixtures don’t prove the return path, map grant or a full cave/reload census. Ledger prose reversing CHIME and TALLYMAN is stale.
- **Manhwa:** accidental surge, one unplug, Ratchet’s own cell, free Pack, no unearned weapon. Match exact visible actions/equipment and the later canonical order; require named panel hash, room, state, props, animation and gameplay capture. Manifest validation alone is asset existence and references.
- **Movement/visibility:** no sprite replacement. Wrap up the two 16-cell yaw strips with measured visible/occluded optics, one smoke source per optic through a blend, grounded paws and clean recovery. Distinguish body plate color from the emitted trail. Retain ordinary red, boss purple, finite decay at cure, reduced motion and caps. Repeat actual 30/60/120Hz play and physical controller/touch/audio before certifying.

## Checks and evidence limits

All four HTML entrypoints [built](checks/build.log); [native pack](checks/pack.log) and [comic manifest](checks/comics.log) passed. Chromium 143.0.7499.0 used the locked workspace dependencies from the earlier review, whose lockfile is unchanged. [Parent](checks/baseline.json) and [candidate](checks/identity.json) served byte identities were checked before changing the build; the staged parent copy used the exact same index. The first focused sweep passed 9 of 11; the distinct parry before/after fixture and source probes are not counted in that total. Scope of results:

| Check | Result |
|---|---|
| Before/after parry fixture | Expected copy failure on parent, candidate passes. Initial fixture iterations encountered a forced-blade CV3 despawn and then measured only the visible toast, not its queue; final comparison stages GRAVEHORN before blade, accounts for queued messages, and preserves guard eligibility before invoking real `parryTry`. |
| [Real-key Guard](checks/guard.log) | Pass; verifies no brace without sword, a correctly timed blade-equipped Guard parry and counter, late/early/mash behavior and glint. |
| Full staged GRAVEHORN [candidate](checks/gravehorn.log) / [parent](checks/gravehorn-parent.log) | Both failed. Candidate retains seven failures, including hornless window and phase transition, while timed strike at 0.083s turned the toss, an early strike failed, and pre-blade Guard correctly did nothing. Byte-pinned parent reproduced the overlapping failures and stopped with eleven logged failures plus a null read later in the harness. Therefore baseline time/state checks remain open even though the specific parry behavior is verified. |
| [Survey](checks/survey-map-controls.log), [caves](checks/caves-ch1.log), [story order](checks/story-order.log), [panel continuity](checks/panel-continuity.log) | Pass in staged checks. Survey confirms missing map before the correct progression flag; census and panel references are not a full wordless cave or manhwa playthrough. |
| [Infection lifetime](checks/infection-eyes.log), [lion motion](checks/lion-motion.log), [Alpha kit](checks/alpha-kit.log) | Pass in staged checks. Finite red/purple trail behavior, authored boss motions and audio events tested; no live coating, physical rumble or audible-device claim. Separate yaw render probe narrows the missing sample, not a yaw fix. |
| [Platform parity](checks/platform.log), [touch purification](checks/purification-controls.log) | Platform parity passed. Emulated touch cancellation retained 0.5167 s instead of resetting immediately in the first run. This recurs from an earlier review and is independent of parry feedback. |
| [Isolated touch repeat](checks/purification-isolated.log) | Passed on the identical served build after the keyboard run completed (12.8 s). Preserve both results: intermittent emulated cancellation is not certified or attributed to the parry patch. |
| Opening dissolve | Carried from the earlier byte-pinned failures on both earlier Dec 30 candidate and its Dec 29 parent; not rerun as a new film check here. |

The focused set is not a completed full audit profile. Recurring film and yaw gaps were investigated without weakening assertions; full difficulty, audio/haptics, real touch and exhaustive reload testing remain open.

```sh
node build.cjs
node tools/pack-www.cjs
node tools/validate-comics.cjs
node tests/serve.cjs
node tests/served-identity.cjs --write /tmp/followup-identity.json
export CHROMIUM_PATH=/tmp/chromium SERVED_IDENTITY_EXPECT=/tmp/followup-identity.json
node tests/run.cjs parry-feedback gravehorn guard survey-map-controls caves-ch1 infection-eyes lion-motion alpha-kit panel-continuity story-order purification-controls platform
node docs/studio/runs/2026-12-30-2/probe-opening-faults.cjs
node docs/studio/runs/2026-12-30-2/probe-nullfang-yaw.cjs
env -u CAMPAIGN_SEGMENT -u CAMPAIGN_STOP -u CAMPAIGN_SKIPFILM CAMPAIGN_MAX_MIN=16 CAMPAIGN_VIDEO=0 CAMPAIGN_OUT=/tmp/followup-ordinary timeout 1010 node tests/run.cjs campaign-ch1
```

## Uninterrupted ordinary keyboard route

Fresh Chromium profile at 1280×720, easiest legitimate difficulty chosen through the menu, and ordinary keyboard events. Read-only state guides the driver; no inventory, save, position, flags or abilities injected, no reel skip, no developer stop or segment. Normal deaths/checkpoints do not reset the test into a separate session.

| Time | Ordinary evidence |
|---|---|
| 00:56–03:32 | Opening hands off to the menu; one unplug at 01:12. Player powers the [four-part Ratchet board](ordinary/frames/001-repair-board.png) at 02:13, receives the free Pack/spare and completes Servo’s first errand. |
| 04:39–07:35 | [Initial lion encounter](ordinary/frames/005-nullfang-meet.png), not his final fight. A5 and CV1 traversed; quarry survey at 07:25 showed its corrected saved-for-later message. |
| 08:03–09:52 | First CV2 entry, recrossing and retries, ordinary charge-funded heals, actual Cradle save at 09:44, CV3 entry at 09:52. Founding-terminal proximity is not proof its log was read. |
| 10:23–10:31 | Horn hint, real strike, new strike-only flag, observed stagger and corrected confirmation. The shield remains locked at that pre-blade fight; staged counter and Guard results stay separate. |
| 11:21–11:56 | A named horn charge defeated the runner. The game respawned at the CV2 Cradle as part of the same session, then the player re-entered CV3 and reclaimed the husk. |
| 12:42–13:10 | GRAVEHORN knelt and entered his second phase on the repeat attempt. The ordinary win at 13:10 set `bossHorn` and `ghWon`, showed the Eye warning and awarded Scrapplate. The next objective became “Find the raw marble.” This ordinary win does not erase the staged timing failures. |
| 13:35–15:51 | Plain claw did not open the pillar. Several approach retries followed; the actual held-and-released Volt Burst fired at 15:35, the bag/quest recorded raw marble at 15:37, and [the objective advanced to Ratchet](ordinary/frames/020-done-marble.png). The runner returned to CV2 at 15:51. |

**Result: 16:04 timeout, not certified.** One death, twelve driver stuck observations and zero page errors. The [last CV2 frame](ordinary/frames/022-end.png) shows “Bring Ratchet the marble,” not a forge. Last logged playable sample: CV2, 5/7 cores, 27 volts. This pass verified the new horn feedback and raw-marble acquisition, but did not match the earlier Dec 30 run’s forge milestone. It opened `letter` and `meet`, not `chime`, `sage` or `ch2`. The forge, CHIME fight, TALLYMAN, final NULLFANG fight, hold-to-purify, restored walk and frontier/teaser remain unverified in this fresh run. The runner's repeated approach is not proof of a collision defect.

[Ordinary trace](ordinary/campaign.log) · [Result](ordinary/result.json) · [Runner exit](checks/ordinary.log) · [Final served-byte recheck](checks/identity-end.log).

The [single Claude handoff](CLAUDE_PROMPT.md) records integration and remaining acceptance. No message was sent to Claude.
