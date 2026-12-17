# Copy this single prompt to Claude

Work on `zaferdajani/HZD-99` by integrating **only**
`codex/studio-review-2026-12-17` into a fresh integration branch. Do not merge
or deploy production. Never use `codex/studio-review-2026-12-12`; its large
files are corrupt. December 17 descends once from the verified December 16
review and contains no upstream game delta.

Read first: `AGENTS.md`, `CLAUDE.md`, `docs/DEVELOPMENT_AUTHORITY.md`,
`docs/STORY_CANON.md`, `docs/studio/PIPELINE.md`,
`docs/studio/runs/2026-12-17/REPORT.md`, the final remote readback files, and
`docs/handoff/REBUILD_PROMPT.md`.

Before integrating, fetch the review branch and verify its exact remote head,
ancestry, complete tree, and every cumulative main-to-head changed path by Git
blob OID, byte count, and SHA-256. Reject missing tails, mismatches, warning
fragments, or prefix truncation. Never reconstruct large files from captured
API or command output.

Owner canon and the machine-readable story govern. Chapter One is:

`wake → Ratchet letter/battery/repair → Ratchet gives the Volt Pack → GRAVEHORN → raw marble → forge the Purifier → CHIME → TALLYMAN → NULLFANG → optional Alpha`

The owner's November 20 ruling that Ratchet **gives** HZD-99 the permanent Volt
Pack supersedes the September purchase model. Do not ask the player to buy it,
spend currency, or backtrack. Preserve the December 17 corrections:

1. `STORY_CANON.md` and `STORY_SCRIPT.md` now carry the gift authority and the
   exact tutorial lines “Take my Volt Pack. It's yours.” and “Hits fill your
   ring. Spend it: heal, or burst.”
2. The campaign harness commentary and story contract preserve
   GRAVEHORN→marble→forge→CHIME→TALLYMAN→NULLFANG. TALLYMAN is an Agent, not a
   Sage; Alpha is optional and post-NULLFANG.
3. `MANHUA.md` and `COMIC_PARITY_AUDIT.md` now honestly mark the draft mismatch:
   legacy TALLYMAN/Sage pages 23–26 precede CHIME pages 30–32, and pages 12–13
   retain the obsolete purchase. Refire or exclude them; do not publish or
   relabel inaccurate artwork.
4. `story-authority-contract.cjs` fails closed on route, gift, identity, and
   draft parity authority. Do not weaken it.
5. Preserve version-4 B4 migration, atomic generic quest payments,
   post-NULLFANG Alpha gates, approved hero/Alpha/pack/TALONHOST art, finite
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
node tools/validate-comics.cjs
```

Then implement remaining work as bounded commits in this order:

1. **Atomic Ratchet gift and Alpha completion.** Ratchet restoration and Alpha
   completion bypass the safe one-write quest transaction. Commit each full
   inventory/flag/quest/reward bundle through one cloned-save persist, roll
   back on failure, emit presentation only after commit, and migrate partial
   saves. `alphaBowBegin()` currently sets `alphaBowed=1` before a 5.7-second
   ceremony; make the phase resumable so reload/crash cannot suppress it.
   Failure-inject every old boundary; retry must pay exactly once.
2. **Remove purchase-era opening logic.** Align `js/opening.js`, localized text,
   objectives, `opening-order`, `text-budget`, and migrations with Ratchet's
   free permanent gift. The repair bench remains directly after the booth and
   progression moves forward.
3. **Objective recall.** One localized `{what, why, destination}` resolver for
   HUD, pause, and map, stable through reload and language change.
4. **TALLYMAN recovery.** Route purified Agents before generic calm AI and use
   existing pure/walk art for a persisted kneel→rise→face→intentional grounded
   walk/help sequence. No sliding, random reversal, or repeated reward.
5. **Meaningful caves.** Preserve F5 `humSeal2`; give FS3, SW6, and SW8 one
   different action-earned, visible, localized, reload-persistent consequence.
6. **Boss fairness/rate parity.** Replace negative full-body exclusions with a
   positive kind+state contact-window table. Tell/turn/idle/rise/recovery
   overlap is safe. Add seeded NULLFANG/Alpha/TALONHOST traces at 30/60/120 Hz.
7. **TALONHOST turn.** Remove the 35% horizontal squash using a
   volume-preserving turn. Retain COM, ground, optic, and collider; do not
   regenerate approved sheets.
8. **Eye mapping and ending.** Pixel-measure only `wolfRoll12`,
   `agTallyHitHigh`, and `agTallyHitLow`; `wolfSit6` stays tamed/allowlisted.
   Ordinary infected eyes/trails are red; bosses, minibosses, Agents, and Sages
   are purple. Preserve 1.125–1.875-second life, 90/170/260/320 caps, no
   teleport bridges, and reduced-motion glow without smoke. Obtain one explicit
   owner rule for cure cleanup—bounded fade or immediate purge—and align code,
   tests, checkpoint, and handoff.
9. **Manhwa parity.** Build one page→beat→room→trigger→asset→state matrix.
   Refire or exclude affected draft pages so CHIME precedes TALLYMAN and Ratchet
   gifts the pack. Use existing approved art where it truly matches; do not
   regenerate unrelated assets.
10. **Film ending/audio.** Ritual video has AAC, but runtime force-mutes it while
    room score can continue. Choose one audio owner; implement audible
    fade/duck/crossfade and a graceful video/music fade-out. Verify completion,
    skip, abort, tab loss, reload, mute, and mobile autoplay with no hard cut,
    double score, silence gap, or stale score.
11. **Accessibility.** Synchronize document `lang`/`dir`; add meaningful canvas
    and localized status semantics; verify keyboard, screen reader, Arabic RTL,
    high contrast, touch, progressive text, and reduced motion.

Validation rules:

- A browser wrapper without `/usr/lib/chromium/chromium` is a blocker, never a
  pass. Report staged harnesses separately from continuous play.
- Run `campaign-ch1` from cleared storage through the Chapter Two teaser using
  ordinary input only: no injected flags, inventory, saves, rooms,
  coordinates, teleports, boss states, or direct function calls.
- Exercise a serialized pre-v4 save through B3→B4→B5, both perches,
  death/respawn, pouch retrieval, and reload.
- Inspect hero, Alpha, pack wolves, and TALONHOST in consecutive live 960×540
  and phone-size frames. Inspect foot/paw contact, starts/stops, landings,
  attack contact, eye occlusion, finite trail endings, and purification return.
- Verify hit feel for normal and charged attacks: hit flash, hero and target
  sounds, metal shards/screws, bounded knockback, camera/target shake, hit-stop,
  damage/defense/stat logging, and the special boss purification prompt/hold.
- Test physical touch, controller glyphs/rumble, vibration,
  speakers/headphones, reduced motion, RTL, high contrast, and a screen reader.
- Do not weaken assertions or regenerate approved assets to hide sequence,
  anchor, collider, motion, or presentation defects.

Push only the integration branch. Fetch every push and compare final cumulative
main-to-head paths by blob OID, bytes, and SHA-256. Report exact commits,
commands, pass/fail counts, staged-versus-continuous scope, visual/device gaps,
and blockers. Do not merge or deploy production until every P1 gate is closed.
