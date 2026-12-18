# CLAWBYTE senior studio review — 2026-12-18

## Decision

**HOLD — P1.** Production and integration remain at
`65d38310d53dab0c387f5a7648b7454fd722008e`; neither moved after the verified
December 17 review. This review fixes contradictory story/manhwa authority and
strengthens one Aerie parity gate. It does **not** certify Chapter One, live
motion, audio, haptics, mobile, accessibility, or deployment.

Never integrate `codex/studio-review-2026-12-12`: its large files are known to
be truncated. This branch descends once from the fetched and verified December
17 head `0b175aa645c26a3b6100fc6fb03874869f51cc59`.

## Pin and scope

| Item | Evidence |
|---|---|
| Production/integration | `main`, `odyssey`, and `claude/clawbyte-repo-migration-byhyl8` = `65d38310d53dab0c387f5a7648b7454fd722008e` |
| Previous verified review | `codex/studio-review-2026-12-17` = `0b175aa645c26a3b6100fc6fb03874869f51cc59` |
| Review branch | `codex/studio-review-2026-12-18`, based once on the verified December 17 head |
| Upstream game delta | none |
| Install/build/package | `npm ci`, four-page build, and app package passed; package = 2,036 assets + 2 pages, 304.3 MB |
| Full audit | 377 checks: 52 pass / 325 fail before page creation because the browser payload is absent |
| Final static subset | 50 unique checks pass: build, server identity, and 48 explicit browser-free contracts |
| Continuous ordinary-input campaign | **not run**: Chromium could not create a page |
| Integrated / deployed | **no / no** |

The 15 responsibilities were instantiated in six independent read-only groups:
story/cinema (1/6/9), player/UI (2/15), quest/NPC (3/13/14), combat/boss
(4/5/12), art/VFX (8/10), and world/producer (7/11).

Remote content commit `0d37a76821a7e2ae61df111c09757b6f70c12b93`
was fetched back and matched the local content tree
`cfcfdd776833a9090133421e01061c6b4aed40df` exactly. The parent-to-content
ledger covers 441 paths / 4,981,668 bytes with zero prefix-truncation markers.

## What changed in this review

1. Swept remaining active authority files so Ratchet **gives** HZD-99 the
   permanent Volt Pack. The September purchase model is retained only as
   explicitly superseded history. Machine and human story sheets now agree.
2. Separated the historical September manhwa route from current canon. Current
   Chapter One is `GRAVEHORN → marble → forge → CHIME → TALLYMAN → NULLFANG →
   optional Alpha`; the old Sage-before-bell text is no longer called current.
3. Strengthened `story-authority-contract.cjs` to reject 12-scrap, “BUY THIS
   FIRST,” counter/cost, and stale live-route claims.
4. Reopened Aerie perch parity. The approved Aerie image visibly contains three
   solid perches, as prompt 017 requires; runtime `AERIE.dishes` maps two. The
   browser contract now requires three instead of approving “both dishes.” No
   guessed collision was added to the sloped center girder.
5. Regenerated no image, animation, audio, or video. Approved assets and all
   other authors' work were preserved.

## Evidence boundary

| Evidence class | Result |
|---|---|
| Locked install | `npm ci` passed: 161 packages; npm withheld the `ffmpeg-static` install script. |
| Build/package | `npm run build` and `npm run app:pack` passed. |
| Full staged audit | Attempted. `/usr/bin/chromium` is a wrapper; `/usr/lib/chromium/chromium` and a Playwright payload are absent. The 325 failures occur before page creation. |
| Browser-free certification | 50 unique checks passed, including story, route, combat, Alpha, TALONHOST, B4, packaging, ledger, archive, and release contracts. |
| Continuous real-input playthrough | Not completed. No state-injected scenario is reported as a playthrough. |
| Graphics | Native hero, Alpha, wolf, TALONHOST sheets and the 1774×887 Aerie background were inspected. No consecutive live 960×540 or phone-size frames were available. |
| Physical/device | No physical touch, controller rumble, phone vibration, speaker/headphone, screen-reader, RTL-root, or high-contrast evidence. |

