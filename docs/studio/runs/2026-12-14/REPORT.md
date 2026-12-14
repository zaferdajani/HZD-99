# CLAWBYTE senior studio review — 2026-12-14

## Decision

**HOLD — P1.** Production and every integration alias inspected remain at
`65d38310d53dab0c387f5a7648b7454fd722008e`; there is no upstream change since the December 13 review. This branch
preserves the verified December 13 tree, fixes old-save migration for TALONHOST's widened Aerie, and makes the
TALONHOST pixel test usable when the locked `ffmpeg-static` payload cannot be downloaded but a system FFmpeg is
present. It does not certify Chapter One, live art, audio, haptics, mobile or accessibility.

Do not use `codex/studio-review-2026-12-12`; its large source/build files are truncated. Production was not affected.

## Pin, comparison and delivery state

| Item | Evidence |
|---|---|
| Production/integration base | `65d38310d53dab0c387f5a7648b7454fd722008e` (`main`, `origin/main`, `origin/odyssey`, Claude migration alias) |
| Previous verified review | `origin/codex/studio-review-2026-12-13` at `2ce8ba3844cb52f505c3c3a282a0048bdc25d7c9`; content `c79aeda1cb016ce20ed122e099a67a6b4ccebd4e` |
| Unsafe review | `origin/codex/studio-review-2026-12-12` at `09a26ddc38b2b476fc804eae018fc2c611932718` — blacklist |
| Review branch | `codex/studio-review-2026-12-14`, clean descendant of `origin/main`; verified complete content commit `55fe40721202ab9dded8a1315a78f872118f0304` |
| Upstream delta | none; current pre-fix tree exactly matched December 13 (`81b9340e00216bd46b0fd903330517f752f93386`) |
| Source/build | four HTML variants rebuilt; app web package 304.5 MB |
| Full audit | 376 recorded checks: 50 pass, 326 fail; one pre-fix FFmpeg-package failure plus 325 browser-launch failures |
| Final static subset | 44 recorded checks: 41 pass, 3 browser-dependent hero harnesses fail despite incorrect `noBrowser` labels; 38/38 genuinely browser-free named contracts pass |
| Remote readback | reviewed local tree and remote content tree both `aef8d2b20cbf519aa409a7a991ce4d3fe87b1eb0`; 25/25 changed files pass marker scan; see `remote-readback.md` |
| Integrated / deployed | **no / no** |

The 15 responsibilities were instantiated in six read-only groups: story/cinema (roles 1/6/9), player/UI (2/15),
quest/NPC (3/13/14), combat/boss (4/5/12), art/VFX (8/10), and world/producer (7/11). Each role has an independent
verdict below; grouping is not a claim of human staffing.

## Evidence boundary

| Evidence type | Result |
|---|---|
| Source/contracts | Verified: canon, Alpha route/order, atomic quest payments, B4 mapping, eye authority, finite-trail source, build and pack. |
| Staged browser tests | Attempted individually. The `/usr/bin/chromium` wrapper exists, but `/usr/lib/chromium/chromium` and Playwright's browser payload are absent; failures occur before page creation. |
| Continuous real-input playthrough | `campaign-ch1` is included separately in the full audit and is the only qualifying harness. It fails before page creation; **no continuous playthrough occurred**. |
| Graphics | Hero, Alpha, pack-wolf and TALONHOST native sheets were inspected. Source scaling/ground anchors were reviewed. No live 960×540 consecutive-frame renderer was available. |
| Dependency install | `npm ci` attempted and blocked by environment HTTP 403 fetches. Existing local modules plus system FFmpeg were sufficient for build, pack and static contracts; this is not recorded as a successful clean install. |
| Physical/device | No physical phone, controller, vibration motor, speaker/headphone, screen reader, RTL-root or high-contrast verification. |

## Fifteen senior role verdicts

