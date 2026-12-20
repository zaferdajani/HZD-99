# Single Claude integration prompt — 2026-12-20

You are the senior integration engineer for `zaferdajani/HZD-99`. Integrate
the evidence-backed work from `codex/studio-review-2026-12-20` into your own
fresh integration branch. Read, in order:

1. `AGENTS.md`
2. `CLAUDE.md`
3. `docs/DEVELOPMENT_AUTHORITY.md`
4. `docs/STORY_CANON.md`
5. `docs/CAVES_CH1.md`
6. `docs/studio/PIPELINE.md`
7. `docs/studio/roles.json` and every role file it names
8. `docs/studio/runs/2026-12-20/REPORT.md`
9. `docs/studio/runs/2026-12-20/automated-final/AUTOMATED.md` and the lossless
   raw-log archive beside it

Do not paraphrase this prompt into a plan and stop. Implement the ordered,
bounded fixes, build, test, preserve evidence, and report exact outcomes.

## Hard branch and safety rules

- Base once on the current verified integration authority. Cherry-pick or
  port the December 20 review changes; do not merge production into the review
  branch and do not rewrite other authors' work.
- Never use `codex/studio-review-2026-12-12`; its large files are truncated.
- Do not merge to `main`, `odyssey`, or the production/integration branch and
  do not deploy. Push only your integration branch for review.
- Preserve the December 19 turned-hit Volt fix and December 20 accessibility
  language/root/canvas fix with their contracts.
- Do not regenerate approved hero, Alpha, wolf, TALONHOST, Aerie, sword,
  crystal, comic, sound, or purification-film assets to repair runtime logic.
- Never guess eye coordinates, colliders, ground surfaces, or platform
  locations from filenames. Measure the approved pixels and inspect the live
  composite at 960×540 and phone size before committing geometry.
- Keep generated HTML derived from source. After source changes run the build
  for all four pages and repack the app.
- Preserve unrelated dirty-worktree changes. Abort on unresolved conflict
  markers or suspiciously shortened `js/game.js` / generated HTML.

## Canon and non-negotiable route

The Chapter One authority is:

`wake → Ratchet letter/battery repair → permanent free Volt Pack + spare cell
→ save pod → GRAVEHORN → raw marble → Ratchet forges the Purifier → CHIME
→ TALLYMAN → NULLFANG purification → Chapter Two hatch`

Alpha is optional and is offered only after NULLFANG. It must have a complete
backstory, den lead, purification purpose, resumable covenant ceremony, and an
atomic reward bundle. It never blocks the main route.

FS3 is the mandatory spider gauntlet/pod before WIDOWLOOM. SW6→SW7→SW8 is
the mandatory canal/weir approach to MIREJAW and SW8 has the pod. Do not call
or redesign them as optional Chapter One caves.

## Mandatory implementation order

### P0 — preserve verified bounded fixes

1. Keep `combatTurnWindowStep()` before every GRAVEHORN/MIREJAW custom return.
   A turned hit earns 0 Volt; the timer closes/clamps; the next legal hit earns
   exactly 11 at 30/60/120 Hz.
2. Keep the December 20 `setLanguage()` / `syncDocumentLanguage()` authority.
   Stored, keyboard, and touch changes must update root `lang`/`dir`, localized
   canvas name, focus target, and visible focus. Do not bypass the setter.
3. Keep `tests/combat-impact-contract.cjs` and
   `tests/language-root-contract.cjs` green.

### P1 — make Ratchet and Alpha state atomic and canonical

1. Replace Ratchet's split restoration/gift writes with one recoverable cloned
   save transaction covering: cell consumption, NPC charged/awake/repaired,
   release phase, permanent free Volt Pack, tutorial flags, forge quest, and
   spare battery. Commit once; presentation follows the commit.
2. Enforce the free-Pack invariant independently of coarse `storyVersion`.
   Repair current-version partial saves such as
   `{storyVersion:4,ratchetRepaired:1,opTold:1,opPod:1,tut:1,heal:0}`.
3. Remove every reachable purchase/cost/counter/invoice version of the Pack in
   all five locales. The gift costs no scrap and requires no backtracking.
4. Unify both Alpha-offer paths behind persisted
   `pending → shown → acknowledged` phases. A termination before any page is
   acknowledged must resume the backstory and den lead exactly once.
5. Make Alpha completion atomic: boss/quest completion, cell, friendly pack,
   Pack arm, equip state, 60 scrap, and ceremony phase commit together.