Unlike December 17, all repository paths were materialized before audit; there
were no sparse-checkout artifact failures. The raw logs remain unaltered except
for trailing-space normalization.

## Fifteen senior role verdicts

| # | Responsibility | Verdict | Evidence-backed reason |
|---|---|---|---|
| 1 | Cinematic Designer | HOLD P1 | Ritual video is force-muted in `js/game.js`; no explicit audio owner or fade/crossfade proof exists. |
| 2 | Player Systems | HOLD P1 | Fresh runtime gifts the pack, but current-version partial saves with `opTold=1` and `heal=0` skip the gift and can reach legacy purchase talk. |
| 3 | Quest Craft | HOLD P1 | Core order is correct; FS3, SW6, and SW8 still lack distinct visible, saved consequences. |
| 4 | Encounter Designer | HOLD P1 | NULLFANG and TALONHOST still rely on broad AABB damage plus negative exclusions, not a positive active-contact table. |
| 5 | Boss Designer | HOLD P1 | Kits and purification exist; TALONHOST still compresses to 35% width while turning. |
| 6 | Campaign Mission Director | HOLD P1 | Source route is correct; an uninterrupted ordinary-input Chapter One run is absent. |
| 7 | Mission Producer | HOLD P1 | Lineage/build/package are safe; browser, device, gameplay, and final readback gates remain. |
| 8 | Character Artist | HOLD P1 | Native art and pose coverage are strong; live starts, stops, contacts, turns, landings, grounding, and silhouette remain unapproved. |
| 9 | Cinematic Director | HOLD P1 | Active documentation is corrected; draft manhwa pages still carry obsolete purchase/order content and remain uncertified. |
| 10 | VFX Artist | HOLD P1 | Finite red/purple trails are bounded; 12 `wolfRoll12` cells and two TALLYMAN hit poses lack measured anchors. |
| 11 | World Technical Director | HOLD P1 | Approved Aerie art has three perches but runtime maps two; real serialized B3→B4→B5 traversal is also absent. |
| 12 | Combat Engineer | HOLD P1 | Static hit-feel contracts pass; seeded 30/60/120 boss parity and physical audio/haptic evidence are absent. |
| 13 | Mission Engineer | HOLD P1 | Ratchet and Alpha rewards are non-atomic; Alpha persists completion before the reward bundle and bow ceremony. |
| 14 | NPC Engineer | HOLD P1 | Generic calm behavior owns purified TALLYMAN before authored recovery, causing random pottering instead of purposeful walking. |
| 15 | UI Engineer | HOLD P1 | Progressive text/debounce exist; document `lang`/`dir`, canvas semantics, live touch, and assistive-technology proof remain absent. |

## Findings ledger

“Static” never means live gameplay.

