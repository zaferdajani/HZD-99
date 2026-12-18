# Copy this single prompt to Claude

Work on `zaferdajani/HZD-99` by integrating **only**
`codex/studio-review-2026-12-18` into a fresh integration branch. Do not merge
or deploy production. Never use `codex/studio-review-2026-12-12`; its large
files are corrupt. December 18 descends once from the fetched, verified
December 17 head `0b175aa645c26a3b6100fc6fb03874869f51cc59`. Production,
Odyssey, and integration have not moved from
`65d38310d53dab0c387f5a7648b7454fd722008e`.

Read first: `AGENTS.md`, `CLAUDE.md`, `docs/DEVELOPMENT_AUTHORITY.md`,
`docs/STORY_CANON.md`, `docs/STORY_SHEET.md`, `docs/studio/PIPELINE.md`,
`docs/studio/runs/2026-12-18/REPORT.md`, the final remote readback files, and
`docs/handoff/REBUILD_PROMPT.md`.

Before integrating, fetch the review branch and verify its exact remote head,
ancestry, complete tree, and every cumulative main-to-head changed path by Git
blob OID, byte count, and SHA-256. Reject missing tails, mismatches, warning
fragments, or prefix truncation. Never reconstruct large files from captured
API or command output.

Owner canon and the machine-readable story govern. Chapter One is:

`wake → Ratchet letter/battery/repair → Ratchet gives the Volt Pack → GRAVEHORN → raw marble → forge the Purifier → CHIME → TALLYMAN → NULLFANG → optional Alpha`

Ratchet **gives** the permanent Volt Pack. There is no price, currency spend,
counter purchase, or tutorial backtrack. TALLYMAN is an Agent, not a Sage.
Alpha is an optional side quest after NULLFANG and never blocks the main route.

Preserve the December 18 review changes:

1. `STORY_CANON.md`, `STORY_SHEET.md`, `tests/story-sheet.json`,
   `COMIC_PARITY_AUDIT.md`, and `MANHUA.md` now agree on the free gift and
   current route; purchase/order material is labeled historical or draft.
2. `story-authority-contract.cjs` rejects 12-scrap, `BUY THIS FIRST`,
   counter/cost, and stale active Sage-before-CHIME authority. Do not weaken it.
3. `tests/aerie.cjs` now requires the three solid perches explicitly
   commissioned by prompt 017 and visible in approved
   `assets/backgrounds/talon_aerie.webp`. Runtime currently maps two. This test
   should expose the defect once a real browser is restored. Do not fake a
   third platform, guess collision on the sloped center girder, weaken the
   count, or regenerate approved art.
4. Preserve version-4 B4 migration, atomic generic quest payments,
   post-NULLFANG Alpha gates, approved hero/Alpha/pack/TALONHOST art, finite
   infection trails, and the 120 pixel-validated TALONHOST eye anchors.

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

Then implement the remaining work as bounded, reviewable commits in this order:

1. **Atomic Ratchet gift and Alpha completion.** In a current-version partial
   save, `opTold=1` with `heal=0` skips the free gift and can reach legacy
   purchase talk. Ratchet also persists quest state before gift flags. Alpha
   persists completion before pack arm, 60 scrap, final save, and the bow
   ceremony. Commit each entire inventory/flag/quest/reward bundle through one
   cloned-save persist; roll back on failure; present after commit; migrate all
   partial permutations. Persist/recover a resumable Alpha ceremony phase so a
   reload during its 5.7 seconds cannot suppress it. Failure-inject every old
   boundary; retry pays exactly once.
2. **Remove purchase-era opening logic.** Remove reachable cost/counter/BUY
   copy from all five locales and align opening objectives/tests. The repair
   bench remains directly after Ratchet's booth and progression moves forward.
3. **Objective recall.** One localized `{what, why, destination}` resolver for
   HUD, pause, and map, stable through reload and language change.
4. **TALLYMAN recovery.** Route purified Agents before generic calm AI and use
   existing pure/walk art for persisted kneel→rise→face→intentional grounded
   walk/help. No sliding, random reversal, or repeated reward.
