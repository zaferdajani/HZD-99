# CLAWBYTE senior studio review — 2026-12-17

## Decision

**HOLD — P1.** Production and integration remain at
`65d38310d53dab0c387f5a7648b7454fd722008e`. There is no upstream game delta
since the verified December 16 review. This branch corrects owner-story
authority, campaign evidence, and fail-closed contracts; it does not certify
Chapter One, live motion, audio, haptics, mobile, accessibility, or deployment.

Do not integrate `codex/studio-review-2026-12-12`: its large files are known to
be truncated. This review descends from the verified December 16 branch.

## Pin and scope

| Item | Evidence |
|---|---|
| Production/integration | `main`, `odyssey`, and `claude/clawbyte-repo-migration-byhyl8` = `65d38310d53dab0c387f5a7648b7454fd722008e` |
| Previous verified review | `codex/studio-review-2026-12-16` = `650f6950bc422f09311b4b1289bae61c5694da54` |
| Review branch | `codex/studio-review-2026-12-17`, based once on the verified December 16 head |
| Upstream delta | none; production and integration have not moved |
| Build/package | four HTML variants built; app package = 2,036 assets + 2 pages, 304.3 MB |
| Full audit, raw | 377 checks: 48 pass / 329 fail |
| Full audit, reconciled | 52 pass / 325 browser-blocked after four sparse-checkout false failures were materialized and rerun |
| Final static subset | 50 unique checks pass: build, server identity, and 48 explicit browser-free contracts |
| Continuous ordinary-input campaign | **not run**: Chromium payload is absent, so no page was created |
| Integrated / deployed | **no / no** |

Remote content commit `a65d0ba7b68c2c08de27948c21e1d8ce92c6fb36`
was fetched back and matched local content tree
`1af5a6cdb5888743937a0ffaf9c19c3b43943e9e` exactly. The parent-to-content
ledger covers 440 paths / 5,094,995 bytes with zero prefix truncation markers.

The 15 responsibilities were instantiated in six read-only groups:
story/cinema (1/6/9), player/UI (2/15), quest/NPC (3/13/14), combat/boss
(4/5/12), art/VFX (8/10), and world/producer (7/11). Each role retains an
independent verdict below.

## What changed in this review

1. Updated `STORY_CANON.md` and `STORY_SCRIPT.md` to the owner's November 20
   ruling: Ratchet **gives** HZD-99 the permanent Volt Pack after restoration.
   That ruling supersedes the September purchase model. The tutorial must not
   ask the player to buy it or backtrack.
2. Corrected the Chapter One campaign harness commentary to the executable
   order: `GRAVEHORN → raw marble → forge → CHIME → TALLYMAN → NULLFANG`, with
   optional Alpha afterward.
3. Expanded `story-authority-contract.cjs` so campaign ordering, the Volt Pack
   gift, Agent/Sage identity, and the acknowledged draft manhwa mismatch fail
   closed.
4. Corrected `MANHUA.md` and `COMIC_PARITY_AUDIT.md`: current draft pages
   23–26 place the legacy TALLYMAN/Sage sequence before CHIME pages 30–32, and
   old pages 12–13 show the obsolete purchase model. Those pages are not
   certified and must not be published until refired or excluded.
5. Regenerated no image, animation, audio, or video asset. Approved art was
   preserved.

## Evidence boundary

| Evidence class | Result |
|---|---|
| Locked install | `npm ci` passed: 161 packages. npm withheld the `ffmpeg-static` install script. |
| Build/package | `npm run build` and `npm run app:pack` passed. |
| Browser-free certification | 50 unique checks passed in `static-final`; this includes the changed story contracts and the archive, site-size, ledger, route, combat, Alpha, TALONHOST, B4, and release contracts. |
| Full staged browser audit | Attempted. `/usr/bin/chromium` is a wrapper, but `/usr/lib/chromium/chromium` and the Playwright payload are absent. The 325 remaining failures occur before page creation. |
| Continuous real-input playthrough | Not completed. `campaign-ch1` could not open a page. No state-injected harness is reported as a playthrough. |
| Graphics | Native hero, Alpha, pack-wolf, and TALONHOST sheets were inspected. No live consecutive-frame 960×540 or phone-size approval was possible. |
| Physical/device | No physical touch, controller rumble, phone vibration, speaker/headphone, screen-reader, RTL-root, or high-contrast evidence. |

The four raw failures `archive-clean`, `site-size`, `ledger`, and
`desktop-protocol` were caused by paths absent from the initial sparse working
copy. After those repository paths were materialized, each reran and passed.
`ios-ready` reaches its static checks and then joins the same browser-launch
blocker. The raw logs are retained rather than rewritten.

## Fifteen senior role verdicts