| ID | Sev / status | Reproduction | Evidence type | Paths | Owner | Consequence | Required fix | Acceptance |
|---|---|---|---|---|---|---|---|---|
| `VOLT-GIFT-SWEEP-1218` | P1 / authority+contract fixed; runtime open | Compare all story sheets and then restore/reload from `storyVersion=4, opTold=1, heal=0`. | owner ruling + docs + source + contract | `docs/STORY_CANON.md`, `docs/STORY_SHEET.md`, `tests/story-sheet.json`, `docs/COMIC_PARITY_AUDIT.md`, `js/opening.js` | Player Systems + Mission Engineer | Active authority previously contradicted the gift; partial saves can still skip it and reach old purchase talk. | One atomic gift transaction; migrate partial saves; remove reachable purchase copy in all five locales. | Fresh and every partial-save permutation grants exactly once, without currency/backtracking; objective and five locales agree. |
| `MANHWA-ROUTE-SWEEP-1218` | P1 / authority fixed; assets open | Read `MANHUA.md` top-down and inspect manifest pages 12–13, 23–26, 30–32. | docs + manifest | `docs/MANHUA.md`, `assets/manhua/edition.json`, `tests/story-authority-contract.cjs` | Cinematic Director | An older live heading called Sage-before-bell canonical; draft pages still depict purchase and wrong order. | Preserve the historical label; refire or exclude inaccurate pages. | Current route is unambiguous; gift replaces purchase; CHIME precedes TALLYMAN in every publishable page. |
| `AERIE-PERCH-PARITY-1218` | P1 / new-open | Inspect prompt 017 and `talon_aerie.webp`; compare `AERIE.dishes` and run `tests/aerie.cjs` when a browser exists. | visual + source + strengthened contract | `assets/backgrounds/talon_aerie.webp`, `js/aerie.js`, `tests/aerie.cjs` | World Technical Director | Art/brief show three solid perches, runtime maps two; test previously institutionalized the omission. | Map a verified third solid surface to the approved art without guessing the sloped girder or regenerating art. | Three distinct visible/solid perches work at gameplay size, including landing, death/reload, and B4 traversal; test passes in a real browser. |
| `ALPHA-REWARD-ATOMIC-1218` | P1 / new-open | Fail persistence after Alpha completion flag but before pack arm/60 scrap/final persist; reload. | source inspection | `js/packcall.js` | Mission Engineer | Save can report Alpha complete while omitting the core reward. | Commit completion, pack state, inventory, currency, quest state, and ceremony phase once. | Failure injection at every old write boundary rolls back or resumes; retry pays exactly once. |
| `VOLT-GIFT-AUTHORITY-1217` | P1 / narrowed into 1218 | Restore Ratchet on fresh and partial saves. | runtime source + tests | `js/opening.js`, opening localization/tests | Player Systems | Fresh path is correct; migration/fallback is not. | Close `VOLT-GIFT-SWEEP-1218`. | Same as 1218. |
| `MISSION-ATOMIC-REWARD-1216` | P1 / open | Fail storage between Ratchet/Alpha durable writes, reload, retry. | source + contract | `js/opening.js`, `js/packcall.js`, `js/quests.js` | Mission Engineer | Partial state can omit inventory, flags, ceremony, or reward. | One cloned-save transaction per event; presentation after commit; migrate partial saves. | Every old boundary rolls back or resumes; retry pays once. |
| `ALPHA-BOW-RESUME-1217` | P1 / open | Reload after `alphaBowed=1` but before the 5.7-second ceremony ends. | source; regex contract only | `js/packcall.js`, `tests/alpha-bow-persist-contract.cjs` | Mission Engineer | Reload can permanently suppress the once-only ceremony. | Persist/recover a resumable ceremony phase; do not mark final before presentation can resume. | Failure injection resumes or safely completes once; no missing ceremony or duplicate reward. |
| `OBJECTIVE-RECALL-1211` | P1 / open | Compare HUD, pause, and map before/after reload and locale change. | source | objective resolvers and surfaces | Player Systems + UI | Player loses what, why, or destination. | One localized `{what, why, destination}` authority. | All three surfaces agree through reload and language change. |
| `TALLYMAN-RECOVERY-1211` | P1 / open | Purify TALLYMAN and observe/reload its movement. | source | `js/entities.js`, `js/sage-motion.js` | NPC Engineer | Saved Agent can slide/potter randomly. | Route authored recovery before generic calm AI. | Persisted kneel→rise→face→intentional grounded walk/help; no sliding or duplicate gift. |
| `CAVE-MEANING-1211` | P1 / open | Clear FS3, SW6, SW8; leave and reload. | source + cave ledger | world/cave scripts, `docs/CAVES_CH1.md` | Quest Craft + World Technical Director | Three optional spaces are redundant. | Give each a distinct action-earned, visible, localized, saved consequence; preserve F5 `humSeal2`. | Each cave has a different payoff visible after reload and meaningful to route, NPC, shortcut, tool, or lore. |
| `GENERIC-BODY-CONTACT-1207` | P1 / open | Overlap each boss during tell, turn, idle, rise, recovery. | source + contract | shared boss collision/damage | Encounter Designer | Non-attacking poses may damage the player. | Positive per-kind/per-state active-contact windows. | All non-contact overlaps are safe; active contact matches tell/limb/collider at 30/60/120 Hz. |
| `BOSS-RATE-PARITY-1211` | P1 / open | Replay fixed-seed NULLFANG/Alpha/TALONHOST traces at 30/60/120 Hz. | evidence gap | boss harnesses | Combat Engineer | Timing, damage, and terminal state may vary by frame rate. | Fixed-seed trace comparison for state/contact/damage/outcome. | Equivalent results within declared tolerances. |
| `COMBAT-DEVICE-EVIDENCE-1218` | P1 evidence / open | Play normal/charged/sword hits on speakers/headphones, touch, and controller. | missing physical evidence | combat/audio/haptic paths | Combat Engineer | Static contracts cannot certify perceived hit weight, mix, rumble, or vibration. | Capture and inspect physical-device hits; tune boundedly without weakening tests. | Flash, dual-source sounds, metal debris, knockback, shake, hit-stop, damage log, rumble/vibration are readable and non-fatiguing. |
| `TALON-TURN-1211` | P1 / open | Make TALONHOST reverse facing; inspect consecutive frames. | source + sheet | `js/talon.js` | Boss Designer + Character Artist | `Math.max(0.35, abs(fv))` collapses the boss into a card. | Volume-preserving turn using approved art. | Stable COM, feet, optic, silhouette, and collider. |
| `EYE-AUTHORITY-GAPS-1214` | P1 / open | Render every hostile pose; compare anchor registry. | source + pixel contracts | `js/media.js`, eye-anchor registry | VFX Artist | Trails can originate from guessed/missing eye points. | Pixel-measure 12 `wolfRoll12` cells and `agTallyHitHigh/Low` only. | Every displayed hostile cell measured; `wolfSit6` remains intentionally tamed. |
| `EYE-CURE-CONTRACT-1214` | P1 / owner decision | Purify while wisps are alive and time their ending. | source | infection/purification VFX | VFX Artist + Producer | Existing bounded fade conflicts with later immediate-clear wording. | Select fade or immediate purge; align runtime/tests/handoff. | One explicit rule passes normal, reduced-motion, reload, skip, and cure timing checks. |
| `FILM-AUDIO-OWNERSHIP-1213` | P1 / open | Finish/skip/abort ritual with mute changes and tab loss. | source + media | `js/game.js`, film/audio controllers | Cinematic Designer | Hard cuts, double score, stale score, or silence are possible. | One audio owner; fade/duck/crossfade and graceful restoration. | No hard cut, overlap, gap, or skip mismatch on desktop/mobile. |
| `ACCESSIBILITY-1211` | P1 / open | Change five locales/Arabic; navigate via keyboard/AT/high contrast. | source; device gap | HTML root, canvas/status UI, localization | UI Engineer | Language direction and core state are not reliably exposed. | Sync `lang`/`dir`; localized semantic/status and focus behavior. | Keyboard, AT, Arabic RTL, high contrast, touch, progressive text, reduced motion verified. |
| `B4-MIGRATION-1213` | P1 evidence / static pass, live blocked | Load serialized v3 save and traverse B3→B4→B5, perches, death/pouch/reload. | static contract | B4 migration/world/save code | World Technical Director | Static conversion may still trap a real player. | Real legacy-save traversal without injected positions/flags. | Entire route, three intended perches, death, pouch retrieval, reload pass. |

