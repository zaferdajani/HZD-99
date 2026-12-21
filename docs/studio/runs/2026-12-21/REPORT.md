# CLAWBYTE senior studio review — 2026-12-21

## Decision

**HOLD — P1.** Production and integration did not move after the December 20
review. `main`, `odyssey`, and `claude/clawbyte-repo-migration-byhyl8` remain at
`ba96616eaef24c12aa9a3b1a0f6a62272960a218`; this review started from verified
December 20 head `1810f669b94c1625964f3c803b1fad6e04348fc8`.

This review made two bounded documentation corrections and added one canon
regression assertion:

1. The Unsung's final fate now explicitly differs from the Agents: he is killed;
   Agents remain purified, as the owner and runtime already require.
2. The cave geometry evidence document now matches the current 25-room result:
   1,004 declared floor columns, not 1,006.
3. `story-authority-contract.cjs` rejects the contradictory “killed like its
   agents” wording.

No gameplay, art, audio, animation, or generated media asset was changed or
regenerated. A newly isolated P1 remains open: the Alpha bow “persistence” test
passes by requiring final completion at ceremony start, thereby enforcing the
non-resumable behavior it should prevent.

## Pin and scope

| Item | Evidence |
|---|---|
| Production / integration | `main`, `odyssey`, integration = `ba96616eaef24c12aa9a3b1a0f6a62272960a218` |
| Previous verified review | `codex/studio-review-2026-12-20` = `1810f669b94c1625964f3c803b1fad6e04348fc8` |
| Review branch | `codex/studio-review-2026-12-21`, based once on the verified Dec20 head |
| Production / integration delta | none |
| Install | `npm ci` passed: 161 packages; `ffmpeg-static` install script remained withheld |
| Build | all four HTML outputs passed |
| Package | 2,036 assets + 2 pages; 304.3 MB |
| Full audit | 378 checks: 53 passed; 325 browser-dependent checks stopped before page creation |
| Continuous ordinary-input campaign | **not run**; no browser page could be created |
| Integrated / deployed | **no / no** |

The 15 responsibilities were instantiated in six read-only senior groups:
story/cinema (1/6/9), player/UI (2/15), quest/NPC (3/13/14), combat/boss
(4/5/12), art/VFX (8/10), and world/producer (7/11).

## Evidence boundary

| Evidence class | Result |
|---|---|
| Authority/source | pipeline, 15 role charters, canon, Dec20 report/prompt, current source, tests and manifests reviewed |
| Build/package | passed |
| Browser-free | 53 audit items passed |
| Browser-backed | 325 launch-blocked: `/usr/bin/chromium` delegates to absent `/usr/lib/chromium/chromium` |
| Ordinary-input campaign | not executed; no room/position/state injection is called a playthrough |
| Graphics | current Aerie and Alpha art inspected at native/source scale; no live gameplay-size composite |
| Motion/VFX | source and native strips inspected; consecutive live 960×540 and phone frames blocked |
| Physical devices | no speaker/headphone, controller motor, phone vibration, touch, screen-reader or high-contrast session |
| Media | prior metadata/tail evidence remains; audible runtime ownership not verified |

All 325 audit failures contain the same missing-browser launch failure before a
page exists. They are **infrastructure-blocked**, not gameplay failures or
passes. Lossless per-check evidence is in `automated-final/raw-logs.tar.gz`;
`AUTOMATED.md`, `results.json`, and `served-identity.json` remain directly
readable.

## Fifteen senior role verdicts

| # | Responsibility | Verdict | Evidence-backed reason |
|---|---|---|---|
| 1 | Cinematic Designer | HOLD P1 | Film is still force-muted; no complete score duck/restore owner exists. |
| 2 | Player Systems | HOLD P1 | Current-version partial saves can still reach the obsolete Pack purchase. |
| 3 | Quest Craft | HOLD P1 | The 25-room runtime-selected cave outcome census is still absent. |
| 4 | Encounter Designer | HOLD P1 | Shared boss contact still starts from broad body overlap instead of positive active states. |
| 5 | Boss Designer | HOLD P1 | TALONHOST still compresses to 35% width while turning; full rate parity is absent. |
| 6 | Campaign Mission Director | HOLD P1 | Static order passes; no uninterrupted fresh-save Chapter One run exists. |
| 7 | Mission Producer | HOLD P1 | Lineage/build/package are sound; gameplay/device/release gates remain blocked. |
| 8 | Character Artist | HOLD P1 | Pose inventory is extensive; live grounding, contacts and transitions remain unapproved. |
| 9 | Cinematic Director | HOLD P1 | Draft manhwa retains Pack invoice, identity and CHIME/TALLYMAN order contradictions. |
| 10 | VFX Artist | HOLD P1 | Finite eye system is bounded, but 20 hostile cells lack anchors and guardian cure purges wisps. |
| 11 | World Technical Director | HOLD P1 | Aerie art shows three perches; runtime still maps two; legacy traversal is unplayed. |
| 12 | Combat Engineer | HOLD P1 | Static hit-feel/stats pass; physical output and full-fight 30/60/120 parity are absent. |
| 13 | Mission Engineer | HOLD P1 | Ratchet/Alpha writes remain non-atomic; Alpha bow contract enforces early finalization. |
| 14 | NPC Engineer | HOLD P1 | Purified TALLYMAN is forced stationary/kneeling; authored recovery never runs. |
| 15 | UI Engineer | HOLD P1 | Dec20 language/focus fix remains; live status, forced colors, AT/touch proof remain open. |