| # | Responsibility | Verdict | Evidence-backed reason |
|---|---|---|---|
| 1 | Cinematic Designer | HOLD P1 | Ritual films are force-muted in `js/game.js`; no single audio-owner or fade/crossfade proof exists. |
| 2 | Player Systems | HOLD P1 | Owner authority now says Ratchet gifts the pack, but runtime text/tests still contain purchase-era logic and partial saves can skip the gift. Objective recall is split. |
| 3 | Quest Craft | HOLD P1 | Core order is correct; FS3, SW6, and SW8 still lack distinct visible, saved consequences. |
| 4 | Encounter Designer | HOLD P1 | Shared boss full-AABB damage is not restricted to a positive kind/state active-window table. |
| 5 | Boss Designer | HOLD P1 | Kits and purification exist; TALONHOST still compresses to 35% width while turning. |
| 6 | Campaign Mission Director | HOLD P1 | Harness commentary/order is corrected, but an uninterrupted ordinary-input run is absent. |
| 7 | Mission Producer | HOLD P1 | Lineage, build, pack, and static contracts are safe; browser/device and final integration readback gates remain. |
| 8 | Character Artist | HOLD P1 | Native art is strong; starts, stops, contacts, turns, landings, grounding, and gameplay-scale silhouette remain live-unapproved. |
| 9 | Cinematic Director | HOLD P1 | Draft manhwa chronology and old Volt purchase pages conflict with playable canon; no affected page is certified. |
| 10 | VFX Artist | HOLD P1 | Finite red/purple trails are source-bounded; `wolfRoll12`, `agTallyHitHigh`, and `agTallyHitLow` still lack measured anchors. |
| 11 | World Technical Director | HOLD P1 | B4 migration passes statically; no real serialized B3→B4→B5 traversal or unique FS3/SW6/SW8 outcome proof exists. |
| 12 | Combat Engineer | HOLD P1 | Hit-feel contracts pass; no seeded NULLFANG/Alpha/TALONHOST 30/60/120 equivalence or physical audio/haptic proof exists. |
| 13 | Mission Engineer | HOLD P1 | Ratchet restoration is non-atomic; Alpha persists `alphaBowed` before its 5.7-second ceremony, so reload/crash can permanently suppress it. |
| 14 | NPC Engineer | HOLD P1 | Generic calm behavior owns purified TALLYMAN before authored recovery, causing random pottering instead of intentional movement. |
| 15 | UI Engineer | HOLD P1 | Progressive text/debounce exist; document `lang`/`dir`, canvas semantics, live touch, and assistive-technology proof remain absent. |

## Findings ledger

Every row supplies the required reproduction, evidence, path, owner,
consequence, fix, and acceptance fields. “Static” is not a claim of live
gameplay.

