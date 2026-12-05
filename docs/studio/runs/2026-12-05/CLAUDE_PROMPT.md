# Copyable Claude integration prompt

You are integrating the December 5 senior studio review for `zaferdajani/HZD-99`.

Read, in order: `AGENTS.md`, `docs/DEVELOPMENT_AUTHORITY.md`, `CLAUDE.md`, `docs/STORY_CANON.md`, `docs/OWNER_ORDERS.md`, `docs/INFECTION_EYES_CHECKPOINT.md`, `docs/studio/PIPELINE.md`, `docs/studio/roles.json`, and `docs/studio/runs/2026-12-05/REPORT.md`.

Fetch every ref. Semantically integrate `codex/studio-review-2026-12-05` onto the latest active integration branch and latest `main`; do not blindly overwrite newer source. The reviewed integration base is `9ed16e4693a53bba3d84d96052fd3c16d12a8564`, while `main` was `c72f05a0538d8026644ad836eb59ffcbbb283900`. Preserve every valid later change. Do not merge production or deploy as part of this handoff.

Preserve, do not regenerate, the completed FURNACE CHOIR 16-strip motion/fire-breath work, GLACIERE 21-strip/perch/VFX/foley work including the true turn and snowstorm, HOARFROST's existing 14 authored moves/audio/VFX, all 93 glyph assets, the playable W1 Cradle Wake, NULLFANG/Alpha assets, site-size cleanup, and every provenance/source master. New Hoarfrost work must be bounded to missing states after runtime proof, not a full refire.

First preserve and verify the review branch's bounded changes:

1. Atomic quest settlement and idempotent forge/harness recovery (`quest-payment-contract`).
2. Alpha offered only after NULLFANG purification (`alpha-order-contract`).
3. Legacy Pack/mount migration, rider preloads and no same-summon stamina reset (`pack-migration-contract`, `wolf-mount-contract`).
4. Persisted one-time Alpha covenant bow (`alpha-bow-persist-contract`).
5. Ordinary infected bodies red; bosses/minibosses/sages/Alpha purple until freed; cured/friendly bodies silent; NULLFANG extra anchors retained (`infection-eye-authority-contract`).
6. The finite eye-anchored system is the only infection-trail authority. Do not restore the generic Enemy red body-centre ribbon (`infection-trail-single-authority-contract`).
7. Live NPCs use authored value, room lighting and contact shadows only. Do not restore a body-centred disc, halo or rim (`npc-light-contract`).
8. Eye agents are purified; only the Unsung is destroyed (`final-arc-canon`).
9. One seated UNPLUG input, self-dismount and right exit are Wake authority. Do not restore STAND+UNPLUG, either-edge exit or a Wake comic.
10. Chapter-one authority is accidental Wake → Ratchet repair → early marble cave/GRAVEHORN → forge → CHIME → TALLYMAN → NULLFANG → optional Alpha. Keep `docs/CAVES_CH1.md`, `docs/STORY_SCRIPT.md`, `PANEL_SEQ`, compatibility order and `script-route` aligned.
11. C3, D3 and D7 room manifests preload every Furnace, Glaciere and Hoarfrost motion key with a nonzero measured byte size (`boss-roomassets-contract`).
12. Preserve the post-limiter releases for `glc_storm_tell` and `hf_land` in OGG, AAC and their generators. `tails` must pass; no sound or film score may hard-cut.
13. Preserve honest audit browser preflight/transitive Playwright classification and all nine Python audit unit cases.
14. Keep completed art closed against duplicate generation (`art-ledger-status`).

Then address remaining P1 work in this order without refiring good assets:

