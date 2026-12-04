# Copyable Claude integration prompt

You are integrating the December 4 senior studio review for `zaferdajani/HZD-99`.

Read, in order: `AGENTS.md`, `docs/DEVELOPMENT_AUTHORITY.md`, `CLAUDE.md`, `docs/STORY_CANON.md`, `docs/OWNER_ORDERS.md`, `docs/INFECTION_EYES_CHECKPOINT.md`, `docs/studio/PIPELINE.md`, and `docs/studio/runs/2026-12-04/REPORT.md`.

Fetch every ref. Integrate `codex/studio-review-2026-12-04` semantically onto the latest `main`; do not blindly overwrite newer source. Preserve every later valid change, the complete playable W1 Cradle wake, all four bare-handed Wake strips and its audio, the complete D3 GLACIERE 19-strip/perch/VFX/foley implementation, and all source/provenance masters. Do not regenerate completed art or sound. Rebuild generated HTML from source. Do not merge production or deploy as part of this handoff.

First preserve and verify the bounded review changes:

1. Atomic quest settlement and idempotent forge/harness recovery (`quest-payment-contract`).
2. Alpha offered only after NULLFANG purification (`alpha-order-contract`).
3. Legacy Pack/mount migration (`pack-migration-contract`).
4. Same-summon mount stamina and rider preloads (`wolf-mount-contract`).
5. Persisted one-time Alpha covenant bow (`alpha-bow-persist-contract`).
6. Ordinary infected bodies red; bosses/minibosses/sages/Alpha purple until freed; cured/friendly bodies silent; NULLFANG rear anchors present (`infection-eye-authority-contract`).
7. The shared finite eye-anchored trail is the single infection-trail authority; do not restore generic Enemy's independent red body-centre ribbon (`infection-trail-single-authority-contract`).
8. Live NPCs use authored value, room lighting and contact shadow only; do not restore a body-centred dark disc, radial halo or rim (`npc-light-contract`).
9. Private NULLFANG cosmetic RNG and no obsolete p14 swipe in the non-contact meeting (`panel-continuity`).
10. One seated UNPLUG input, self-dismount and right exit are the Wake authority. Do not restore STAND+UNPLUG, either-edge exit or a Wake comic.
11. Honest audit browser preflight/transitive Playwright classification and all nine Python unit cases.
12. Eye agents are purified; only the Unsung is destroyed. Preserve corrected final-arc cast roles and concept-only status (`final-arc-canon`).
13. Keep completed skill, juice, piranha, Wake and GLACIERE art closed against duplicate generation (`art-ledger-status`).
14. Preserve `glc_storm_tell`'s post-limiter 250 ms release in OGG and AAC and the reproducible generator change. `tails` must pass; never hard-cut a sound or film score.

Then address the remaining P1 work in this order, without refiring good assets:

