# CLAWBYTE Senior Studio Review — 2026-11-29

## Executive decision

**RELEASE HOLD — P1. Do not merge or deploy production.**

The latest production line contains substantial new work: the Hum route, four mechanically distinct Hum encounters, a stronger character menu, meaningful new quest/cave structure, recorded Hum sound banks, richer source-side combat feedback, and a working VENOMSPIRE purification fallback. Those changes should be preserved.

This review also found that production had dropped ten safeguards from the preceding reviewed line. The branch restores those safeguards without replacing the newer Hum work, aligns the documented Hum order, rebuilds generated pages, and adds fail-closed contracts. The exact audited source has **43 passes, 273 infrastructure-blocked checks, and no executed failures**. That is not a release pass: Chromium could not be installed or launched, so the only uninterrupted ordinary-input campaign and every browser-rendered gameplay harness were blocked.

The live public build was inspected at a 1363×767 gameplay canvas. Its title composition and opening-film plates rendered correctly, but that observation covers deployed production only, not this review branch, and it is not an uninterrupted playthrough. No production merge or deployment was performed.

## Intake, provenance, and branch policy

| Surface | Revision / tree | Decision |
|---|---|---|
| `origin/main` at intake | `7f7231775b24dc4081a9a3f1d95f3e291ef585d6` / `6d5b9c738e8225d3d4a538c86a3671579e3fdb06` | Production intake |
| `origin/odyssey` | Same commit and tree as `main` | No integration divergence |
| Dedicated `origin/integration` | Not present | No separate integration head |
| Previous review | `origin/codex/studio-review-2026-11-28` at `c72483f6815e2d1748ba2bc541986c6fc502ff3b` | Compared semantically; never merged wholesale |
| Previous reviewed source | `f8ddc16597a1fb5f2f8ce0c5fc8d90de6960bfd0` | Source of bounded safeguards only |
| Common base | `35e954ea186f2075b7a86a3891a19db0baf8b43c` | Previous review is 2 commits left while current `main` is 28 commits right |
| Exact local audited source | `f37c05bce4f5ef67f8568d5553616a90255d7ef7` / `871adee50e3ed8c58f2967f1248cdea33c771c13` | Clean source checkpoint used by the audit |
| Remote bounded source | `acf7ef476795cdf032e2b7ea656732816e41abb8` / `871adee50e3ed8c58f2967f1248cdea33c771c13` | Same exact audited tree, re-materialized through the repository API because shell Git credentials were unavailable |
| Review branch | `codex/studio-review-2026-11-29` | Push only; no merge/deploy |

The review preserves current hero, Alpha/rider, wolf, NULLFANG, MIREJAW, crystal, manhwa, and Hum assets. **No image, video, or audio asset was regenerated.** The only asset-tree edits are bounded metadata corrections in `assets/eyes.json` and `assets/roomassets.json`.

## Previous-report comparison

### Clear progress since 2026-11-28

- The Hum kingdom is now a real source-level route rather than a placeholder: WAXWARD, WIDOWLOOM, SMOKER, and VENOMSPIRE each ask a different combat question.
- The Hum encounter family has authored tells, phase logic, weak points, recorded hit materials, rewards, and a source-side boss camera contract.
- VENOMSPIRE is connected to the shared hold-to-purify ritual.
- The character menu consolidates status/options/map surfaces and adds five-locale/touch support in source.
- Hum caves and NPCs have distinct purposes and quest relationships.
- Candidate Chapter One bot fixes landed in `main`; therefore the earlier A2 stall is now **unverified after change**, not proven to reproduce on current source.

### Debt still open or newly exposed

- Hum characters are explicitly temporary code-painted stand-ins: `HUM_SHEET = {}` and `SMOKER_ART = {}`.
- The Hum route is not consistently represented in all authority documents, tests, panels, or objectives.
- Several old Chapter One tests still pass while certifying obsolete story order.
- The first Chapter Two teaser still depicts the deleted camp hatch.
- Player economy canon gives the Volt Pack away at wake although owner canon says Ratchet sells it for 12 scrap.
- MIREJAW, UNDERTOW, NULLFANG phase two, atomic rewards, frame invariance, UI accessibility, and world tunnelling remain P1.
- Runtime visual, input, touch, haptic, audio-mix, and uninterrupted campaign evidence remains blocked.

