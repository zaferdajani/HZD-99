# CLAWBYTE senior studio review — 2026-12-22

## Decision

**HOLD — P1.** Production and integration did not move after the December 21
review. `main`, `odyssey`, and `claude/clawbyte-repo-migration-byhyl8` remain at
`ba96616eaef24c12aa9a3b1a0f6a62272960a218`; this review is based once on the
verified December 21 review head
`71caff2ed68aada1c7eca91dca0be042d498b4bd`.

This run fixed one bounded, player-facing canon drift without regenerating art:
active five-language copy now consistently identifies TALLYMAN, LEASH, and
SMOKER as the Eye's **Agents**, not keepers, guardians, or Sages. The matching
story sheet, script, cave authority, world documents, machine-readable story
authority, generated pages, and regression contract were updated together.

No branch was merged and nothing was deployed. Existing approved hero, enemy,
boss, sword, crystal, manhwa, audio, and ritual-film assets were preserved.

## Pin and scope

| Item | Evidence |
|---|---|
| Production / integration | `main`, `odyssey`, integration = `ba96616eaef24c12aa9a3b1a0f6a62272960a218` |
| Previous verified review | `codex/studio-review-2026-12-21` = `71caff2ed68aada1c7eca91dca0be042d498b4bd` |
| Review branch | `codex/studio-review-2026-12-22`, based once on the verified Dec21 head |
| Production / integration delta | none |
| Install | `npm ci` passed: 161 packages; `ffmpeg-static` install script remained withheld |
| Build | all four HTML outputs passed |
| Package | 2,036 assets + 2 pages; 304.3 MB |
| Full audit | 378 checks: 53 passed; 325 browser-dependent checks launch-blocked |
| Continuous ordinary-input campaign | **not run**; no browser page could be created |
| Integrated / deployed | **no / no** |

The 15 responsibilities were instantiated in three read-only senior groups:
narrative/mission (1/3/6/9/13), combat/art (4/5/8/10/12), and player/world
(2/7/11/14/15). Their independent findings were reconciled against source,
canon, the Dec21 report, and the final post-change audit.

## Evidence boundary

| Evidence class | Result |
|---|---|
| Authority/source | pipeline, roles, canon, Dec21 report/prompt, current source, tests and manifests reviewed |
| Build/package | passed |
| Browser-free | 53 audit checks passed |
| Browser-backed | 325 launch-blocked: `/usr/bin/chromium` delegates to absent `/usr/lib/chromium/chromium` |
| Staged scenarios | not executed after browser launch failed; no staged state is called a playthrough |
| Ordinary-input campaign | not executed; no room/position/state injection is called a playthrough |
| Graphics | current Alpha and NULLFANG assets inspected at native/source scale; no current live gameplay-size composite |
| Motion/VFX | source/native strips inspected; consecutive live 960x540 and phone frames blocked |
| Physical devices | no speaker/headphone, controller motor, phone vibration, touch, screen-reader or high-contrast session |
| Media | prior metadata/tail evidence remains; audible runtime ownership not verified |

Every one of the 325 failed audit entries contains the same missing-browser
launch error before a page exists. They are **infrastructure-blocked**, not
gameplay failures or passes. Lossless per-check logs are archived in
`automated-final/raw-logs.tar.gz`; `AUTOMATED.md`, `results.json`, and
`served-identity.json` remain readable beside it.

## Fifteen senior role verdicts

| # | Responsibility | Verdict | Evidence-backed reason |
|---|---|---|---|
| 1 | Cinematic Designer | HOLD P1 | Ritual film audio ownership/fade and return remain unverified; no live playback. |
| 2 | Player Systems | HOLD P1 | Current-version partial saves can still reach the obsolete Pack purchase path. |
| 3 | Quest Craft | HOLD P1 | Geometry passes, but the 25-room runtime-selected cave outcome census is absent. |
| 4 | Encounter Designer | HOLD P1 | Shared boss contact still starts from broad body overlap, not positive active states. |
| 5 | Boss Designer | HOLD P1 | TALONHOST turn still squashes to 35% width; complete 30/60/120 fights are absent. |
| 6 | Campaign Mission Director | HOLD P1 | Static order passes; no uninterrupted fresh-save Chapter One run exists. |
| 7 | Mission Producer | HOLD P1 | Lineage/build/package are sound; live gameplay, device, and release gates remain blocked. |
| 8 | Character Artist | HOLD P1 | Approved inventories remain; live grounding, contacts, silhouette and transitions are unapproved. |
| 9 | Cinematic Director | HOLD P1 | Draft manhwa retains Pack invoice, identity, and CHIME/TALLYMAN order contradictions. |
| 10 | VFX Artist | HOLD P1 | Eye trails are finite in source, but 20 hostile cells lack anchors and guardian cure purges wisps. |
| 11 | World Technical Director | HOLD P1 | Aerie art has three perches while runtime maps two; legacy traversal is unplayed. |
| 12 | Combat Engineer | HOLD P1 | Static hit-feel/stats pass; physical feedback and full-fight rate parity are absent. |
| 13 | Mission Engineer | HOLD P1 | Ratchet/Alpha writes remain non-atomic; Alpha bow contract enforces early finalization. |
| 14 | NPC Engineer | HOLD P1 | Purified TALLYMAN remains stationary/kneeling; authored recovery never runs. |
| 15 | UI Engineer | HOLD P1 | Language/root/focus protections remain; live status, forced colors, AT and touch proof remain open. |

