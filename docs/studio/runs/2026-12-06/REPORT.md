# CLAWBYTE senior studio review — 2026-12-06

## Executive decision

**HOLD — P1. Do not merge or deploy this branch as a release.**

The current integration contains important completed work and must be preserved: the A4 NULLFANG lair, front/back turn sheets, character shadow and phone tier; the Furnace, Glaciere and Hoarfrost motion families; controller glyphs; and the existing hero/boss assets. This review generated no replacement artwork.

The branch restores the unintegrated December 5 safeguards on top of the current integration, then makes bounded fixes for NULLFANG turn ghosting and eye anchors, first-frame boss ownership, caption loss, production QA exposure, Alpha chronology, and TALLYMAN's post-purification sliding. Everything that executed passed. Release certification is nevertheless unavailable because the host has no working Chromium binary: the full fail-closed audit records **368 checks: 54 pass, 314 blocked, zero executed failures**. The only uninterrupted ordinary-input chapter-one harness, `campaign-ch1`, is blocked. Static contracts, staged saves and source inspection are not an end-to-end playthrough.

This branch has not been merged or deployed.

## Review identity

| Item | Value |
|---|---|
| Repository | `zaferdajani/HZD-99` |
| Review branch | `codex/studio-review-2026-12-06` |
| Latest `main` and integration base reviewed | `cc2c06384e5d552139dfbd9660d3126000ccaa17` |
| Base tree | `e06aa9afec5e8ced62e5a4607ab343bfbb6859b5` |
| Previous review | `origin/codex/studio-review-2026-12-05` at `f2d05af434f3f2d111d16602319b847a8a3eeec1` |
| Previous review integrated before this run | No; its safeguards were not ancestors of the active integration |
| Final clean source commit audited | `a026013fba0685cd4cc7ac86c626cd074ae1eef5` |
| Final clean source tree audited | `a4bb52e00831f8284112e48764fe811bed50134b` |
| Audit server SHA-256 | `d89807c8b7871d82a7f17267518bacf0c2a5340cf30e317debe1678b57741b01` |

The final audit's only dirty-at-start path was its own new output directory, `docs/studio/runs/2026-12-06/`; the source commit was clean. Generated HTML was rebuilt from source.

## Evidence boundary

| Evidence class | Result | Claim allowed |
|---|---:|---|
| Full audit records | **368** | Complete fail-closed inventory |
| Executed checks | **54 passed** | Source, VM and infrastructure claims only |
| Browser-backed checks | **314 blocked** | Neither gameplay pass nor gameplay failure |
| Executed failures | **0** | Every check that ran passed |
| Build/package | Pass; 2,017 assets; 313.5 MB package | Checkout builds and packages |
| Published site budget | Pass; 2,005 files; 342.4 MB under 360 MB | Current Pages artifact fits budget |
| Staged save/position tests | Browser-blocked except static contracts | Never an uninterrupted campaign substitute |
| Uninterrupted ordinary-input playthrough | **Blocked** (`campaign-ch1`) | No chapter-one certification |
| Direct artwork inspection | NULLFANG 16-cell front/back turns and A4 lair inspected at gameplay-scale contact size | Silhouette/consistency only, not engine composition |
| In-engine target-size capture | Not run | No grounding, timing, camera or collision certification |
| Phone touch, listening, hardware haptics | Not run | No physical device certification |

Automated records and individual logs are in `automated/`. NULLFANG sheets were inspected directly at their authored 7,168×256 resolution and as 448×256 cells; the A4 lair was inspected as a complete background. Those inspections are not gameplay screenshots.

## Change from the December 5 review

