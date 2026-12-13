# CLAWBYTE senior studio review — 2026-12-13

## Decision

**HOLD — P1.** Production remains safe at `65d38310d53dab0c387f5a7648b7454fd722008e`, but Chapter One and the boss
presentation are not release-certified. The repaired review branch contains valuable fixes and builds, yet live browser,
continuous campaign, physical-device, accessibility, audio and haptic evidence is still unavailable.

The most important result today is an integration-safety correction: the published Dec 12 review branch is corrupt.
Its large source/build files contain literal tool truncation text. **Never merge or cherry-pick
`codex/studio-review-2026-12-12`.** Production `main` was not affected. This Dec 13 branch reconstructs the intended
tree from intact history, adds a local artifact-integrity contract, and makes remote byte/hash readback a mandatory
delivery gate.

## Pin and delivery state

| Item | Value |
|---|---|
| Production/integration base | `65d38310d53dab0c387f5a7648b7454fd722008e` (`main`, `origin/main`, `origin/odyssey`, Claude migration alias) |
| Last intact prior review | `origin/codex/studio-review-2026-12-11` at `700f2ee048290db38446103c7c79fca7f20bb6a7` |
| Unsafe branch | `origin/codex/studio-review-2026-12-12` at `09a26ddc38b2b476fc804eae018fc2c611932718` — **blacklist** |
| Review branch | `codex/studio-review-2026-12-13` |
| Verified remote content commit | `c79aeda1cb016ce20ed122e099a67a6b4ccebd4e` |
| Upstream delta since Dec 12 | none; all production/integration aliases remain at the same base |
| Build/pack | pass; four complete HTML variants; `www/` 304.5 MB |
| Full inventory | 375 checks: 50 pass; 325 fail at browser launch because the Chromium payload is absent |
| Post-fix non-browser subset | 40/40 pass; 3 incorrectly tagged browser-dependent hero tests fail at the same launch blocker |
| Integrated/deployed | no / no |

## Publication corruption evidence

| Path | Intact/main or Dec 11 bytes | Unsafe Dec 12 remote bytes | Observation |
|---|---:|---:|---|
| `js/game.js` | 1,178,922 (Dec 11) | 800,115 | starts with `Warning: truncated output`; fails `node --check` |
| `index.html` | 5,298,161 (main) | 800,117 | literal truncation text replaces the beginning/tail |
| `forge.html` | 5,317,886 (main) | 800,117 | corrupt |
| `odyssey.html` | 4,012,926 (main) | 800,117 | corrupt |
| `forge-odyssey.html` | 4,032,571 (main) | 800,117 | corrupt |

The Dec 12 report and prompt are readable, but their instruction to integrate Dec 12 is superseded by this report.
Raster, video and audio assets were not changed by that damaged publication; approved media bytes remain intact and
were not regenerated.

## Evidence boundary

- **Verified locally:** dependency install, build, pack, syntax, 40 pure non-browser checks, artifact-size/tail contract,
  story authority, physical Alpha-route gate, atomic payments, Alpha bow persistence, TALONHOST anchors/reader delay,
  source diff and native asset inspection.
- **Staged browser:** attempted, but every browser harness fails before page creation. `/usr/bin/chromium` ultimately
  executes missing `/usr/lib/chromium/chromium`; `/opt/pw-browsers/chromium` is absent.
- **Uninterrupted real-input campaign:** attempted separately through `campaign-ch1`, the only qualifying harness, but
  it also stops at browser launch. Staged save/position injection is not counted as a playthrough.
- **Gameplay-size graphics:** native hero/Alpha/pack/TALONHOST sheets and a 960×540 static scale proxy were inspected.
  This is not a live renderer, consecutive-frame, camera or collision approval.
- **Physical evidence:** no phone, controller, speakers/headphones, vibration motor, screen reader, keyboard-only AT,
  RTL root-language or high-contrast pass.

## Fifteen senior role verdicts

