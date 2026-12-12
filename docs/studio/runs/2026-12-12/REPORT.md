# CLAWBYTE senior studio review — 2026-12-12

## Decision

**HOLD — P1.** The carried review branch contains verified fixes and builds cleanly, but Chapter One and the boss
presentation are not certified. Chromium is absent, so the 325 browser-backed checks, the uninterrupted ordinary-input
campaign, live 960×540 animation review, audio/haptics and physical-phone/controller evidence did not run.

Today's only upstream change was `docs/handoff/REBUILD_PROMPT.md`. It introduced three dangerous contradictions:
Alpha appeared before TALLYMAN/NULLFANG despite the approved post-NULLFANG side quest, the generic grotto rule put a
guardian before its agent, and the whole-game rebuild brief omitted the finite red/purple infection-eye contract while
leaving the obsolete TALONHOST eagle film available to migrated gallery saves. These are corrected on this branch.

## Pin and delivery state

| Item | Value |
|---|---|
| Production base | `65d38310f0f05ae8e5e02919fe2d0443acc22f91` (`main`, `origin/main`, `origin/odyssey`) |
| Previous review | `origin/codex/studio-review-2026-12-11` at `700f2ee048290db38446103c7c79fca7f20bb6a7` |
| Review branch | `codex/studio-review-2026-12-12` |
| Published review commit | `5c0063f930766c430ac0d0344b5b4b96bb01f169` (branch publication; later report-only updates may advance the ref) |
| Carried Dec 10/11 fixes | local commits `0a35db11`, `1e5519f8` (not integrated on production) |
| New bounded-fix commit | `0b46a4e394d9d19d1e598d335086da9f4ebcdd53` |
| Build | pass: four HTML variants; `www/` 304.5 MB |
| Full audit | 373 checks: 48 pass; 325 fail closed at browser launch |
| Final static subset | 47/47 pass |
| Integrated to production | no |
| Deployed | no |

Production and the integration aliases have not integrated the Dec 10/11 review work. Claude must integrate **this
single Dec 12 branch**, which already carries both review commits, rather than cherry-picking the historical branches
again.

## Evidence boundary

- **Verified:** locked dependency install; build and pack; 47-test static/VM subset; native asset dimensions and frame
  uniqueness; all 120 TALONHOST eye anchors decoded and pixel-gated; source-level quest/payment/persistence contracts;
  source diff and story/canon comparison.
- **Staged browser:** blocked before page creation. The wrapper `/usr/bin/chromium` ultimately executes missing
  `/usr/lib/chromium/chromium`; Playwright's `/opt/pw-browsers/chromium` also does not exist.
- **Uninterrupted real-input playthrough:** not run. `campaign-ch1` is the sole continuous harness; it failed at browser
  launch. Passing source contracts are not a playthrough.
- **Gameplay-size art:** native sheets and a 960×540 static scale proxy were inspected. No live renderer composite,
  collision/camera capture or moving trail/turn approval occurred.
- **Physical evidence:** no phone, controller, speakers, vibration motor, screen reader or assistive-technology pass.

## Fifteen senior role verdicts

| # | Responsibility | Verdict | Evidence / reason |
|---|---|---|---|
| 1 | Cinematic Designer | issues P1 | TALONHOST's canonical sword ritual is source-correct, but live fade/skip/playback is blocked; obsolete clip exposure fixed here. |
| 2 | Player Systems | issues P1 | Objective direction exists, but pause/map cannot reopen one localized what/why statement; Volt Pack authority conflicts. |
| 3 | Quest Craft | issues P1 | Alpha order fixed and contracted; late caves FS3/SW6/SW8 still lack unique persistent consequences. |
| 4 | Encounter Designer | issues P1 | Distinct encounter source exists; generic whole-body boss contact remains active outside an explicit per-state contact table. |
| 5 | Boss Designer | issues P1 | Alpha/NULLFANG/TALONHOST identities are distinct; TALONHOST turn still squashes to 35%; live timing blocked. |
| 6 | Campaign Mission Director | issues P1 | Rebuild/pipeline/role order drift fixed here; continuous route remains unproved. |
| 7 | Mission Producer | issues P1 | Branch is safe and deduplicated; release gates remain open. |
| 8 | Character Artist | issues P1 | Hero, Alpha, pack and TALONHOST have authored fidelity/pose coverage; live target-size approval and remaining eye maps are open. |
| 9 | Cinematic Director | issues P1 | Manhwa-to-runtime parity remains incomplete; the new handoff now warns against the legacy TALONHOST film. |
| 10 | VFX Artist | issues P1 | Finite eye system is source-verified; runtime purple recolor, smoke motion and reduced-motion playback remain blocked. |
| 11 | World Technical Director | issues P1 | Aerie and caves are source-built; B4 legacy-save traversal and cave outcomes need live proof. |
| 12 | Combat Engineer | issues P1 | Hit feel source is substantial; 30/60/120 boss parity, audio and haptics are unverified. |
| 13 | Mission Engineer | conditional pass | Alpha gate, repair lifecycle and atomic payments pass source/VM contracts; browser storage/reload campaign is blocked. |
| 14 | NPC Engineer | issues P1 | TALLYMAN can use walk art via generic calm AI, but has no authored kneel→rise→walk/follow/help lifecycle. |
| 15 | UI Engineer | issues P1 | Progressive text/controller glyphs/reduced motion have source contracts; canvas semantics, root language/direction and AT remain open. |