## Full Chapter One cave census

This is the complete authority census from `docs/CAVES_CH1.md`, not merely the
three open caves. Compound Alpha rooms are one optional-den chain.

| Cave/space | Entry and authored purpose | Persistent result | Review verdict |
|---|---|---|---|
| A5 | A2 cracked floor; Mind Node, chest, log, chalk road, Magnet crest | node/chest/crest; marks change after forge | meaningful in source; live unverified |
| A7 | A5 brittle floor; quarry survey and Ratchet deep errand | `termRead[20]`, coin relic | meaningful in source; live unverified |
| CV1 | A5 rubble mouth; crawler, side mouth, climb pocket | spare core, chest, opened rubble | meaningful in source; live unverified |
| CV1B | CV1 buried mouth; survey/rest/shortcut | map charting and shortcut | meaningful in source; live unverified |
| CV2 | CV1/CV1B; Deaf System founding log | `beacon` evidence | meaningful story evidence; live unverified |
| CV3 | CV2; GRAVEHORN and buried raw marble | `bossHorn`, `pl_cshard`, post-forge passage | mandatory meaningful cave; live unverified |
| GA1T | CV3 passage after forge+CHIME; refuge log/junction | route to rest/TALLYMAN; later calm | meaningful bridge; live unverified |
| GA1 | GA1T west; rest before TALLYMAN, later NULLFANG shortcut | rest and `bossGlitch` shortcut | meaningful route utility; live unverified |
| GA1D | GA1T east; TALLYMAN purification/revelation | calm network, cell/card, gift | meaningful climax; recovery motion open |
| A11 | A9 hidden wall | coin relic | small but distinct; live unverified |
| A12 | A3 brittle floor; NULLFANG-dash return challenge | star relic | deliberate ability return; live unverified |
| A13 | A6 hollow wall; Deaf watch log and Servo evidence | terminal evidence + coin | meaningful lore lead; live unverified |
| A10 / GA2 / GA2T / GA2D | Post-NULLFANG optional Alpha den and Pack Sage | friendly wolves, cell, 60 scrap, kit, 80 scrap | route gate passes statically; atomic reward/bow open |
| FS3 | optional cave referenced by open ledger | generic encounter/reward | **open: needs unique saved world consequence** |
| SW6 | optional cave referenced by open ledger | generic encounter/rest/reward | **open: needs unique saved world consequence** |
| SW8 | optional cave referenced by open ledger | generic encounter/reward | **open: needs unique saved world consequence** |
| F5 | authored humming-seal cave | `humSeal2` | preserve exactly; not a redesign target |