| # | Senior responsibility | Verdict | Evidence-backed reason |
|---|---|---|---|
| 1 | Cinematic Designer | HOLD P1 | Ritual/skip/fallback source exists, but every film element is muted in `js/game.js`; fade, audible tail and stage return lack live evidence. |
| 2 | Player Systems | HOLD P1 | Opening still gifts the Volt Pack while canon/shop require purchase; shared what/why objective recall is absent from pause/map. |
| 3 | Quest Craft | HOLD P1 | Ratchet and post-NULLFANG Alpha causality are strong; FS3, SW6 and SW8 still lack distinct persistent outcomes. |
| 4 | Encounter Designer | HOLD P1 | Authored moves exist, but shared boss fallback can damage through full-body overlap outside active contact windows. |
| 5 | Boss Designer | HOLD P1 | NULLFANG/Alpha/TALONHOST have distinct kits; TALONHOST still collapses to 35% width mid-turn. |
| 6 | Campaign Mission Director | HOLD P1 | Review source states the canonical order; stale parity documents and absent continuous playthrough prevent certification. |
| 7 | Mission Producer | HOLD P1 | Branch lineage and byte-complete remote publication are verified; browser and device gates remain mandatory. |
| 8 | Character Artist | HOLD P1 | Native sheets are detailed, distinct and pose-rich; live starts/stops/turns/contacts/landings remain unapproved. |
| 9 | Cinematic Director | HOLD P1 | Manhwa edition is WIP, no page is fully certified, and replayable NULLFANG captions use the wrong verb in five locales. |
| 10 | VFX Artist | HOLD P1 | Finite red/purple trail source is bounded; four eye-map gaps and a newly explicit cure-cleanup contract conflict remain. |
| 11 | World Technical Director | HOLD P1 | B4 legacy key migration is fixed here; physical crossing/death proof and three cave consequences remain open. |
| 12 | Combat Engineer | HOLD P1 | Hit-stop/flash/particles/recoil/rumble are substantial; boss parity is fixed at 60 Hz and live audio/haptics are unproved. |
| 13 | Mission Engineer | HOLD P1 | Save mapping and mission contracts pass; ordinary-input storage/reload/campaign evidence is browser-blocked. |
| 14 | NPC Engineer | HOLD P1 | TALLYMAN can select walk art, but post-purification behavior is still randomized generic pottering rather than authored recovery/help. |
| 15 | UI Engineer | HOLD P1 | Progressive reveal/debounce source exists; root language/direction and core canvas semantics remain absent and live touch/AT is unverified. |

## Bounded changes in this branch

1. Bumped `STORY_VERSION` to 4 and added an idempotent B4 migration. Legacy broken keys at columns 28–29, rows 11–12
   are copied to the current Aerie wall at columns 42–43 without deleting legacy keys or inventing partial progress.
2. Added `b4-wall-migration-contract`: complete and partial legacy saves, current authored coordinates, save-version
   activation, JSON disk round-trip and repeated migration.
3. Added a test-runner fallback for `talon-eye-contract`: use the locked package when present, otherwise an explicit
   system FFmpeg path. The same 120 decoded cells and pixel assertions still run; no assertion was weakened.
4. Rebuilt `index.html`, `forge.html`, `odyssey.html`, `forge-odyssey.html` and `www/`.
5. Regenerated **no** image, animation, audio or video asset. All December 10–13 approved media and fixes are carried
   once from intact history.

## Findings