5. **Meaningful caves.** Preserve F5 `humSeal2`; give FS3, SW6, and SW8 three
   different action-earned, visible, localized, reload-persistent consequences.
6. **Aerie perch parity.** Inspect the approved 1774×887 arena at live 960×540
   and phone size and identify the intended third solid landing surface from
   visual geometry and prompt 017. Add a verified collider/platform only if it
   matches the art. Test all three landings plus death/reload, pouch recovery,
   and B3→B4→B5 traversal. Do not change the art or invent an invisible perch.
7. **Boss fairness/rate parity.** Replace negative full-body exclusions with a
   positive kind+state contact-window table. Tell/turn/idle/rise/recovery
   overlap is safe. Add fixed-seed NULLFANG/Alpha/TALONHOST traces at
   30/60/120 Hz and compare state/contact/damage/terminal outcome.
8. **TALONHOST turn.** Remove the 35% horizontal squash using a
   volume-preserving turn. Retain COM, ground, optic, silhouette, and collider;
   do not regenerate approved sheets.
9. **Eye mapping and ending.** Pixel-measure only 12 `wolfRoll12` cells plus
   `agTallyHitHigh` and `agTallyHitLow`; `wolfSit6` stays tamed/allowlisted.
   Ordinary infected eyes/trails are red; bosses, minibosses, Agents, and Sages
   are purple. Preserve 1.125–1.875-second life, 90/170/260/320 caps, teleport
   clearing at 90, fast-smoke suppression above 520, and reduced-motion glow
   without smoke. Get one explicit owner decision for cure cleanup—bounded fade
   or immediate purge—and align runtime/tests/handoff.
10. **Manhwa parity.** Maintain one page→beat→room→trigger→asset→state matrix.
    Refire or exclude draft pages 12–13 and 23–26 so Ratchet gifts the pack and
    CHIME precedes TALLYMAN. Never relabel inaccurate art or regenerate
    unrelated approved material.
11. **Film ending/audio.** Runtime force-mutes ritual AAC while room music may
    continue. Choose one audio owner; implement audible fade/duck/crossfade and
    graceful film/music fade-out/restoration. Verify finish, skip, abort, tab
    loss, reload, mute, and mobile autoplay with no hard cut, double score,
    silence gap, or stale score.
12. **Accessibility.** Synchronize document `lang`/`dir`; add localized
    semantic/status surfaces and focus behavior; verify keyboard, screen reader,
    Arabic RTL, high contrast, touch, progressive text, and reduced motion.

Validation rules:

- A browser wrapper without `/usr/lib/chromium/chromium` is a blocker, never a
  pass. Report staged tests separately from continuous ordinary-input play.
- Run `campaign-ch1` from cleared storage to the Chapter Two teaser using
  ordinary input only: no injected flags, inventory, saves, rooms,
  coordinates, teleports, boss states, or direct function calls.
- Exercise a real serialized pre-v4 save through B3→B4→B5, all three intended
  Aerie perches, death/respawn, pouch retrieval, and reload.
- Inspect hero, Alpha, pack wolves, TALONHOST, and Aerie in consecutive live
  960×540 and phone-size frames. Inspect foot/paw contact, starts/stops,
  landings, attack contact, eye occlusion, trail endings, turns, and
  purification return.
- Verify normal, charged, and sword hits on physical outputs: hit flash, hero
  and target sounds, metal shards/screws, bounded knockback, camera/target
  shake, hit-stop, damage/defense/stat logging, speaker/headphone mix,
  controller rumble, and phone vibration.
- Test the boss purification prompt/hold, white gather/slash, dark extraction,
  gold return, graceful cinematic ending, and audio fade.
- Do not weaken assertions or regenerate approved assets to hide sequence,
  anchor, collider, motion, reward, or presentation defects.

Push only the integration branch. Fetch every push and compare final cumulative
main-to-head paths by blob OID, bytes, and SHA-256. Report exact commits,
commands, pass/fail counts, staged-versus-continuous scope, visual/device gaps,
and blockers. Do not merge or deploy production until every P1 gate is closed.
