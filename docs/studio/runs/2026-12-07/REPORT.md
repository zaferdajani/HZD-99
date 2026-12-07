# CLAWBYTE senior studio review — 2026-12-07

## Executive decision

**HOLD — P1. Do not merge or deploy this branch as a release.**

The latest active integration builds and contains substantial approved work that must be preserved, including the new hero wake/climb-down strip, Ratchet turn/talk strip, existing hero variations, Alpha family, NULLFANG lair and turn families, Furnace Choir, Glaciere and Hoarfrost work. This review generated no replacement artwork.

The branch makes bounded source fixes to restore story order, transactional quest rewards, finite infection-eye ownership, boss cold-load closure, lossless captions, correct TALLYMAN locomotion, NULLFANG turn rendering/anchors, Alpha persistence, production QA isolation and fail-closed audit accounting. It also removes the one shipped manhwa panel that had no runtime or reader owner. All 55 checks that could execute passed. The complete audit records **373 results: 55 pass, 318 blocked, zero executed failures**.

Release certification is unavailable because this host has no working Chromium binary. The only uninterrupted real-input chapter-one harness, `campaign-ch1`, is blocked, as are target-size in-engine captures, phone touch, controller, audio-listening and haptic checks. Static contracts and asset inspection are not substitutes for an uninterrupted playthrough.

This branch has not been merged or deployed.

## Review identity

| Item | Value |
|---|---|
| Repository | `zaferdajani/HZD-99` |
| Review branch | `codex/studio-review-2026-12-07` |
| Latest `main`, integration and Odyssey base reviewed | `7f1ced588dfad350208338d9c1a1b6af2c3a0fec` |
| Previous review | `origin/codex/studio-review-2026-12-06` at `69fa50015b946699d96bad1ea53c8d101a8e4775` |
| Previous review integrated before this run | No; the active integration has 36 current-only commits and is not descended from the prior review |
| Audit server SHA-256 | `c8c8f9ef514a2660473acf4aa8283d6abb1267605eb4473a20126b739c3a4c77` |
| New artwork generated | None |

## Evidence boundary

| Evidence class | Result | Claim allowed |
|---|---:|---|
| Full audit records | **373** | Complete fail-closed inventory |
| Executed checks | **55 passed** | Source, VM, build and infrastructure claims only |
| Browser-backed checks | **318 blocked** | Neither gameplay pass nor gameplay failure |
| Executed failures | **0** | Every check that ran passed |
| Build/package | Pass; 2,020 assets; 302.1 MB package | Checkout builds and packages |
| Published site budget | Pass; 2,007 files; 326.2 MB under 360 MB | Current Pages artifact fits budget |
| Staged saves/positions | Mostly browser-blocked | Never an uninterrupted campaign substitute |
| Uninterrupted ordinary-input playthrough | **Blocked** (`campaign-ch1`) | No chapter-one certification |
| Direct artwork inspection | Hero wake, Ratchet turn/talk and NULLFANG turn sheets inspected as authored cells | Silhouette, baseline and sheet consistency only |
| In-engine target-size capture | Not run | No grounding, timing, camera, collision or VFX certification |
| Phone touch, listening and hardware haptics | Not run | No physical-device certification |

The machine-readable record and per-test logs are in `audit-final/`. The audit now detects both direct and transitive Playwright use and blocks it when the pinned browser is missing; browser tests can no longer masquerade as executable static checks.

## Comparison with the 2026-12-06 review

| Topic | 2026-12-07 verified delta |
|---|---|
| Active integration | 36 current-only commits landed, including hero climb-down/wake work, Ratchet turn/talk, seam/backdrop work, combat/camera harness work and audio-tail edits |
| Approved art | New hero and Ratchet sheets are coherent and preserved; no completed family was regenerated |
| Previous safeguards | Prior review was not integrated; valid safeguards were ported semantically without overwriting the newer art |
| Story route | Blade forge → CHIME → TALLYMAN → NULLFANG; optional Alpha only after NULLFANG |
| Runtime panels | Chime panel now precedes the Sage panel; unused p14 is removed from the shipped archive |
| Audit accounting | Dec 6: 368 records, 54 pass, 314 blocked. Dec 7: 373 records, 55 pass, 318 blocked, zero executed failures |
| Publisher audit | Dynamic PlayStation/Xbox D-pad assets are explicitly owned; published-site dependency check passes |