| ID | Sev / status | Reproduction | Evidence type | Paths | Owner | Consequence | Required fix | Acceptance |
|---|---|---|---|---|---|---|---|---|
| `VOLT-GIFT-AUTHORITY-1217` | P1 / docs+contract fixed; runtime open | Restore Ratchet on a fresh or partial opening save and compare acquisition text/state. | source + owner ruling + contract | `docs/STORY_CANON.md`, `docs/STORY_SCRIPT.md`, `js/opening.js`, `tests/opening-order.cjs`, `tests/text-budget.cjs` | Player Systems + Mission Engineer | Purchase/backtracking text contradicts the owner's gift ruling; `opTold`/forge-active saves may never receive the gift. | One atomic gift transaction after restoration; migrate partial saves; remove purchase-era opening text/tests. | Fresh and all partial-save permutations grant exactly once, without currency or backtracking; five locales and objective agree. |
| `CAMPAIGN-EVIDENCE-ORDER-1217` | P1 evidence / fixed+contract | Read the campaign harness mission declarations and compare the machine story route. | static source + contract | `tests/campaign-ch1.cjs`, `tests/story-authority-contract.cjs` | Campaign Mission Director | Stale comments mislabeled CHIME/TALLYMAN and could mislead review evidence. | Keep GRAVEHORN→marble→forge→CHIME→TALLYMAN→NULLFANG order fail-closed. | Story authority contract remains green and a real campaign follows the same order. |
| `MANHWA-MANIFEST-ORDER-1217` | P1 / open | Inspect draft manifest/pages: legacy TALLYMAN/Sage 23–26 precede CHIME 30–32; pages 12–13 retain purchase. | manifest + document inspection | `assets/manhua/edition.json`, `docs/MANHUA.md`, `docs/COMIC_PARITY_AUDIT.md` | Cinematic Director | Manga interludes foreshadow the wrong order and reward model. | Refire or exclude affected pages; never relabel incorrect art as correct. | Page→beat→room→trigger→asset→state matrix passes; CHIME precedes TALLYMAN; gift replaces purchase; phone/gameplay-size review signs off. |
| `ALPHA-BOW-RESUME-1217` | P1 / new-open | Trigger Alpha completion, reload/crash after `alphaBowed=1` but before the 5.7-second ceremony finishes. | source inspection; regex contract only | `js/packcall.js`, `tests/alpha-bow-persist-contract.cjs` | Mission Engineer | The once-only bow/reward presentation can be suppressed forever. | Persist transaction completion only after a resumable phase machine, or persist/recover ceremony phase atomically. | Failure injection at every phase resumes or safely completes once; no duplicate reward; no missing ceremony. |
| `MISSION-ATOMIC-REWARD-1216` | P1 / open | Fail storage between Ratchet/Alpha durable writes, reload, retry. | source + existing contract | `js/opening.js`, `js/packcall.js`, `js/quests.js` | Mission Engineer | Partial state can omit inventory, flags, ceremony, or reward. | One cloned-save transaction per event; presentation after commit; migrate partial saves. | Every former write boundary rolls back or resumes; retry pays exactly once. |
| `OBJECTIVE-RECALL-1211` | P1 / open | Compare HUD, pause, and map before/after reload and locale change. | source inspection | `js/progress.js`, HUD/map/pause resolvers | Player Systems + UI | Player loses what, why, or destination and the tutorial feels unstructured. | One localized `{what, why, destination}` authority. | Same objective appears in all three surfaces through reload and language change. |
| `TALLYMAN-RECOVERY-1211` | P1 / open | Purify TALLYMAN and observe/reload its movement. | source inspection | `js/entities.js`, `js/sage-motion.js`, Agent art | NPC Engineer | Saved Agent can slide/potter randomly instead of rise and walk with purpose. | Route authored purified-Agent recovery before generic calm AI. | Persisted kneel→rise→face→intentional grounded walk/help; no sliding, reversal, or duplicate gift. |
| `CAVE-MEANING-1211` | P1 / open | Clear FS3, SW6, SW8; leave and reload. | source + cave ledger | world/cave scripts, `docs/CAVES_CH1.md` | Quest Craft + World Technical Director | Three optional spaces are redundant and do not change the world. | Give each a distinct action-earned, visible, localized, saved consequence; preserve F5 `humSeal2`. | Each cave has a different payoff visible after reload and meaningful to route, NPC, shortcut, tool, or lore. |
| `GENERIC-BODY-CONTACT-1207` | P1 / open | Overlap a boss during tell, turn, idle, rise, and recovery. | source + static combat contract | shared boss collision/damage code | Encounter Designer | Player can take damage from poses without authored contact. | Positive per-kind, per-state active contact windows. | All non-contact overlaps are safe; active limb/body contacts match tell and collider at 30/60/120 Hz. |
| `BOSS-RATE-PARITY-1211` | P1 / open | Replay seeded boss traces at 30, 60, 120 Hz. | missing runtime evidence | NULLFANG, Alpha, TALONHOST harnesses | Combat Engineer | Timing, damage, and terminal states may vary by frame rate. | Add fixed-seed trace comparison for state/contact/damage/outcome. | Equivalent results within declared tolerances at all three rates. |
| `TALON-TURN-1211` | P1 / open | Make TALONHOST reverse facing and inspect consecutive frames. | source + native sheet inspection | `js/talon.js` | Boss Designer + Character Artist | `Math.max(0.35, abs(fv))` makes the boss look like a collapsing paper card. | Volume-preserving turn without regenerating approved art. | Stable COM, feet, optic, silhouette volume, and collider across turn. |
| `EYE-AUTHORITY-GAPS-1214` | P1 / open | Render all hostile poses and compare anchor coverage. | source + pixel-anchor contracts | `js/media.js`, eye-anchor registry, three named sheets | VFX Artist | Trails can originate from guessed or missing eye points. | Pixel-measure only 12 `wolfRoll12` cells and two TALLYMAN hit poses. | All displayed hostile cells have measured anchors; `wolfSit6` remains intentionally tamed. |
| `EYE-CURE-CONTRACT-1214` | P1 / owner decision | Purify while eye wisps are alive and time their ending. | source contract | infection VFX + purification transition | VFX Artist + Producer | Current fade ≤1.875 s conflicts with a later request for same-step clearing. | Choose bounded fade or immediate purge and align runtime/tests/handoff. | One explicit rule passes normal, reduced-motion, reload, skip, and cure timing checks. |
| `FILM-AUDIO-OWNERSHIP-1213` | P1 / open | Enter/finish/skip/abort purification with sound on/off and tab loss. | source + media inspection | `js/game.js`, film/audio controllers | Cinematic Designer | Film AAC is muted while room music may continue; transitions can hard-cut, double-score, or leave silence. | Select one audio owner and implement fade/duck/crossfade restoration. | No hard cut, overlap, gap, stale score, or skip mismatch on desktop/mobile. |
| `ACCESSIBILITY-1211` | P1 / open | Switch five locales/Arabic; navigate via keyboard/screen reader/high contrast. | source inspection; device evidence absent | HTML roots, canvas/status UI, localization | UI Engineer | Language direction and core game state are not reliably exposed. | Sync `lang`/`dir`, add localized semantic/status surfaces and focus behavior. | Keyboard, AT, Arabic RTL, high contrast, touch, progressive text, and reduced motion verified. |
| `B4-MIGRATION-1213` | P1 evidence / static pass, live blocked | Load a serialized v3 save and traverse B3→B4→B5, perches, death/pouch/reload. | static migration contract only | B4 migration/world/save code | World Technical Director | Static state conversion may still leave a real player trapped or inconsistent. | Run the real legacy-save traversal without injected positions/flags. | Entire route, both perches, death, pouch retrieval, and reload pass. |

