# CLAWBYTE senior studio review — 2026-12-23

## Decision

**HOLD — P1.** Production and integration did not move after the December 22
review. `main`, `odyssey`, and `claude/clawbyte-repo-migration-byhyl8` remain at
`ba96616eaef24c12aa9a3b1a0f6a62272960a218`; this review is based once on the
verified December 22 review head
`f6bfe172e910fb2b45d534d307e54f42b8459a7b`.

This run closed one bounded continuation of the Dec22 Agent-naming sweep:

1. `docs/handoff/REBUILD_PROMPT.md` no longer describes SMOKER as a
   “smoke-keeper”; it identifies him as the Eye's Agent.
2. `docs/logbook/cast.json` now says Haya meets the Eye's Agent SMOKER and
   **purifies** VENOMSPIRE, the scorpion Sage, rather than “freeing” it.
3. `tests/story-authority-contract.cjs` now reads both active authority files,
   requires the corrected wording, and rejects the superseded identity.

No runtime, save, geometry, combat, artwork, animation, audio, manhwa image, or
generated game page was changed. Approved assets were preserved. No production
branch was merged and nothing was deployed.

## Pin and scope

| Item | Evidence |
|---|---|
| Production / integration | `main`, `odyssey`, integration = `ba96616eaef24c12aa9a3b1a0f6a62272960a218` |
| Previous verified review | `codex/studio-review-2026-12-22` = `f6bfe172e910fb2b45d534d307e54f42b8459a7b` |
| Review branch | `codex/studio-review-2026-12-23`, based once on the verified Dec22 head |
| Production / integration delta | none |
| Install | `npm ci` passed: 161 packages; `ffmpeg-static` install script remained withheld |
| Build | all four HTML outputs passed |
| Package | 2,036 assets + 2 pages; 304.3 MB |
| Full audit | 378 checks: 53 passed; 325 browser-dependent checks launch-blocked |
| Continuous ordinary-input campaign | **not run**; no browser page could be created |
| Integrated / deployed | **no / no** |

All 15 responsibilities were instantiated in three read-only senior groups:
narrative/mission (1/3/6/9/13), combat/art (4/5/8/10/12), and player/world
(2/7/11/14/15). Their separate verdicts were reconciled against source, canon,
the Dec22 report, native assets, targeted contracts, and the final audit.

## Evidence boundary

| Evidence class | Result |
|---|---|
| Authority/source | pipeline, 15 roles, canon, Dec22 report/prompt, current source, tests and manifests reviewed |
| Build/package | passed |
| Browser-free | 53 audit checks passed |
| Browser-backed | 325 launch-blocked: `/usr/bin/chromium` delegates to absent `/usr/lib/chromium/chromium` |
| Staged scenarios | could not create a page; no staged state is called a playthrough |
| Ordinary-input campaign | not executed; no room/position/state injection is called a playthrough |
| Graphics | current Alpha prowl and NULLFANG swipe strips inspected at native scale; no current gameplay-size composite |
| Motion/VFX | source/native strips inspected; consecutive live 960x540 and phone frames blocked |
| Physical devices | no speaker/headphone, controller motor, phone vibration, touch, screen-reader or high-contrast session |
| Media | prior metadata/tail evidence remains; audible runtime ownership not verified |

All 325 failed audit entries contain the same missing-browser launch error before
a page exists. They are **infrastructure-blocked**, not gameplay failures or
passes. Lossless per-check logs are archived in
`automated-final/raw-logs.tar.gz`; `AUTOMATED.md`, `results.json`, and
`served-identity.json` remain readable beside it.

## Fifteen senior role verdicts

| # | Responsibility | Verdict | Evidence-backed reason |
|---|---|---|---|
| 1 | Cinematic Designer | HOLD P1 | Ritual video remains force-muted/default-muted; no live fade, duck, restore, skip or interruption evidence. |
| 2 | Player Systems | HOLD P1 | Current-version partial saves can still reach the obsolete Pack purchase path; objective authorities split. |
| 3 | Quest Craft | HOLD P1 | Cave geometry passes, but the 25-room runtime-selected outcome/persistence census is absent. |
| 4 | Encounter Designer | HOLD P1 | Shared boss damage still begins from broad body overlap rather than positive active states. |
| 5 | Boss Designer | HOLD P1 | TALONHOST still narrows to 35% on turn; complete 30/60/120 boss fights are absent. |
| 6 | Campaign Mission Director | HOLD P1 | Static order passes; no uninterrupted fresh-save Chapter One run exists. |
| 7 | Mission Producer | HOLD P1 | Lineage/build/package are sound; QA landing authority still models obsolete Pack grant points. |
| 8 | Character Artist | HOLD P1 | Native pose inventories remain detailed; gameplay-size grounding, contacts and transitions are unapproved. |
| 9 | Cinematic Director | HOLD P1 | All manhwa chapters remain draft; invoice, identity and CHIME/TALLYMAN order contradictions remain. |
| 10 | VFX Artist | HOLD P1 | Finite eye rules exist, but 20 hostile cells lack anchors and guardian cure purges born wisps. |
| 11 | World Technical Director | HOLD P1 | Aerie art indicates three perches while runtime maps two; legacy traversal remains staged-only. |
| 12 | Combat Engineer | HOLD P1 | Static hit-feel/stats pass; physical feedback and complete fight-rate parity are absent. |
| 13 | Mission Engineer | HOLD P1 | Ratchet/Alpha writes remain non-atomic; Alpha bow test enforces early finalization. |
| 14 | NPC Engineer | HOLD P1 | Purified TALLYMAN is forced stationary/kneeling; authored tame walk is unreachable. |
| 15 | UI Engineer | HOLD P1 | Root language/focus protections remain; live status, forced colors, AT, RTL and touch proof remain open. |