6. Replace early final `alphaBowed=1` with a resumable ceremony phase/progress.
   Reload during start, back-step, bow, or hold resumes coherently and never
   duplicates rewards.
7. Add failure-injection tests after every former persistence boundary. Each
   case must roll back or resume to the complete exactly-once result.

### P1 — unify objective and NPC recovery behavior

1. Create one localized objective resolver returning
   `{what, why, destination, room}`. HUD, pause, map, route arrows, reload, and
   language change must consume the same value.
2. Cover partial story boundaries, including the state where HUD currently
   points to CHIME while map/route points above Ratchet's camp.
3. Route TALLYMAN through a persisted authored recovery before generic calm AI:
   `kneel → rise → face Haya → grounded purposeful walk/help → stable friend`.
   Resume every phase after reload. Do not slide a sleep pose, potter randomly,
   or duplicate cell/map/gift rewards.

### P1 — complete cave evidence before redesign

Create a 25-row runtime-selected cave census containing room ID, entrance,
authored action, distinct payoff, persistence key, reload/revisit consequence,
mandatory/optional route role, runtime override, and evidence class. The tagged
set is:

`CV1,CV1B,CV2,CV3,GA1,GA1T,GA1D,GA2,GA2T,GA2D,GB1,GB1T,GB1D,
GC1,GC1T,GC1D,GD1,GD1T,GD1D,GX1,GX1T,GX1D,GE1,GE1T,GE1D`.

Account for runtime replacements, especially sewer GB1. Do not infer meaning
from ground coverage or the shared grotto/tunnel/deep template. Preserve all
canonical Chapter One purposes and all mandatory later approaches. Make no
room redesign until the census identifies one bounded, player-visible defect.

### P1 — combat fairness, boss rate parity, and motion

1. Replace the shared guardian whole-body damage fallback with a positive
   per-kind/per-state active-contact table. Idle, tell, turn, rise, landing,
   and recovery overlaps are safe unless explicitly active. Active colliders
   match the displayed limb/body volume.
2. Add fixed-seed complete-fight traces for NULLFANG, Alpha, and TALONHOST at
   30/60/120 Hz. Compare state transitions, active contacts, player damage,
   boss damage, and terminal purification state within declared tolerances.
3. Replace TALONHOST's 35%-width turn squash with a volume-preserving turn
   using approved art. Preserve center of mass, feet, optic, silhouette, and
   collider through ground, air, takeoff, and landing turns.
4. Do not solve runtime turn/ground/contact defects by regenerating art.

### P1 — finish finite infection-eye authority and cure behavior

Ordinary infected creatures use red eyes; bosses, minibosses, Agents, Sages,
and Alpha use purple. Keep these existing limits: 1.125–1.875-second wisps,
quality caps 90/170/260/320, no smoke under 10 px/s, teleport over 90 px clears,
speed over 520 px/s suppresses the thread, reduced motion keeps glow but no
smoke, and no guessed center fallback.

1. Pixel-measure approved assets and add anchors for exactly 20 uncovered
   hostile cells:
   - `wolfRoll12`: 12 cells in
     `assets/characters/beasts/wolf_roll12.webp`
   - `wolfSit6`: 6 cells in
     `assets/characters/beasts/wolf_sit6.webp`; the runtime `sitWild` path is
     hostile. Tame/calm sit remains suppressed by actor classification.
   - `agTallyHitHigh`: 1 cell
   - `agTallyHitLow`: 1 cell
2. Enforce the established cure contract: immediately stop new emission and
   infected glow, retain already-born wisps to fade for at most 1.875 seconds,
   then reach zero. Guardian and generic cure must match.
3. Preserve immediate purge for teleport, removal, and room change. Reduced
   motion has zero wisps.
4. Add shared contracts proving `newBorn=0`, `midFade>0`, `end=0`, no infected
   glow after cure, and no tame/wild classification leak.

### P1 — Aerie and legacy-save traversal

Approved `assets/backgrounds/talon_aerie.webp` contains three intended perches;
runtime currently defines two. Inspect live 960×540 and phone composites and
measure the visible center girder. Add only the missing verified solid surface;
never guess an invisible platform. Preserve the raised B5 west sill.

Acceptance requires ordinary-input landing/departure on exactly three visible
perches, B3→B4→B5→B4→B3, boss encounter, death/respawn/pouch/reload, and a real
serialized v3 save whose wall remains open without embedding or resealing.

### P1 — manhwa parity and cinematic/audio ownership

1. Use the real manifest `assets/manhua/chapters.json`; there is no
   `assets/manhua/edition.json`.