## Bounded fixes implemented

| Area | Change | Verification |
|---|---|---|
| Quest settlement | Atomic item/payment/reward persistence, rollback and idempotent forge/harness recovery | `quest-payment-contract` pass |
| Chapter-one order | Runtime, story docs and tests agree on forge → CHIME → TALLYMAN → NULLFANG | `script-route` pass |
| Alpha chronology | Offer requires NULLFANG; den requires lead or accepted quest; bow persistence restored | Alpha order/bow contracts pass |
| Pack/mount | Legacy pack migration, same-summon stamina ownership and ride-family preload | Pack/mount contracts pass |
| Infection VFX | Ordinary infected use red eyes, bosses/Alpha purple, finite shared world-space trails; cured agents stop emitting | Eye authority contracts pass |
| Legacy trail | Removed the separate body-centred red ribbon from generic enemies | Single-authority contract pass |
| NPC light | Removed NPC body-centred work-light halo/rim | `npc-light-contract` pass |
| TALLYMAN | Moving tame agent selects locomotion rather than sliding in a kneel/sleep pose | `tallyman-walk-contract` pass |
| NULLFANG turn | Removed whole-body front/back blend; added measured visible-frame eye anchors; back-facing occlusion stays silent | Eye and single-authority contracts pass |
| Captions | Lossless FIFO, head-only reveal/fade; NULLFANG intro holds while its roar line is pending | `caption-sequence-contract` pass |
| Boss preload | A4, C3, D3 and D7 deterministically own complete relevant boss/lair families | `boss-roomassets-contract` pass |
| Production QA | Landing Points appears only with `?qa=landing` | `landing-release-contract` pass |
| Final canon | Eye agents are purified; only the Unsung is destroyed | `final-arc-canon` pass |
| Panels/archive | Correct Chime-before-Sage order; obsolete unreferenced p14 removed | `archive-clean`, `panel-continuity` pass |
| Art ledger | Completed skill/juice families marked landed; partial piranha remains partial | `art-ledger-status` pass |
| Visual RNG | NULLFANG cover presentation uses its presentation RNG rather than `Math.random` | Source inspection |
| Audit integrity | Direct/transitive browser dependency detection; missing/broken browser and socket restrictions fail closed | 9 audit unit tests pass |
| Publisher ownership | Explicit controller D-pad asset mapping documents dynamically selected glyphs | `site-size` pass |

The deleted p14 panel was the only shipped clean comic image with no runtime/reader reference. It remains recoverable from Git history.

## Fifteen senior-role verdicts

