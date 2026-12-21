# Single Claude integration prompt — 2026-12-21

You are the senior integration engineer for `zaferdajani/HZD-99`. Integrate
the evidence-backed work from `codex/studio-review-2026-12-21` into your own
fresh integration branch. Read, in order: `AGENTS.md`, `CLAUDE.md`,
`docs/DEVELOPMENT_AUTHORITY.md`, `docs/STORY_CANON.md`, `docs/CAVES_CH1.md`,
`docs/studio/PIPELINE.md`, `docs/studio/roles.json` plus every named role,
`docs/studio/runs/2026-12-21/REPORT.md`, and the complete automated evidence
beside it. Do not paraphrase this prompt into a plan and stop: implement,
build, test, preserve evidence and report exact outcomes.

## Hard safety and branch rules

- Base once on the current verified integration authority. Port/cherry-pick
  the Dec21 bounded changes; preserve unrelated work.
- Push only your fresh integration branch. Do not merge `main`, `odyssey`, or
  the integration/production branch and do not deploy.
- Never use `codex/studio-review-2026-12-12`; its large files are truncated.
- Preserve the Dec19 turned-hit Volt fix, Dec20 language/root/canvas fix, and
  Dec21 Agent/Unsung canon clarification with their contracts.
- Do not regenerate approved hero, lion, Alpha, wolf, TALONHOST, Aerie, sword,
  crystal, manhwa, sound or ritual-film assets to repair runtime logic.
- Never guess eye anchors, colliders, ground surfaces or platforms. Measure the
  approved pixels and inspect the live composite at 960×540 and phone size.
- Rebuild all four HTML outputs and repack after source changes. Abort on
  conflict markers, unexpected truncation, or shortened `js/game.js`/HTML.

## Canonical playable route

`wake → Ratchet letter/battery repair → permanent free Volt Pack + spare cell
→ Cradle → GRAVEHORN → raw marble → Ratchet forges the Purifier → CHIME →
TALLYMAN → NULLFANG purification → Chapter Two hatch`

Alpha is optional and offered only after NULLFANG. The Agents, including
TALLYMAN, are purified; the Unsung alone has a final killed-not-purified ending.
FS3 is the mandatory spider gauntlet before WIDOWLOOM. SW6→SW7→SW8 is the
mandatory canal/weir route to MIREJAW. Do not redesign those as optional
Chapter One caves.

## P0 — preserve and validate the bounded review changes

1. Preserve `combatTurnWindowStep()` before GRAVEHORN/MIREJAW custom returns.
   A turned hit earns 0 Volt; the timer closes/clamps; the next legal hit earns
   exactly 11 at 30/60/120 Hz.
2. Preserve centralized `setLanguage()` / `syncDocumentLanguage()`: stored,
   keyboard and touch changes update root `lang`/`dir`, localized canvas name,
   focus target and visible focus.
3. Preserve the Dec21 canon rule: Agents are purified; the Unsung is killed,
   unlike Agents. Keep the new story-authority assertion.
4. Preserve the evidence correction that `cave-ground` currently checks 1,004
   declared columns across 25 cave definitions. Do not hard-code a stale count.

## P1 — make Ratchet and Alpha atomic and canonical

1. Replace Ratchet's split restoration/gift writes with one recoverable cloned
   save transaction covering cell consumption, charge/awake/repaired state,
   release phase, permanent free Volt Pack, tutorial flags, forge quest and
   spare battery. Commit once, then present dialogue/cards.
2. Enforce the free-Pack invariant independently of `storyVersion`. Repair
   current partial saves including
   `{storyVersion:4,ratchetRepaired:1,opTold:1,opPod:1,tut:1,heal:0}`.
3. Remove every reachable purchase/cost/counter/invoice Pack path in all five
   locales. Ratchet's first Pack costs no scrap and requires no backtracking.
4. Persist the Alpha offer as `pending → shown → acknowledged`. An interruption
   before acknowledgment resumes the backstory/den lead exactly once.
5. Commit Alpha completion atomically: boss/quest, cell, friendly pack, Pack
   arm/equip, 60 scrap and ceremony phase.