## Bounded fixes on this branch

| Stable ID | Implemented change | Verification |
|---|---|---|
| `AUDIT-BROWSER-CLASSIFICATION-27` | Browser-backed checks now preflight the configured executable/socket and become `blocked` instead of false gameplay failures. | Eight audit collector unit tests pass. |
| `QUEST-PAYMENT-ATOMIC-01` | Forge and harness settlement clone state, apply effects, persist once, roll back on failure, and repair historic done-without-reward saves. | `quest-payment-contract` passes forced failure, rollback, recovery, and idempotency. |
| `ALPHA-ORDER-26` | Alpha cannot be offered from quest, Ratchet, or forge paths until NULLFANG is purified. | `alpha-order-contract` passes all source paths. |
| `PACK-LADDER-MIGRATION-26` | Versioned migration preserves legitimate Pack/ride owners without granting NOSTOS. | `pack-migration-contract` passes legacy states. |
| `WOLF-STAMINA-RESET-26` | A voluntary same-summon remount preserves stamina; only a new summon resets it. | `wolf-mount-contract` passes. |
| `ALPHA-BOW-PERSIST-26` | The covenant bow persists at the transition. | `alpha-bow-persist-contract` passes reload semantics. |
| `ALPHA-INFECTION-ORACLE-26` | Alpha and Eye-built clean constructs do not emit infection trails; infected common enemies remain red and infected bosses purple. | `infection-eye-authority-contract` passes. |
| `NULLFANG-REAR-EYE-27` | Restored all 30 `beastStudioRear` anchors. | Contract accounts for 30/30 cells. |
| `NULLFANG-COVER-RNG-26` | Cover presentation uses private cosmetic RNG. | Static contract passes. |
| `RIDER-PRELOAD-27` | Gallop, leap, and rear whole-rider sheets are boot-manifested and preloaded. | `wolf-mount-contract` and manifest checks pass. |
| `HUM-AUTHORITY-DRIFT-29` | Hum authority now records WAXWARD → WIDOWLOOM → SMOKER → VENOMSPIRE. | Source/docs review. |
| `STORY-ROLE-MANDATE-29` | Producer mandate now records Forge → GRAVEHORN → CHIME → TALLYMAN → NULLFANG. | `roles.json` review. |

Generated `index.html`, `odyssey.html`, `forge.html`, and `forge-odyssey.html` were rebuilt from source.

## Evidence boundary

### Executed and inspected

- Read the complete studio pipeline, all 15 role definitions, authority documents, story canon, owner orders, relevant art queue, and the full art bible.
- Six grouped senior review passes, recorded below as 15 separate responsibilities.
- `node build.cjs` and all four generated pages.
- Full studio audit against clean source commit `f37c05b...`.
- Six new fail-closed contracts, eight collector unit tests, and selected story/tutorial/campaign/static contracts.
- Source-level cave, quest, combat, boss, VFX, UI, world, persistence, cinematic, audio-container, and asset-integration inspection.
- Live deployed public build at 1363×767: title menu and opening-film plates/caption were visibly rendered.

### Not executed or not certified

- All 273 browser-backed staged harnesses.
- The uninterrupted fresh-save ordinary-input campaign (`campaign-ch1`).
- Any browser-rendered gameplay from this review branch.
- A real-input Hum fight, purification, cave traversal, Alpha side quest, NULLFANG fight, or MIREJAW/UNDERTOW route.
- Keyboard/controller/physical-touch parity, controller rumble, native/mobile haptics, headphone/phone-speaker mix, or real audio fade audition.
- Screen-reader behavior, focus order, five-locale visual reflow, or 200% text validation.
- Production deployment comparison for the branch.

`/opt/pw-browsers/chromium` is absent. `/usr/bin/chromium` is a wrapper for the absent `/usr/lib/chromium/chromium`. Playwright browser download was attempted and denied with HTTP 403 by the restricted network. These are infrastructure blockers, not game passes and not game failures.