## New bounded fix

| ID | Severity / status | Evidence | Consequence | Fix / acceptance |
|---|---|---|---|---|
| `AGENT-NAMING-SWEEP-1222` | P1 / **fixed + contract** | Active five-locale Ratchet copy called TALLYMAN a keeper/guardian; cave authority called LEASH “Pack Sage”; later Hum copy called SMOKER a keeper. Canon says robed operatives are the Eye's Agents; animal guardians are Sages. | Player-facing identity contradicted the owner and could reintroduce an Agent/Sage story split. | Updated five-language runtime strings, source authority, machine story data and all generated pages. Contract now requires Agent terms for 5 TALLYMAN lines, 20 SMOKER identity lines and LEASH authority, and rejects the obsolete terms. |

The change is terminology-only. It does not alter quest order, combat balance,
animation, assets, save keys, or level geometry.

## Carried P1 ledger

| ID | Confirmed state | Required acceptance |
|---|---|---|
| `VOLT-GIFT-SWEEP-1218` | current-version partial saves bypass repair and retain a purchase path | free Pack invariant independent of story version; five locales; fault-injected partial saves |
| `MISSION-ATOMIC-REWARD-1216` | Ratchet cell, charge, flags, quest, Pack and spare writes are split | one cloned transaction; rollback/resume; exactly-once presentation |
| `ALPHA-OFFER-ATOMIC-1220` | quest persists active before dialogue acknowledgment | persisted pending -> shown -> acknowledged, replay exactly once |
| `ALPHA-REWARD-ATOMIC-1218` | battery persists mid-bundle before Pack/equip/scrap | one atomic completion/reward/ceremony commit |
| `ALPHA-BOW-CONTRACT-INVERTED-1221` | test requires final completion at ceremony start | resumable ceremony phase; final acknowledgment only after completion; reject early finalization |
| `OBJECTIVE-RECALL-1211` | HUD, map/route and errands use separate authorities | one localized `{what,why,destination,room}` resolver |
| `TALLYMAN-RECOVERY-1211` | tame path zeros velocity and leaves the Agent kneeling | persisted kneel -> rise -> face -> grounded walk/help; reload-safe |
| `GENERIC-BODY-CONTACT-1207` | boss body AABB plus exclusions remains | positive per-kind/state active volumes; safe passive overlaps at 30/60/120 |
| `BOSS-RATE-PARITY-1211` | no complete fixed-seed fight traces | NULLFANG/Alpha/TALONHOST traces at 30/60/120 through purification |
| `COMBAT-DEVICE-EVIDENCE-1218` | source owns feedback ingredients only | audible mix, controller, Android and iPhone physical sessions |
| `TALON-TURN-1211` | `Math.max(0.35, abs(fv))` still card-squashes boss | volume-preserving approved-art turn with COM/feet/optic/collider frames |
| `EYE-AUTHORITY-GAPS-1214` | 20 hostile cells remain unmapped | pixel-measure 12 roll, 6 wild-sit, 2 TALLYMAN hit cells; never guess/regenerate |
| `EYE-CURE-CONTRACT-1220` | guardian restore immediately purges born wisps | stop glow/emission immediately; born wisps fade <=1.875 s; purge only removal/teleport/room change |
| `FILM-AUDIO-OWNERSHIP-1213` | ritual element remains muted/defaultMuted | one audio owner for natural end, skip, failure, abort, tab loss and return |
| `MANHWA-ROUTE-SWEEP-1218` | pages 12-13 and 23-32 retain purchase/identity/order conflicts | refire/exclude contradictions only; preserve unaffected approved pages |
| `AERIE-PERCH-PARITY-1218` | approved art shows three; runtime defines two | measure center girder; exactly three live surfaces; desktop/phone proof |
| `B4-MIGRATION-1213` | static wall migration passes only | serialized v3 B3 -> B4 -> B5 -> B4 -> B3 with death/reload/pouch |
| `CAVE-OUTCOME-CENSUS-1220` | geometry passes; distinct runtime outcomes uncensused | 25-row runtime-selected action/payoff/persistence/revisit/route/override ledger |
| `ACCESSIBILITY-REMAINDER-1220` | root language/direction/focus fixed; canvas status absent | localized non-flooding live mirror, forced colors, focus return, AT/touch/RTL proof |