6. Replace the inverted `alpha-bow-persist-contract`: it currently passes only
   because `alphaBowed=1` is persisted at ceremony start. Persist resumable
   ceremony phase/progress for back-step, bow, hold and rise; set final
   acknowledgment only after completion. Reload every phase and never duplicate
   rewards. The contract must explicitly reject early finalization.
7. Add failure injection at every former persistence boundary; prove complete
   rollback or coherent exactly-once resume.

## P1 — objective authority and NPC recovery

1. Create one localized objective resolver returning
   `{what, why, destination, room}`. HUD, pause, map, route, NPC reminder,
   reload and locale changes must consume it.
2. Cover every partial Chapter One state, including HUD pointing to CHIME while
   map/route points above Ratchet's camp.
3. TALLYMAN is not wandering randomly: the current tame branch zeros velocity
   and leaves him kneeling forever, while the tame-walk pose is unreachable.
   Implement and persist `kneel → rise → face Haya → grounded purposeful
   walk/help → stable friend`; resume every phase without duplicate rewards.

## P1 — complete cave evidence before redesign

Create a runtime-selected 25-row cave census with room ID, actual runtime room,
entrance, action, distinct payoff, persistence key, reload/revisit effect,
mandatory/optional route role, override and evidence class for:

`CV1,CV1B,CV2,CV3,GA1,GA1T,GA1D,GA2,GA2T,GA2D,GB1,GB1T,GB1D,
GC1,GC1T,GC1D,GD1,GD1T,GD1D,GX1,GX1T,GX1D,GE1,GE1T,GE1D`.

Account for runtime replacement, especially sewer GB1. `cave-ground` proves
geometry only, not meaning. Preserve canonical Chapter One purposes and later
mandatory approaches. Redesign no room until the census demonstrates one
bounded player-visible defect.

## P1 — combat fairness, boss motion and frame-rate parity

1. Replace shared guardian whole-body damage fallback with a positive
   per-kind/per-state active-contact table. Idle, tell, turn, rise, landing and
   recovery overlaps are safe unless explicitly active. Align active volumes
   to displayed limbs/body.
2. Add fixed-seed complete-fight traces for NULLFANG, Alpha and TALONHOST at
   30/60/120 Hz. Compare state transitions, contacts, player/boss damage and
   terminal purification within declared tolerances.
3. Replace TALONHOST's 35%-width turn squash with a volume-preserving turn
   using approved art. Preserve COM, feet, optic, silhouette and collider in
   ground, air, takeoff and landing reversals.
4. Do not regenerate art to solve runtime contact, turn or grounding defects.

## P1 — finite infection-eye authority

Ordinary infected creatures use red eyes; bosses, minibosses, Agents, Sages
and Alpha use purple. Preserve lifetimes 1.125–1.875 s, quality caps
90/170/260/320, no smoke below 10 px/s, teleport clear over 90 px, suppression
over 520 px/s, reduced-motion glow only, and no guessed center fallback.

1. Pixel-measure and register exactly 20 uncovered hostile cells:
   `wolfRoll12` (12), hostile `wolfSit6`/`sitWild` (6),
   `agTallyHitHigh` (1), `agTallyHitLow` (1). Tame/calm sit emits nothing.
2. On cure, stop new emission and infected glow immediately but let born wisps
   fade for at most 1.875 s. Guardian and generic cure must match.
3. Keep immediate purge for teleport, removal and room change. Reduced motion
   has zero wisps.
4. Contract `newBorn=0`, `midFade>0`, `end=0`, no post-cure glow and no tame/
   hostile classification leak. Execute the actual guardian restore path.

## P1 — Aerie and legacy traversal

Approved `assets/backgrounds/talon_aerie.webp` contains three intended
surfaces; runtime `AERIE.dishes` defines two. Inspect live desktop/phone
composites and measure the visible center structure. Add exactly one verified
surface; never add an invisible platform. Prove ordinary-input landing and
departure on exactly three surfaces, B3→B4→B5→B4→B3, encounter, death,
respawn, pouch, reload, raised B5 sill, and a real serialized v3 save whose
wall remains open without embedding or resealing.