| # | Senior responsibility | Verdict | Evidence / reason |
|---|---|---|---|
| 1 | Cinematic Designer | HOLD P1 | Shared sword ritual is source-correct; live fade/skip/audio/stage return is unproved and films are permanently muted. |
| 2 | Player Systems | HOLD P1 | Tutorial contracts pass; Volt Pack authority and objective recall conflict remain. |
| 3 | Quest Craft | HOLD P1 | Alpha's physical route is fixed here; FS3/SW6/SW8 still lack unique persistent outcomes. |
| 4 | Encounter Designer | HOLD P1 | Boss identities exist; generic whole-body contact can damage outside authored attack boxes. |
| 5 | Boss Designer | HOLD P1 | NULLFANG/Alpha/TALONHOST are distinct; TALONHOST turn collapses to 35% width. |
| 6 | Campaign Mission Director | HOLD P1 | Canon order is static-verified on review branch; production and continuous campaign remain unverified. |
| 7 | Mission Producer | HOLD P1 | Dec 12 publication is unsafe; Dec 13 must pass remote readback before integration. |
| 8 | Character Artist | HOLD P1 | Approved art is detailed and pose-rich; target-size live motion/grounding is unapproved. |
| 9 | Cinematic Director | HOLD P1 | Manhwa is WIP/non-certified and its parity audit preserves superseded chronology/terminology. |
| 10 | VFX Artist | HOLD P1 | Finite red/purple trail authority passes source checks; live motion and generic cure cleanup remain open. |
| 11 | World Technical Director | HOLD P1 | World topology exists; cave persistence and B4 legacy wall migration have concrete gaps. |
| 12 | Combat Engineer | HOLD P1 | Hit-feel stack is substantial; 30/60/120 boss parity, live audio and haptics are unproved. |
| 13 | Mission Engineer | HOLD P1 | Alpha offer and physical gate now agree; browser storage/reload/campaign proof is blocked. |
| 14 | NPC Engineer | HOLD P1 | TALLYMAN selects walk art while moving but still uses random generic calm pottering. |
| 15 | UI Engineer | HOLD P1 | Progressive text/input contracts pass; core canvas, root `lang`/`dir`, AT and high contrast remain open. |

## Bounded fixes in this branch

1. Reconstructed the complete `js/game.js` and all four generated HTML variants from intact history; removed the
   literal truncation damage.
2. Preserved the Dec 10/11 verified work exactly once: post-NULLFANG Alpha offer, atomic quest payments/migrations,
   Alpha bow persistence, QA-only Landing Points, TALONHOST purple optics/finite trails, 120-cell anchors and delayed
   reader contract.
3. Preserved the intended Dec 12 authority fixes: canonical first-kingdom order, owner/canon precedence,
   kingdom-specific grotto causality, complete eye-trail handoff and removal of the obsolete TALONHOST movie from
   player routing/gallery.
4. Fixed the newly proven Alpha bypass. Forward `A2 → A10R → A10` now requires Ratchet's post-NULLFANG `alphaLead`
   (or a completed Alpha save), while retreat and revisit remain possible. Early attempts show a localized reason.
5. Strengthened `alpha-order-contract` to inspect the physical forward route rather than accidentally matching an
   unrelated dialogue condition.
6. Added `review-artifact-integrity-contract`: full source/build byte floors, late-tail sentinels and required remote
   readback policy.
7. Strengthened the delivery pipeline: after push, compare remote HEAD, blob OIDs, byte counts and SHA-256 for every
   changed source/build/report/prompt/test; any mismatch or truncation marker blocks integration.
8. Rebuilt all four HTML variants and the native web package. No art, animation, video or audio asset was regenerated.

## Findings