## Automated result

Command:

```sh
python3 tools/studio/audit.py --profile full \
  --output docs/studio/runs/2026-11-29/automated
```

| Result | Count |
|---|---:|
| PASS | 43 |
| BLOCKED | 273 |
| FAIL | 0 |
| TIMEOUT | 0 |
| Total | 316 |

The audit began with an empty dirty set and exact base `f37c05bce4f5ef67f8568d5553616a90255d7ef7`. Build, package, start/end served identity, the six safeguard contracts, and multiple source/static tests passed. `script-route` also passes, but it asserts obsolete story history; that pass is evidence of authority drift, not evidence that the current story is correct. Machine-readable results and per-check logs are in [`automated/`](automated/).

## Fifteen senior-role verdicts

| # | Senior responsibility | Verdict | Evidence-backed decision |
|---:|---|---|---|
| 1 | Senior Cinematic Designer | **HOLD P1** | Progressive reader, separate confirm, fades, and hold-to-skip exist. The A14→B1 teaser still starts with deleted camp-hatch art/text; live timing and audio ending are unverified. |
| 2 | Senior Game Designer — Player Systems | **SOURCE IMPROVEMENT / HOLD P1** | Tutorial and character-menu source improved. Volt Pack canon is wrong, current campaign completion is unverified, and live controls were blocked. |
| 3 | Senior Mission Designer — Quest Craft | **CONDITIONAL IMPROVEMENT / HOLD P1** | Caves and NPCs have real purposes; Alpha is now gated after NULLFANG on this branch. The sewer climax can still be reached before Rivet asks for it. |
| 4 | Principal Encounter Designer | **CONDITIONAL IMPROVEMENT / HOLD P1** | The four Hum encounters are mechanically distinct. UNDERTOW remains generic, timestep equivalence is absent, and no real-input learning/retry/victory loop ran. |
| 5 | Senior Boss Designer | **CONDITIONAL IMPROVEMENT / HOLD P1** | Hum bosses have signatures, weak points, phases, and punish windows. NULLFANG phase-two art, MIREJAW volumes, authored Hum art, and a VENOMSPIRE film remain open. |
| 6 | Senior Mission Designer — Campaign | **HOLD P1** | Runtime/machine intent is closer to owner canon, but documents, panels, and passing tests still certify obsolete order. Hum guidance after reload is not durable enough. |
| 7 | Senior Mission Producer | **HOLD P1** | Provenance, bounded port, exact audit identity, and no-deploy discipline are sound. Runtime, authority, art, accessibility, and persistence gates remain open. |
| 8 | Senior Character Artist | **TEMPORARY SOURCE RIG / HOLD P1** | Existing approved assets are preserved. Hum enemies are code-painted stand-ins, and queued parts are not all integrated into the rig. |
| 9 | Senior Cinematic Director | **HOLD P1** | Trigger/fade mechanics exist, but the threshold montage is location-wrong, 32 edition pages remain uncertified, Chapter Two bridges are missing, and audio hand-off is unverified. |
| 10 | Senior VFX Artist | **SOURCE-STRONG / HOLD P1** | Red ordinary and purple boss trails are bounded by lifetime/cap/distance/teleport/reduced-motion cleanup. MIREJAW authority and fired-Hum eye anchors remain unresolved; live motion was blocked. |
| 11 | Senior Technical Director — World Systems | **CONDITIONAL IMPROVEMENT / HOLD P1** | Cave topology is meaningful and Hum rooms are structured. The cave census omits Hum and destination-row-only vertical collision can tunnel. |
| 12 | Senior Gameplay Engineer — Combat | **SOURCE-STRONG / HOLD P1** | Flash, metal fragments, hit-stop, recoil, knockback, sound, rumble, and purification are authored. Cosmetic RNG can perturb gameplay RNG and frame/hardware evidence is absent. |
| 13 | Senior Gameplay Engineer — Mission | **HOLD P1** | Alpha order, quest payment, Pack migration, stamina, and bow persistence are guarded here. Pack purchase, NPC restoration, shell craft, and boss rewards remain non-atomic. |
| 14 | Senior Gameplay Engineer — NPC | **CONDITIONAL SOURCE PASS / HOLD P1** | Rivet/Wick/Ratchet have purpose and friendly agents use a walk strip rather than a sleeping slide. Live walking and recovery semantics remain unverified. |
| 15 | Lead UI Engineer | **HOLD P1** | Shared reveal/RTL/input foundations and the new menu are promising. Caption FIFO, ferry ownership/reveal, DOM accessibility, text scaling, and RTL menu proof are still open. |

