# Copyable Claude integration prompt

You are integrating the senior studio review branch for `zaferdajani/HZD-99`.

Read, in order: `AGENTS.md`, `docs/DEVELOPMENT_AUTHORITY.md`, `CLAUDE.md`, `docs/STORY_CANON.md`, `docs/OWNER_ORDERS.md`, `docs/INFECTION_EYES_CHECKPOINT.md`, `docs/studio/PIPELINE.md`, and `docs/studio/runs/2026-12-02/REPORT.md`.

Fetch all refs. Integrate `codex/studio-review-2026-12-02` semantically onto the latest `main`; do not merge production until every applicable gate below passes. Preserve other authors' changes, all 418 newly archived `assets/source/logbook/` files, and all currently working hero/NULLFANG/Alpha art. Rebuild generated HTML instead of resolving it by hand. Do not deploy as part of this handoff.

First preserve and verify the bounded review changes:

1. Atomic quest settlement and idempotent forge/harness recovery (`quest-payment-contract`).
2. Alpha offer only after NULLFANG purification (`alpha-order-contract`).
3. Legacy Pack/mount migration (`pack-migration-contract`).
4. Same-summon mount stamina and rider preload (`wolf-mount-contract`).
5. Persisted one-time Alpha bow (`alpha-bow-persist-contract`).
6. Ordinary infected red, guardians including Alpha purple until freed, cured bodies silent, and NULLFANG rear anchors (`infection-eye-authority-contract`).
7. Private NULLFANG cosmetic RNG and the non-contact meeting without the obsolete p14 swipe (`panel-continuity`).
8. Honest browser preflight/transitive Playwright classification and its nine Python unit cases.
9. Eye agents remain purified; only the Unsung is destroyed. Keep the Unsung/HUSH/Stave/Underscore finale labelled concept-only until real runtime integration (`final-arc-canon`).
10. Keep the landed skill/juice art and three piranha strips closed against duplicate generation (`art-ledger-status`).

Then resolve the open work in authority order, without regenerating completed assets:

- Fix cold-first-use VFX: preload only owned/equipped skill families and room-relevant material/surface families, or defer a bounded effect clock until media readiness with an explicit fallback. Test first use with decode delayed beyond 600 ms. Add real-owner/contact/hotspot tests for all nine skill families and representative impact/break/dust families; source inventory alone is insufficient.
- Bring piranha into the shared systems: stable entity ownership, per-cell eye anchors, runtime red infection overlay/trail, finite cleanup/reduced-motion behavior and one shared impact adapter with flash, two-source sound, directional fragments, enemy/hero give, hit-stop, shake, rumble and exactly one combat log. Preserve the landed swim/leap/bite strips and produce/cut only missing tell, hurt, death and recovery art after approval.
- Correct spiders without repainting their bodies: ordinary variants red, WIDOWLOOM purple, every visible lens reported with stable per-pose tags. Remove the independent body-centre red smear from `entities.js` after shared coverage; only eye anchors may emit.
- Complete exact cold-room preload ownership for FS3, F5, SW6 and SW8, including piranha leap/bite and first reachable spider/boss states. Direct cold loads must show authored first frames with no fallback/pop-in.
- Prevent controlled swimming from crossing the drowned challenge while retaining head-out float, bites, jump-out and timed rescue. Add swept row/column collision for high-speed bodies. Test both at maximum displacement.
- Make combat/purification deterministic at 30/60/120 Hz and coarse/throttled steps.
- Adopt the latest Volt Pack gift ruling across canon, progress text, migration, dead purchase flow and tests. Fresh and supported legacy saves must receive it exactly once from Ratchet; no runtime instruction may say to buy it.
- Reconcile every derived story document to one order: GRAVEHORN → CHIME → TALLYMAN → NULLFANG, then optional Alpha. Update `STORY_SCRIPT.md`, `MANHUA.md`, `COMIC_PARITY_AUDIT.md`, event maps, comments and campaign headers. Keep the final Unsung arc explicitly planned until implemented.
- Remove the retired hatch from the chapter-one exit panel/captions; use approved A4→A14→B1 threshold art or a text-only transition. Do not invent replacement art.
- Repair cinematic audio: after a valid gesture, honor mute/volume, duck the game score, allow authored film audio, and crossfade on natural end, skip and error. Never hard-cut the music.
- Serialize scene captions so unread text is never evicted. Route the Ferry choice through the shared type-on/debounce lifecycle. Add a synchronized semantic DOM/focus/live-region layer for central canvas dialogue, objectives and choices; validate Arabic RTL plus keyboard/gamepad/touch.
- Build a 32-row manhwa parity ledger: page hash, event, room/save condition, runtime asset/behavior, automated test, gameplay-size capture and approval verdict. Pages 08, 16 and 20 need an explicit outcome. Add the canon-required Venomspire fall shot to both opening fallback and video only when approved, then mirror it in the ending ledger.
- Keep Alpha optional but give the player two or three concise staged beats retaining his former role, corruption, destination and ally/cache reward; do not restore text walls.

For the 418-file intake, do not regenerate or mass-wire it. Create a machine-readable approval manifest per character/state with selected take and hash, verdict, cutter, runtime key/state, pivot, foot line, eye/contact/hitbox anchors, intended hero-relative scale and target-size capture. Direct inspection found colored matte/fringe debris in a SLAGFATHER walk candidate and near-duplicate gyroscope poses/top-edge artifacts in a MOTHER-V walk candidate; clean and approve selections individually. A source sheet is not an animation until it is cut, registered, owned by a runtime state and observed moving in the engine.

Validation requirements:

1. Use a working pinned Chromium. A wrapper whose target is missing is a blocker, not a game failure.
2. Run `python3 -m unittest tools.studio.test_audit`, syntax checks, all focused contracts, `node build.cjs`, `npm run app:pack`, then the full `tools/studio/audit.py --profile full`.
3. Run `campaign-ch1` as the uninterrupted ordinary-input evidence. Do not substitute staged saves, injected flags, inventory or teleports.
4. Separately label staged tests. Capture gameplay-size keyboard and phone-touch evidence for tutorial, every meaningful cave, forge, TALLYMAN, NULLFANG, optional Alpha, piranha/spiders, red/purple finite eye trails, purification, exit panels and cold-first-use VFX.
5. Listen on a physical speaker/headphone path and verify film/score fades; test hardware haptics on a real device.
6. Do not claim generated, approved, cut, wired, tested, integrated, deployed and player-verified as synonyms.

Return the exact commits, changed paths, full test accounting, continuous-run evidence, target-size captures and any true blocker. Do not merge or deploy until the owner or current repository authority explicitly authorizes the reviewed result.