| ID | Sev | Status | Evidence / consequence | Required acceptance |
|---|---|---|---|---|
| `REVIEW-PUBLISH-INTEGRITY-1213` | P0 integration | **fixed locally; remote gate required** | Dec 12 branch contains warning text and five truncated large files. | Dec 13 remote HEAD/tree/blob/size/SHA readback matches local; Dec 12 blacklisted. |
| `ALPHA-PHYSICAL-ORDER-1213` | P1 | **fixed here** | Quest offer waited for NULLFANG, but A2/A10R doors accepted sword-only entry and could permanently resolve Alpha early. | Both forward gates require `alphaLead`; retreat/revisit safe; contract green. |
| `VOLT-AUTHORITY-1211` | P1 | open | Canon/shop say buy Volt Pack; `js/opening.js` gifts it and makes the purchase path unreachable. | One owner-approved model across dialogue, objectives, source, tests and migration. |
| `OBJECTIVE-RECALL-1211` | P1 | open | HUD, map and pause use different/no objective resolvers; pause/map cannot reopen one localized what/why. | One shared resolver in HUD, pause and map with language/reload tests. |
| `TALLYMAN-RECOVERY-1211` | P1 | open | Purified TALLYMAN uses randomized generic calm AI, not authored recovery. | Persisted kneel→rise→intentional walk/follow/help sequence at gameplay size. |
| `GENERIC-BODY-CONTACT-1207` | P1 | open | Shared fallback damages through whole boss AABB outside scattered exclusions. | Per-boss active-contact tables; tell/turn/rest/recovery overlap is safe. |
| `BOSS-RATE-PARITY-1211` | P1 | open | Boss tests use isolated fixed rates; only ordinary flier compares 30/60/120. | Seeded NULLFANG/Alpha/TALONHOST state/contact/damage parity at 30/60/120. |
| `TALON-TURN-1211` | P1 | open | `js/talon.js` narrows the entire guardian to 35% width. | Authored or volume-preserving turn approved in consecutive live 960×540 frames. |
| `MANHWA-CHRONOLOGY-1213` | P1 | open | `COMIC_PARITY_AUDIT.md` still certifies Sage-before-CHIME chronology; edition calls itself WIP. | Page→beat→room→trigger→state→skip/reload manifest matching latest canon. |
| `PURIFY-LANGUAGE-1213` | P1 | open | Replayable NULLFANG comic says “free/frees” in five locales although canon requires “purify.” | Correct context-specific captions in all five locales and add terminology contract. |
| `FILM-AUDIO-OWNERSHIP-1213` | P1 | open | The NULLFANG movie contains a clean AAC fade, but runtime creates all films muted while room score continues. | Choose authored-film audio or room-score ownership; record audible ingress, tail and stage return. |
| `CAVE-MEANING-1211` | P1 | open | FS3, SW6 and SW8 provide combat/rest/scrap but no unique reload-persistent consequence. | One distinct visible/localized persistent outcome each; do not duplicate F5 seal. |
| `B4-MIGRATION-1213` | P1 | open | Legacy B4 broken-wall keys at columns 28–29 are not mapped to new wall columns 42–43, so old walls can reappear. | Idempotent key migration plus legacy save/crossing/death/reload fixtures. |
| `ACCESSIBILITY-1211` | P1 | open | Core canvas is AT-opaque and document stays English/LTR after language changes. | Semantic canvas/state, root language/direction, keyboard/AT/RTL/high-contrast proof. |
| `EYE-CURE-CLEANUP-1213` | P1 | open | Generic tame/cure stops new emission but lets existing wisps age out; boss ritual/room teardown clear immediately. | Same-fixed-step owner clear for every cure path; expiry/reduced-motion tests. |
| `TALON-LEGACY-FILM-DIST-1213` | P2 | open | Obsolete film is not player-routed but still ships in raw video manifests/direct URL. | Archive/exclude it or explicitly document intentional distribution retention. |

## Story and gameplay causality

The intended Chapter One spine is now consistently stated on the review branch:

`wake → Ratchet letter/battery/repair → cave marble → forged purification sword → GRAVEHORN → CHIME → TALLYMAN → NULLFANG → optional Alpha`

Static evidence confirms the letter, ordered repair board, marble fetch, atomic forge reward, sword gate, canonical order,
post-NULLFANG Alpha offer and new physical den gate. It does **not** prove the uninterrupted player experience because
the browser cannot launch. Production still lacks all unintegrated review work.

## Cave census

| Cave / room | Current outcome | Verdict |
|---|---|---|
| CV1–CV3 Marble Cave | GRAVEHORN, raw marble and first-sword causality | meaningful; live route blocked |
| A7 survey hollow | persistent terminal read and once-only survey errand | meaningful in source/VM |
| A10 Wolf den | optional post-NULLFANG Alpha, Pack reward, friendly wolves | physical order fixed here; live route blocked |
| F5 spider cave | persistent `humSeal2` | meaningful; do not duplicate |
| FS3 | four-kind encounter exam, scrap, pre-boss pod | open: no unique persistent consequence |
| SW6 | piranha traversal lesson and scrap | open: no unique persistent consequence |
| SW8 | rest/pod before MIREJAW and scrap | open: no unique persistent consequence |

## Graphics, animation and VFX review

| Subject | Evidence | Verdict |
|---|---|---|
| Hero | `hzd_8yaw.webp` 1600×260; 8/8 unique painted yaw cells | readable, studio-quality source; live motion blocked |
| Alpha | 10 combat strips, 112/112 unique cells, plus 3 mount strips | strong boss-scale wolf identity; live collision/timing blocked |
| Pack wolves | 19 strips, 128 unique decoded cells | distinct smaller red-seam rank-and-file identity |
| TALONHOST | 14 strips, 120 unique cells; 120 pixel-validated eye anchors | strong guardian silhouette; 35% turn collapse remains P1 |
| Infection eyes | ordinary red; Alpha/sage/miniboss/boss purple; 1.125–1.875 s life; caps 90/170/260/320 | finite source contract passes; live trails/occlusion/cleanup blocked |
| Purification | required forged sword, 1.6 s hold, white motes, slash/flash, black-red extraction, gold return | source-correct; live input/fade/audio continuity blocked |

