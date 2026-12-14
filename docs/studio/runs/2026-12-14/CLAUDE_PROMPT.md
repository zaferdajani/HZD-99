# Copy this single prompt to Claude

Work on `zaferdajani/HZD-99` by integrating **only** `codex/studio-review-2026-12-14` into a fresh integration branch.
Do not merge or deploy production. Never use `codex/studio-review-2026-12-12`: its large source/build files are corrupt
and contain literal truncation warnings. Do not separately cherry-pick December 10, 11 or 13; the verified December 14
branch carries the intact intended history once.

Read first: `AGENTS.md`, `CLAUDE.md`, `docs/DEVELOPMENT_AUTHORITY.md`, `docs/STORY_CANON.md`,
`docs/studio/PIPELINE.md`, `docs/studio/runs/2026-12-14/REPORT.md`,
`docs/studio/runs/2026-12-14/remote-readback.md`, and `docs/handoff/REBUILD_PROMPT.md`.

Before integrating, fetch the branch and verify remote HEAD, ancestry from `main`, blob OID, byte count and SHA-256 for
every changed source/build/test/report/prompt path against `remote-readback.md`. Reject any mismatch, missing tail,
first-byte tool warning or truncation marker. Do not reconstruct large files from captured CLI/API output.

Owner correction and `STORY_CANON.md` govern story/order/identity. The first-kingdom route is:

`wake → Ratchet letter/battery/repair → marble cave → forged purifier → GRAVEHORN → CHIME → TALLYMAN → NULLFANG → optional Alpha`

Preserve all verified December 14 behavior:

1. Alpha is offered only after NULLFANG. Both forward legs `A2 → A10R → A10` require `alphaLead` or completed Alpha;
   retreat/revisit remain safe and early entry shows the localized reason.
2. Quest payments are atomic; completed forge/harness saves repair rewards idempotently; Alpha's covenant bow persists once.
3. Old B4 saves migrate at story version 4: corresponding broken wall keys at columns 28–29, rows 11–12 are copied to
   the widened Aerie wall at 42–43. Legacy keys remain, partial saves remain partial, reload/repeated migration is stable.
4. TALONHOST has 120 pixel-validated eye anchors and guardian-purple finite trails. Its contract may use locked
   `ffmpeg-static` or explicit system FFmpeg, but it must still decode and validate every cell; do not weaken assertions.
5. Ordinary infected creatures have red eyes; Alpha, sages, minibosses and bosses have purple. Smoke emits only during
   body travel, lives 1.125–1.875 seconds, never bridges turns/teleports, respects caps 90/170/260/320, and is absent in
   reduced motion while the optic glow remains.
6. TALONHOST uses the shared forged-sword ritual: raise sword, gather white flakes, slash with impact flash/freeze/shake,
   extract black-red virus energy into the blade, neutralize it, and return the living guardian friendly/golden. Do not
   restore the obsolete eagle movie or replace the ritual with paw touch.
7. Preserve approved hero, Alpha, pack and TALONHOST artwork; do not regenerate it or guess eye coordinates.
8. Preserve artifact-integrity and post-push remote-readback gates.

Immediately after integration run:

```text
npm ci
npm run app:pack
node tests/review-artifact-integrity-contract.cjs
node tests/studio-authority-contract.cjs
node tests/b4-wall-migration-contract.cjs
node tests/quest-payment-contract.cjs
node tests/alpha-bow-persist-contract.cjs
node tests/alpha-order-contract.cjs
node tests/landing-release-contract.cjs
node tests/landing-story-order-contract.cjs
node tests/talon-eye-contract.cjs
node tests/talon-reader-latency-contract.cjs
node tests/repair-lifecycle.cjs
```

Then implement remaining work as bounded commits in this order:

1. **Owner decisions.** Resolve the Volt Pack conflict: canon/shop say the first item is purchased, while opening code
   gifts it and marks purchase complete. Encode one approved model across dialogue, objectives, shop, tests and save
   migration. Also decide eye-cure behavior: immediate owner-trail clear or a deliberately short authored extraction
   fade. The current runtime/test and studio acceptance conflict; align them instead of claiming both.
2. **Objective recall.** One localized resolver returning current what + why + destination, rendered in HUD, pause and
   map and stable through reload and language change.
3. **TALLYMAN recovery.** Replace generic random calm pottering with a persisted kneel→rise→intentional walk/follow/help
   sequence using approved art.
4. **Meaningful caves.** Preserve F5's `humSeal2`. Give FS3, SW6 and SW8 one distinct visible, localized,
   reload-persistent consequence each; bench/scrap/ordinary exits are insufficient.
5. **Boss fairness.** Replace shared whole-body overlap damage with explicit active contact windows; tell, turn, rest and
   recovery overlap must be safe. Add seeded NULLFANG/Alpha/TALONHOST state/contact/damage parity at 30/60/120 Hz.
6. **TALONHOST turn.** Remove the 35% horizontal squash with a volume-preserving/authored turn. Approve consecutive
   960×540 silhouette, feet, collider and optic frames; do not regenerate the guardian.
7. **Eye authority.** Pixel-decode and map `wolfRoll12`, `wolfSit6`, `agTallyHitHigh`, `agTallyHitLow`; validate one
   visible near-eye anchor per cell. Review `agTallyGather`; never guess coordinates.
8. **Manhwa parity/language.** Replace superseded Sage-before-CHIME chronology with latest canon and produce a
   page→beat→room→trigger→asset→state→skip/reload matrix. Change replayable NULLFANG free/liberate captions to purify
   in English, Arabic, Turkish, Chinese and Russian; add a context-specific terminology contract.
9. **Film audio.** NULLFANG's movie has a clean AAC fade, but runtime mutes films while room score continues. Choose one
   authored policy, implement its fade/crossfade and record audible ingress→tail→stage return.
10. **Accessibility.** Synchronize document `lang`/`dir`, provide meaningful canvas/game state and control semantics,
    and verify keyboard, screen reader, RTL, high contrast, progressive text and reduced motion.

Validation rules:

- A real Chromium binary is required. A wrapper without its executable payload is a blocker, never a pass.
- Report staged harnesses separately from `campaign-ch1`.
- Run `campaign-ch1` from cleared storage through the chapter-two teaser with ordinary player input only—no injected
  flags, inventory, saves, coordinates or teleports.
- Exercise a real legacy B4 save through B3→B4→B5, both perches, death/respawn, pouch retrieval and reload.
- Inspect hero, Alpha, pack wolves and TALONHOST in consecutive live 960×540 frames, not just sheets or rosters.
- Test physical touch, controller glyphs, audio, haptics, reduced motion, RTL and a screen reader.
- Do not weaken assertions or regenerate approved assets to hide sequence, anchor, collider or gallery defects.

Push only the integration branch. After every push, freshly fetch the remote ref and compare remote HEAD, blob OID,
byte count and SHA-256 for every changed source/build/report/prompt/test. Report exact commits, commands, pass/fail
counts, staged-versus-continuous scope, visual/device gaps and blockers. Do not merge/deploy production until all P1
gates are closed.