| # | Senior responsibility | Verdict | Evidence-based conclusion |
|---:|---|---|---|
| 1 | Senior Cinematic Designer | **HOLD P1** | Caption order is repaired. A 41-row Draft 3 parity certificate and physical film/audio ending review are missing. |
| 2 | Senior Game Designer — Player Systems | **HOLD P1** | QA exposure is repaired. Volt Pack purchase-vs-gift authority and Wake's mandatory-art timeout remain contradictory/open. |
| 3 | Senior Mission Designer — Quest Craft | **Conditional source pass / HOLD** | Atomic rewards and Alpha chronology pass. Later caves need explicit discoveries/consequences and live proof. |
| 4 | Principal Encounter Designer | **HOLD P1** | Boss state vocabularies exist, but no full fight ran; encounter/presentation RNG separation remains incomplete. |
| 5 | Senior Boss Designer | **Conditional art pass / HOLD P1** | Preserve current boss families. Hoarfrost still lacks a true turn plus authored restored/purified transition. |
| 6 | Senior Mission Designer — Campaign | **HOLD P1** | First-kingdom route is consistent. Hoarfrost lacks a complete ask/objective/return wrapper; terminology still mixes free/purify. |
| 7 | Senior Mission Producer | **HOLD P1** | Provenance, build, budget and fail-closed accounting pass. Continuous campaign/device gates do not. |
| 8 | Senior Character Artist | **Conditional pass** | Hero wake, Ratchet talk/turn and NULLFANG sheets are coherent at cell size. Do not regenerate; author only proven gaps. |
| 9 | Senior Cinematic Director | **HOLD P1** | Panel order/FIFO are repaired. Per-page parity and uncut gate/lair/ritual presentation remain uncertified. |
| 10 | Senior VFX Artist | **Conditional source pass / HOLD P1** | Finite red/purple authority passes statically. Piranha ownership and spider multi-eye tagging remain incomplete. |
| 11 | Senior Technical Director — World Systems | **HOLD P1** | Boss-room closure and size budget pass. Destination-only collision risks tunnelling; late-room cold ownership needs live proof. |
| 12 | Senior Gameplay Engineer — Combat | **Conditional source pass / HOLD P1** | Hit-feel and purification contracts exist. Generic body contact, RNG domains and physical feedback remain open. |
| 13 | Senior Gameplay Engineer — Mission | **Conditional source pass / HOLD** | Transactions, migration and order pass. Reload/progression and ordinary-input traversal remain browser-blocked. |
| 14 | Senior Gameplay Engineer — NPC | **Conditional source pass / HOLD** | TALLYMAN locomotion and NPC lighting authority pass. Purify→rise→walk→reload needs an uncut capture; naming aliases persist. |
| 15 | Lead UI Engineer | **HOLD P1** | Captions and QA isolation pass. Canvas semantics/live regions, RTL and physical touch/gamepad validation remain open. |

## Owner story and chapter-one authority

1. A short wakes HZD-99 while the corrupted Song is active; the hero was protected because it was offline.
2. The seated UNPLUG interaction frees the hero; the hero climbs down, learns movement and exits forward.
3. Ratchet's letter and battery/wire board explain his self-disconnection and the protective marble.
4. The forward cave route teaches traversal and contains discoveries, GRAVEHORN and raw rounded marble.
5. Ratchet forges the glowing white purification sword.
6. HZD-99 silences CHIME, rescues TALLYMAN, then enters NULLFANG's lair.
7. The final ordinary hit cannot kill NULLFANG. A deliberate hold gathers white motes, charges the sword, extracts dark virus energy and restores the living golden sage.
8. Only after NULLFANG is purified does the optional Alpha wolf lead/den quest become available.

This sequence is statically protected. It was not completed in one ordinary-input run on this host.

### Meaningful-cave census

| Route | Current meaning | Open gap |
|---|---|---|
| `A5` | Mind Node/puzzle introduces deliberate interaction | Live first-time comprehension blocked |
| `CV1` | Optional power core and traversal discovery | Uncut route blocked |
| `CV1B` | Survey/cache/maps make exploration informational | Reward/readability not observed in engine |
| `CV2` | Deaf System log explains Song consequences | Manhwa/page mapping incomplete |
| `CV3` | GRAVEHORN, raw marble and forge return pay off the cave | Full cave→forge run blocked |
| `GA1T/GA1D` | TALLYMAN threshold, combat/purification and cell/map consequence | Rise/walk/reload capture blocked |
| `FS3/F5` | Scrap/bench and WIDOWLOOM/seal/path concepts exist | Room-local outcome and cold ownership remain thin |
| `SW6/SW7/SW8` | Piranha/current lesson, traversal exam and pod/rest beat | Meaning and bypass protection remain unverified |

Do not add decorative filler. Each cave should change knowledge, inventory, route, relationship or combat capability, persist that result and communicate it before the player leaves.

## Manhwa and cinematic parity

