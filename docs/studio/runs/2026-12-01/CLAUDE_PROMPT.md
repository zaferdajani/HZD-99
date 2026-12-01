You are integrating the December 1 senior studio review for `zaferdajani/HZD-99`.

Fetch `codex/studio-review-2026-12-01` and read `docs/studio/runs/2026-12-01/REPORT.md`, `docs/studio/PIPELINE.md`, `docs/studio/roles.json`, `docs/STORY_CANON.md`, `docs/OWNER_ORDERS.md`, and `docs/INFECTION_EYES_CHECKPOINT.md` before editing. Start from the latest `main` on a new integration branch. Do not merge or deploy production until every executable acceptance gate below passes. Preserve unrelated work and do not cherry-pick old review branches wholesale.

First, semantically integrate the bounded December 1 review changes. Preserve newer main code while retaining all of these behaviors:

1. Atomic quest settlement and idempotent recovery for completed forge/harness saves.
2. Alpha is an optional quest offered only after NULLFANG is purified; forge alone must never offer it.
3. Legacy Volt Pack saves migrate before story-version early return.
4. Wolf rider assets prefetch; dismount/remount cannot reset stamina on the same summon.
5. Alpha's covenant/bow presentation persists exactly once.
6. NULLFANG cover cosmetics use their private RNG domain.
7. Infection authority is exact: ordinary infected bodies use red; infected guardians/bosses, including Alpha until `alphaFreed()`, use purple; cured/friendly bodies emit nothing. Keep the supplemental NULLFANG rear-eye anchors merged without overwriting generated `assets/eyes.json`.
8. The automatic NULLFANG first meeting contains no p14 swipe/contact image. Keep only the authored gunmetal `m_stalk` whole/face beats. Keep the original fired source outside shipped runtime art.
9. Keep the audit browser preflight and its nine unit tests. Browser-dependent image tests must remain browser-backed.

Run the six restored contracts, `panel-continuity`, `archive-clean`, `combat-impact-contract`, `weapon-canon`, audit unit tests, syntax checks and the four-page build immediately after integration. Do not weaken assertions.

Then resolve the remaining work in this priority order:

### P1 authority and story continuity

- Make the later explicit owner correction authoritative for the Volt Pack: Ratchet gives it as thanks when restored. Update `STORY_CANON.md`, `STORY_SCRIPT.md`, tutorial text, dormant purchase code, save migration and tests so there is one gift flow, not a gift plus a stale 12-scrap purchase flow.
- Align all derived story documents, campaign comments/tests and manhwa event maps to GRAVEHORN → CHIME → TALLYMAN → NULLFANG. Do not change the working runtime gates to match stale documents.
- Replace or omit the obsolete camp-hatch chapter-exit shot/caption. The actual threshold is NULLFANG's A4 door → A14 → B1. Do not invent an unapproved manga image; if no approved relevant panel exists, use a deliberate text-only threshold and record the missing art.
- Complete a 32-page manhwa parity ledger: page, asset hash, event, trigger, equipment state, runtime/manual/library/omitted status, target-size capture and owner approval. The current 29 draft slides are not certification.
- Preserve the existing VENOMSPIRE opening brief. Do not regenerate it; integrate only an approved fired asset with provenance.

### P1 cinematic/audio

- Stop forcing authored cut videos permanently muted. After a valid user gesture, respect the user's mute/volume setting, duck the room score, play the film audio, and crossfade both picture and sound on natural completion and hold-to-skip. Prevent doubled score and restore music exactly once on completion, skip, load error or interruption.
- Prove the purification ritual's full sequence: explicit hold prompt, white flakes converging into the raised sword, bright slash, impact flash/shake/hit-stop, black transition, dark virus extraction into the blade, neutralization, and golden friendly Sage return. Preserve the current video; do not regenerate it unless the owner rejects it.

### P1 UI and accessibility

- Fix the caption queue so unread oldest text is never discarded when more than three captions arrive. Persist/recover ordering deterministically.
- Route Ferry dialogue/options through the central overlay/type-on/debounce system. First confirm completes reveal; only a later confirm activates an explicitly focused choice.
- Add a semantic DOM mirror and focus ownership for canvas story/dialogue UI. Verify keyboard, touch and screen-reader behavior.
- Run and retain target-size English and Arabic character-menu captures. Prove RTL layout and input order rather than relying on source inspection.