| Topic | December 6 verified delta |
|---|---|
| Active integration | A4 lair, true NULLFANG front/back turn sheets, revised shadow and phone-tier work arrived after the previous review |
| Previous safeguards | December 5 branch still was not integrated; its valid source safeguards were ported semantically here |
| NULLFANG turn | Removed whole-body front/back crossfade that doubled legs, tails and haunches; preserved the new sheets |
| NULLFANG eye tracking | Added per-frame purple-eye anchors for visible front-turn frames; back-turn occlusion remains silent |
| A4 cold start | NULLFANG turn/motion/lair families now have deterministic room ownership |
| Captions | Replaced three-entry unread eviction with lossless FIFO; intro waits for spoken line completion before advancing |
| Landing Points | QA destination is hidden in production; explicit `?qa=landing` enables it |
| TALLYMAN | Tamed movement now uses authored locomotion/fallback rather than the kneel/sleep pose sliding across the floor |
| Audit accounting | Dec 5: 362 records, 51 pass, 311 blocked. Dec 6: 368 records, 54 pass, 314 blocked, zero executed failures |

## Bounded fixes implemented

| Area | Change | Verification |
|---|---|---|
| Previous review safeguards | Restored quest, pack, infection, canon, story-order, preload and audit changes without overwriting newer lair work | Focused contracts and build pass |
| Quest settlement | Atomic reward/item/unique-reward persistence with idempotent forge/harness recovery | `quest-payment-contract` pass |
| Alpha order | Offer only after NULLFANG; physical den gate also refuses early entry | `alpha-order-contract` pass |
| Pack/mount | Legacy migration, rider ownership and no same-summon stamina refill | Pack/mount contracts pass |
| Infection VFX | Ordinary infected red, bosses/Alpha purple, finite shared eye trails; cured characters stop emitting | Eye authority contracts pass |
| Legacy trail | Removed independent body-centre enemy ribbon | Single-authority contract pass |
| NPC lighting | Removed NPC body-centred disc/halo/rim | `npc-light-contract` pass |
| Final canon | Eye agents are purified; only the Unsung is destroyed | `final-arc-canon` pass |
| Chapter-one route | Forge → CHIME → TALLYMAN → NULLFANG in runtime authority, docs and tests | `script-route` pass |
| Boss cold preload | A4, C3, D3 and D7 close over authored boss/lair families with measured bytes | `boss-roomassets-contract` pass |
| Audio endings | Glaciere storm tell and Hoarfrost land decay naturally in OGG/AAC | `tails`: 367 one-shots pass; 9 loops excluded |
| Scene captions | Lossless FIFO; only the head reveals/fades; NULLFANG intro holds at the roar line | `caption-sequence-contract` pass |
| Production QA | Landing Points disabled by default | `landing-release-contract` pass |
| Glyph audit | PlayStation/Xbox d-pad family 12–15 accepted by static dependency audit | `site-size` pass |
| NULLFANG turn | No whole-body blend; frame-specific visible-eye metadata | Static inspection and eye contract pass |
| TALLYMAN locomotion | Moving tamed agent selects walk/fallback; kneel is stationary only | `tallyman-walk-contract` pass |
| Review authority | Mission director role updated to the actual first-kingdom route and Alpha timing | Source inspection |

## Fifteen senior-role verdicts