## Priority findings and acceptance conditions

### Story, campaign, tutorial, and quests

#### `STORY-AUTHORITY-DRIFT-26` — P1

Owner authority requires Forge → GRAVEHORN → CHIME → TALLYMAN → NULLFANG, and Hum authority requires WAXWARD → WIDOWLOOM → SMOKER → VENOMSPIRE. Several story documents, objective strings, panel mappings, and `tests/script-route.cjs` still certify superseded order.

**Accept when:** one machine-readable route graph drives objectives, panels, docs, and tests; every surface names TALLYMAN as the Eye's agent after CHIME and before NULLFANG; the Hum route is identical everywhere.

#### `VOLT-PACK-CANON-29` — P1

Canon says Ratchet sells the Volt Pack for 12 scrap. Runtime grants it on wake and tests enforce the gift.

**Accept when:** the wake interaction teaches/reveals the offer but does not grant entitlement; purchase is explicit, affordable, atomic, persisted once, reload-safe, and represented in tutorial copy/tests.

#### `CAMPAIGN-A2-STUCK-26` — P1 unverified after source change

The previous ordinary-input run stalled in A2. Current `main` contains candidate bot/traversal fixes, but the only uninterrupted campaign was browser-blocked.

**Accept when:** archive an exact-SHA fresh-save W1→A2→A5→CV1→CV3→Forge→CHIME→TALLYMAN→NULLFANG run using ordinary input only, with no injected rooms, positions, items, or flags; repeat critical gates with controller and physical touch plus reload checkpoints.

#### `K2-SEWER-QUEST-ORDER-25` — P1

MIREJAW/shell progression can occur before Rivet asks, breaking motivation and causality.

**Accept when:** either gate the encounter until Rivet's request or author a full early-discovery branch with distinct dialogue, objectives, return path, and atomic shell crafting.

#### `HUM-QUEST-GUIDANCE-29` — P1

Wick's seals/nectars/stinger route lacks durable save-derived guidance after reload.

**Accept when:** every Hum step reconstructs one clear current objective, destination clue, prerequisite, reward, and completion response from saved state without replaying old dialogue.

### Cinematic and manhwa parity

#### `K1-EXIT-PANEL-CONTINUITY-26` — P1

The trigger is the A14→B1 threshold, but the first panel/caption still shows the deleted camp hatch.

**Accept when:** replace only the first shot/caption with approved A4/A14/B1 threshold material; preserve the remaining threat/title sequence; verify reveal, confirm, skip, replay, reload, landing, fade-in, and fade-out.

#### `CINEMATIC-AUDIO-TAIL-29` — P1

Visual fades exist. The reviewed NULLFANG MP4 has a decodable H.264/AAC stream and a quiet final second, but runtime music/film hand-off and Hum film endings were not auditioned. VENOMSPIRE has only the engine fallback.

**Accept when:** a reviewed VENOMSPIRE-specific film exists; picture and music both ease into silence; runtime resumes ambience without a cut or double-play; codec fallback preserves the same beat.

#### `MANHWA-PARITY-CERT-29` — P1

All 32 edition pages remain uncertified for their full scenes, and Chapter Two lacks certified Rivet/MIREJAW/shell/UNDERTOW bridges.

**Accept when:** every panel is mapped to a route beat, equipment/state/crop is signed off, captions match canon, and no obsolete location is shown.

### Art, animation, and VFX

#### `HUM-AUTHORED-ART-29` — P1

`HUM_SHEET = {}` and `SMOKER_ART = {}` prove the four Hum signatures are still temporary code-painted stand-ins.