### P1 enemy art, motion, combat and VFX

- Do not regenerate the 277 existing `assets/source/logbook/**/sheet_*.webp` candidates. Create an approval manifest with owner verdict, source/job/provenance, cutter output, runtime key/state, facing, feet/eye anchors and target-size capture. Only approved sheets may enter runtime.
- Preserve the already-integrated spider parts and piranha swim/leap/bite strips.
- Piranha: add a real moveset entry and only fill approved missing tell/hurt/broken/death/recovery states; route strikes through the shared material hit contract exactly once; give each fish stable per-frame eye anchors; repaint live infection red, never purple; emit a finite shared trail and clear it on submerge/death/room exit/respawn/reduced motion.
- Spiders: ordinary spiders must emit red and WIDOWLOOM purple. Add per-pose arrays for every visible eye, suppress baked purple emission at runtime, and prove both facings. Do not repaint source masters destructively.
- Remove the independent body-center legacy red smear after proving every ordinary enemy has shared eye ownership. Add a canvas-origin assertion so smoke cannot originate from body center.
- Keep shared hit feedback coherent: target flash, attacker/target audio, metal shards/screws, defender knockback, tiny hero recoil, camera shake, rumble, and hit-stop. Charged attacks must be stronger and longer without double-emitting. Piranha and all special entities must enter the same combat ledger.
- Add deterministic 30/60/120 FPS and throttled-step tests for attack contacts, damage, phase transitions, charge payoff and purification hold duration.
- Integrate approved NULLFANG/Alpha sheets state-by-state with anticipation, contact, recovery, hurt, turn and ending poses; calibrate feet, pivots, movement speed and eye anchors at actual gameplay scale. Never call an approval sheet integrated merely because it exists.

### P1 world and caves

- Keep chapter-one cave meaning intact: CV1 pocket, CV1B survey/cache, CV2 Deaf System beacon and pod, CV3 GRAVEHORN/raw-marble repository, then return-to-forge and sword-gated agent/boss route.
- Add exact cold-load preloads for FS3/F5 and all piranha states needed in SW6/SW7/SW8. The first visible frame after a direct save load must be authored with no procedural-to-authored pop.
- Implement swept collision across every crossed tile row/column for high-speed/high-delta bodies.
- Enforce the drowned authority precisely: head-out floating, slowing, bites, flotsam, jump-out and automatic rescue are allowed; diving or crossing a water span through controlled underwater movement is not. Add held-left/right deterministic tests in SW6 and SW7.
- Reconcile `docs/ART_QUEUE.md` with what is actually landed, partial and open so completed spider/piranha work is not regenerated or repurchased.

### P2 Alpha quest presentation

Keep Alpha optional and post-NULLFANG, but restore its requested backstory in two or three concise staged beats rather than a paragraph: former role/warden identity, how the corrupted song affected the pack, the marked destination, and the visible ally/cache reward. The current rich `i18n.js` lines are hidden by overly short `text-lite.js` replacements. Give the quest a readable panel/interaction using approved existing art only.

### Validation and evidence

Provision a working pinned Chromium before claiming gameplay success. Run:

`python3 -m unittest tools.studio.test_audit`

`node build.cjs`

`CHROMIUM_PATH=<working pinned browser> python3 tools/studio/audit.py --profile full --output docs/studio/runs/<integration-date>/automated`

The suite currently registers 325 harnesses. All browser checks must execute; “blocked” is not a pass. After staged checks, run `campaign-ch1` from a fresh save with ordinary keyboard input and no injected flags, inventory or teleport. Separately run real touch, audible speaker/headphone output and physical haptics on supported hardware. Capture current desktop/mobile gameplay-size evidence for Ratchet repair, meaningful cave rewards, forge, walking freed Sage, CHIME, NULLFANG movement/hit feedback, purification, Alpha, piranha, ordinary spiders, WIDOWLOOM, eye trails and chapter exit.

Report source-tested, staged-browser-tested, uninterrupted-played, visually inspected, device-tested, integrated and deployed as separate statuses. If any environment gate is unavailable, leave it blocked and do not certify chapter one. Push the integration branch and evidence only; do not merge or deploy production without explicit owner authorization.