| # | Senior responsibility | Verdict | Evidence-based conclusion |
|---:|---|---|---|
| 1 | Senior Cinematic Designer | **HOLD P1** | Caption loss and NULLFANG line timing are repaired here. Draft 3 lacks a 41-row cover/page parity certificate; film audio lifecycle and final fades need a physical listen. |
| 2 | Senior Game Designer — Player Systems | **HOLD P1** | Production Landing Points is repaired. Volt Pack purchase-vs-gift authority, Wake's 40-second mandatory-art timeout and continuous controller/touch feel remain open. |
| 3 | Senior Mission Designer — Quest Craft | **Conditional source pass / HOLD** | Atomic rewards and Alpha chronology pass. Early cave outcomes are meaningful; later cave rooms still need explicit discoveries/rewards and cold-load evidence. |
| 4 | Principal Encounter Designer | **HOLD P1** | Boss state vocabularies are broad, but gameplay and presentation still share randomness; no full fight ran. |
| 5 | Senior Boss Designer | **Conditional art pass / HOLD P1** | Preserve the new NULLFANG turns and current Furnace/Glaciere/Hoarfrost sets. Hoarfrost alone still needs true turn and purified/restored states. |
| 6 | Senior Mission Designer — Campaign | **HOLD P1** | Route order is consistent and the Alpha den is physically gated. Hoarfrost lacks a complete ask/objective/return mission wrapper; terminology still mixes “free” and “purify.” |
| 7 | Senior Mission Producer | **HOLD P1** | Provenance, build, budget and fail-closed accounting pass. Continuous campaign, phone, audio, haptic and target-size engine gates do not. |
| 8 | Senior Character Artist | **Conditional pass** | NULLFANG turns are on-model at cell size and the crossfade artifact is removed. Do not regenerate accepted families; produce only proven missing states. |
| 9 | Senior Cinematic Director | **HOLD P1** | FIFO/story-line timing is fixed. Per-page manhwa parity, film end behavior and uncut A3→tunnel/lair presentation remain uncertified. |
| 10 | Senior VFX Artist | **Conditional source pass / HOLD P1** | Finite red/purple authority and NULLFANG turn anchors pass statically. Piranha shared ownership and spider multi-eye tagging remain incomplete. |
| 11 | Senior Technical Director — World Systems | **HOLD P1** | A4/C3/D3/D7 closure and size budget pass. Destination-sampled collision can tunnel; drowned-route bypass and cold first frames need live proof. |
| 12 | Senior Gameplay Engineer — Combat | **Conditional source pass / HOLD P1** | Hit flash/debris/hit-stop/shake/knockback contracts and audio tails pass. Generic body contact, RNG domains and physical feedback remain open. |
| 13 | Senior Gameplay Engineer — Mission | **Conditional source pass / HOLD** | Atomic persistence, migration and Alpha order pass. Reload/progression and ordinary-input traversal are browser-blocked. |
| 14 | Senior Gameplay Engineer — NPC | **Conditional source pass / HOLD verification** | TALLYMAN movement selection is repaired and halo authority passes; purification→rise→walk→reload still needs an uncut capture. Naming aliases remain inconsistent. |
| 15 | Lead UI Engineer | **HOLD P1** | QA exposure and captions are repaired. Canvas semantics/focus, Landing/Ferry RTL and physical touch/gamepad validation remain open. |

## Owner story and chapter-one walkthrough authority

1. A short wakes HZD-99 while the corrupted Song is active; being offline protected the hero.
2. One seated UNPLUG interaction frees the hero, who self-dismounts, learns movement and exits right.
3. Ratchet's letter and battery/wire board explain his self-disconnection; repair establishes the protective marble.
4. The forward cave route teaches traversal and contains real discoveries, GRAVEHORN and raw rounded marble.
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
| `GA1T/GA1D` | TALLYMAN threshold, combat/purification, cell/map consequence | Rise/walk/reload capture blocked |
| `FS3/F5` | Escalation, scrap/bench and WIDOWLOOM/seal/path concepts exist | Room-local outcome and cold ownership remain thin |
| `SW6/SW7/SW8` | Piranha/current lesson, traversal exam and pod/rest beat | Meaning and bypass protection remain unverified |

## Manhwa and cinematic parity

| Requirement | Finding | Status |
|---|---|---|
| Written authority | Draft 3 contains a cover plus 40 story pages | Present |
| Runtime sequence authority | 14 event sequences; forge→CHIME→TALLYMAN→NULLFANG | Corrected |
| Cover/page certificate | No 41-row page/hash→event→room/save→test→capture→approval ledger | **Missing P1** |
| Retired derivative | Obsolete p14 meeting art remains removed | Pass |
| Progressive text | Letter-by-letter reveal and lossless scene FIFO | Static pass |
| Film/music ending | Fade code exists, but natural-end/skip/error audio was not physically heard | **Open P1** |
| Lair transition | New A4 art and turn sheets exist | Uncut phone transition not proven |