- Restore a working pinned Chromium and run the full evidence pipeline. `/usr/bin/chromium` currently exits 127 because its target `/usr/lib/chromium/chromium` is absent; classify that as an environment block, not a game pass/failure.
- Separate seeded encounter/gameplay RNG from cosmetic/audio RNG for GLACIERE, NULLFANG and Alpha. AI choices, targets, cooldowns and phase timing must produce the same trace at 30/60/120 Hz and coarse catch-up steps with rich/reduced effects and audio on/off; only cosmetic samples may differ.
- Make rescued TALLYMAN actually walk under the normal update path. Current tame logic forces `vx=0`, while the friendly walk strip is selected only when `vx>12`; an injected browser test is not proof. After ordinary purification, TALLYMAN must rise, walk without sliding/sleeping, remain friendly and persist after reload.
- Reconcile every derived story artifact to one graph: accidental Cradle wake → Ratchet repair → marble cave/GRAVEHORN → forge → CHIME → TALLYMAN → NULLFANG → optional Alpha. `tests/script-route.cjs`, `docs/CAVES_CH1.md`, `docs/STORY_SCRIPT.md`, story sheets, objectives and tests must be generated from or agree with that graph. A passing obsolete-order test is a failure.
- Reconcile Volt Pack authority once. Current canon says purchase while opening/runtime/test language says Ratchet gift. Apply the latest explicit owner ruling consistently to objective text, fresh saves, supported legacy migration, dead purchase paths and tests; grant exactly once.
- Complete a 32-row manhwa parity ledger: source page hash, story event, room/save condition, runtime asset/behavior, registered test, gameplay-size capture and approval. Pages 08, 16 and 20 need explicit outcomes. Keep drafts/concepts labelled as such.
- Remove the retired hatch from the chapter-one transition. Use only approved A4→A14→B1 threshold art or a text-only transition; invent no replacement art.
- Repair cinematic audio and ending lifecycle. After a valid gesture, honor mute/volume, duck the score, allow authored film audio, and crossfade picture and sound on natural end, skip and error. No abrupt music stop.
- Serialize scene captions so unread text cannot be evicted. Route Ferry through the shared type-on/debounce/focus/ownership system. Add synchronized semantic DOM, focus and live-region support for dialogue, objectives and choices; validate keyboard, gamepad, phone touch and Arabic RTL.
- Bring piranhas into the shared infection system without repainting or regenerating their completed strips: stable owner, per-cell swim/leap/bite eye anchors, ordinary red, finite cleanup, room cleanup and reduced-motion glow-only behavior.
- Report every visible primary spider lens with stable per-pose tags and a bounded maximum. Ordinary spiders must read red; WIDOWLOOM must read purple; trails must never join across eyes.
- Regenerate cold-room ownership deterministically for FS3, F5, SW6 and SW8 from a cold reset including real conditional enemies/bosses. Own piranha swim/leap/bite before first interaction. No late full-resolution fetch or fallback on direct load or adjacent prefetch.
- Prevent hold-right+jump from swimming across the drowned challenge while preserving the authored bank/float route, bite pressure and rescue. Add swept AABB or bounded collision substeps for long-frame/high-speed displacement while preserving one-way platforms, step-up and heightfield snap.
- Keep the shared hit-feel contract: white flash, two-source impact sound where authored, material screws/shards, directional defender and slight attacker give, first-contact hit-stop, shake/rumble honoring settings, charged-hit scaling, defense and bounded logs. Verify light claw, charged claw, sword, armored target, boss and purification strike at 30/60 Hz.
- Keep the shared purification ritual, but give each sage a reviewed boss-specific extraction camera/VFX profile. Interrupted hold resets; completed hold is the only normal story settlement; black entry and return both fade; audio tails do not cut; freed sages return gold and move normally.
- Do not regenerate Wake or GLACIERE motion. Verify them in engine at 960×540 and phone landscape, both facings: no sword before forge, no foot/seat registration pumping, no scale pop, correct state cells/anchors, planted takeoff/landing, readable tells, avoidable contact and punishable recovery.

Validation requirements:

1. Run `python3 -m unittest tools.studio.test_audit`, syntax checks, every focused contract, `node build.cjs`, `npm run app:pack`, `node tests/tails.cjs`, then `tools/studio/audit.py --profile full` with a working browser.
2. Run `campaign-ch1` as uninterrupted ordinary-input evidence. Do not substitute staged saves, injected flags, inventory, teleports or manually assigned velocity.
3. Report staged harnesses separately. Capture gameplay-size keyboard and phone-touch evidence for Wake, tutorial, every meaningful cave, forge, CHIME, TALLYMAN, NULLFANG, optional Alpha, GLACIERE, piranhas/spiders, red/purple finite eye trails, purification and cold-first-use assets.
4. Listen through physical headphones and a phone speaker for telegraph/impact hierarchy and every film/score fade. Test haptics on supported hardware and disabled/reduced-motion behavior.
5. Never treat generated, checksum-verified, owner-approved, cut, wired, tested, integrated, deployed and player-verified as synonyms.

Return exact commits and changed paths; full pass/fail/blocked accounting; the uninterrupted campaign trace; target-size captures; per-asset approval/provenance entries; deterministic encounter traces; audio/device findings; and any true blocker. Do not merge or deploy until the repository authority explicitly authorizes the reviewed result.
