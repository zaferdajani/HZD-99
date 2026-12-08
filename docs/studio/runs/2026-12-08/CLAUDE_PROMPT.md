# Single copyable Claude integration prompt

You are integrating the December 8 senior studio review for `zaferdajani/HZD-99`.

Read `docs/studio/runs/2026-12-08/REPORT.md`, `docs/studio/PIPELINE.md`, `docs/studio/roles.json`, `docs/DEVELOPMENT_AUTHORITY.md`, `docs/STORY_CANON.md`, `docs/STORY_SCRIPT.md`, `docs/STORY_SHEET.md`, `docs/ART_QUEUE.md`, `docs/handoff/talonhost_gpt/READ_FIRST_FOR_GPT.md`, `docs/handoff/talonhost_gpt/ART_INDEX.csv`, and the automated evidence under `docs/studio/runs/2026-12-08/automated/`. Integrate branch `codex/studio-review-2026-12-08` semantically onto the newest `main`; do not blindly merge generated files and do not drop newer work. Do not deploy production until all P1 release gates below pass.

Preserve every bounded fix in the review branch: atomic quest settlement/recovery; forge→CHIME→TALLYMAN→NULLFANG; Alpha only after NULLFANG; pack/mount migration and stamina persistence; Alpha bow persistence; finite red ordinary / purple boss eye trails with no duplicate body-centred ribbon; NULLFANG true turns and eye anchors; NPC light authority; lossless one-at-a-time caption FIFO; complete reviewed boss preloads; Landing Points hidden outside `?qa=landing`; final Eye agents purified; panel order/p14 removal; fail-closed browser audit; fight-art timeout remaining opaque with localized reload; and purified TALLYMAN reaching its peaceful branch before duel AI. Keep all associated contracts green. Preserve the seven newer main commits, especially Bilge/ferry, the boomerang, TALONHOST stoop/bind logic, Landing fight tools and the TALONHOST reference/handoff package.

Do not regenerate approved hero, Ratchet, Alpha, NULLFANG, Furnace Choir, Glaciere, Hoarfrost, existing skill/juice art or the completed 36-photo peregrine reference pack. The newest TALONHOST commit is not finished artwork: it is prompts/references only. Runtime still uses `assets/characters/eagle_parts.webp`, `assets/backgrounds/lair_nest.webp` and the old purification film. Do not claim otherwise.

Priority 1 — repair immediate review blockers:

1. Correct Landing QA chronology so NULLFANG precedes optional Alpha in `LP_ROAD`, `LP_PODS`, fight loadouts and `tests/story-sheet.json`; add a non-browser contract.
2. Give purified TALLYMAN an explicit deterministic peaceful state: rise, then intentionally walk/patrol or follow without any attack state, projectile, combat SFX or contact damage. It must restore safely after reload. Keep the new pure-AI guard. Add source/VM proof and an uncut purify→rise→walk→leave→reload browser capture.
3. Make Wake mandatory-art failure fail closed or show an authored retry/error state; never silently proceed after 40 seconds.
4. Resolve Volt Pack authority once. If purchase wins, Ratchet may not gift `heal/pack`; the first marked 12-scrap purchase must own it. If gift wins, rewrite canon, story, objectives, shop semantics, migration, tests and all five locales consistently.

Priority 2 — complete TALONHOST honestly:

1. Before generating anything, correct the handoff: it contains 14 move sheets, not 13; infected TALONHOST is a boss and therefore has purple infected eyes, not red; purified eyes are blue. Add native-size/cell-size requirements and a per-cell eye-anchor deliverable with silent entries where the eye is occluded.
2. Rewrite purification prompt 018 to the shared guardian ritual: hero raises the marble sword; white snow-like motes gather into it; the sword becomes brilliant; a cinematic slash and white impact flash lead to black; black-red virus energy leaves TALONHOST and is absorbed/neutralized by the sword; TALONHOST returns as the living golden restored sage; picture and music fade out naturally, never cut.
3. Obtain owner approval on the side-view robotic peregrine plate before producing the remaining set. Then deliver the approved plate, all 14 move sheets (120 boss frames), feather sheet, 21:9 aerie and 10-second film. Archive originals, exact prompts, licenses and hashes. Do not wire the older purple raven-like source drafts.
4. Key/wire every fight state to authored art: idle, glide, fast flight, rise/land, wake, volley, swoop, stoop, brood call, bind, missed-dive stuck, rest/mantle, hurt/daze and end/purification. Register visible-eye anchors for every cell. The art gate must validate approved asset identity/version, not merely successful loading.
5. Widen B4 to the approved 21:9 aerie and make all three painted perches collision-backed. Preserve B3/B5 reciprocal exits, camera bounds, active-fight seal, death/respawn, old-save spawn clamping and restored TALONHOST residence.
6. Add one pre-fight clue explaining TALONHOST, a room-local motive and a post-purification consequence/objective that points the player to C2/D1 and the Archives/GLACIERE. Add an appropriate manhwa event only from approved pages; do not invent an off-model derivative.
7. Fix the TALONHOST reader bot so all decisions use only delayed `ctx.seen`, never live boss fields. Enforce the 250 ms observation boundary. Split gameplay RNG from presentation RNG and compare 30/60/120 Hz traces. Replace generic body-overlap damage with authored active contact masks; idle/volley/recover overlap must do zero damage unless a named hitbox is active.
8. Extend boomerang verification: exactly one outbound and one return hit per target/pass, no repeat farming, catch a moving hero, and return from wall/roof/floor contact.

Priority 3 — story, caves and accessibility:

1. Build a 41-row Draft 3 parity ledger: cover/page hash → event → room/save predicate → test → target-size capture → owner approval. Resolve pages 24–27 against forge→CHIME→TALLYMAN→NULLFANG. Add TALONHOST only when an approved relevant page exists.
2. Give FS3, F5, SW6 and SW8 a persistent discovery, reward, relationship change or shortcut, and communicate the outcome before exit. Do not add decorative filler.
3. Add semantic DOM/focus/live regions for active menu, dialogue, objective, toast, shop and choices; synchronize root `lang` and `dir` on boot/change; mirror Landing/Ferry navigation and layout for Arabic.
4. Finish stable per-cell eye ownership for piranhas and multi-eye spiders without joining separate-eye trails.

Validation is part of implementation. Install/use the repository-pinned Chromium path and run `python3 -m unittest tools.studio.test_audit`, `npm run app:pack`, and the full audit. Report staged/direct harnesses separately from one uninterrupted ordinary-input Wake→Ratchet→caves→forge→CHIME→TALLYMAN→NULLFANG run. Run an ordinary-input Kingdom-2 approach and TALONHOST fight/purification/reload without teleporting or injected flags. Capture actual 960×540 gameplay frames for every TALONHOST state, all three perches, eye trails and cure cutoff. Verify real phone touch, physical controller, vibration/haptics, speakers/headphones, screen reader and Arabic RTL. A missing browser, missing asset, timeout, partial run or test name must block certification, never count as pass.

Commit and push an integration branch only. Do not merge or deploy production. Return: commit SHA, changed-file list, exact test totals, staged-vs-continuous evidence, target-size capture paths, unresolved blockers and a clear statement that runtime TALONHOST art is integrated only if those files and mappings genuinely exist.