## Findings

| ID | Sev | Status | Player consequence / evidence | Required acceptance |
|---|---|---|---|---|
| `HANDOFF-ORDER-1212` | P1 | **fixed here** | Rebuild world route, fight table and walkthrough placed Alpha before TALLYMAN/NULLFANG. | All active docs state `GRAVEHORN → CHIME → TALLYMAN → NULLFANG → optional Alpha`; contract stays green. |
| `HANDOFF-AUTHORITY-1212` | P1 | **fixed here** | Handoff made known-defective runtime outrank owner canon and assumed an untracked pack. | Latest owner correction/STORY_CANON govern story/order; absent pack fails closed. |
| `HANDOFF-GROTTO-1212` | P1 | **fixed here** | Universal guardian→agent rule reversed the first kingdom's suspense. | Grotto topology is per kingdom; TALLYMAN immediately precedes NULLFANG. |
| `TALON-LEGACY-FILM-1212` | P1 | **fixed here** | `purify_brood.mp4` is an eagle-only clip without hero/sword/extraction and was replayable by migrated gallery saves. | Clip is unregistered/unlisted; live TALONHOST uses the shared raised-sword ritual. |
| `EYE-HANDOFF-1212` | P1 | **fixed here** | Whole-game handoff omitted the shipped red/purple finite-trail requirement. | Handoff specifies anchors, 1.125–1.875 s lifetime, caps, cleanup and reduced-motion behavior. |
| `VOLT-AUTHORITY-1211` | P1 | open | Canon/handoff say buy Volt Pack; `js/opening.js` gifts it and shop code also grants it. | One owner-approved model across source, strings, objectives, tests and migration. |
| `OBJECTIVE-RECALL-1211` | P1 | open | HUD shows direction, but pause/map lacks the localized what/why objective. | One shared objective resolver rendered in HUD, pause and map; reload/language tests. |
| `TALLYMAN-RECOVERY-1211` | P1 | open | Purified TALLYMAN randomly potters via generic calm AI; no intentional recovery beat. | Authored kneel→rise→walk/follow/help sequence, art and reload persistence at gameplay size. |
| `GENERIC-BODY-CONTACT-1207` | P1 | open | Most bosses use whole-body AABB contact outside scattered exclusions. | Per-boss active-contact table; tell/turn/recovery overlap never damages. |
| `BOSS-RATE-PARITY-1211` | P1 | open | Boss harnesses use fixed 1/60; only ordinary fliers compare 30/60/120. | NULLFANG/Alpha/TALONHOST state order, contacts and damage match at 30/60/120. |
| `TALON-TURN-1211` | P1 | open | `js/talon.js` collapses the entire bird to 35% width during turn. | Authored turn or volume-preserving interpolation approved in live 960×540 capture. |
| `MANHWA-PARITY-1211` | P1 | open | Manhwa remains a visual reference without page→room/state/runtime manifest. | Every approved page mapped to trigger, runtime asset, state, skip/reload and spoiler-safe use. |
| `CAVE-MEANING-1211` | P1 | open | FS3, SW6 and SW8 are traversal/rest/encounter rooms without unique persistent outcomes. | Each gains one visible, localized, reload-persistent consequence; no duplicate F5 reward. |
| `B4-MIGRATION-1211` | P1 | open | Aerie widened to 46 columns; no old-save fixture proves position/wall/death recovery. | Legacy fixtures cross B3↔B4↔B5, use perches, die/reload and preserve wall state. |
| `ACCESSIBILITY-1211` | P1 | open | Core canvas has no semantic role/name/state; document `lang`/`dir` remain English/LTR. | Keyboard/AT/RTL/root-language pass plus reduced-motion and high-contrast verification. |

## Implemented patch

1. Carried forward the still-unintegrated Dec 10/11 fixes exactly once: post-NULLFANG Alpha gating, atomic quest
   payments/migrations, Alpha bow persistence, QA-only Landing Points, TALONHOST purple optics, finite trails, corrected
   120-cell eye anchors and delayed-reader bot contract.