## Caves, manhwa, animation, combat, and VFX

| Area | Current evidence | Verdict |
|---|---|---|
| CV1–CV3 | GRAVEHORN guards the raw marble; Volt Burst extracts it; Ratchet forges the Purifier | meaningful in source; continuous traversal blocked |
| CHIME→TALLYMAN | blade opens climb; CHIME unlocks maintenance ring; Agent points to NULLFANG | executable order correct; draft manhwa order wrong |
| Optional Alpha | post-NULLFANG side quest outside the mandatory route | static gates pass; bow ceremony reload flaw open; live route blocked |
| FS3 / SW6 / SW8 | encounter/rest plus generic reward | open: no unique persistent outcome |
| Manhwa | all affected material remains WIP/draft | HOLD; do not publish mismatched order/reward pages |
| Hero | `hzd_8yaw.webp` and bare variant, eight painted yaw views | native fidelity reference only; live movement unapproved |
| Alpha / pack | distinct purple boss vs smaller red ordinary wolf presentation | native rank distinction reads; live gait/contact unapproved |
| TALONHOST | strong native art; 120 validated eye cells | turn squash remains release-blocking |
| Infection VFX | ordinary red; boss/miniboss/Agent/Sage purple; finite 1.125–1.875 s; capped 90/170/260/320 | source-bounded; three anchor sets and cure ending open |
| Hit feel | flash, particles, knockback, shake/freeze and charged variants have static contracts | physical audio/haptic and rendered cadence unverified |
| Purification | hold prompt, white gather/slash, flash/freeze/shake, dark extraction, gold return authored | live timing, film ending, and audio ownership unverified |

Native sheets are not proof of gameplay-scale animation. Paws/feet, starts,
stops, scale pumping, contact, occlusion, finite trail endings, cinematic fade,
and music fade-out require consecutive rendered frames and audible capture.

## Implemented / tested / inspected / integrated / deployed

| State | Result |
|---|---|
| Implemented | story authority, campaign evidence, manhwa warning, and fail-closed contract corrections only |
| Tested | install, build, pack, full audit attempted, 50-check browser-free final subset |
| Visually inspected | native hero/Alpha/pack/TALONHOST sheets; no live gameplay-size approval |
| Integrated | no |
| Deployed | no |

## Commands and outcomes

| Command | Outcome |
|---|---|
| `npm ci` | pass, 161 packages |
| `npm run build` | pass, four HTML variants |
| `npm run app:pack` | pass, 2,036 assets + 2 pages, 304.3 MB |
| `node tests/story-authority-contract.cjs` | pass |
| `node tests/studio-authority-contract.cjs` | pass |
| `node tools/validate-comics.cjs` | pass, 7 chapters / 29 references |
| `python tools/studio/audit.py --profile full ...` | raw 48 pass / 329 fail; reconciled 52 pass / 325 pre-page browser blocks |
| final explicit browser-free subset | 50 unique checks pass |
| `git diff --check` | pass before report generation; rerun at publication |

## Integration priority

1. Integrate this verified review branch once; never use December 12.
2. Preserve the November 20 Volt Pack gift authority and corrected Chapter One
   order. Make Ratchet/Alpha mission state atomic and migrate partial saves.
3. Refire or exclude the obsolete manhwa order/purchase pages; do not relabel
   inaccurate art.
4. Implement unified objective recall, intentional TALLYMAN recovery, and
   meaningful FS3/SW6/SW8 consequences.
5. Replace generic boss contact with positive windows and add 30/60/120 parity.
6. Fix TALONHOST turning without regenerating approved art; measure only the
   three missing eye-anchor sets.
7. Decide eye cleanup, establish ritual audio ownership, and close semantic UI
   gaps.
8. Restore a real browser payload, rerun staged checks, then perform a separate
   cleared-storage ordinary-input campaign and serialized-v3 migration run.
9. Complete physical touch/controller/audio/haptic/RTL/AT gates before changing
   HOLD.

This branch is review-only. It was not merged or deployed.