## New and corrected findings

| ID | Severity / status | Evidence | Consequence | Fix / acceptance |
|---|---|---|---|---|
| `CANON-AGENT-FATE-CONTRADICTION-1221` | P1 / **fixed + contract** | `STORY_CANON.md` first says Agents are purified, then previously said the Unsung is killed “like its agents.” Runtime/locales purify TALLYMAN. | Future integration could kill Agents contrary to the owner, quest and runtime. | Clarified Unsung is final **unlike** Agents; contract rejects the old phrase and requires both rulings. |
| `CAVE-GROUND-DOC-DRIFT-1221` | P3 / **fixed** | `node tests/cave-ground.cjs` passes 25 rooms / 1,004 columns; document said 1,006. | Evidence record was stale; no player impact. | Document now records all declared columns and the current 1,004 result. |
| `ALPHA-BOW-CONTRACT-INVERTED-1221` | P1 / **new open** | `tests/alpha-bow-persist-contract.cjs` requires `alphaBowed=1` followed by `persist()` at ceremony start; `alphaBowBegin()` does exactly that. | Reload after start suppresses the entire covenant ceremony forever while the test reports PASS. | Replace completion boolean with persisted resumable phase/progress; acknowledge only after rise/finish; fault-inject every phase and make the contract reject early finalization. |
| `TALLYMAN-RECOVERY-1211` | P1 / **reproduction corrected, open** | `entities.js` tame path zeroes velocity and returns; reload reapplies tame; `sage-motion.js` walk pose is unreachable. | Agent stays kneeling/stationary rather than sliding randomly; there is still no intentional recovery/help beat. | Persist kneel→rise→face→grounded purposeful walk/help; reload every phase; no duplicate rewards. |

## Carried P1 ledger

| ID | Confirmed state | Required acceptance |
|---|---|---|
| `VOLT-GIFT-SWEEP-1218` | current-version partial saves bypass repair and retain purchase copy/path | free Pack invariant independent of story version; all five locales; fault-injected partial saves |
| `MISSION-ATOMIC-REWARD-1216` | Ratchet cell, charge, flags, quest, Pack and spare writes are split | one cloned transaction; rollback/resume and exactly-once presentation |
| `ALPHA-OFFER-ATOMIC-1220` | quest persists active before dialogue acknowledgment in both paths | persisted pending→shown→acknowledged, replay exactly once |
| `ALPHA-REWARD-ATOMIC-1218` | battery persists mid-bundle before Pack/equip/scrap | one atomic completion/reward/ceremony commit |
| `OBJECTIVE-RECALL-1211` | HUD, map/route and errands use separate authorities | one localized `{what,why,destination,room}` resolver everywhere |
| `GENERIC-BODY-CONTACT-1207` | boss body AABB plus exclusions remains | positive per-kind/state active volumes; safe passive overlaps at 30/60/120 |
| `BOSS-RATE-PARITY-1211` | no complete fixed-seed fight traces | NULLFANG/Alpha/TALONHOST traces at 30/60/120 through purification |
| `COMBAT-DEVICE-EVIDENCE-1218` | source owns feedback ingredients only | audible mix, controller, Android and iPhone physical sessions |
| `TALON-TURN-1211` | `Math.max(0.35, abs(fv))` still card-squashes boss | volume-preserving approved-art turn with COM/feet/optic/collider frames |
| `EYE-AUTHORITY-GAPS-1214` | 20 hostile cells remain unmapped | pixel-measure 12 roll, 6 wild-sit, 2 TALLYMAN hit cells; never guess/regenerate |
| `EYE-CURE-CONTRACT-1220` | guardian restore immediately purges born wisps | stop glow/emission immediately; born wisps fade ≤1.875 s; purge only removal/teleport/room change |
| `FILM-AUDIO-OWNERSHIP-1213` | ritual element remains muted/defaultMuted | one audio owner for natural end, skip, failure, abort, tab loss and return |
| `MANHWA-ROUTE-SWEEP-1218` | pages 12–13 and 23–32 retain purchase/identity/order conflicts | refire/exclude only contradictions; preserve unaffected approved pages |
| `AERIE-PERCH-PARITY-1218` | approved 1774×887 art shows three; runtime defines two | measure center girder, exactly three live surfaces, desktop/phone land/depart proof |
| `B4-MIGRATION-1213` | static wall migration passes only | real serialized v3 B3→B4→B5→B4→B3 with death/reload/pouch |
| `CAVE-OUTCOME-CENSUS-1220` | geometry passes; distinct runtime outcomes remain uncensused | 25-row runtime-selected action/payoff/persistence/revisit/route/override ledger |
| `ACCESSIBILITY-REMAINDER-1220` | root language/direction and focus fixed; canvas status absent | localized non-flooding live mirror, forced colors, focus return, AT/touch/RTL proof |