- Restore a working pinned Chromium. The current `/usr/bin/chromium` wrapper fails because `/usr/lib/chromium/chromium` is missing. Treat this as an environment block, never as a game pass or failure.
- Separate seeded encounter/gameplay RNG from cosmetic/audio RNG for every boss, especially Glaciere, Furnace, Hoarfrost, NULLFANG and Alpha. AI choices, targets, cooldowns and phase timing must produce identical traces at 30/60/120 Hz and coarse catch-up steps with rich/reduced effects and audio on/off; only cosmetic samples may differ.
- Reconcile Volt Pack authority exactly once. Canon currently says purchase while opening/runtime language says gift. Apply the latest explicit owner ruling consistently to fresh saves, objective/dialogue text, supported legacy migration, dead purchase paths and tests; grant exactly once.
- Build a 40-row Draft 3 manhwa parity certificate from `docs/story-draft3/CHAPTER-ONE.md`: source/page hash, story event, room/save condition, runtime asset/behavior, registered test, gameplay-size capture, approval and explicit draft/retired status. Do not claim parity from the older 29/32-page sets.
- Serialize scene captions so a fourth entry cannot evict unread text. Preserve progressive type-on, confirm-to-complete then confirm-to-advance, saved replay and Arabic RTL. Route Ferry through the common overlay ownership/debounce/focus lifecycle. Add synchronized semantic DOM, focus and live regions for story, objectives and choices.
- Gate Landing Points and other QA entry points out of production. Replace literal Enter/Esc/arrow labels and code-drawn controller controls with the existing glyph authority; mirror direction-sensitive UI under RTL.
- Give HOARFROST an earned mission goal, pointer, discovery and return consequence. Add only the missing true-turn and purified-state transition after checking the existing set in engine; no mirror snap, infected-eye reuse or wholesale art regeneration.
- Bring piranhas into the shared infection system using their completed strips: stable owner, per-cell swim/leap/bite eye anchors, ordinary red, finite cleanup, room cleanup and reduced-motion glow-only behavior.
- Report every visible primary spider lens with stable per-pose tags and a bounded maximum. Ordinary spiders read red; WIDOWLOOM reads purple; trails never join across eyes.
- Give FS3, F5, SW6 and SW8 explicit room-local discoveries/rewards/mission consequences. Regenerate cold-room ownership deterministically from a cold reset including conditional enemies/bosses; no late full-resolution fetch or fallback after interaction begins.
- Prevent hold-right+jump from bypassing the drowned route while preserving its authored bank/float traversal, bite pressure and rescue. Add swept AABB or bounded collision substeps for long-frame/high-speed bodies while preserving one-way platforms, step-up and heightfield snap.
- Verify TALLYMAN through ordinary purification → rise → authored walk → reload. The calm branch appears capable of pottering before tame/static logic, so do not preserve an unproven “forced vx=0” diagnosis. Fix only a reproduced normal-path failure; normalize TALLYMAN/keeper/Meadow Sage naming.
- Keep the shared hit-feel contract: white flash, two-source impact sound where authored, material screws/shards, directional defender and slight attacker give, first-contact hit-stop, shake/rumble respecting settings, charged-hit scaling, defense and bounded logs. Verify light claw, charged claw, sword, armored target, boss and purification strike at 30/60 Hz.
- Keep the shared purification ritual, but give each sage a reviewed boss-specific camera/VFX/extraction profile. Interrupted hold resets; completed hold is the only normal settlement; white motes charge the sword, dark virus is absorbed/neutralized, freed sages return gold, both black transitions and all music/audio endings fade cleanly.
- Do not regenerate Furnace, Glaciere or Hoarfrost's good states. Verify at 960×540 and phone landscape, both facings: no foot/seat pumping, mirror snap, scale pop, wrong cell/anchor, body halo, late texture or unreadable tell; attacks must be avoidable and recoveries punishable.

Validation requirements:

1. Run `python3 -m unittest tools.studio.test_audit`, syntax checks, every focused contract, `npm run app:pack`, `node tests/tails.cjs`, then `tools/studio/audit.py --profile full` with a working browser.
2. Run `campaign-ch1` as uninterrupted ordinary-input evidence. Do not substitute staged saves, injected flags/items, teleports or assigned velocities. Report staged harnesses separately.
3. Capture gameplay-size keyboard and phone-touch evidence for Wake, tutorial, every meaningful cave, forge, CHIME, TALLYMAN, NULLFANG, optional Alpha, Furnace, Glaciere, Hoarfrost, piranhas/spiders, finite red/purple eye trails, purification and cold-first-use assets.
4. Listen through physical headphones and a phone speaker for telegraph/impact hierarchy, two-source impacts, every film/score crossfade and the Glaciere/Hoarfrost corrected tails. Test haptics on supported hardware and with haptics/reduced motion disabled.
5. Never treat generated, checksum-verified, owner-approved, cut, wired, tested, integrated, deployed and player-verified as synonyms.

Return exact commits and changed paths; full pass/fail/blocked accounting; uninterrupted campaign trace; staged-test inventory; target-size captures; per-asset approval/provenance entries; deterministic encounter traces; audio/device findings; and every true blocker. Rebuild generated HTML after semantic integration. Do not merge or deploy until repository authority explicitly authorizes the reviewed result.