**Accept when:** install authored, on-model pose sheets/parts for idle, locomotion, tell, signature, weak-point, hurt, phase change, defeat, purification, and friendly states; preserve current combat contacts; inspect at gameplay size. Do not regenerate already approved hero, Alpha, lion/NULLFANG, MIREJAW, crystal, or sword assets.

#### `HUM-PARTS-INTEGRATION-29` — P1

Queued Hum legs/wings/parts are not all consumed by `humPart`.

**Accept when:** a sentinel contract fails for any approved-but-unused part, missing state, broken pivot, opaque gutter, or unintended fallback.

#### `HUM-FIRED-EYE-ANCHOR-29` — P1

The eye mark is inside the procedural fallback. Once fired art becomes ready, the infection eye/trail can disappear.

**Accept when:** anchors are state/frame/facing metadata independent of fallback drawing, cover every infected authored frame, and clean up immediately after purification.

#### `MIREJAW-INFECTION-AUTHORITY-01` — P1

`mjRoll`/`mjTurn` frames lack eye anchors; canon does not resolve whether those eyes should be visible or occluded.

**Accept when:** decide authority explicitly, then map all visible cells or suppress the effect consistently with tested occlusion and cleanup.

#### `NULLFANG-PHASE2-ART-01` — P1

Phase two is still a red grade over phase-one strips.

**Accept when:** authored damaged/vented phase-two idle, prowl, primary, leap/land, hurt, recovery, and purification transitions preserve pivots/contacts and read at gameplay size.

### Combat and bosses

| ID | Consequence | Acceptance |
|---|---|---|
| `HUM-COSMETIC-RNG-29` | Particles, footsteps, and smoke share gameplay `Math.random`, so effects can alter later move selection. | Private seeded cosmetic RNG/time accumulators; identical combat logs with VFX/audio on vs off. |
| `FRAME-INVARIANCE-22` | Tells, contacts, stamina, and move order may vary by framerate/spikes. | Deterministic 30/60/120 Hz plus 100/250 ms spike matrix for Alpha, NULLFANG, MIREJAW, UNDERTOW, and all four Hum bosses. |
| `UNDERTOW-DUEL-COVERAGE-25` | Distinct art resolves to generic Sage behavior. | Three sewer/current-specific moves, readable phase, ≥250 ms reachable openings, arena interaction, unique sound/VFX, atomic reward. |
| `MIREJAW-WEAKPOINT-SPATIAL-01` | Any contact during leap gets belly bonus, even away from the visible belly. | Facing/frame-aware belly volume with positive, negative, and edge tests. |
| `MIREJAW-TAIL-SYNC-01` | Fixed tail point can damage away from the visible pose. | Per-frame/facing swept tail volume with left/right and edge-overlap tests. |
| `VENOMSPIRE-PURIFICATION-CINEMATIC-29` | Final purification lacks the requested bespoke film. | Reviewed film with white gathering motes, charged sword, slash, dark virus extraction/absorption, restored sage, and graceful picture/music ending; retain engine fallback. |
| `AUDIO-HAPTIC-HARDWARE-28` | Source calls do not prove real feel. | Headphone/phone-speaker, controller rumble, native Taptic, browser vibration, and reduced-motion checks. |

### Persistence and recovery

| ID | Consequence | Acceptance |
|---|---|---|
| `PACK-PURCHASE-ATOMIC-26` | Scrap and entitlement can split. | One checked transaction per rung/ride; rollback, double-confirm, re-entry, and reload tests. |
| `NPC-ATOMIC-01` | Ratchet battery/wake/release/gifts cross save boundaries. | Versioned idempotent state machine or failpoint-recoverable checkpoints with no loss/duplication. |
| `BOSS-REWARD-ATOMIC-22` | Boss completion and unique rewards can split, including Hum seals/stinger/note. | One idempotent completion/reward transaction per boss with forced-failure/reload tests. |

### UI and accessibility

