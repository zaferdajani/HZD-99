# CLAWBYTE senior studio review — 2026-12-10

## Executive decision

**HOLD — P1. Do not merge or deploy this branch as a release.**

The latest production tree contains a substantial TALONHOST upgrade: fourteen authored peregrine motion sheets, a feather, a 46-tile aerie background and B4/B5 seam work. The character art is materially stronger than the old plate and its motion-family coverage is real. It is not release-certified. Browser gameplay could not launch because this runner's `/usr/bin/chromium` wrapper points to missing `/usr/lib/chromium/chromium`; therefore no staged browser scenario, uninterrupted real-input campaign, gameplay-size composite capture or physical-device test ran.

This review makes bounded source corrections without regenerating completed artwork:

1. restores `forge → CHIME → TALLYMAN → NULLFANG → optional Alpha` in runtime offers, the QA route and story sheet;
2. makes quest reward payment atomic and migrates two known half-paid reward states;
3. persists Alpha's post-rescue bow immediately;
4. limits Landing Points to explicit `?qa=landing` use;
5. adds 120 per-cell TALONHOST eye anchors, applies purple-boss infection authority and attaches the finite shared trail under the exact sprite transform;
6. fixes the site-size evidence contract for controller glyphs loaded by a bounded runtime loop.

The package build passes. The corrected full audit records **372 checks: 47 pass and 325 browser-launch-blocked**. Those 325 are blocked evidence, not gameplay passes and not observed gameplay regressions. No production merge or deployment was performed.

## Review identity and branch safety

| Item | Value |
|---|---|
| Repository | `zaferdajani/HZD-99` |
| Review branch | `codex/studio-review-2026-12-10` |
| Pinned production base | `fb4fadb9ae1c22fea829b6284f02a3e807e64073` |
| Latest production delta | `50dd2022` motion strips; `eb67e43d` aerie; `fb4fadb9` B4/B5 sill seam |
| Integration state at intake | Latest inspected main/integration tree resolved to the pinned base |
| Previous review | `origin/codex/studio-review-2026-12-09` at `773e0737`; not merged |
| Previous/base divergence | Three commits on each side from merge base `ed46e309` |
| Production merge/deploy | None |
| New/generated artwork | None |
| Completed artwork modified | No raster, video or audio source overwritten |

## Evidence boundary

| Evidence class | Result | What it proves |
|---|---:|---|
| Full audit inventory | 372 checks | Fail-closed inventory against this checkout |
| Executed checks | 47 passed | Build, package, source and static-contract claims only |
| Browser checks | 325 blocked at launch | Neither gameplay pass nor gameplay failure |
| Non-browser product failures | 0 | Every check that actually executed passed |
| Build/package | Pass; 2,037 assets, 295.6 MB + 8.9 MB pages = 304.5 MB | This checkout builds and packages |
| Published-site budget | Pass; 2,024 files, 328.8 MB, under 360 MB | Publish set is bounded and named |
| Staged gameplay | Not executed | Injected fight/tutorial claims remain unverified |
| Uninterrupted ordinary-input playthrough | Not executed | Chapter one cannot be certified |
| Native artwork inspection | TALONHOST strips and aerie inspected | File/state/fidelity observations only |
| Gameplay-size composite | Blocked | No grounding, camera, cadence or eye-trail approval |
| Physical phone/controller/audio/haptics | Not executed | No physical-device certification |

The browser blocker is exact: the wrapper emits `unexpected operator`, then `exec: /usr/lib/chromium/chromium: not found`, and Playwright exits 127. All affected checks fail closed. Staged tests inject rooms, flags, positions or boss state; they are separate from the uninterrupted campaign harness.

## Comparison with 2026-12-09

| Topic | Dec 9 | Dec 10 |
|---|---|---|
| Production art | Old TALONHOST runtime plate/aerie/film | Fourteen authored move sheets, feather and new aerie on main |
| Production base | `ed46e309` | `fb4fadb9` |
| Audit | 381: 58 pass, 323 blocked | 372: 47 pass, 325 browser-blocked |
| Story order | Review-only Landing/story fix, not integrated | Repaired across runtime offer, prerequisite, Landing and story sheet |
| Quest payment | Half-paid rewards not closed | Atomic candidate save, rollback and recovery migrations |
| Alpha rescue | Bow could be lost before later save | Bow persists immediately |
| TALONHOST eyes | No anchors; baked red contradicted boss-purple | 120 anchors, purple remap and finite-trail hook; visual proof blocked |
| Arena | Replacement absent | Aerie present; collision/traversal/save proof remains open |