| Requirement | Finding | Status |
|---|---|---|
| Written authority | Draft 3 contains a cover plus 40 story pages | Present |
| Runtime sequence | 14 event sequences; forge→CHIME→TALLYMAN→NULLFANG | Corrected |
| Cover/page certificate | No 41-row page/hash→event→room/save→test→capture→approval ledger | **Missing P1** |
| Retired derivative | Obsolete p14 meeting art removed | Pass |
| Progressive text | Letter-by-letter reveal and lossless scene FIFO | Static pass |
| Film/music ending | Fade code exists, but natural-end/skip/error audio was not physically heard | **Open P1** |
| Lair transition | A4 and authored turn sheets exist | Uncut phone transition not proven |

Draft 3 pages 24–27 still conflict with the current TALLYMAN/NULLFANG order. Resolve the written authority or the implementation once; do not silently bend both.

## Graphics, animation, combat and VFX

| System | Source/art inspection | Release status |
|---|---|---|
| Hero wake/climb | 5,120×320, coherent 16-cell seated→crouch→stand progression; consistent silhouette/baseline | Live registration and timing blocked |
| Ratchet turn/talk | 5,440×300, coherent 16-cell turn plus gestures; planted baseline and stable model | Dialogue composition at gameplay scale blocked |
| Alpha | Wolf-specific quest/order, bow and pack mechanics; complete family preserved | Live hunt/fight/reward blocked |
| NULLFANG | 7,168×256 front/back 16-cell turns; crossfade removed; measured visible-eye anchors | Contact, timing and lair composition need engine capture |
| TALLYMAN | Moving tame agent selects authored locomotion/fallback | Uncut purification→walk→reload blocked |
| Furnace Choir | Existing completed family and cold ownership preserved | Live tells/windows/grounding blocked |
| Glaciere | Existing turn/snowstorm family and cold ownership preserved | Live perch/thunder/timing blocked |
| Hoarfrost | Existing 14-move family preserved | Missing true turn and restored/purified strip |
| Infection eyes | Ordinary red; bosses/Alpha purple; finite 1.5 s world-space trail; cure stops emission | Static pass; piranha/spider exceptions open |
| Hit feel | Flash, debris, hit-stop, shake, knockback and charged intensity exist | VM/source pass; live/audio/haptic intensity blocked |
| Boss contact | Dedicated attack windows exist, but generic overlap can still damage outside authored active windows | **Open P1** |
| Purification | Shared hold, white motes, charged sword, extraction and golden return exist | Boss-specific visual/audio transitions unverified |

Direct sheets were inspected, not composited gameplay. No claim is made about their apparent size, ground contact, camera framing or effect registration in the running engine.

## Findings register