## Story, cave and manhwa assessment

The canonical playable order remains:

`wake -> Ratchet battery -> permanent free Volt Pack + spare cell -> Cradle ->
GRAVEHORN -> raw marble -> forge Purifier -> CHIME -> TALLYMAN -> NULLFANG ->
Chapter Two hatch`

Alpha remains optional after NULLFANG. Static contracts preserve this route but
do not prove the journey under ordinary input. Chapter One cave source retains
authored purposes; the complete 25-room runtime-selected outcome/reload census
is still open. FS3 and SW6 -> SW7 -> SW8 remain later mandatory approaches, not
optional Chapter One redesign targets.

`assets/manhua/chapters.json` validates seven chapters and 29 references.
Structural validity is not narrative parity: Pack invoice language, Agent/Sage
identity conflicts, and draft CHIME/TALLYMAN ordering remain in the specified
page ranges. The naming fix does not claim the art panels were corrected.

## Art, motion, VFX and combat assessment

| Area | Verified source/native evidence | Open gate |
|---|---|---|
| Hero/enemies | approved pose inventories remain; no Dec22 upstream asset delta | no live start/stop, feet, contact, gameplay-size or phone sequence |
| Alpha | dedicated wolf pose/motion sources remain detailed and on-model | live cadence, collision and ceremony resume unverified |
| NULLFANG | approved lion motion/audio/ritual inventory remains | attack motion, hit feel and cinematic return could not render |
| TALONHOST/Aerie | 120 contracted eye anchors; native Aerie still indicates three surfaces | 35% turn squash; missing center surface; no live proof |
| Infection eyes | red ordinary / purple boss classification and finite lifetime source remain | 20 anchors; guardian fade parity; live occlusion/trail ending blocked |
| Hit feel/stats | static contract covers stats, flash, debris, recoil, hit-stop, sound calls, logging and charged >=2x | no physical audio/haptics or complete fight-rate equivalence |
| Purification | hold/cancel/retry and white/dark/golden source sequence remains | no live run, audible film ownership or ordinary-input retry proof |

Native art inspection is not gameplay-size approval. A historical Alpha
screenshot was not treated as current evidence, and no asset was regenerated
to paper over runtime animation, mapping, collision, or state-machine defects.

## Verification commands

| Command | Result |
|---|---|
| `npm ci` | pass: 161 packages |
| `node --check` on changed JavaScript | pass |
| `node tests/story-authority-contract.cjs` | pass, including TALLYMAN/LEASH/SMOKER Agent assertions |
| `node tests/language-root-contract.cjs` | pass |
| `node tests/combat-impact-contract.cjs` | pass |
| `node tests/studio-authority-contract.cjs` | pass |
| `node tools/validate-comics.cjs` | pass: 7 chapters / 29 references |
| `node tests/cave-ground.cjs` | pass: 25 caves / 1,004 floor columns |
| `npm run build` | pass: four pages |
| `npm run app:pack` | pass: 2,036 assets + 2 pages, 304.3 MB |
| final full `tools/studio/audit.py` | 378 total: 53 pass; 325 missing-browser launch-blocked |
| continuous ordinary-input campaign | not executed |
| `git diff --check` | pass before report closure |

## Release blockers and non-claims

- This is **HOLD P1**, not approval to merge or deploy.
- No uninterrupted ordinary-input Chapter One completion occurred.
- No current live gameplay-size frame, audible mix, touch, haptic,
  screen-reader, RTL assistive-technology or high-contrast session occurred.
- Static/native asset inspection is not animation, collision, composition, or
  finite-eye-trail approval.
- The Alpha bow contract's PASS is not positive evidence; it codifies the bug.
- Browser launch failures are infrastructure blockers, not gameplay failures.
- Approved assets must not be regenerated to solve runtime mapping, collision,
  state, animation, eye-anchor, or audio-ownership defects.
- Never integrate `codex/studio-review-2026-12-12`; its large files are known
  to be truncated.

Only this review branch is to be published. Production remains untouched.
Remote byte/tree readback is recorded beside this report after publication.