The earlier review branch was not merged. This branch ports and extends the smallest relevant fixes onto the new TALONHOST base rather than mechanically merging older history.

## Fifteen senior-role verdicts

| # | Senior responsibility | Verdict | Evidence-based conclusion |
|---:|---|---|---|
| 1 | Senior Cinematic Designer | **HOLD P1** | TALONHOST has no mapped manhwa event and the old purification ritual remains. |
| 2 | Senior Game Designer — Player Systems | **Conditional source pass / HOLD P1** | Alpha order and Landing exposure are fixed; tutorial comprehension, reload and accessibility are unplayed. |
| 3 | Senior Mission Designer — Quest Craft | **Conditional source pass / HOLD P1** | Forge/Alpha causality is repaired; Volt Pack authority and late-cave outcomes remain open. |
| 4 | Principal Encounter Designer | **HOLD P1** | Better motion coverage; reader AI still sees live boss data and body contact lacks authored windows. |
| 5 | Senior Boss Designer | **HOLD P1** | Strong art is integrated; turning squash, contact fairness, purification canon and gold restoration remain open. |
| 6 | Senior Mission Designer — Campaign | **Conditional source pass / HOLD P1** | Canon order is guarded; no uninterrupted Wake→NULLFANG run executed. |
| 7 | Senior Mission Producer | **HOLD P1** | Branch/build discipline passes; browser, campaign, target-size and physical gates remain open. |
| 8 | Senior Character Artist | **HOLD P1** | 14/14 motion families and 120 body cells exist; cyan matte fringe and awake-frame grounding need cleanup/review. |
| 9 | Senior Cinematic Director | **HOLD P1** | B4 is absent from the manhwa map and the specified raised-sword/extraction/restoration sequence is missing. |
| 10 | Senior VFX Artist | **Conditional source pass / HOLD P1** | Purple authority, anchors and trail hook exist; occlusion/fade/cure cleanup were not viewed. |
| 11 | Senior Technical Director — World Systems | **HOLD P1** | New 46-tile aerie exists; collision decks, bidirectional seam proof, save migration and respawn remain open. |
| 12 | Senior Gameplay Engineer — Combat | **HOLD P1** | Hit-feel systems exist; whole-body damage outside contact windows and rate traces remain open. |
| 13 | Senior Gameplay Engineer — Mission | **Conditional source pass / HOLD P1** | Atomic payment/migrations/order contracts pass; browser reload proof is blocked. |
| 14 | Senior Gameplay Engineer — NPC | **HOLD P1** | TALLYMAN becomes non-hostile, but tame update still zeros velocity; no rise→walk/follow lifecycle exists. |
| 15 | Lead UI Engineer | **HOLD P1** | Progressive text exists; root `lang`/`dir`, semantic canvas ownership and bounded live regions remain incomplete. |

## Bounded fixes implemented

| ID | Before | After | Verification |
|---|---|---|---|
| `ALPHA-STORY-ORDER-1210` | Forge/generic Ratchet could offer Alpha early | Alpha requires `bossGlitch`; Landing/story place it after NULLFANG | Order contracts pass |
| `LANDING-RELEASE-SURFACE-1210` | Landing Points always enabled | Available only with `?qa=landing`; harness opts in | Release/landing contracts pass |
| `QUEST-PAYMENT-ATOMIC-1210` | Reward, cost and completion could persist in phases | Candidate clone, one persist, rollback; forge/mount migration | Payment contract pass |
| `ALPHA-BOW-PERSIST-1210` | `alphaBowed` lived only in memory | Persist at bow start | Bow contract pass |
| `TALONHOST-EYE-CANON-1210` | Baked red eyes, no anchors/trail | Hot-red→purple cache, 120 anchors, shared trail hook | Eye contract pass; visual blocked |
| `PAD-GLYPH-AUDIT-1210` | Eight dynamic D-pad images flagged orphaned | Bounded 0–15 runtime loop recognized | Site-size pass |

No artwork was regenerated. `assets/eyes-talon.json` is metadata, not replacement art. Purple conversion is limited to hot-red infection pixels and cached; purified art keeps the existing blue conversion.

## Owner story and chapter-one route

The source-authority route is now:

1. Haya wakes accidentally in the Cradle and learns one control at a time.
2. She finds Ratchet's note/battery, solves the repair board and restores him.
3. Ratchet explains the protective marble; Haya advances through the caves and learns what corrupted the Song.
4. CV3 yields raw marble; Ratchet consumes it to forge the white purification sword.
5. Haya silences CHIME, purifies TALLYMAN, then reaches and purifies NULLFANG.
6. Only after NULLFANG does Ratchet offer optional Alpha.