| ID | Consequence | Acceptance |
|---|---|---|
| `SCENE-CAPTION-FIFO-26` | A fourth caption can discard unread text. | Three visible plus FIFO backlog; no loss across reveal/read/reset/replay. |
| `FERRY-OVERLAY-OWNERSHIP-26` | Bilge prompt can collide with pending overlays. | Register and queue centrally; overlap tests. |
| `FERRY-TEXT-REVEAL-01` | Full text appears immediately and first confirm can choose. | Shared reveal-first reader and held/mash/touch debounce in five locales. |
| `CANVAS-OVERLAY-A11Y-26` | Dialogue/Pack/ferry lack semantic focus/announcements. | Localized DOM mirrors, focus entry/return, selected/disabled states, NVDA/VoiceOver evidence. |
| `TEXT-SCALE-01` | No persisted 100/125/150/200% scale. | Reflow every surface at 200% on desktop and phone landscape in five locales. |
| `CHAR-MENU-RTL-29` | New menu's RTL layout is source-only. | Arabic/Hebrew focus order, mirroring, map labels, touch targets, and 200% gameplay-size screenshots. |

### World systems and cave meaning

| ID | Consequence | Acceptance |
|---|---|---|
| `WORLD-FALL-01` | Destination-row-only collision can tunnel through platforms on long frames. | Sweep every crossed row while preserving one-way ledges; prove 30/60/120 Hz and spike equivalence. |
| `HUM-CAVE-CENSUS-29` | Static cave-ground coverage excludes the new Hum route. | Add all Hum rooms/columns and fail on missing, floating, or unreachable ground. |
| `HUM-WORLD-PLATES-29` | Hum structures are explicitly temporary code geometry. | Approved room plates integrated without changing topology/collision, with gameplay-size contrast and route-readability review. |

## Cave-purpose review

| Space | Purpose | Verdict |
|---|---|---|
| A5→CV1→CV3 | Descent lesson, evidence, GRAVEHORN, raw marble | Strong story-critical cave chain; uninterrupted readability unverified |
| GA1T/GA1/GA1D | TALLYMAN approach/rest/agent duel after CHIME | Mechanically meaningful; authority surfaces remain stale |
| A10/GA2 chain | Alpha hunt, friendship, Pack covenant | Meaningful side quest; correctly gated after NULLFANG on this branch |
| SW1–SW5 | Bilge/MIREJAW traversal and shell material | Meaningful chain; Rivet motivation can be bypassed |
| GB1/GB1T/GB1D | Rivet, shell movement, UNDERTOW climax | Strong structure; climax behavior lacks identity |
| Hum route | Wick, seals, nectars, stinger, four boss identities | Substantial new structure; guidance, census, art, and runtime proof incomplete |

The caves are no longer empty/redundant in source, but the route is not release-certified until an uninterrupted player can discover entrances, understand purpose, obtain rewards, backtrack, and exit without injected state.

## Live gameplay-size observation

The deployed public build rendered a 954×537 internal canvas scaled to approximately 1363×767 CSS pixels. The title screen showed the approved hero prominently with clear “New Game” focus. Starting a new game displayed full-screen cinematic plates and the Mother's Song caption over the image. This was useful visual evidence that deployed title/opening assets load at gameplay size.

It does **not** prove this branch's fixes, gradual text reveal, audio fade, combat motion, caves, bosses, finite trails, touch controls, or uninterrupted progression. The deployed page did not expose a build SHA in `window.BUILD_ID`, so it is treated as production observation only.

## Ship gate

Keep the release on hold until all P1 acceptance conditions above are met and the following evidence is archived against one exact commit:

1. Clean build/package and zero test failures.
2. Zero blocked required browser checks in the release environment.
3. One uninterrupted ordinary-input Chapter One run, clearly separated from staged harnesses.
4. Real-input gameplay-size captures for every Hum encounter, Alpha, NULLFANG, MIREJAW, UNDERTOW, caves, menus, and purification.
5. Controller/touch/haptic/audio/accessibility proof.
6. Canon/route/panel/test agreement.
7. Authored Hum art integrated without replacing approved completed assets.
8. Review branch integrated by a deliberate, conflict-aware change—not a wholesale merge of old history.

**Final status: HOLD P1. Review branch only. No merge. No deployment.**