## Animation, combat and VFX matrix

| System | Source/art status | Release status |
|---|---|---|
| Hero | Existing authored variations preserved | Full ordinary-input traversal blocked |
| Alpha | Wolf-specific quest/order, bow and pack mechanics protected | Live hunt/fight/reward blocked |
| NULLFANG | New A4 lair and 16-cell front/back turns preserved; crossfade removed; visible eye anchors added | Timing, registration, contact and lair composition need engine capture |
| TALLYMAN | Moving tamed agent selects authored walk/fallback | Uncut purification→walk→reload blocked |
| Furnace Choir | Completed authored family and cold ownership preserved | Live tell/window/grounding blocked |
| Glaciere | Completed turn/snowstorm family and cold ownership preserved | Live perch/thunder/timing blocked |
| Hoarfrost | Existing 14-move family preserved | Missing true turn and purified/restored state |
| Infection eyes | Ordinary red; bosses/Alpha purple; finite 1.5 s world-space trail; cure stops emission | Static authority passes; piranha/spider exceptions open |
| Hit feel | White flash, material debris, hit-stop, shake, knockback and charged intensity exist | VM contract passes; live/audio/haptic intensity blocked |
| Boss contact | Dedicated windows exist, but generic body overlap may still hurt during idle/tell/recovery | **Open P1** |
| Purification | Shared hold, white motes, charged sword, extraction and golden return exist | Boss-specific visual/audio transitions unverified |

## Findings register

| ID | Sev. | Status | Smallest safe acceptance |
|---|---:|---|---|
| `BROWSER-RUNTIME-1206` | P1 blocker | Open | Install working pinned Chromium and rerun the complete audit |
| `CONTINUOUS-CAMPAIGN-1206` | P1 blocker | Open | One uncut ordinary-input Wake→forge→CHIME→TALLYMAN→NULLFANG run with evidence |
| `LAIR-UNCUT-PHONE-1206` | P1 blocker | Open | Phone touch capture through A3 gate, transition, A4 intro, fight and return |
| `PREV-SAFEGUARDS-1206` | P1 | Fixed here | Integrate these changes semantically onto current work |
| `CH1-ROUTE-1206` | P1 | Fixed here | Preserve forge→CHIME→TALLYMAN→NULLFANG |
| `ALPHA-ORDER-1206` | P1 | Fixed here | Preserve offer and physical den gate after NULLFANG |
| `QUEST-ATOMIC-1206` | P1 | Fixed here | Keep idempotent transaction/recovery contracts green |
| `BOSS-PREFETCH-1206` | P1 | Fixed here | Preserve A4/C3/D3/D7 deterministic full-family ownership |
| `AUDIO-TAILS-1206` | P1 | Fixed here | Keep all one-shot tails ≥35 dB below peak |
| `SCENE-CAPTION-FIFO-1206` | P1 | Fixed here | Fourth caption must never evict unread story text |
| `LAIR-LINE-TIMING-1206` | P1 | Fixed here | Do not advance before the roar line is read/faded |
| `LANDING-PROD-1206` | P1 | Fixed here | QA destination remains opt-in only |
| `NF-TURN-GHOSTING-1206` | P1 art | Fixed here | Never whole-body crossfade front/back turn sheets |
| `NF-TURN-EYE-ANCHORS-1206` | P1 VFX | Fixed here | Keep visible-frame purple anchors and silent occlusion |
| `TALLYMAN-SLIDE-1206` | P1 | Fixed here | Moving tamed agent cannot render kneel/sleep pose |
| `VOLT-AUTHORITY-1205` | P1 | Open | Choose purchase or gift once across canon/runtime/objectives/migration/tests |
| `DRAFT3-PARITY-1206` | P1 | Open | Complete 41-row cover/page parity certificate |
| `FILM-AUDIO-LIFECYCLE-1206` | P1 | Open | Natural-end, skip and error picture/audio fade with physical listen |
| `WORLD-COLLISION-SWEEP-1205` | P1 | Open | Swept AABB/bounded substeps without breaking one-way/step/terrain behavior |
| `ENCOUNTER-RNG-1205` | P1 | Open | Separate deterministic gameplay RNG from presentation RNG; match 30/60/120 traces |
| `GENERIC-BODY-CONTACT-1206` | P1 | Open | Damage only during authored active windows, never idle/tell/recovery |
| `PIRANHA-EYE-1205` | P1 | Open | Stable shared per-cell eye ownership and finite cleanup |
| `SPIDER-MULTI-EYE-1205` | P1 | Open | Stable per-eye tags/max; no trails joining separate eyes |
| `HOARFROST-TURN-PURE-1205` | P1 art | Open | Author only a true turn and purified/restored transition; no wholesale regeneration |
| `HOARFROST-MISSION-1205` | P1 | Open | Add ask, objective/pointer, return consequence and post-purification state |
| `TALLYMAN-NAMING-1206` | P2 | Open | Use TALLYMAN consistently instead of first/Meadow Sage aliases |
| `CANVAS-A11Y-1205` | P1 | Open | Semantic DOM/focus/live regions for story, objectives and choices |
| `WAKE-ART-TIMEOUT-1205` | P1 | Open | Mandatory art cannot silently time out after 40 seconds |
| `LATE-CAVE-MEANING-1205` | P1 | Open | Give FS3/F5/SW6/SW8 explicit discovery/reward/consequence and cold ownership |
| `DROWNED-BYPASS-1205` | P1 | Unverified | Block hold-right+jump bypass while preserving bank/float route |
| `PURIFY-TERMINOLOGY-1206` | P2 | Open | Replace killing/freeing ambiguity with purify/restore consistently |
| `LANDING-RTL-1206` | P2 | Open | Mirror layout and route all labels through glyph authority |
| `FERRY-RTL-1206` | P2 | Open | Verify mirrored navigation, reading order and focus |
| `LAIR-ART-FLAGS-1206` | P2 verify | Open | Check hedge rhythm, perch/collision and blue top notches in engine before repainting |
| `PHYSICAL-AUDIO-HAPTICS-1206` | P1 release gate | Open | Listen on target devices and verify controller/mobile haptics |

