# Copy this single prompt to Claude

Work on `zaferdajani/HZD-99` by integrating **only**
`codex/studio-review-2026-12-16` into a fresh integration branch. Do not merge
or deploy production. Never use `codex/studio-review-2026-12-12`; its large
files are corrupt. Do not separately replay older review branches: December 16
descends once from the verified December 15 head.

Read first: `AGENTS.md`, `CLAUDE.md`, `docs/DEVELOPMENT_AUTHORITY.md`,
`docs/STORY_CANON.md`, `docs/studio/PIPELINE.md`,
`docs/studio/runs/2026-12-16/REPORT.md`, the final remote readback files, and
`docs/handoff/REBUILD_PROMPT.md`.

Before integrating, fetch the branch and verify its exact remote head,
ancestry, complete tree, and every cumulative main-to-head changed path by Git
blob OID, byte count, and SHA-256. Reject missing tails, mismatches, warning
fragments, or prefix truncation. Never reconstruct large files from captured
API or command output.

Owner canon and the machine-readable story govern. Chapter One is:

`wake → Ratchet letter/battery/repair → GRAVEHORN → raw marble → forge the Purifier → CHIME → TALLYMAN → NULLFANG → optional Alpha`

Preserve the December 16 bounded corrections:

1. The studio pipeline, campaign role, story script, comic parity audit, cave
   ledger, and replay panels now preserve that route. TALLYMAN is an Agent,
   not a Sage. Alpha is post-NULLFANG.
2. `PANEL_SEQ` and `PANEL_V1` put CHIME before the legacy `sage` save ID. Keep
   the save ID for compatibility; keep its user-facing identity as TALLYMAN.
3. The cave ledger labels `tests/caves-ch1.cjs` as staged state injection, not
   an uninterrupted real-input playthrough.
4. `story-authority-contract.cjs` now checks machine/human route, cave evidence
   wording, comic authority, panel order, TALLYMAN identity, Alpha gating, and
   existing five-locale purification strings. Do not weaken it.
5. Preserve the version-4 B4 migration, atomic generic quest payments,
   post-NULLFANG Alpha gates/bow, approved hero/Alpha/pack/TALONHOST art, finite
   infection trails, and 120 pixel-validated TALONHOST eye anchors.
6. Do not regenerate approved imagery or guess eye coordinates.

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
node tests/combat-impact-contract.cjs
```

Then implement remaining work as bounded commits in this order:

1. **Atomic mission rewards.** Ratchet restoration and Alpha completion bypass
   the safe one-write quest transaction. Commit each full inventory/flag/quest/
   reward bundle through one cloned-save persist, roll back on failure, emit
   presentation only after commit, and migrate already-partial saves. Inject
   failure at every old write boundary; retry must pay exactly once.
2. **Owner decisions.** Canon/shop require a purchased Volt Pack while opening
   code/tests grant it. Encode one owner-approved model across dialogue, shop,
   objective, migration, and tests. Also choose whether cure removes born eye
   wisps immediately or lets the current extraction fade finish within 1.875 s;
   align runtime, tests, checkpoint, and handoff.
3. **Objective recall.** One localized `{what, why, destination}` resolver for
   HUD, pause, and map, stable through reload and language change.
4. **TALLYMAN recovery.** Route purified Agents before generic calm AI and use
   existing pure/walk art for a persisted kneel→rise→face→intentional walk/help
   sequence. No sliding/random reversal; no repeated reward after reload.
5. **Meaningful caves.** Preserve F5 `humSeal2`; give FS3, SW6, and SW8 one
   different action-earned, visible, localized, reload-persistent consequence.
6. **Boss fairness/rate parity.** Replace negative full-body exclusions with a
   positive kind+state contact-window table. Tell/turn/idle/rise/recovery overlap
   is safe. Add seeded NULLFANG/Alpha/TALONHOST traces at 30/60/120 Hz.
7. **TALONHOST turn.** Remove the 35% horizontal squash using a
   volume-preserving turn. Retain COM, ground, optic, and collider; do not
   regenerate approved sheets.
8. **Eye mapping.** Pixel-measure only `wolfRoll12`, `agTallyHitHigh`, and
   `agTallyHitLow`. `wolfSit6` is intentionally tamed and stays allowlisted.
   Ordinary infected eyes/trails are red; bosses/minibosses/Agents/Sages are
   purple. Preserve 1.125–1.875 s lifetime, 90/170/260/320 caps, no teleport
   bridges, and reduced-motion glow without smoke unless the owner changes the
   cure cleanup rule explicitly.
9. **Film audio.** Ritual video has AAC but runtime force-mutes it while room
   score can continue. Choose one audio owner, implement fade/duck/crossfade,
   and verify normal completion, skip, abort, tab loss, reload, mute, and mobile
   autoplay without hard cut, double score, silence gap, or stale score.
10. **Accessibility.** Synchronize document `lang`/`dir`; add meaningful canvas
    and localized status semantics; verify keyboard, screen reader, Arabic RTL,
    high contrast, touch, progressive text, and reduced motion.

Validation rules:

- A browser wrapper without `/usr/lib/chromium/chromium` is a blocker, never a
  pass. Report staged harnesses separately from continuous play.
- Run `campaign-ch1` from cleared storage through the Chapter Two teaser using
  ordinary input only: no injected flags, inventory, saves, rooms, coordinates,
  teleports, boss states, or direct function calls.
- Exercise a serialized pre-v4 save through B3→B4→B5, both perches,
  death/respawn, pouch retrieval, and reload.
- Inspect hero, Alpha, pack wolves, and TALONHOST in consecutive live 960×540
  and phone-size frames. Inspect foot/paw contact, starts/stops, landings,
  attack contact, eye occlusion, trail endings, and purification return.
- Test physical touch, controller glyphs/rumble, vibration, speakers/headphones,
  reduced motion, RTL, high contrast, and a screen reader.
- Do not weaken assertions or regenerate approved assets to hide sequence,
  anchor, collider, motion, or presentation defects.

Push only the integration branch. Fetch every push and compare the final
cumulative main-to-head paths by blob OID, bytes, and SHA-256. Report exact
commits, commands, pass/fail counts, staged-versus-continuous scope,
visual/device gaps, and blockers. Do not merge/deploy production until all P1
gates are closed.