## New and fixed findings

| ID | Severity / status | Evidence | Consequence | Fix / acceptance |
|---|---|---|---|---|
| `AGENT-NAMING-RESIDUE-1223` | P1 / **fixed + contract** | Active rebuild authority called SMOKER a “smoke-keeper”; the cast logbook said Haya “frees the scorpion sage.” Dec22's contract did not read either file. | A future integration prompt and cast export could reintroduce the exact Agent/Sage and purify/free contradiction already corrected in runtime. | Changed both authorities to Eye's Agent SMOKER and “purifies”; contract now reads and requires both. No assets changed. |
| `QA-LANDING-VOLT-DRIFT-1223` | P2 / **new open** | `js/landing.js` claims to call real grant points but splits Ratchet wake from a `volt_pack` row that cites removed `updateShop` behavior and manually sets Pack flags. | QA landing points cannot validate the real free-Pack transaction and can conceal the partial-save defect. | After implementing one production Ratchet transaction, make landing QA invoke it rather than duplicating flags; verify every landing loadout against ordinary progression. |

## Carried P1 ledger

| ID | Confirmed state | Required acceptance |
|---|---|---|
| `VOLT-GIFT-SWEEP-1218` | current-version partial saves bypass repair and retain the obsolete purchase path | free Pack invariant independent of story version; five locales; fault-injected partial saves |
| `MISSION-ATOMIC-REWARD-1216` | Ratchet explanation/quest persists before Pack and spare-cell completion | one cloned transaction; rollback/resume; exactly-once presentation |
| `ALPHA-OFFER-ATOMIC-1220` | quest persists active before dialogue acknowledgment | persisted pending -> shown -> acknowledged; replay exactly once |
| `ALPHA-REWARD-ATOMIC-1218` | battery persists mid-bundle before Pack/equip/scrap | one atomic completion/reward/ceremony commit |
| `ALPHA-BOW-CONTRACT-INVERTED-1221` | passing test requires final completion at ceremony start | resumable backing/bow/hold/rise phases; acknowledge only after completion; reject early finalization |
| `OBJECTIVE-RECALL-1211` | HUD, map/route and NPC reminders use separate authorities | one localized `{what,why,destination,room}` resolver everywhere |
| `TALLYMAN-RECOVERY-1211` | tame update forces velocity zero and draw remains kneeling | persisted kneel -> rise -> face -> grounded walk/help -> stable friend |
| `GENERIC-BODY-CONTACT-1207` | boss body AABB plus negative exclusions remains | positive per-kind/state active volumes; safe passive overlaps at 30/60/120 |
| `BOSS-RATE-PARITY-1211` | no complete fixed-seed fight traces | NULLFANG/Alpha/TALONHOST traces at 30/60/120 through purification |
| `COMBAT-DEVICE-EVIDENCE-1218` | source owns feedback ingredients only | audible mix, controller, Android and iPhone physical sessions |
| `TALON-TURN-1211` | `Math.max(0.35, Math.abs(fv))` card-squashes TALONHOST | volume-preserving turn with COM/feet/optic/collider consecutive frames |
| `EYE-AUTHORITY-GAPS-1214` | 20 hostile cells remain unmapped | pixel-measure 12 roll, 6 wild-sit, 2 TALLYMAN hit cells; never guess/regenerate |
| `EYE-CURE-CONTRACT-1220` | guardian restore immediately calls `infEyeClearOwner` | stop glow/emission immediately; born wisps fade <=1.875 s; purge only removal/teleport/room change |
| `FILM-AUDIO-OWNERSHIP-1213` | ritual element remains muted/defaultMuted | one owner for natural end, skip, failure, abort, tab loss and return |
| `MANHWA-ROUTE-SWEEP-1218` | draft pages retain purchase/identity/order conflicts | refire/exclude contradictions only; preserve unaffected approved pages |
| `AERIE-PERCH-PARITY-1218` | approved art shows three; runtime `AERIE.dishes` defines two | measure center structure; exactly three live surfaces; desktop/phone proof |
| `B4-MIGRATION-1213` | constructed-object migration passes only | real serialized v3 B3 -> B4 -> B5 -> B4 -> B3 with death/reload/pouch |
| `CAVE-OUTCOME-CENSUS-1220` | geometry passes; distinct runtime outcomes remain uncensused | 25-row runtime-selected action/payoff/persistence/revisit/route/override ledger |
| `ACCESSIBILITY-REMAINDER-1220` | root language/direction/focus fixed; gameplay status mirror absent | localized non-flooding live mirror, forced colors, focus return, AT/touch/RTL proof |