| ID | Sev | Status | Player consequence / evidence | Acceptance |
|---|---|---|---|---|
| `B4-MIGRATION-1213` | P1 | **fixed source + contract here; live path blocked** | Old 32-wide B4 used wall 28–29; current Aerie uses 42–43. Version-4 migration preserves corresponding openings and reload. | Real old save crosses B3→B4→B5, death/respawn/pouch/reload without reseal. |
| `EYE-CURE-CONTRACT-1214` | P1 | **new conflict** | `infEyeUpdate` lets old wisps expire; `tests/infection-eyes.cjs` explicitly requires fade, while studio acceptance says immediate same-step clear. Both cannot be authoritative. | Owner/VFX decision: immediate clear or short authored extraction fade; align runtime and contract, then capture cure/reduced-motion. |
| `VOLT-AUTHORITY-1211` | P1 | open | `STORY_CANON.md` requires purchase; `js/opening.js` grants pack/heal and marks purchase complete. | One owner-approved rule across dialogue, shop, objectives, source, tests and migration. |
| `OBJECTIVE-RECALL-1211` | P1 | open | HUD uses `opGoalKey`; route/map use `progressGoal`; pause has no current what/why. | One localized resolver in HUD, pause and map, stable through reload/language. |
| `TALLYMAN-RECOVERY-1211` | P1 | open | Generic calm AI reverses randomly and moves at 26% speed. | Persisted kneel→rise→intentional walk/follow/help, approved at gameplay size. |
| `CAVE-MEANING-1211` | P1 | open | FS3/SW6/SW8 give encounter/traversal/rest/scrap, not a unique visible persistent consequence. | One distinct localized reload-persistent outcome each; do not duplicate F5's seal. |
| `GENERIC-BODY-CONTACT-1207` | P1 | open | Shared boss fallback applies AABB contact outside scattered exclusions. | Per-boss active-contact table; tell/turn/rest/recovery overlap safe. |
| `BOSS-RATE-PARITY-1211` | P1 | open | Boss harnesses call `update(1/60)`; no seeded NULLFANG/Alpha/TALONHOST 30/60/120 comparison. | Same states, contacts, openings and damage at 30/60/120 Hz. |
| `TALON-TURN-1211` | P1 | open | `Math.max(0.35, Math.abs(fv))` narrows the approved guardian. | Volume-preserving/authored turn in consecutive live frames with collider/optic review. |
| `MANHWA-CHRONOLOGY-1213` | P1 | open | Old parity audit keeps Sage-before-CHIME order; edition/parity files state WIP/no certified page. | Latest page→beat→room→trigger→state→skip/reload matrix. |
| `PURIFY-LANGUAGE-1213` | P1 | open | Replayable NULLFANG captions say free/liberate in EN/AR/TR/ZH/RU; canon requires purify. | Correct all five context-specific captions and add terminology contract. |
| `FILM-AUDIO-OWNERSHIP-1213` | P1 | open | NULLFANG movie has a clean AAC fade, but runtime mutes films while room score continues. | Choose film audio or room score, implement fade/crossfade, record ingress→tail→stage return. |
| `ACCESSIBILITY-1211` | P1 | open | `<html lang="en">` never changes; core canvases lack semantic role/name/state. | Root `lang`/`dir`, meaningful canvas/game controls semantics, keyboard/AT/RTL/high-contrast proof. |
| `EYE-AUTHORITY-GAPS-1214` | P1 | open | Runtime states `wolfRoll12`, `wolfSit6`, `agTallyHitHigh`, `agTallyHitLow` have no validated eye maps. | Decode each sheet, add one visible near-eye anchor per cell, pixel-test; do not guess. |
| `TALON-LEGACY-FILM-DIST-1213` | P2 | open | Old TALONHOST film is not player-routed but remains distributable in raw manifests/direct URL. | Archive/exclude or document intentional retention. |

## Story, caves and manhwa parity

Canonical first-kingdom spine on this review branch:

`wake → Ratchet letter/battery/repair → marble cave → forged purifier → GRAVEHORN → CHIME → TALLYMAN → NULLFANG → optional Alpha`

| Content | Runtime/source state | Verdict |
|---|---|---|
| Wake→Ratchet→repair→marble→forge | Ordered objectives, repair board and atomic forge reward exist | source/contracts only; continuous run blocked |
| GRAVEHORN→CHIME→TALLYMAN→NULLFANG | Canon/story sheet and static order agree | old parity audit stale; live sequence blocked |
| Optional Alpha | Offer and both forward den legs require post-NULLFANG lead | static pass; live traversal blocked |
| CV1–CV3 | GRAVEHORN + raw marble + first-sword causality | meaningful; live route blocked |
| A7 hollow | persistent terminal/survey errand | meaningful in source/contracts |
| F5 | persistent `humSeal2` | meaningful; preserve |
| FS3 | four-kind spider exam, scrap, pod | P1: no unique consequence |
| SW6 | piranha traversal lesson, scrap | P1: no unique consequence |
| SW8 | weir/pod/scrap before MIREJAW | P1: no unique consequence |
| Manhwa pages | `edition.json` says WIP; parity ledger certifies no full page | HOLD |
| NULLFANG replay captions | five locales use free/liberate | P1 terminology mismatch |

