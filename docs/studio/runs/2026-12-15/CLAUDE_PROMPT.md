# Copy this single prompt to Claude

Work on `zaferdajani/HZD-99` by integrating **only** `codex/studio-review-2026-12-15` into a fresh integration branch.
Do not merge or deploy production. Never use `codex/studio-review-2026-12-12`; its large files are corrupt. Do not
separately replay December 10–14: the verified December 15 branch carries the safe intended review history once.

Read first: `AGENTS.md`, `CLAUDE.md`, `docs/DEVELOPMENT_AUTHORITY.md`, `docs/STORY_CANON.md`,
`docs/studio/PIPELINE.md`, `docs/studio/runs/2026-12-15/REPORT.md`, its final `remote-readback.md` and
`remote-readback.tsv`, plus `docs/handoff/REBUILD_PROMPT.md`.

Before integrating, fetch the branch and verify its final remote HEAD, ancestry from `main`, complete tree, blob OID,
byte count and SHA-256 for every cumulative main-to-head changed path against `remote-readback.md`. Reject any mismatch,
missing tail, tool warning or truncation marker. Never reconstruct large files from captured command/API output.

Owner canon governs. Chapter One is:

`wake → Ratchet letter/battery/repair → raw marble → forged Purifier → GRAVEHORN → CHIME → TALLYMAN → NULLFANG → optional Alpha`

Preserve the December 15 verified changes:

1. `docs/STORY_SHEET.md` puts CHIME before TALLYMAN and NULLFANG before optional Alpha. Alpha requires `bossGlitch`;
   NULLFANG's optional break uses `crystal + nfMeet`.
2. `js/text-manhwa.js` uses purify/cleanse—not free/liberate—for `pn_s_free`, `pc_blade` and `pc_oath` in English,
   Arabic, Turkish, Chinese and Russian. Internal legacy identifiers may remain.
3. `tests/story-authority-contract.cjs` must continue to fail closed on human/machine core order, Alpha gating, break
   requirements and all 15 localized replay values.
4. Preserve December 14's story-version-4 B4 migration, including partial saves, legacy-key retention and idempotence.
5. Preserve atomic quest payments, post-NULLFANG Alpha gates and its once-persisted covenant bow.
6. Preserve approved hero, Alpha, pack and TALONHOST artwork. Do not regenerate it or guess eye coordinates.
7. Ordinary infected creatures use red optics/trails; boss/miniboss/agent/sage bodies use purple. Existing wisps are
   finite (1.125–1.875 s), caps remain 90/170/260/320, teleports do not bridge, and reduced motion keeps glow without smoke.
8. Preserve TALONHOST's 120 pixel-validated eye anchors and sword-only purification ritual.

Immediately after integration run:

```text
npm ci
npm run app:pack
node tests/review-artifact-integrity-contract.cjs
node tests/studio-authority-contract.cjs
node tests/story-authority-contract.cjs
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

1. **Finish story authority synchronization.** Update `docs/STORY_SCRIPT.md`, `docs/COMIC_PARITY_AUDIT.md`,
   `js/panels.js` and `docs/CAVES_CH1.md` to the same order. Alpha comes only after NULLFANG. TALLYMAN is an Agent,
   not a sage. User-facing infection resolution says PURIFY. Label the cave harness as staged state-injection evidence.
   Add contracts comparing human story/panel order against `tests/story-sheet.json`.
2. **Owner decisions.** Canon/shop require the Volt Pack to be purchased; opening code currently grants it and tests
   assert the gift. Encode one owner-approved model across dialogue, objectives, shop, tests and migration. Also decide
   whether cure removes existing eye wisps instantly or uses the current ≤1.875 s extraction fade; align runtime,
   checkpoint, tests and handoff instead of claiming both.
3. **Objective recall.** One localized resolver returning what + why + destination in HUD, pause and map, stable through
   reload and language change.
4. **TALLYMAN recovery.** Route purified agents before generic calm AI and author a persisted
   kneel→rise→intentional-walk/follow/help sequence using approved art.
5. **Meaningful caves.** Preserve F5's `humSeal2`; give FS3, SW6 and SW8 a distinct visible localized
   reload-persistent outcome each.
6. **Boss fairness.** Replace shared full-body overlap damage with explicit per-kind active contact windows. Tell,
   turn, idle, rest and recovery overlap must be safe. Add seeded NULLFANG/Alpha/TALONHOST parity at 30/60/120 Hz.
7. **TALONHOST turn.** Remove the 35% horizontal squash with a volume-preserving turn. Do not regenerate approved art.
8. **Eye authority.** Measure and pixel-map only `wolfRoll12`, `agTallyHitHigh`, `agTallyHitLow`. `wolfSit6` is a tamed
   pose and intentionally has no infected optic. Add an explicit allowlist for tamed/purified/dead/yielded poses.
9. **Film audio.** Ritual media has AAC but runtime force-mutes films while room score continues. Choose one authored
   owner, implement fade/crossfade, and capture audible ingress→tail→stage return.
10. **Accessibility.** Synchronize root `lang`/`dir`; provide meaningful game-surface/status semantics; verify keyboard,
    screen reader, Arabic RTL, high contrast, touch, progressive text and reduced motion.

Validation rules:

- A wrapper without `/usr/lib/chromium/chromium` is a blocker, never a browser pass.
- Report staged harnesses separately from `campaign-ch1`.
- Run `campaign-ch1` from cleared storage through the Chapter Two teaser with ordinary input only—no injected flags,
  inventory, saves, coordinates or teleports.
- Exercise a real legacy B4 save through B3→B4→B5, both perches, death/respawn, pouch retrieval and reload.
- Inspect hero, Alpha, pack wolves and TALONHOST in consecutive live 960×540 and phone-size frames, not only sheets.
- Test physical touch, controller glyphs, audio, haptics, reduced motion, RTL and a screen reader.
- Do not weaken assertions or regenerate approved assets to hide sequence, anchor, collider or presentation defects.

Push only the integration branch. Freshly fetch every push and compare the final cumulative main-to-head paths by blob
OID, bytes and SHA-256. Report exact commits, commands, pass/fail counts, staged-versus-continuous scope, visual/device
gaps and blockers. Do not merge/deploy production until all P1 gates are closed.