2. Inspect pages 12–13, 23–26, and 30–32. Reuse approved unaffected pages.
   Refire or exclude only material that depicts Pack purchase/invoice, places
   TALLYMAN as the Sage, or orders TALLYMAN before CHIME.
3. Publishable order is:
   `free gift → GRAVEHORN/raw marble/forge → CHIME → TALLYMAN → NULLFANG →
   optional Alpha`.
4. `node tools/validate-comics.cjs` proves manifest integrity only. Add a
   separate narrative-parity contract and review the sequence at phone size.
5. Keep the approved 13.25-second NULLFANG ritual asset. It already contains
   AAC, fades to about −48 dB at 12.0–12.5 s, reaches silence by 12.5 s, and
   picture black by about 12.833 s. Do not regenerate it to fix runtime audio.
6. Implement one film-audio owner: after a valid user gesture, honor global
   mute, duck/fade the prior score, let the film soundtrack own the cut, and
   restore the correct prior state on natural end, hold-skip, decode failure,
   abort, tab loss, and return. No hard cut, double score, forced unmute,
   silent gap, or stale restoration.

### P1 — accessibility remainder

Preserve the fixed root `lang`/`dir`, localized canvas name, focus target, and
visible focus. Add a localized live-status mirror for objective, dialogue,
prompt, reward, and critical combat/story state without flooding announcements.
Add forced-colors/high-contrast handling and reliable focus return after DOM
overlays. Validate all five locales, Arabic RTL, keyboard-only, a real screen
reader, phone touch, progressive text, and reduced motion. Do not claim full
accessibility from the browser-free contract.

### P1 — physical combat/device evidence

Static code already owns white flash, metal/screw debris, two-source impact
audio calls, recoil, knockback, hit-stop, shake, damage logging, gamepad rumble,
and touch/native vibration. Verify normal claw, charged claw, and sword hits on
named speakers/headphones, controller motors, Android vibration, and iPhone
native haptics. Charged hits must be stronger and longer but bounded and not
fatiguing. Record the stat/damage log and observed output; do not call unit
coverage a physical-device pass.

## Evidence rules

- “Pass” requires the exact behavior observed by the appropriate evidence
  class. Source presence is not live motion, staged state is not a playthrough,
  native art is not gameplay-size composition, and a media waveform is not an
  audible runtime test.
- A browser launch failure is **blocked/not executed**, never a gameplay fail
  or pass.
- The uninterrupted Chapter One certificate must start from a cleared save and
  use ordinary player input. Do not inject rooms, positions, flags, inventory,
  health, bosses, or rewards. Do not segment or developer-stop it.
- Keep scripted focused scenarios separate from the uninterrupted campaign.
- Inspect consecutive frames at 960×540 and phone size for motion, feet,
  contacts, optics, collision, UI, text, and manhwa panels.
- Log exact commands, commit SHAs, tree SHAs, counts, device/browser names,
  and every blocked or unverified scope.

## Required gates

1. `npm ci`
2. `npm run build`
3. `npm run app:pack`
4. `node tests/language-root-contract.cjs`
5. Ratchet and Alpha fault-injection/transaction contracts
6. objective-authority and TALLYMAN recovery/reload contracts
7. eye-anchor/cure contracts, TALONHOST turn contract, combat contact/rate tests
8. `node tools/validate-comics.cjs` plus the new narrative-parity contract
9. `node tests/aerie.cjs` plus B4 migration and real legacy-save traversal
10. full `tools/studio/audit.py` run with raw logs
11. uninterrupted fresh-save Chapter One ordinary-input run
12. desktop/phone gameplay-size capture and named physical-device sessions

If a required executable/device is absent, publish the honest blocker and do
not fabricate a pass. Do not perform speculative source edits that require
live geometry or pixel measurement you cannot obtain.

## Deliverables

- One fresh integration branch only; no production merge/deploy.
- Source changes, regression/failure-injection contracts, all four rebuilt
  HTML pages, and repacked app output where tracked.
- Updated 25-room cave census, manhwa parity matrix, animation/VFX/contact
  matrix, and evidence boundary.
- Full raw audit evidence and uninterrupted campaign evidence when runnable.
- A final Markdown report listing every finding as fixed/open/blocked with
  exact paths, reproduction, consequence, acceptance result, and non-claims.
- Before publishing, fetch the branch back and compare every changed path's
  byte count and SHA-256 against local. Any shorter or different remote blob is
  corrupt. Verify zero conflict markers/prefix truncation and exact local/remote
  tree equality.