## Animation, graphics and VFX matrix

| Subject | Inspected evidence | Verdict |
|---|---|---|
| Hero | `hzd_8yaw.webp`, 1600×260, eight distinct painted yaw cells | fidelity benchmark; live motion blocked |
| Alpha | `prowl.webp`, 5792×231, sixteen-cell prowl; authored constant scale/ground alignment | strong boss identity; live contact blocked |
| Pack wolf | `wolf_stalk10.webp`, 2220×115, smaller red-seam silhouette | rank-and-file identity is distinct |
| TALONHOST | `th_run.webp`, 2992×335, eight authored cells; 120 eye anchors pixel-validate | strong art; turn squash remains P1 |
| Infection | ordinary red; Alpha/sage/miniboss/boss purple; 1.125–1.875 s life; caps 90/170/260/320; reduced motion suppresses smoke | source contract strong; live trail end/occlusion blocked |
| Purification | sword required; 1.6 s hold; white gather, slash/flash/freeze/shake, dark extraction, golden return | source-correct; live timing/audio/fade blocked |

Native-sheet review confirms art quality and identity, not gameplay-size animation quality. Because no renderer launched,
grounded feet, scale pumping, optical occlusion and finite trail endings were not approved in consecutive 960×540 frames.

## Implemented / tested / inspected / integrated / deployed

| State | Result |
|---|---|
| Implemented | B4 save migration + contract; FFmpeg test fallback; rebuilt deliverables |
| Tested | impacted contracts/build/pack pass; full audit completed; all 38 genuinely browser-free named contracts pass |
| Visually inspected | native hero/Alpha/pack/TALONHOST sheets; source scale/anchors. No live renderer approval. |
| Integrated | no |
| Deployed | no |

## Commands and outcomes

| Command | Outcome |
|---|---|
| `npm ci` | blocked: registry tarball requests returned HTTP 403; clean dependency install not certified |
| `npm run build` | pass; four HTML variants |
| `npm run app:pack` | pass; 2,037 assets + two pages, 304.5 MB |
| `node tests/b4-wall-migration-contract.cjs` | pass |
| Alpha order/payment/story-order contracts | pass |
| `node tests/talon-eye-contract.cjs` after fallback | pass; all 120 decoded cells |
| syntax checks + `git diff --check` | pass |
| full `tools/studio/audit.py` | 376 recorded checks: 50 pass / 326 fail; after the FFmpeg fallback, the remaining 325 failures are browser-launch blocked |
| `campaign-ch1` | attempted as continuous evidence; browser launch blocker; no gameplay performed |
| final explicit static subset | 44 recorded checks: 41 pass / 3 fail at missing `/opt/pw-browsers/chromium`; 38/38 genuinely browser-free named contracts pass |

Detailed local evidence is under `automated-complete` and `static-final`. Only summaries/results and key logs are
published; browser launch failure is repeated, not 331 distinct gameplay regressions. Remote publication evidence is
in `remote-readback.md`.

## Release/integration order

1. Integrate only this verified December 14 branch once; never integrate December 12 or separately replay December 10–13.
2. Rebuild and rerun the listed contracts, including B4 migration and TALONHOST pixel validation.
3. Resolve the owner decisions first: Volt Pack authority and eye-cure extraction/fade semantics.
4. Implement objective recall, TALLYMAN recovery, meaningful FS3/SW6/SW8 consequences and accessibility.
5. Replace generic body contact, add 30/60/120 boss parity, and fix TALONHOST's turn without regenerating art.
6. Correct manhwa chronology/terminology and decide film-audio ownership.
7. Restore a real Chromium payload, run staged tests, then run cleared-storage `campaign-ch1` separately.
8. Complete live 960×540 and physical touch/controller/audio/haptic/RTL/AT gates before reconsidering HOLD.

The branch is review-only. It was not merged or deployed.
