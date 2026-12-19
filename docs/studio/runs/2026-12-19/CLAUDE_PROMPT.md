# Single Claude integration prompt — 2026-12-19

Copy everything below this line into Claude.

---

You are integrating the verified CLAWBYTE senior studio review for
`zaferdajani/HZD-99`.

## Hard branch and safety rules

1. Fetch and inspect `codex/studio-review-2026-12-19` and read
   `docs/studio/runs/2026-12-19/REPORT.md` completely before editing.
2. Do **not** use `codex/studio-review-2026-12-12`; its large files are known
   to be truncated.
3. The December 19 branch is based once on the verified December 18 review
   `aedf553c17f82932e816d10eb6573dfcc1899b67`.
4. Production/integration at review time was
   `ba96616eaef24c12aa9a3b1a0f6a62272960a218`.
5. December 19 already contains a corrected superset of production commit
   `ba96616`. Do **not** separately cherry-pick or reapply that commit.
6. Preserve `combatTurnWindowStep`, its zero clamp, its placement before the
   GRAVEHORN/MIREJAW early returns, and the 30/60/120 regression contract.
7. Integrate into a fresh branch, preserve others' changes, and resolve by
   source authority. Never copy conflict markers or generated HTML by hand.
8. Do not merge or deploy production. Push only your integration branch after
   all gates pass and provide its exact SHA.
9. Do not regenerate approved art, audio, or video merely because live evidence
   is missing. Reuse existing assets and make only evidence-backed changes.

## Canon and non-negotiable route

The Chapter One authority is:

`wake → forward tutorial → Ratchet battery repair → free permanent Volt Pack
gift → pod lesson → GRAVEHORN → raw marble → forge Purifier → CHIME → TALLYMAN
→ NULLFANG → optional post-NULLFANG Alpha`.

The sword purifies sages; it is not a kill key. The Alpha is optional and must
not appear before or block NULLFANG. Dialogue/story text reveals progressively.
Forward tutorial flow must not require unexplained backtracking.

## Mandatory implementation order

### P0 — protect the verified combat fix

- Run `node tests/combat-impact-contract.cjs` before editing.
- Confirm the turned/deflected blow grants no Volt, the window reaches exactly
  zero, and the next legal hit grants exactly 11 Volt at 30/60/120 Hz.
- Confirm the Boss helper call remains before both `mirejaw` and `horn` custom
  returns. Never restore a fight-long `turnedT` latch.

### P1 — make story rewards atomic and canonical

1. Replace the reachable Volt Pack purchase path with one atomic free gift.
   Migrate current-version partial saves, including:
   `{storyVersion:4, ratchetRepaired:1, opTold:1, opPod:1, tut:1, heal:0}`.
   Remove reachable purchase/counter/cost copy in all five locales. Award once,
   take no currency, require no backtracking, and keep HUD/map/pause aligned.
2. Commit Ratchet restoration, inventory/battery state, NPC charge, quest flags,
   gift, and durable save as one recoverable transaction. Failure injection at
   every old write boundary must roll back or resume and never duplicate reward.
3. Make Alpha completion, pack friendship/arm state, cell, 60 scrap, quest
   state, and ceremony phase atomic. Make the 5.7-second bow ceremony resumable;
   do not persist `alphaBowed` as final before presentation can recover.
4. Create one localized objective resolver returning
   `{what, why, destination}` and use it for HUD, pause, map, arrows, reload, and
   locale changes. Eliminate `op_o_chime` versus `pg_goal_up` divergence.

### P1 — NPC, caves, and world causality

5. Route purified TALLYMAN through an authored, persisted
   kneel→rise→face→grounded intentional walk/help state before generic calm AI.
   No sleeping slide, random pottering, duplicate gift, or reload reset.
6. Correct the cave review scope permanently:
   - FS3 is the mandatory spider gauntlet/save approach to WIDOWLOOM.
   - SW6 and SW8 are the mandatory canal/weir route to MIREJAW; SW8 has a pod.
   - Do not redesign these rooms as optional redundant Chapter One caves.
   - Audit the actual 25 cave-tagged rooms by ID and record, for each, entrance,
     authored action, distinct payoff, persistence key, reload consequence, and
     route role. `cave-ground` coverage alone does not prove meaning.
   - Preserve every canonical cave purpose in `docs/CAVES_CH1.md`, including
     A5, A7, CV1, CV1B, CV2, CV3, GA1T, GA1, GA1D, A11, A12, A13, and the
     optional A10/GA2/GA2T/GA2D chain.
7. Resolve Aerie parity without regenerating art. Prompt 017 and the approved
   1774×887 background show three intended solid perches; runtime maps two.
   Add a third verified solid surface only after measuring its visible geometry;
   do not guess the sloped center girder. Prove landing, B4 traversal,
   death/reload, pouch recovery, and phone framing in a real browser.

### P1 — combat, bosses, animation, and VFX