## Manhwa parity matrix

| Beat | Playable authority | Draft asset evidence | Status |
|---|---|---|---|
| Ratchet restoration/Volt Pack | free permanent gift, forward progression | pages 12–13 retain purchase imagery/copy | HOLD; refire or exclude |
| GRAVEHORN/marble/forge | first soldier, raw marble, Purifier forged | manifest refs exist; not live reviewed | source order correct; publication unverified |
| CHIME | first Sage, opens maintenance route | pages 30–32 | must precede TALLYMAN |
| TALLYMAN | Agent, not Sage; comes after CHIME | legacy pages 23–26 currently precede CHIME in draft manifest | HOLD; reorder/refire/exclude |
| NULLFANG | first major Sage after Agent clue | manifest mapping statically valid | live interlude/game transition unverified |
| Alpha | optional post-NULLFANG side quest | must never block main route | static gate passes; live unverified |

`node tools/validate-comics.cjs` passing means 7 chapters / 29 references have
manifest integrity. It does not certify narrative parity or publication quality.

## Animation, VFX, combat, and performance matrix

| Area | Verified source/native evidence | Open release gate |
|---|---|---|
| Hero | 1600×260 eight-yaw painted sheets, bare and equipped | no consecutive live gameplay-scale movement/contact review |
| Alpha | 5792×231 16-cell prowl plus distinct bite/claw/leap/howl/yield sheets | no live gait/contact/rate proof; reward ceremony resume broken |
| Pack wolf | 2220×115 ten-cell stalk and rank-separated presentation | no live paw contact/turn/stop review |
| TALONHOST | 2992×335 eight-cell sheets; 120 eye anchors contractually validated | 35% turn squash; no live phase/readability review |
| Aerie | 1774×887 approved arena clearly shows three perches | runtime maps two; phone/gameplay-size collision proof blocked |
| Infection VFX | ordinary red; boss/miniboss/Agent/Sage purple; 1.125–1.875 s; caps 90/170/260/320; teleport clear at 90; speed suppression >520; reduced-motion glow only | 14 named anchor cells missing; cure ending decision open; live occlusion/trail-end review blocked |
| Hit feel | flash, particles, knockback, shake/hit-stop, charged variants, stats/logging have static contracts | physical audio/haptic, rendered cadence, and 30/60/120 boss equivalence absent |
| Purification | hold prompt, white gather/slash, flash/freeze/shake, dark extraction, golden return authored | film audio owner, graceful ending, and continuous live timing unverified |