## Story, cave and manhwa assessment

The canonical playable order remains:

`wake -> Ratchet battery -> permanent free Volt Pack + spare cell -> Cradle ->
GRAVEHORN -> raw marble -> forge Purifier -> CHIME -> TALLYMAN -> NULLFANG ->
Chapter Two hatch`

Alpha remains optional after NULLFANG. Static contracts preserve this route but
do not prove it under ordinary input. `cave-ground` proves 25 cave definitions
and 1,004 declared floor columns; it does not prove 25 distinct player-visible
outcomes. FS3 and SW6 -> SW7 -> SW8 remain later mandatory approaches.

`assets/manhua/chapters.json` validates seven chapters and 29 references, but
all seven remain draft. Invoice and Agent/Sage wording remains in the cited
manifest content, and pages 23-26 still precede CHIME pages 30-32. Structural
validation is not narrative parity or gameplay reproduction.

## Art, motion, VFX and combat assessment

| Area | Verified source/native evidence | Open gate |
|---|---|---|
| Hero/enemies | approved inventories remain; no Dec23 upstream asset delta | no live starts/stops, feet, contacts, gameplay-size or phone sequence |
| Alpha | native prowl and broader pose inventory remain detailed and on-model | live wolf cadence, collision and ceremony resume unverified |
| NULLFANG | native swipe plus approved lion motion/audio/ritual inventory remain | attack motion, hit feel and cinematic return could not render |
| TALONHOST/Aerie | 120 contracted eye cells remain; art authority indicates three perch surfaces | 35% turn squash; runtime has two surfaces; no live proof |
| Infection eyes | red ordinary / purple boss classification and finite lifetime source remain | 20 anchors; guardian fade parity; live occlusion/trail ending blocked |
| Hit feel/stats | contract covers damage/defense/rate/power, flash, debris, recoil, hit-stop, sound, log and charged >=2x | no physical audio/haptics or complete fight-rate equivalence |
| Purification | hold/cancel/retry and white/dark/golden source sequence remains | no browser run, audible film ownership or ordinary-input retry proof |

Native sprite-strip inspection is not gameplay-size approval. A strip can prove
that approved pixels exist, not that feet stay grounded, contacts align, trail
smoke ends cleanly, timing feels professional, or the final composite is clear.
No asset was regenerated to mask runtime defects.

## Verification commands

| Command | Result |
|---|---|
| `npm ci` | pass: 161 packages |
| JSON parse for `docs/logbook/cast.json` | pass |
| `node tests/story-authority-contract.cjs` | pass, including rebuild/cast Agent assertions |
| `node tests/language-root-contract.cjs` | pass |
| `node tests/combat-impact-contract.cjs` | pass |
| `node tests/studio-authority-contract.cjs` | pass |
| `node tests/tutorial-clarity.cjs` | pass, staged/VM evidence only |
| `node tests/alpha-bow-persist-contract.cjs` | pass, but its early-finalization assertion is a known defect |
| `node tests/b4-wall-migration-contract.cjs` | pass, constructed-object evidence only |
| `node tools/validate-comics.cjs` | pass: 7 chapters / 29 references |
| `node tests/cave-ground.cjs` | pass: 25 caves / 1,004 floor columns |
| `npm run build` | pass: four pages |
| `npm run app:pack` | pass: 2,036 assets + 2 pages, 304.3 MB |
| final full `tools/studio/audit.py` | 378 total: 53 pass; 325 missing-browser launch-blocked |
| continuous ordinary-input campaign | not executed |

## Release blockers and non-claims

- This is **HOLD P1**, not approval to merge or deploy.
- No uninterrupted ordinary-input Chapter One completion occurred.
- No current live gameplay-size frame, audible mix, touch, haptic,
  screen-reader, RTL assistive-technology or high-contrast session occurred.
- Static/native art inspection is not animation, collision, composition, or
  finite-eye-trail approval.
- The Alpha bow contract's PASS is negative evidence because it codifies the
  early-finalization bug.
- The B4 contract proves constructed migration logic, not real legacy traversal.
- Browser launch failures are infrastructure blockers, not gameplay failures.
- Approved assets must not be regenerated to solve runtime mapping, collision,
  state, animation, eye-anchor, or audio-ownership defects.
- Never integrate `codex/studio-review-2026-12-12`; its large files are known
  to be truncated.

Only this review branch is to be published. Production remains untouched.
Remote byte/tree readback is recorded beside this report after publication.