8. Replace broad boss body AABB damage plus negative exclusions with positive
   per-kind/per-state active-contact windows. Idle, tell, turn, rise, and
   recovery overlaps must be safe; active limb/body contact must match the tell.
9. Add fixed-seed NULLFANG, Alpha, and TALONHOST traces at 30/60/120 Hz. Compare
   state transitions, contacts, damage, and terminal outcomes within declared
   tolerances.
10. Replace TALONHOST's 35% horizontal turn collapse with a volume-preserving
    turn using approved art. Preserve COM, feet, optic, silhouette, and collider.
11. Pixel-measure only the missing eye anchors: all 12 `wolfRoll12` cells plus
    `agTallyHitHigh` and `agTallyHitLow`. Keep `wolfSit6` intentionally tamed.
12. Apply the existing finite infection authority everywhere: ordinary enemies
    red; boss/miniboss/Agent/Sage purple; 1.125–1.875-second trails; bounded
    pools; clear on teleport >90; smoke suppressed over speed 520; reduced
    motion is glow-only. Select and document one cure rule—bounded fade or
    immediate purge—and make TALLYMAN and guardians identical under normal,
    reduced-motion, reload, skip, and cure tests.
13. On physical devices, verify normal/charged/sword hit flash, dual-source
    attack+impact audio, metal debris, enemy/player knockback, bounded shake,
    hit-stop, damage log, rumble, and vibration. Charged hits must be stronger
    but readable and non-fatiguing.

### P1 — manhwa, cinematic ending, audio, and accessibility

14. Treat `node tools/validate-comics.cjs` as manifest integrity only. Pages
    12–13 retain the old Volt Pack purchase; pages 23–26 retain the old
    Agent/Sage order before CHIME pages 30–32. Refire or exclude inaccurate
    pages. Every publishable interlude must show the gift model and
    CHIME-before-TALLYMAN order.
15. Give the purification film one explicit audio owner. Verify natural
    fade-in, duck/crossfade, fade-out, restoration, skip, abort, mute change,
    and tab-loss behavior. No hard music cut, double score, gap, stale restore,
    or forced silence.
16. Sync document `lang` and `dir` across all five locales and Arabic. Give the
    game canvas and status surfaces localized semantics, meaningful focus, and
    assistive status. Verify keyboard, screen reader, high contrast, RTL, touch,
    progressive text, and reduced motion.

## Evidence rules

- Distinguish **continuous ordinary-input playthrough** from staged scenario
  tests in every result.
- The campaign gate must start from a fresh save and use ordinary movement,
  jump, attack, interact, menu, and purification input only. Do not inject
  rooms, coordinates, flags, health, inventory, or boss state.
- State-injected tests may diagnose a finding but may not be described as a
  playthrough.
- If a browser cannot create a page, report browser checks as **not executed**;
  do not call them gameplay failures or passes.
- Inspect consecutive frames at 960×540 and phone viewport for starts, stops,
  turns, attacks, contacts, landings, eye-trail endings, silhouettes, grounding,
  and arena readability. Native sheet dimensions alone are not approval.
- Record physical device/model and audio path for touch, haptic, rumble, and
  speaker/headphone claims.
- Preserve approved assets unless a documented parity failure specifically
  requires a refire.

## Required gates

Run and archive at minimum:

```text
npm ci
npm run build
npm run app:pack
node tests/combat-impact-contract.cjs
node tests/studio-authority-contract.cjs
node tests/story-authority-contract.cjs
node tests/review-artifact-integrity-contract.cjs
node tools/validate-comics.cjs
git diff --check
```

Then run the full senior audit with a real Chromium/Playwright browser. Complete
one fresh-save ordinary-input Chapter One campaign and keep staged browser tests
separate. Test desktop, phone viewport, physical touch, controller/haptics,
audio, accessibility/RTL, reduced motion, and real legacy B3→B4→B5 traversal.

## Deliverables

1. A fresh integration branch and exact final SHA; no production merge/deploy.
2. A finding-by-finding table with reproduction, evidence type, changed paths,
   owner, consequence, fix, acceptance, and status.
3. A transaction failure-injection matrix for Ratchet and Alpha.
4. A corrected 25-room cave outcome census that does not misclassify
   FS3/SW6/SW8.
5. Fixed-seed 30/60/120 boss trace comparisons.
6. 960×540 and phone consecutive-frame evidence for movement, contact, trails,
   TALONHOST turning, and three Aerie perches.
7. Manhwa parity and cinematic audio-transition evidence.
8. Physical device/audio/accessibility evidence with exact hardware/path.
9. A statement separating uninterrupted playthrough evidence from staged tests.
10. Confirmation that all approved existing assets were reused unless a named
    parity failure required a refire.

Stop with **HOLD P1** if any canonical route, atomic reward, continuous campaign,
three-perch Aerie parity, positive boss contact, eye-trail authority, manhwa
parity, cinematic audio ending, accessibility, physical-device, or clean
lineage gate remains unverified. Do not merge or deploy production.
---