This chronology is enforced in `js/quests.js`, `js/wolves.js`, `js/game.js`, `js/landing.js` and `tests/story-sheet.json`. It does not prove that a new player understands or can finish it.

## Meaningful-cave census

| Route | Intended outcome | Current status |
|---|---|---|
| `CV1` | Early traversal plus core/scrap discovery | Source-present; ordinary-input readability unverified |
| `CV1B` | Survey/map consequence and return cache | Source-present; comprehension unverified |
| `CV2` | Deaf System evidence explains the corrupted Song | Source-present; campaign/panel proof blocked |
| `CV3` | GRAVEHORN, raw marble and forge return | Transaction guarded; uncut traversal blocked |
| `GA1T/GA1D` | TALLYMAN threshold, cure and map consequence | Hostility guarded; friendly locomotion remains P1 |
| `SW1/SW5` | Bilge pay-or-find-pole ferry route | Source-present; browser proof blocked |
| `FS3/F5` | Spider gauntlet/rest and WIDOWLOOM | Persistent communicated outcome is too thin |
| `SW6/SW8` | Piranha lesson/exam and pod/drop | Reward/bypass/persistent consequence unclear |

`LATE-CAVE-MEANING-1205` remains open: FS3, F5, SW6 and SW8 each need one persistent discovery, reward, relationship change or shortcut, acknowledged before exit.

## Manhwa and cinematic parity

| Requirement | Finding | Status |
|---|---|---|
| Chapter-one order | Forge → CHIME → TALLYMAN → NULLFANG → Alpha | Repaired and guarded |
| TALONHOST/B4 event | No entry in `docs/MANHWA_EVENT_MAP.md` or `js/panels.js` | **Open P1** |
| Story identity | Script says Iron Eagle hanging/slamming; runtime is floor-waking peregrine/falcon with stoops | **Open P1** |
| Purification | Runtime/film retains older touch/paw staging | **Open P1** |
| Canon ritual | Raise sword → white motes → slash → black → virus extraction → golden living sage | **Not delivered** |
| Film ending | Natural video/music fade, skip and fallback continuity | **Unverified** |
| Page certificate | No complete cover+40-page hash/event/state/test/capture/approval ledger | **Open P1** |

## Graphics, animation, combat and VFX

| System | Evidence | Status |
|---|---|---|
| TALONHOST family | 14 strips, 120 body cells; idle 2992×335, SHA `a45445eb…4632c`; atk3 5984×335, `f9408bec…a1c6` | Major upgrade integrated |
| Presentation | Destination ≈337×302; idle body ≈255–263×158–184 at 960×540 | Calculated only; no live capture |
| Edge quality | Cyan/green fringe visible at head/wing/tail edges | **Open P2**, localized cleanup only |
| Grounding | Awake cell 7 baseline differs by ≈8.7 px but is treated grounded | **Open P2**, verify before change |
| Turning | `scaleX` compresses toward 35% before mirror | **Open P1** |
| Aerie | 1774×887, SHA `1a774e87…e68a`; rich three-level image | Integrated; collision/traversal/save proof open |
| Eye authority | Ordinary red, guardian purple, purified blue | Source-fixed; runtime proof blocked |
| Eye trail | 120 anchors call the finite shared system inside transform | Static pass; fade/occlusion/cure not viewed |
| Hit feel | Flash, stop, shake, debris, recoil/knockback, sound/rumble exist | Sensory proof blocked |
| Contact fairness | Whole-body overlap can damage in non-contact states | **Open P1** |
| Reader AI | `brood_skilled.cjs` reads live boss data instead of only delayed `ctx.seen` | **Open P1** |
| Purified TALLYMAN | Hostility disabled, tame motion remains kneeling/static | **Open P1** |
| Provenance | Archived TALONHOST originals and manifest are incomplete/mismatched | **Open P2** |

## Findings register