## Commands and outcomes

```text
npm run app:pack
node tests/run.cjs tallyman-walk-contract infection-eye-authority-contract boss-roomassets-contract alpha-order-contract quest-payment-contract caption-sequence-contract landing-release-contract tails site-size
python tools/studio/audit.py --profile full --output docs/studio/runs/2026-12-06/automated
```

- Focused final set: 9/9 pass; the broader static contract set also passed during the review.
- Build: four HTML targets pass (7.04 MB, 5.81 MB, 7.06 MB, 5.83 MB).
- Package: 2,017 assets, 300.6 MB plus 12.8 MB pages = 313.5 MB.
- Published site: 2,005 files, 342.4 MB under the 360 MB budget.
- Audio: 367 one-shots pass; 9 intentional loops excluded.
- Full audit: 368 records; 54 pass; 314 blocked; zero executed failures.
- `campaign-ch1`: blocked; no uninterrupted chapter-one evidence exists.

## Delivery boundary

| State | Result |
|---|---|
| Implemented | Bounded source fixes listed above |
| Tested | Static/VM/build/package checks listed above |
| Visually inspected | NULLFANG turn sheets and A4 lair as source assets, not live gameplay |
| Integrated | Into `codex/studio-review-2026-12-06` only |
| Merged to production | **No** |
| Deployed | **No** |
| New assets generated | **None** |

Integrate this branch semantically onto the then-current active branch. Preserve newer valid work and every source master/provenance file. Rebuild generated HTML and room manifests. Do not regenerate completed assets. A working browser, one uninterrupted ordinary-input campaign, target-size engine captures, physical audio listening and device haptics remain mandatory before any release claim.