2. Corrected `docs/handoff/REBUILD_PROMPT.md`, `docs/studio/PIPELINE.md`, `roles.json` and the campaign role mandate to
   the canonical first-kingdom order and owner/canon precedence.
3. Added the full infection-eye acceptance contract to the rebuild handoff without regenerating any asset.
4. Removed the obsolete TALONHOST movie from `PURIFY_VID` and the Film Gallery; corrected the paw-touch comment.
5. Added `tests/studio-authority-contract.cjs` and registered it in the suite.
6. Rebuilt all four checked-in HTML variants and the native web package.

No image, animation, video or audio asset was regenerated.

## Graphics and animation matrix

| Subject | Source/native evidence | Gameplay-size verdict |
|---|---|---|
| Hero | `hzd_8yaw.webp`, 1600×260, 8 painted yaw cells | static scale only; live motion blocked |
| Alpha | 10 combat strips, 112 cells, plus 3 mount strips | authored wolf identity; live collision/turn blocked |
| Pack wolves | 19 strips, 128 unique decoded cells | authored coverage; live pack path blocked |
| TALONHOST | 14 body strips, 120 unique decoded cells; 120/120 eye anchors within 4 source pixels | silhouette/optic readable in static 960×540 proxy; 35% turn squash remains open |
| Infection eyes | red ordinary; purple Alpha/mini-boss/boss/sage; 1.125–1.875 s; capped; no teleport bridge; reduced-motion no smoke | source verified, moving playback blocked |
| Purification | shared white-mote raised sword, slash, black-red extraction, gold return | source verified; film/fade/live input blocked |

Remaining eye-map gaps: `wolfRoll12`, `wolfSit6`, `agTallyHitHigh`, `agTallyHitLow`; TALLYMAN gather fallback appears
misplaced. Approximate coordinates are review leads only and must not land without pixel-gated validation.

## Cave census

| Cave / room | Current meaningful outcome | Verdict |
|---|---|---|
| Marble Cave CV1–CV3 | GRAVEHORN, raw marble, first sword causality | meaningful; browser route blocked |
| A7 survey hollow | terminal read persists and completes Ratchet's survey errand | meaningful; source/VM evidence |
| Wolf den / A10 | post-NULLFANG Alpha side quest; Pack reward; wolves become friendly | order fixed; live route blocked |
| F5 spider cave | `humSeal2` persists | meaningful; do not duplicate |
| FS3 | traversal + four-kind exam + pre-boss pod | open: no unique persistent consequence |
| SW6 | piranha/traversal teaching + scrap | open: no unique persistent consequence |
| SW8 | rest/pod before MIREJAW | open: no unique persistent consequence |

## Manhwa parity matrix

| Beat | Source state | Runtime proof |
|---|---|---|
| fall / wake / unplug | approved pages and panel registry exist | browser playback/skip/reload blocked |
| Ratchet letter / battery / repair | panel triggers and repair lifecycle source contract pass | live drag/touch/reload blocked |
| marble / forge | order and asset registry present | continuous route blocked |
| first meeting / lion break | runtime triggers and panels present | live timing blocked |
| gate / chapter transition | panel registry present | B4/TALONHOST mapping and uninterrupted transition open |

The handoff must not treat a comic panel shown in-game as proof that the corresponding gameplay state, equipment,
room, trigger, skip and reload behavior exists.

## Commands and results

| Command | Result |
|---|---|
| `npm ci` | pass; 161 packages |
| `npm run app:pack` | pass; 4 HTML builds; `www/` 304.5 MB |
| `python -m unittest tools.studio.test_audit` | 4/4 pass |
| `CHROMIUM_PATH=/usr/bin/chromium python tools/studio/audit.py --profile full .../automated-complete` | 373 checks; 48 pass; 325 browser-launch failures |
| focused subset including `artbible`/`grammar` | 47 pass; 2 browser-launch failures |
| final static subset | **47/47 pass** |
| `git diff --check` | pass |

Evidence lives under `docs/studio/runs/2026-12-12/automated-complete`, `focused-final` and `static-final`.

## Claude integration order

1. Integrate this Dec 12 branch only and preserve the upstream rebuild prompt.
2. Re-run build plus `studio-authority-contract`, Alpha, payment, TALONHOST eye and reader contracts.
3. Resolve Volt Pack authority before changing that flow.
4. Implement shared objective recall, TALLYMAN recovery, cave outcomes and B4 migration fixtures.
5. Replace generic boss body contact and add 30/60/120 parity.
6. Fix TALONHOST turn without regenerating approved art unless truly necessary.
7. Run the full browser audit with a real Chromium, then the uninterrupted ordinary-input campaign separately.
8. Inspect live 960×540 motion and physical phone/controller/audio/haptics. Only then reconsider the HOLD.