Missing eye maps remain `wolfRoll12`, `wolfSit6`, `agTallyHitHigh`, `agTallyHitLow`; the TALLYMAN gather fallback is a
review lead, not an approved coordinate. Do not guess or regenerate art without decoded-pixel proof.

## Commands and results

| Command | Result |
|---|---|
| `npm ci` | pass; 161 packages |
| `npm run build` | pass; four complete HTML variants |
| `npm run app:pack` | pass; `www/` 304.5 MB |
| `node --check js/game.js && node --check js/i18n.js` | pass |
| `python -m unittest tools.studio.test_audit` | 4/4 pass |
| full `tools/studio/audit.py` inventory | 375 checks: 50 pass; 325 browser-launch failures |
| final pure non-browser subset | 40/40 pass |
| three misclassified hero-art harnesses | fail at Chromium launch; not counted as non-browser passes |
| `campaign-ch1` | attempted separately; fails before page creation; no continuous playthrough claim |
| `git diff --check` | pass |

Full local evidence was collected under `automated-complete` and `static-final`. The remote branch publishes both
summaries/results plus the build, pack, continuous-campaign blocker and the key integrity/order logs. The exhaustive
per-path publication proof is `remote-readback.md`.

## Remote publication readback

Fresh `git fetch` verification of the content tree published from latest `main` uses commit
`c79aeda1cb016ce20ed122e099a67a6b4ccebd4e`. All 28 published paths matched their local blob OID, byte count and
SHA-256. No first-byte warning/truncation marker was present; full-file OID equality also proves the late tails match.

| Critical path | Remote bytes | Git blob | SHA-256 |
|---|---:|---|---|
| `js/game.js` | 1,179,550 | `d3d0ca657acb942fb64660fbddf6efca1240fd7d` | `2831a814cc6a680fe5d79ad22c696b1c3938f21c38f3f0fe24b1d04806e6dae9` |
| `index.html` | 5,303,870 | `7fe80f18d4e6c16dc8caf7a0f69fc12c02ef9931` | `457e94f50cadc977bb6c81fbea8b5c9584eb149e109182140d7245fce445c758` |
| `forge.html` | 5,323,595 | `e6f68791a93212061daddf9e2c2b2b9e011afba1` | `65072d41583771d8c09242979adc1a2802ab93bd080c95b29d7d989890125ca4` |
| `odyssey.html` | 4,018,635 | `440c9956ba3277a3a0aedf0604589385bd6ea8b8` | `0f1785fbd97e36c89872e85ee3626ffdc6fc42d28ec908bd722f7daf1d6f90f5` |
| `forge-odyssey.html` | 4,038,280 | `301fd69644f946d01222ca460505c9b7d0b2ce9b` | `3d2a33b0f85ff5232689c695164561ec2a6d008a5ba75c0a98fb626eb3528794` |

The report/readback update is a small documentation-only child of that verified content commit; it is verified again
after the branch ref moves. See `remote-readback.md` for every source, build, report, prompt, test and selected evidence
path.

## Claude integration order

1. Fetch and verify `codex/studio-review-2026-12-13`. Refuse Dec 12 and do not separately cherry-pick Dec 10/11.
2. Confirm remote HEAD plus the exact sizes/SHA-256 in the readback section before integrating.
3. Merge Dec 13 once into an integration branch; do not merge/deploy production.
4. Rebuild and rerun artifact integrity, studio authority, Alpha order, payment, bow, TALONHOST eye/reader and story-order contracts.
5. Resolve Volt Pack authority with owner approval; then objective recall, TALLYMAN recovery, cave outcomes and B4 migration.
6. Replace generic boss body contact; add 30/60/120 parity; fix TALONHOST turn without regenerating approved art.
7. Correct manhwa chronology/terminology and decide film-audio ownership.
8. Run the full browser audit with real Chromium, then run the cleared-storage ordinary-input campaign separately.
9. Complete live 960×540, physical phone/controller/audio/haptic, reduced-motion, RTL and AT gates before reconsidering HOLD.
