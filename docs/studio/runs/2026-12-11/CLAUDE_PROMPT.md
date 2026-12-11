# Single Claude integration prompt — 2026-12-11

You are integrating the senior studio review for `zaferdajani/HZD-99`.

Fetch `codex/studio-review-2026-12-11`. Read `docs/studio/runs/2026-12-11/REPORT.md`, `automated-complete/results.json` and `focused-final/results.json` before editing. Production `main`, Odyssey and the inspected integration branch were all pinned to `fb4fadb9ae1c22fea829b6284f02a3e807e64073`; the 2026-12-10 review was not merged. Preserve every newer production commit and all completed/approved assets. Do not regenerate or replace hero, NULLFANG, Alpha, pack, sword, crystal, TALLYMAN, TALONHOST, aerie, manhwa, video or audio assets. Do not merge or deploy production from this task.

Integrate semantically, resolving conflicts in favor of newer production work while retaining all verified review fixes:

- chapter-one order is `forge → CHIME → TALLYMAN → NULLFANG → optional Alpha`; every Alpha offer requires purified NULLFANG, and ordinary production URLs never expose Landing Points without `?qa=landing`;
- quest payment commits cost, reward and completion atomically with rollback; keep idempotent forge/harness recovery, immediate Alpha-bow persistence and their contracts;
- TALONHOST infected eyes use guardian purple through the shared finite-trail system and approved raster art remains byte-for-byte unchanged;
- keep the corrected eye metadata for `run[0,7]`, `atk2[1]`, `atk3[6..12]`, `stuck[0,4]` and the strengthened `talon-eye-contract`, which decodes all 120 WebP cells and requires each anchor within four source pixels of the visible red optic;
- keep `brood_skilled.cjs` decisions exclusively on the 250 ms-delayed `ctx.seen` snapshot, never live `bo.*`; preserve `talon-reader-latency-contract`;
- keep the dynamic controller-glyph site-size handling and all previously carried static contracts.

Close the remaining P1s in this order:

1. Restore a working, pinned Chromium. Run staged tests separately from one fresh-save ordinary-input Wake→Ratchet→caves→forge→CHIME→TALLYMAN→NULLFANG→chapter-two-teaser playthrough. The continuous run may not inject flags, inventory, rooms, positions or direct state. Reload after battery pickup, repair, forge, TALLYMAN and NULLFANG. Launch failure is blocked evidence, never a pass.
2. Establish one Volt Pack authority across `STORY_CANON.md`, `STORY_SCRIPT.md`, runtime, objectives, five locales, migration and tests. Also expose one reopenable localized current-objective statement sourced only from `progressGoal()` in pause/map, containing destination and reason; the world pointer must agree with it.
3. Give purified TALLYMAN an intentional, deterministic `kneel → rise → authored walk/patrol/follow/help` lifecycle. Current source does reach the purified walk via the generic `calm` patrol, so do not delete that working path or claim it is static. Clear every hostile timer/projectile/contact source on cure, persist/reconstruct state, and prove room return/reload at gameplay size without kneeling-slide.
4. Finish boss contact fairness. Define named active contact windows for every boss; neutral, tell, turn, open, dazed and recovery states cannot hurt by overlap. Produce deterministic NULLFANG/Alpha/TALONHOST 30/60/120 Hz traces with matching state order, tell/open/recovery duration, hit count and damage source. Run three seeded TALONHOST reader fights with the real 250 ms delay.
5. Replace TALONHOST's 35%-width turn collapse with authored or volume-preserving turning; never compress below 90%. Resolve the two-versus-three-perch requirement explicitly, align visible and collision perches, prove ordinary B3↔B4↔B5 traversal, remove reliance on the global 64 px seam lift, migrate legacy B4 wall keys from columns 28–29 to 42–43, and prove live death/respawn/re-entry/reload.
6. Complete infection-eye coverage without regenerating art. Pixel-validate TALLYMAN gather and both hit reactions, hostile wolf roll/sit, and every visible lunge/thrash optic. Add an explicit per-cell occlusion value so hidden eyes emit neither glow nor trail. Any tame/cure/purify transition must clear that owner's live particles in the same fixed step. Retain finite lifetime, caps and reduced-motion smoke suppression. Capture transforms, mirrors, air motion, turns and hit reactions at 960×540 and phone size.
7. Deliver canonical TALONHOST purification and continuity: earned sword requirement and hold/cancel prompt; raised blade; white snow-like motes; bright slash; impact flash/hit-stop/shake; fade to black; black-red virus leaves the living boss and is absorbed/neutralized by the sword; the same sage returns golden with calm blue eyes. Music and video must fade naturally, not cut. Skip, missing codec, error, retry and reload must return to the same state and grant rewards exactly once. Do not present the old eagle-only clip as completion.
8. Reconcile active story authorities. Update `docs/studio/PIPELINE.md`, `roles.json` and the mission mandate to `GRAVEHORN → CHIME → TALLYMAN → NULLFANG → optional Alpha`; reconcile or archive contradictory `STORY_SCRIPT.md` passages. Regenerate the manhwa map from runtime IDs, map B4/TALONHOST or explicitly classify it gameplay-only, replace visible “free” titles with “purify” in all five languages, and produce a cover+40 parity ledger or an owner-approved revised scope with hashes, runtime events, state requirements, tests, target-size captures and approval.
9. Give FS3, SW6 and SW8 one unique persistent discovery, reward, relationship change or shortcut each and acknowledge it before exit. Preserve F5's existing `humSeal2` handoff; do not duplicate it. Give Alpha a clearer post-NULLFANG backstory/lead while retaining its optional status and pack-allegiance payoff.
10. Add dynamic document `lang`/`dir`, one focusable labelled semantic game owner, bounded live regions for current objective/dialogue/prompt/critical status, and keyboard/switch focus management. Centralize reduced-motion and flash intensity without changing simulation/hit timing. Verify Arabic RTL and representative NVDA/VoiceOver/TalkBack behavior.

Do not clean or replace approved art merely because automated color statistics are imperfect. TALONHOST fringe and awake-frame grounding require dark/light gameplay-size A/B evidence before a localized alpha-edge or offset change. Preserve native anatomy, silhouette, floor registration and asset provenance; reconcile missing provenance manifests without altering runtime bytes.

Run at minimum:

`npm ci`

`npm run app:pack`

all affected no-browser contracts, including `talon-eye-contract` and `talon-reader-latency-contract`

`CHROMIUM_PATH=<working-pinned-binary> python tools/studio/audit.py --profile full --output <new-run-dir>`

The Dec 11 collector is not a gameplay pass: 373 checks were recorded, 48 static/non-browser checks passed and 325 browser checks stopped at missing Chromium. The final changed-scope run passed 47/47. If Chromium, physical hardware or approved cinematic evidence remain unavailable, state those blockers exactly and do not call chapter one, TALONHOST, mobile, audio, haptics, accessibility or release complete. Push only a review/integration branch for owner approval; never force-push, bypass protection, merge to production or deploy.
