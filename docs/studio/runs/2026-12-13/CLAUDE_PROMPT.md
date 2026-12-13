# Copy this single prompt to Claude

Work on `zaferdajani/HZD-99` by integrating **only** `codex/studio-review-2026-12-13` into a fresh integration branch.
Never merge or cherry-pick `codex/studio-review-2026-12-12`: that remote branch is corrupt. Its `js/game.js` and all
four built HTML files contain literal `Warning: truncated output` text and are only about 800 KB. Production `main`
is unaffected. Do not separately cherry-pick Dec 10 or Dec 11; the verified Dec 13 tree carries their intended work
exactly once. Do not merge or deploy production.

Read first:

- `AGENTS.md`
- `CLAUDE.md`
- `docs/DEVELOPMENT_AUTHORITY.md`
- `docs/STORY_CANON.md`
- `docs/studio/PIPELINE.md`
- `docs/studio/runs/2026-12-13/REPORT.md`
- `docs/handoff/REBUILD_PROMPT.md`

Before integration, fetch the Dec 13 branch and verify its remote HEAD, changed-file blob OIDs, byte counts and SHA-256
against the report's `Remote publication readback` section. Reject any file whose first bytes contain tool warnings,
whose tail sentinel is missing, or whose remote size/hash differs. Do not reconstruct large files from captured CLI or
API output. If readback is not exact, stop and report the branch unsafe.

Owner correction and `STORY_CANON.md` govern story/order/identity. Runtime is implementation evidence, not authority
for known defects. The first-kingdom route is:

`wake → Ratchet letter/battery/repair → cave marble → forged purification sword → GRAVEHORN → CHIME → TALLYMAN → NULLFANG → optional Alpha`

Preserve all verified Dec 13 behavior:

1. Alpha is offered only after NULLFANG. Both forward physical legs `A2 → A10R → A10` require Ratchet's `alphaLead`
   or a completed Alpha save; retreat/revisit remains possible and early attempts show a localized reason.
2. Quest payments/rewards are atomic and interrupted completed saves repair idempotently. Alpha's covenant bow persists once.
3. Landing Points remain QA-only and follow canon order.
4. TALONHOST's 120 authored cells use pixel-validated eye anchors and guardian-purple finite trails; its reader uses
   only the 250 ms-delayed boss snapshot.
5. Ordinary infected creatures have red eyes; Alpha, sages, minibosses and bosses have purple eyes. Smoke emits only
   during body travel, lives 1.125–1.875 seconds, never bridges turns/teleports, respects caps 90/170/260/320, and is
   absent in reduced motion while the optic glow remains. Cure/removal/room changes must clear owner trails immediately.
6. `purify_brood.mp4` is obsolete eagle-only media. It is unregistered and absent from player routing/gallery.
   TALONHOST uses the shared forged-sword ritual: HZD-99 raises the sword; white flakes gather; she slashes; impact
   flashes/freezes/shakes; black-red virus energy leaves the guardian and enters the blade; the blade neutralizes it;
   the living guardian returns friendly/golden. Never replace this with paw touch. Do not regenerate completed hero,
   Alpha, pack or TALONHOST art, and do not guess eye anchors.
7. Keep `review-artifact-integrity-contract` and the mandatory post-push remote readback gate. A passing local build is
   not enough to declare a published review safe.

Immediately after integration run:

```text
npm ci
npm run app:pack
node tests/review-artifact-integrity-contract.cjs
node tests/studio-authority-contract.cjs
node tests/quest-payment-contract.cjs
node tests/alpha-bow-persist-contract.cjs
node tests/talon-eye-contract.cjs
node tests/talon-reader-latency-contract.cjs
node tests/alpha-order-contract.cjs
node tests/landing-release-contract.cjs
node tests/landing-story-order-contract.cjs
node tests/repair-lifecycle.cjs
```

Then implement the remaining work as bounded commits in this order:

1. **Resolve Volt Pack authority with the owner.** Current opening gifts it while canon/shop say buy it. Encode one
   approved rule across dialogue, objectives, shop, source, tests and save migration; do not guess.
2. **Objective recall.** One localized current what/why/destination resolver rendered in HUD, pause and map, with reload
   and language tests.
3. **TALLYMAN recovery.** Replace random calm pottering with persisted `kneel → rise → intentional walk/follow/help`.
4. **Meaningful caves.** Preserve F5's `humSeal2`. Give FS3, SW6 and SW8 one distinct visible, localized,
   reload-persistent consequence each. Bench/scrap/ordinary exit is insufficient.
5. **B4 old-save migration.** Idempotently map legacy broken-wall keys at columns 28–29 to the new wall at 42–43.
   Fixture old saves for partial/open walls, B3↔B4↔B5, both perches, death/respawn, pouch retrieval and reload.
6. **Boss contact/rate fairness.** Replace generic whole-body overlap with explicit active contact windows. Tell, turn,
   rest and recovery overlap must be safe. Compare NULLFANG, Alpha and TALONHOST state order, contacts, openings and
   damage at 30/60/120 Hz.
7. **TALONHOST turn.** Remove the 35% horizontal squash using an authored or volume-preserving turn that passes
   consecutive live 960×540 silhouette, collider and optic review.
8. **Manhwa parity and language.** Replace the superseded Sage-before-CHIME audit chronology with latest canon. Build a
   page→beat→room→trigger→asset→state→skip/reload manifest. Change replayable NULLFANG captions from free/liberate to
   purify in English, Arabic, Turkish, Chinese and Russian; add a context-specific terminology contract.
9. **Film audio ownership.** The NULLFANG asset has a clean AAC fade, but runtime mutes every film while room music
   continues. Choose one authored policy, implement a fade/crossfade and prove audible ingress→tail→stage return.
10. **Accessibility.** Add semantic canvas name/state, root document language/direction updates, keyboard/AT/RTL and
    high-contrast verification while preserving progressive text, dynamic glyphs and reduced motion.

Validation rules:

- Use a real Chromium binary for the full audit. Missing browser payload is a blocker, never a pass.
- Report staged browser harnesses separately from `campaign-ch1`.
- Run `campaign-ch1` from cleared storage through the chapter-two teaser with ordinary player input only—no injected
  inventory, flags, saves, coordinates or teleports.
- Exercise battery repair, cave/forge causality, Alpha physical gate, film skip/reload and legacy migrations.
- Inspect hero, Alpha, pack wolves and TALONHOST in consecutive live 960×540 frames, not only native sheets/rosters.
- Test physical phone touch, controller glyphs, speakers/headphones, vibration/haptics, reduced motion, RTL and screen reader.
- Do not weaken assertions or regenerate approved assets to hide code, sequencing, anchor, collider or gallery defects.

Push only to the integration branch. After every push, freshly fetch the remote ref and compare remote HEAD, blob OID,
byte count and SHA-256 for every changed source/build/report/prompt/test. Report exact commits, changed files, commands,
pass/fail counts, staged-versus-continuous scope, visual/device gaps and blockers. Do not merge/deploy production until
all P1 gates are closed.