| ID | Sev. | Status | Smallest safe acceptance |
|---|---:|---|---|
| `ALPHA-STORY-ORDER-1210` | P1 | **Fixed here** | Alpha never offered before NULLFANG; contract and real route pass |
| `LANDING-RELEASE-SURFACE-1210` | P1 | **Fixed here** | QA skips absent from ordinary production URL |
| `QUEST-PAYMENT-ATOMIC-1210` | P1 | **Fixed here** | Reward/cost/completion commit once or not at all; reload proof added |
| `ALPHA-BOW-PERSIST-1210` | P2 | **Fixed here** | Bow acknowledgement survives immediate quit/reload |
| `TALONHOST-EYE-CANON-1210` | P1 | **Source fixed / visually blocked** | Purple anchored eyes/trails visible; no emission occluded/purified |
| `BROWSER-RUNTIME-1207` | P1 gate | Open | Working pinned Chromium and full audit |
| `CONTINUOUS-CAMPAIGN-1207` | P1 gate | Open | Uncut ordinary-input Wake→NULLFANG run |
| `TARGET-SIZE-CAPTURE-1207` | P1 gate | Open | Actual-size captures for hero/NPC/caves/Alpha/TALONHOST |
| `TALLYMAN-FRIENDLY-MOTION-1208` | P1 | Open | Kneel→rise→walk/follow, persistent and non-hostile |
| `TALONHOST-READER-LATENCY-1208` | P1 | Open | Reader uses only delayed `ctx.seen`, no live boss reads |
| `GENERIC-BODY-CONTACT-1207` | P1 | Open | Damage only in named contact windows at 30/60/120 Hz |
| `TALONHOST-TURN-AUTHORING-1210` | P1 | Open | Turn without horizontal collapse or tell loss |
| `TALONHOST-ARENA-CONTRACT-1208` | P1 | Open | Resolve third perch; prove B3↔B4↔B5, respawn/save migration |
| `TALONHOST-MATTE-FRINGE-1210` | P2 | Open | Local alpha-edge cleanup, no redraw, target-size A/B |
| `TALONHOST-PURIFY-CANON-1208` | P1 | Open | Sword/motes/slash/extraction/golden restoration delivered |
| `TALONHOST-CINEMATIC-MAP-1209` | P1 | Open | Map trigger/state/skip/capture or classify non-runtime |
| `TALONHOST-STORY-IDENTITY-1210` | P1 | Open | Reconcile script and runtime species/wake/attack identity |
| `DRAFT3-PARITY-1207` | P1 | Open | Pages 24–27 and complete cover+40-page certificate |
| `VOLT-AUTHORITY-1205` | P1 | Open | One purchase/gift authority across runtime/canon/locales/tests |
| `LATE-CAVE-MEANING-1205` | P1 | Open | Persistent communicated outcome for FS3/F5/SW6/SW8 |
| `CANVAS-A11Y-1205` | P1 | Open | Dynamic `lang`/`dir`, focus owner, live regions, AT proof |
| `WORLD-COLLISION-SWEEP-1205` | P1 | Open | Collision/seam traces at 30/60/120 Hz |
| `PHYSICAL-AUDIO-HAPTICS-1207` | P1 gate | Open | Target phone/controller/audio/haptic verification |

## Commands, logs and outcomes

```text
npm ci
npm run app:pack
node --check js/game.js
node --check js/quests.js
node --check js/landing.js
node --check js/talon.js
node --check build.cjs
node tests/quest-payment-contract.cjs
node tests/alpha-bow-persist-contract.cjs
node tests/talon-eye-contract.cjs
node tests/alpha-order-contract.cjs
node tests/landing-release-contract.cjs
node tests/landing-story-order-contract.cjs
node tests/site-size.cjs
git diff --check
CHROMIUM_PATH=/usr/bin/chromium python tools/studio/audit.py --profile full --output docs/studio/runs/2026-12-10/automated-final
```

- Locked install: pass; 161 packages.
- Four HTML builds: pass.
- Package: pass; 2,037 assets (295.6 MB) plus 8.9 MB pages = 304.5 MB.
- Focused syntax/static contracts: pass.
- Site-size: pass; 2,024 files, 328.8 MB.
- Full audit: 372 checks; 47 pass; 325 blocked at Chromium launch.
- Evidence: `automated-final/AUTOMATED.md`, `results.json` and per-check logs/hashes.

## Delivery boundary

| State | Result |
|---|---|
| Implemented | Story/Alpha order, atomic pay/migrations, bow persistence, QA-only Landing, TALONHOST eye metadata/remap/trail, glyph audit fix |
| Tested | Build/package plus 47 executed static/non-browser checks |
| Visually inspected | Native TALONHOST strip and aerie, not in-engine composite |
| Staged browser gameplay | Blocked before page creation |
| Uninterrupted real-input gameplay | Not run |
| Integrated into production | No |
| Deployed | No |

The one copyable integration prompt is `CLAUDE_PROMPT.md`.