## P1 — manhwa parity and cinematic/audio ownership

1. Use `assets/manhua/chapters.json` (no `edition.json`).
2. Inspect pages 12–13, 23–26 and 30–32. Reuse approved unaffected pages;
   refire/exclude only Pack purchase/invoice, TALLYMAN-as-Sage, or
   TALLYMAN-before-CHIME contradictions.
3. Publishable order is free Pack → GRAVEHORN/raw marble/forge → CHIME →
   TALLYMAN → NULLFANG → optional Alpha.
4. Manifest validation proves references only. Add narrative-parity checks and
   review progressive text/panels at phone size.
5. Preserve the approved 13.25-second NULLFANG ritual film. Do not regenerate
   it to fix runtime audio.
6. Implement one film-audio owner: honor global mute after a user gesture,
   duck/fade prior score, let film audio own the cut, and restore the correct
   state on natural end, hold-skip, decode failure, abort, tab loss and return.
   No hard cut, double score, forced unmute, silent gap or stale restoration.

## P1 — accessibility and physical feedback evidence

1. Add a localized, non-flooding live-status mirror for objective, dialogue,
   prompt, reward and critical story/combat state. Add forced-colors handling
   and reliable focus return after DOM overlays. Validate five locales, Arabic
   RTL, keyboard-only, real screen reader, phone touch, progressive text and
   reduced motion.
2. Static source owns flash, metal debris, two-source audio calls, recoil,
   knockback, hit-stop, shake, combat log, gamepad rumble and native vibration.
   Verify normal claw, charged claw and sword hits on named speakers/headphones,
   controller motors, Android vibration and iPhone haptics. Charged hits are
   stronger/longer but bounded and non-fatiguing. Do not call unit coverage a
   physical-device pass.

## Evidence rules

- Source presence is not live motion; native art is not gameplay-size
  composition; a staged state is not a playthrough; a waveform is not audible
  runtime evidence.
- Browser launch failure is blocked/not executed, never a gameplay fail/pass.
- The uninterrupted Chapter One certificate starts from cleared save and uses
  ordinary input only: no room, position, flag, inventory, health, boss or
  reward injection; no segmentation or developer stop.
- Keep focused scenarios separate from the uninterrupted run.
- Capture consecutive 960×540 and phone frames for feet, contacts, optics,
  collision, UI, text, panels and trail ends.
- Log exact commits, trees, commands, counts, browser/device names and every
  blocked/unverified scope.

## Required gates

1. `npm ci`
2. `npm run build`
3. `npm run app:pack`
4. story/language/combat authority contracts including Dec21 assertions
5. Ratchet/Alpha transaction and ceremony fault-injection contracts
6. objective authority and TALLYMAN recovery/reload contracts
7. eye-anchor/cure, TALONHOST turn, active-contact and 30/60/120 fight tests
8. `node tools/validate-comics.cjs` plus narrative-parity contract
9. cave census, `cave-ground`, Aerie and real legacy-save traversal
10. full `tools/studio/audit.py` with lossless raw evidence
11. uninterrupted fresh-save Chapter One ordinary-input run
12. desktop/phone consecutive-frame review and named physical-device sessions

If an executable/device is absent, report the blocker and do not fabricate a
pass. Do not make speculative geometry or art edits that require evidence you
cannot obtain.

## Deliverables

- One fresh integration branch only; no production merge/deploy.
- Source changes, regression/fault-injection tests, four rebuilt pages and
  repacked output where tracked.
- Updated 25-room cave census, manhwa matrix, motion/VFX/contact matrix and
  evidence boundary.
- Full raw audit evidence and uninterrupted campaign/device evidence when
  runnable.
- A Markdown report listing every finding as fixed/open/blocked with paths,
  reproduction, consequence, acceptance outcome and explicit non-claims.
- Fetch the branch back before handoff. Compare every changed path's bytes and
  SHA-256; reject shorter/different blobs, conflict markers, truncation or any
  local/remote tree mismatch.
