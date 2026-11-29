# Single Claude integration prompt

Copy the single prompt below exactly:

```text
You are the senior integration owner for zaferdajani/HZD-99. Integrate the 2026-11-29 studio review deliberately; do not wholesale-merge divergent review history and do not deploy production.

SOURCE OF TRUTH
- Review branch: codex/studio-review-2026-11-29
- Remote bounded source commit: acf7ef476795cdf032e2b7ea656732816e41abb8
- Exact locally audited checkpoint: f37c05bce4f5ef67f8568d5553616a90255d7ef7 (same tree 871adee50e3ed8c58f2967f1248cdea33c771c13)
- Full report: docs/studio/runs/2026-11-29/REPORT.md
- Machine evidence: docs/studio/runs/2026-11-29/automated/results.json and automated/AUTOMATED.md
- Intake main: 7f7231775b24dc4081a9a3f1d95f3e291ef585d6

FIRST, fetch every remote and confirm the branch/commit identities above. Read AGENTS.md, CLAUDE.md, docs/studio/PIPELINE.md, docs/studio/roles.json, docs/DEVELOPMENT_AUTHORITY.md, docs/STORY_CANON.md, docs/OWNER_ORDERS.md, the entire 2026-11-29 report, and the prior 2026-11-28 report. Preserve all newer Hum, combat, audio, camera, UI, cave, and artwork changes on main. Do not regenerate or replace approved hero, Alpha/rider, wolf, NULLFANG/lion, MIREJAW, crystal, sword, manhwa, video, or audio assets.

INTEGRATE THE BOUNDED REVIEW CHANGES
Semantically port or cherry-pick acf7ef476795cdf032e2b7ea656732816e41abb8 only if its parent relationship is clean. Its tree must equal the audited tree 871adee50e3ed8c58f2967f1248cdea33c771c13 before integration. Preserve and verify: atomic forge/harness quest payment with rollback/recovery; Alpha offer only after purified NULLFANG in every path; versioned Pack migration; same-summon wolf stamina persistence; Alpha bow persistence; clean Alpha/Eye-construct infection authority with red common and purple infected-boss finite trails; all 30 NULLFANG rear eye anchors; private NULLFANG cover RNG; all three rider-take preloads; fail-closed browser audit classification; Hum authority WAXWARD→WIDOWLOOM→SMOKER→VENOMSPIRE; producer story mandate Forge→GRAVEHORN→CHIME→TALLYMAN→NULLFANG; generated page rebuilds; and all six contract tests plus audit unit tests. Resolve conflicts in favor of current production features plus these invariants. Never replace whole generated/game files with an older copy.

THEN FIX THE OPEN P1S IN THIS ORDER
1. Establish one machine-readable campaign graph and make objectives, dialogue, panels, docs, roles, and tests agree on Forge→GRAVEHORN→CHIME→TALLYMAN→NULLFANG and the Hum route. Treat the currently passing obsolete script-route test as a bug to rewrite.
2. Correct Volt Pack canon: Ratchet sells it for 12 scrap; wake may introduce it but must not grant it. Make the purchase atomic, persisted once, reload-safe, and tutorial-clear.
3. Fix the A14→B1 teaser's first panel/caption so it shows the actual threshold, not the deleted camp hatch. Preserve later threat/title panels and ensure gradual reveal, separate confirm, replay/skip, graceful picture fade, music fade, and ambience hand-off.
4. Make Hum quest guidance reconstruct from save state after reload. Resolve the K2 early-MIREJAW/Rivet causality with either a gate or a complete early-discovery branch.
5. Integrate authored Hum character/room art only from approved queued sources. Replace temporary HUM_SHEET/SMOKER_ART fallbacks state by state; add a sentinel that fails for approved-but-unused parts or fallback states. Do not regenerate completed assets. Keep contacts/pivots/gameplay unchanged unless a test proves a correction is needed.
6. Move Hum infection-eye anchors outside fallback drawing. Resolve MIREJAW roll/turn infection authority. Maintain finite red ordinary/purple infected-boss trails with lifetime/cap/distance/teleport/reduced-motion cleanup and immediate purification cleanup.
7. Give cosmetic particles/footsteps/smoke private seeded RNG. Add 30/60/120 Hz and 100/250 ms spike equivalence for Alpha, NULLFANG, MIREJAW, UNDERTOW, WAXWARD, WIDOWLOOM, SMOKER, and VENOMSPIRE.
8. Fix MIREJAW belly/tail volumes to visible per-frame geometry; give UNDERTOW a genuinely sewer/current-specific duel; author a damaged NULLFANG phase-two silhouette using approved art queue sources.
9. Make Pack purchases, NPC restoration, shell craft, boss completion, and unique rewards atomic/idempotent with forced-failure and reload tests.
10. Fix caption FIFO, ferry overlay ownership/reveal-first behavior, semantic DOM mirrors/focus, persisted 100–200% text scaling, and five-locale RTL/menu verification.
11. Sweep crossed vertical collision rows to prevent WORLD-FALL tunnelling and extend cave-ground census to every Hum room.
12. Add a reviewed VENOMSPIRE purification film: white motes gather into the raised crystal sword, the sword flares and slashes, dark virus motes leave the boss and are absorbed/neutralized, the restored sage appears, and both picture and music end with graceful fades. Keep the in-engine ritual as codec fallback. Do not deploy a video with a hard audio cut.

VALIDATION RULES
- Install/use a real working browser; do not convert BLOCKED into PASS.
- Run node build.cjs, all fail-closed contracts, python3 -m unittest tools.studio.test_audit, and the full studio audit on a clean exact commit.
- Report staged tests separately from one uninterrupted fresh-save ordinary-input Chapter One playthrough. The uninterrupted run may not inject rooms, flags, positions, items, health, or quest state.
- Inspect real gameplay-size frames/motion for title/opening, tutorial, caves, NPC walking, Alpha, NULLFANG, MIREJAW, UNDERTOW, all four Hum bosses, red/purple finite trails, menus, and purification.
- Validate keyboard, controller, physical touch, audio endings, gamepad/native/mobile haptics, reduced motion, screen reader, five locales, RTL, and 200% text.
- Archive exact commit/tree, commands, logs, screenshots, and pass/fail/blocked counts. Be honest about anything not run.

DELIVERY
Commit the integration and evidence on a new integration branch. Produce a conflict ledger mapping every report ID to fixed/deferred/blocked with file and test evidence. Do not merge to main and do not deploy. Stop and report HOLD P1 if any required check is failed, blocked, unverified, or still certifies obsolete canon.
```