| ID | Sev. | Status | Smallest safe acceptance |
|---|---:|---|---|
| `BROWSER-RUNTIME-1207` | P1 blocker | Open | Install working pinned Chromium and rerun the complete audit |
| `CONTINUOUS-CAMPAIGN-1207` | P1 blocker | Open | One uncut ordinary-input Wake→forge→CHIME→TALLYMAN→NULLFANG run |
| `TARGET-SIZE-CAPTURE-1207` | P1 blocker | Open | Capture hero, NPC, caves, Alpha and every boss at actual gameplay size |
| `PREV-SAFEGUARDS-1207` | P1 | Fixed here | Integrate these changes semantically, preserving newer work |
| `CH1-ROUTE-1207` | P1 | Fixed here | Preserve forge→CHIME→TALLYMAN→NULLFANG |
| `ALPHA-ORDER-1207` | P1 | Fixed here | Preserve offer/den gate after NULLFANG |
| `QUEST-ATOMIC-1207` | P1 | Fixed here | Keep transaction/recovery contracts green |
| `BOSS-PREFETCH-1207` | P1 | Fixed here | Preserve A4/C3/D3/D7 full-family ownership |
| `SCENE-CAPTION-FIFO-1207` | P1 | Fixed here | Never evict unread story text |
| `NF-TURN-GHOSTING-1207` | P1 art | Fixed here | Never whole-body crossfade front/back turn sheets |
| `NF-TURN-EYES-1207` | P1 VFX | Fixed here | Preserve visible anchors and silent occlusion |
| `TALLYMAN-SLIDE-1207` | P1 | Fixed here | Moving tame agent cannot render kneel/sleep pose |
| `LANDING-PROD-1207` | P1 | Fixed here | QA destination remains opt-in only |
| `AUDIT-FAIL-CLOSED-1207` | P1 | Fixed here | Browser-dependent checks must block, never falsely execute |
| `VOLT-AUTHORITY-1205` | P1 | Open | Choose purchase or gift once across canon/runtime/objectives/tests |
| `WAKE-ART-TIMEOUT-1205` | P1 | Open | Mandatory art cannot silently bypass after 40 seconds |
| `DRAFT3-PARITY-1207` | P1 | Open | Complete 41-row cover/page certificate and resolve pages 24–27 |
| `FILM-AUDIO-LIFECYCLE-1207` | P1 | Open | Natural-end, skip and error picture/audio fade with physical listen |
| `WORLD-COLLISION-SWEEP-1205` | P1 | Open | Swept AABB/bounded substeps without breaking one-way/step terrain |
| `ENCOUNTER-RNG-1205` | P1 | Open | Separate gameplay RNG from presentation RNG; match 30/60/120 traces |
| `GENERIC-BODY-CONTACT-1207` | P1 | Open | Damage only during authored active windows |
| `PIRANHA-EYE-1205` | P1 | Open | Stable shared per-cell eye ownership and finite cleanup |
| `SPIDER-MULTI-EYE-1205` | P1 | Open | Stable per-eye tags/max; no trails joining separate eyes |
| `HOARFROST-TURN-PURE-1205` | P1 art | Open | Author only true turn and restored transition; no wholesale regeneration |
| `HOARFROST-MISSION-1205` | P1 | Open | Ask, objective/pointer, return consequence and post-purification state |
| `LATE-CAVE-MEANING-1205` | P1 | Open | FS3/F5/SW6/SW8 each gains a persistent discovery/reward/consequence |
| `CANVAS-A11Y-1205` | P1 | Open | Semantic DOM/focus/live regions for story, objectives and choices |
| `PHYSICAL-AUDIO-HAPTICS-1207` | P1 gate | Open | Listen and verify controller/mobile feedback on target devices |
| `TALLYMAN-NAMING-1207` | P2 | Open | Use TALLYMAN consistently instead of first/Meadow Sage aliases |
| `PURIFY-TERMINOLOGY-1207` | P2 | Open | Use purify/restore consistently, not kill/free ambiguity |
| `LANDING-FERRY-RTL-1207` | P2 | Open | Mirror layout, navigation, reading order and focus |

## Commands and outcomes

```text
npm ci
npm run app:pack
python3 -m unittest tools.studio.test_audit
node tests/archive-clean.cjs
node tests/site-size.cjs
node tests/desktop-protocol.cjs
python3 tools/studio/audit.py --profile full --output docs/studio/runs/2026-12-07/audit-final
```

- Audit units: 9/9 pass.
- Build: four HTML targets pass (4.99 MB, 3.76 MB, 5.01 MB, 3.78 MB).
- Package: 2,020 assets, 293.3 MB plus 8.8 MB pages = 302.1 MB.
- Published site: 2,007 files, 326.2 MB under the 360 MB budget.
- Full audit: 373 records; 55 pass; 318 blocked; zero executed failures.
- `campaign-ch1`: blocked; no uninterrupted chapter-one evidence exists.

## Delivery boundary

| State | Result |
|---|---|
| Implemented | Bounded source fixes listed above |
| Tested | Static/VM/build/package checks listed above |
| Visually inspected | Source sheets at authored cell size, not live gameplay |
| Integrated | Into `codex/studio-review-2026-12-07` only |
| Merged to production | **No** |
| Deployed | **No** |
| New assets generated | **None** |

Integrate this branch semantically onto the then-current active branch. Preserve newer valid work and all source masters/provenance. Rebuild generated HTML and room manifests. Do not regenerate completed assets. A working browser, one uninterrupted ordinary-input campaign, target-size engine captures, physical audio listening and device haptics remain mandatory before any release claim.