## Story, cave and manhwa assessment

The canonical playable order remains:

`wake → Ratchet battery → permanent free Volt Pack + spare cell → Cradle →
GRAVEHORN → raw marble → forge Purifier → CHIME → TALLYMAN → NULLFANG →
Chapter Two hatch`

Alpha remains optional after NULLFANG. Static contracts preserve this route.
They do not prove the ordinary-input journey. Chapter One caves retain authored
purposes in source, while the full 25-room runtime-selected outcome/reload
census remains open. FS3 and SW6→SW7→SW8 are later mandatory approaches, not
optional Chapter One redesign targets.

`assets/manhua/chapters.json` validates seven chapters and 29 image references.
Structural validity is not narrative parity: pages 12–13 retain Pack invoice
language, page 13 misidentifies the Agent/Sage relationship, and draft pages
23–26 precede CHIME pages 30–32.

## Art, motion, VFX and combat assessment

| Area | Verified source/native evidence | Open gate |
|---|---|---|
| Hero/enemies | approved pose inventories remain present; no Dec21 asset delta | no live starts/stops/feet/contact/phone sequence |
| Alpha | dedicated idle/bite/claw/clinch/free/howl/leap/recoil/roar/turn sources and broad runtime strips | ceremony/resume and live wolf cadence unverified |
| NULLFANG | approved motion/audio/ritual inventory remains | lion motion, attack telegraphs, hit feel and cinematic return could not render |
| TALONHOST/Aerie | 120 contracted eye anchors; native Aerie inspected | 35% turn squash; missing center surface; no live scale/collision proof |
| Infection eyes | red ordinary / purple boss classification and finite lifespan source remain | 20 anchors; guardian fade parity; live occlusion/trail-end blocked |
| Hit feel/stats | static contract covers HP/defense/rate/power, flash, debris, recoil, hit-stop, sound calls, log, charged ≥2× | no physical audio/haptics or complete boss-rate equivalence |
| Purification | hold/cancel/retry and white/dark/golden source sequence remains | no browser run, audible film ownership or real-input retry proof |

Native art inspection is not gameplay-size approval. The Aerie visibly contains
the intended third central structure while runtime `AERIE.dishes` still lists
two surfaces. The Alpha strip remains detailed and on-model; its existence does
not certify paw contact or cadence.

## Verification commands

| Command | Result |
|---|---|
| `npm ci` | pass |
| `node tests/story-authority-contract.cjs` | pass, including new Agent/Unsung assertion |
| `node tests/language-root-contract.cjs` | pass |
| `node tests/combat-impact-contract.cjs` | pass |
| `node tests/studio-authority-contract.cjs` | pass |
| `node tools/validate-comics.cjs` | pass: 7 chapters / 29 references |
| `node tests/cave-ground.cjs` | pass: 25 caves / 1,004 floor columns |
| `npm run build` | pass: four pages |
| `npm run app:pack` | pass: 304.3 MB |
| full `tools/studio/audit.py` | 53 pass; 325 infrastructure-blocked |
| continuous ordinary-input campaign | not executed |

## Release blockers and non-claims

- This is **HOLD P1**, not approval to merge or deploy.
- No uninterrupted ordinary-input Chapter One completion occurred.
- No live gameplay-size frame, audible-mix, device, touch, haptic,
  screen-reader, RTL assistive-technology or high-contrast session occurred.
- Static/native asset inspection is not animation, collision or composition approval.
- The Alpha bow contract's PASS is not positive evidence; it codifies the bug.
- Browser launch failures are infrastructure blockers, not gameplay failures.
- Approved assets must not be regenerated to solve runtime mapping, collision,
  state, animation, eye-anchor or audio-ownership defects.
- Never integrate `codex/studio-review-2026-12-12`; its large files are known
  to be truncated.

The review branch alone is published. Production was neither merged nor
deployed. Remote content/tree readback is recorded beside this report after
publication.