## Before / after bounded patch list

| Before | After |
|---|---|
| Active canon/parity prose could still be read as a 12-scrap Volt Pack purchase. | Gift authority is explicit; old purchase is labeled superseded history. |
| Human and machine story sheets still described `BUY THIS FIRST`. | Both require immediate free gift and exact state flags. |
| An older `MANHUA.md` route called blade→Sage→CHIME canonical. | Historical route is marked superseded; current CHIME→TALLYMAN order is explicit. |
| Story contract accepted stale purchase/route language. | Contract rejects cost/counter/12-scrap/BUY and stale active route phrases. |
| Aerie browser contract approved two dishes as “both” perches. | Contract requires all three commissioned solid perches. Runtime remains intentionally unfaked. |

## Commands and outcomes

| Command | Outcome |
|---|---|
| `npm ci` | pass, 161 packages |
| `npm run build` | pass, four HTML variants |
| `npm run app:pack` | pass, 2,036 assets + 2 pages, 304.3 MB |
| `node tests/story-authority-contract.cjs` | pass |
| `node tests/studio-authority-contract.cjs` | pass |
| `node tools/validate-comics.cjs` | pass, 7 chapters / 29 refs |
| `python tools/studio/audit.py --profile full ...` | 52 pass / 325 pre-page browser blocks |
| final explicit browser-free subset | 50 unique checks pass |
| `tests/aerie.cjs` | not runnable here; browser missing; strengthened test is expected to expose the current two-perch runtime |
| `git diff --check` | rerun at publication |
| fetched remote tree/readback ledger | pass: exact tree match, 441 paths, 4,981,668 bytes, zero warning-prefix markers |

## Implemented / tested / inspected / integrated / deployed

| State | Result |
|---|---|
| Implemented | authority sweep and fail-closed contract changes only |
| Tested | install, build, pack, full audit attempted, 50-check browser-free final subset |
| Visually inspected | native character sheets and approved Aerie arena; no live gameplay-size approval |
| Integrated | no |
| Deployed | no |

## Integration priority

1. Integrate this verified review once; never use December 12.
2. Make Ratchet and Alpha completion atomic/resumable, migrate partial saves,
   and remove all reachable legacy purchase copy.
3. Implement unified objective recall, purposeful TALLYMAN recovery, and unique
   persistent FS3/SW6/SW8 consequences.
4. Map the third Aerie perch from approved art only after verified gameplay-size
   geometry review; do not guess or regenerate.
5. Replace generic boss contact with positive windows; add seeded 30/60/120
   traces; fix TALONHOST turning with approved art.
6. Measure only the named missing eye anchors, decide cure cleanup, and preserve
   finite red/purple trail budgets.
7. Refire/exclude mismatched manhwa, establish ritual audio ownership, and close
   language/semantic UI gaps.
8. Restore a real browser, run staged tests, then separately run cleared-storage
   ordinary-input Chapter One and real serialized-v3 migration.
9. Complete physical touch/controller/audio/haptic/RTL/AT gates before changing
   HOLD.

This branch is review-only. It was not merged or deployed.
