# CLAWBYTE senior studio review — 2026-11-30

## Executive decision

**HOLD — P1. Do not merge or deploy this review branch.**

The current production line contains real progress: the spider cave and drowned-canal routes are mechanically meaningful, the late-main spider pass now reads as spiders rather than ants at gameplay size, VENOMSPIRE has an authored multipart rig, NULLFANG has materially better boss motion, and the shared infection-eye trail is finite and state-owned. It is not yet a defensible chapter-one release. The only uninterrupted ordinary-input playthrough and all browser-backed visual/gameplay checks were blocked by a broken Chromium installation. The executed weapon-canon release contract fails. Story authority, tutorial economy, quest atomicity, final fired enemy art, cinematic continuity, and manhwa certification also remain open.

This branch makes only bounded, verified safeguard repairs. It does **not** merge to `main`, deploy production, or regenerate completed art.

## Review identity and provenance

| Item | Value |
|---|---|
| Repository | `zaferdajani/HZD-99` |
| Review branch | `codex/studio-review-2026-11-30` |
| Latest `main` reviewed | `22a2867b56e91abf89e8834367736d4afbc44d5c` |
| Main content | Late spider silhouette/colour/parts-cutter work plus Dragon/Unicorn future-roster briefs, prompts and logbook tooling |
| Integration heads checked | `origin/main` is current at the reviewed base; `origin/odyssey` and `origin/claude/clawbyte-repo-migration-byhyl8` remain at `f39d12d` and are behind |
| Previous review compared | `origin/codex/studio-review-2026-11-29` at `15585e62` |
| Clean source commit audited | `18bc9cb84b39da76bdc2a97a2373cdbaeb0c919b` |
| Clean source tree audited | `875fcbd24f07261f9953c72db7328f7a2061d29c` |
| Served `index.html` SHA-256 | `9682129e348c7bb4947d1eb9b6e948801b5d3b8c3d683bba766120d3ccb3242d` |
| Served build ID | `1e918ecc5371` |
| Report/evidence commit | Recorded in branch history after this document is committed |

The audit began clean and completed the requested check inventory. “Completed scope” means every requested check received a terminal result; it does **not** mean browser checks executed successfully.

## Evidence classification

| Evidence class | Result | What it proves |
|---|---:|---|
| Source/build contracts | **42 pass, 1 fail** | The executed non-browser contracts and build outcomes only |
| Browser-backed staged harnesses | **283 blocked** | Nothing about gameplay correctness; the browser executable could not start |
| Uninterrupted ordinary-input playthrough | **Blocked** | `campaign-ch1` did not run; no end-to-end chapter-one claim is permitted |
| Gameplay-size visual inspection | **Completed for six committed review sheets** | Identifies visible authored-versus-stand-in gaps; not an in-engine motion certification |
| Physical audio/haptics/mobile | **Not run** | No hardware feel, speaker, touch, vibration, or thermal claim is permitted |

Full audit result after the bounded archive repair: **326 checks requested — 42 pass, 283 blocked, 1 fail; overall failed.** Evidence is in `automated/`, including `results.json`, `AUTOMATED.md`, and per-check logs. The two newly registered spider checks are browser-backed and correctly appear as blocked.

Browser blocker:

```text
/usr/bin/chromium: 153: exec: /usr/lib/chromium/chromium: not found
```

The review collector was repaired so browser-dependent checks are now reported as **blocked**, rather than falsely appearing to be gameplay failures. The same preflight also detects a missing, non-executable, or broken browser and restricted Unix sockets.

## Changes made on this review branch

These are bounded safeguards recovered from the prior review and reapplied semantically to the newer production work.

| Area | Verified repair | Evidence |
|---|---|---|
| Quest settlement | Reward/cost settlement is atomic and recovery-safe | `quest-payment-contract` pass |
| Alpha sequencing | Alpha offer cannot appear before `bossGlitch` | `alpha-order-contract` pass |
| Pack migration | Legacy Pack saves migrate forward | `pack-migration-contract` pass |
| Wolf mount | Rider art preloads and stamina remains on the same summon | `wolf-mount-contract` pass |
| Alpha bow | Bow choice persists | `alpha-bow-persist-contract` pass |
| Infection eyes | Cleansed Alpha/Eye instruments excluded; NULLFANG rear eye has authored anchors | `infection-eye-authority-contract` pass |
| Determinism | NULLFANG cover uses a private RNG domain | syntax/contracts/build pass |
| Canon alignment | Hum/role documentation corrected where the current authority was unambiguous | source review |
| Audit integrity | Broken-browser classification and tests added | 9 audit unit tests pass |

Bounded review commits after rebasing on late main:

- `7c74ce3` — restore review safeguards on the latest production source
- `34acf16` — correctly classify hero image checks as browser-backed
- `c304564` — rebuild pages and align the review with the late spider-production delta

Four generated pages build successfully. JavaScript syntax checks pass. The six new source contracts and nine audit unit tests pass.

## What changed since the previous report

| Topic | 2026-11-29 state | 2026-11-30 finding |
|---|---|---|
| Spider cave | Missing/early scope | Multi-room route now exists with escalation, pod, webs, and boss payoff |
| Spider art | Stand-in concern | Cave environment and VENOMSPIRE improved; late main remade WIDOWLOOM and six lesser silhouettes so they visibly read as spiders, but `ART_QUEUE` still identifies them as stand-ins pending fired sheets |
| Drowned route | Not yet complete | Mandatory SW2→SW6→SW7→SW8→SW3 canal route now exists with piranha pressure and MIREJAW |
| Piranha art/feel | New work | Mechanics exist; body/props are still flat code stand-ins and hit/eye systems bypass shared contracts |
| Boss motion | NULLFANG gaps | Authored filmed states and turn logic are materially better; phase-two and real-input proof remain open |
| Future kingdoms | Not in the prior cutoff | Latest main adds Dragon/Unicorn roster authority, anatomy-constrained prompts and logbook tooling only; it does not prove those future assets are generated or integrated |
| Review safeguards | Prior branch only | Prior atomicity/order/migration/eye safeguards were absent from `main`; restored and retested here |
| Weapon authority | Previously not the sole executed failure | Now the one executed release-contract failure: two keys unregistered and three swing strips missing |
| End-to-end proof | Incomplete | Still incomplete; now honestly classified as blocked by the broken browser |

No completed cave environment, VENOMSPIRE rig, logbook art, or other approved asset was regenerated.

## Fifteen senior-role verdicts

| # | Senior responsibility | Verdict | Evidence-based finding |
|---:|---|---|---|
| 1 | Cinematic design | **HOLD P1** | Wrong camp-hatch threshold panel; cutscene playback is force-muted despite an authored audio tail |
| 2 | Player systems | **HOLD P1** | Tutorial source is reload-safe, but Volt Pack economy contradicts story canon; Hum lacks save-derived objectives; water lesson persistence is late |
| 3 | Quest craft | **HOLD P1** | New caves have purpose, but MIREJAW/skin can precede Rivet’s ask and the drowned route implements swimming against the owner order |
| 4 | Encounter design | **Conditional source pass / HOLD** | Spider/piranha encounters have distinct mechanics; only staged fixed-step proof exists |
| 5 | Boss design | **Conditional source pass / HOLD** | NULLFANG, MIREJAW, WIDOWLOOM and VENOMSPIRE have differentiated mechanics; art/contact/audio/cinematic gaps prevent sign-off |
| 6 | Campaign mission design | **HOLD P1** | Runtime boss order and documents/tests disagree; Hum and canal objective chains are not authoritative |
| 7 | Production/release | **HOLD P1** | Review safeguards were missing from main; browser and release proof are incomplete; no production action authorized |
| 8 | Character art | **HOLD P1** | Spider environment and VENOMSPIRE are authored. Late main greatly improves spider silhouette and palette, but the queue still classifies the runtime spider bodies, piranha and several water props as stand-ins pending fired sheets |
| 9 | Cinematic direction | **HOLD P1** | Seven episodes remain draft; 29 slides do not reconcile with the 32-page inventory; no certified page ledger or new-route event maps |
| 10 | VFX | **Core source pass / HOLD coverage** | Shared red/purple eye trails are finite, capped and cleaned up; piranhas bypass ownership and future fired-art spider anchors are fragile |
| 11 | World/level design | **HOLD P1** | Cave and canal routes are meaningful; FS2/FS3/F5 manifest keys and new-room collision census are missing; vertical tunneling risk remains |
| 12 | Combat systems | **Source-strong / HOLD** | Shared hit-impact contract passes; frame invariance, RNG isolation, piranha hit feel, weakpoint/turn anchors and device proof remain open |
| 13 | Mission engineering | **HOLD P1** | One atomic settlement path is fixed; Pack, NPC, boss reward, shell craft and Hum forge transactions are still non-atomic |
| 14 | NPC engineering | **Conditional source pass / HOLD** | Friendly Sage walk selection no longer uses a sleep pose; purification→leave→reload→re-enter was not run with ordinary input |
| 15 | UI/UX | **HOLD P1** | Caption FIFO can drop unread text; Ferry bypasses central overlay/type-on; canvas accessibility, text scale and RTL proof remain open |

## Owner-story and chapter-one assessment

The intended chapter-one chain remains:

1. Hero wakes because the shutdown avoided the corrupted song.
2. Player learns movement and discovers the powerless first NPC.
3. The repair puzzle restores that NPC and reveals the crystal-marble protection.
4. The player moves forward into a meaningful cave route, finds the crystal repository, returns, and forges the purification sword.
5. The lion den stays locked until the sword exists.
6. The final boss hit becomes a hold-to-purify sequence, not a kill.
7. The restored Sage becomes friendly and leaves using an awake walk cycle.
8. Manhwa panels bridge major thresholds with type-on text and a clean audio/visual fade.

Source contains most major systems, but the release cannot yet prove this chain without interruption. The strongest contradictions are:

- **VOLT-PACK-CANON-29:** story authority says purchase for 12 scrap; runtime gifts it and the current test enforces the gift.
- **STORY-AUTHORITY-DRIFT-26:** runtime order is GRAVEHORN→CHIME→TALLYMAN→NULLFANG, while script/campaign/parity material still enforces an older route. The passing `script-route` test is negative evidence because it protects stale authority.
- **K2-SEWER-QUEST-ORDER-25:** the sewer boss/reward can occur before Rivet assigns the task.
- **DROWNED-NO-SWIM-CANON-30:** the owner order says no swimming; runtime supplies horizontal water locomotion/treading.
- **HUM-QUEST-GUIDANCE-29:** Hum objectives are not reconstructed from durable save state.

## Meaningful-cave census

| Route | Meaning/purpose present | Remaining release gap |
|---|---|---|
| Chapter-one crystal caves | Crystal repository, sword prerequisite, boss gate logic | Uninterrupted wake→repair→crystal→forge→lion proof blocked |
| Spider cave F4/FS1/FS2/FS3/F5 | Species escalation, web traversal, pod/reward, VENOMSPIRE/WIDOWLOOM payoff | Six lesser species and WIDOWLOOM need authored bodies; manifest and collision census incomplete |
| Drowned canal SW2/SW6/SW7/SW8/SW3 | Mandatory pressure route, piranha behaviors, MIREJAW and weir | Quest can be out of order; no-swim canon violated; tutorial flags not immediately persisted |
| Static cave census | `cave-ground` passes 25 caves / 1,004 columns | Test excludes the new spider/canal rooms and therefore is not full-world proof |

## Gameplay-size art inspection

The following committed 960×540/990×600 review sheets were examined at gameplay scale:

- `spider_cave_FS1_jumper.png` — SHA-256 `a0fd1888…50ebe2c`
- `spider_cave_F5_widow_hall.png` — `1aa01f0b…c2b07c`
- `piranha_body.png` — `d379719b…b480d9`
- `piranha_sw6_canal.png` — `99c4824d…2f5170`
- `piranha_sw7_run.png` — `331ffc5a…05f014`
- `piranha_sw8_weir.png` — `cbb161f7…ed7a18c`

Findings:

- The spider cave environment is authored and materially richer than the older flat cave treatment.
- VENOMSPIRE is integrated as a 12-part authored rig and should be preserved.
- The late-main pass fixes the immediate “ant” failure: WIDOWLOOM and six lesser species now have joined cephalothorax/abdomen forms, eight-leg silhouettes and distinct proportions at gameplay size. The authored sheet cutter/rig path exists, but `ART_QUEUE` still explicitly calls the current runtime bodies stand-ins until fired sheets return.
- Piranha, flotsam, vault and weir objects remain visibly flatter than the hero and environment; they are temporary implementation evidence, not final character art.
- Do not regenerate the accepted environment, the new spider visual pass, or VENOMSPIRE. Replace stand-ins only when their approved fired sheets are ready, through the cutter/queue/credit path.

Late-main gameplay-size evidence inspected after the first audit pass:

- `visuals/spider_cave2_before_after.png` — SHA-256 `b7746e9e…6542283`; the after frames visibly restore saturated teal, deep blacks and enemy separation. The review composite was moved out of production assets so `archive-clean` passes without losing evidence.
- `spider_cave2_spiders.png` — `01af45c0…4313187`; all six species have distinct spider silhouettes and scale rows.
- `spider_cave2_widow.png` — `eba97211…3e027`; WIDOWLOOM reads as a suspended/floor spider across roof, drop, hang, prowl, stab and winded states.

The new `grade`, `spiderparts` and extended `spider-cave` checks are browser-backed and therefore remain blocked in this environment; visual inspection is not a substitute for those runtime contracts.

## Animation, combat feel and finite eye-trail matrix

| System | Source status | Certification status |
|---|---|---|
| Common infected eye | Red, finite trail | Browser/motion proof blocked |
| Boss infected eye | Purple, finite trail | Browser/motion proof blocked |
| Trail lifetime | 1.5 seconds, capped history | Source verified |
| Trail emission | Travel-only; cleanup on teleport, room change and purification | Source verified |
| Reduced motion | Supported | Source verified; UI proof blocked |
| Piranha trail | Red eye dot only; bypasses shared trail owner | **Fail by inspection** |
| Shared hit feel | Flash, impact contract and routing present | Contract pass; visual/device proof blocked |
| Piranha hit feel | Bypasses shared response: no complete flash/recoil/rumble/log path | **Open P1** |
| NULLFANG motion | Authored film states and turn logic | Source improved; uninterrupted fight blocked |
| VENOMSPIRE motion | Multipart authored rig | Source improved; browser proof blocked |
| Friendly Sage motion | Awake walk selection | Source fixed; end-to-end transition blocked |

## Manhwa parity matrix

| Requirement | Evidence | Status |
|---|---|---|
| Seven episode structure | Draft material exists | Draft only |
| Page/slide inventory | 29 slides vs 32-page inventory | **Mismatch** |
| Threshold relevance | First A14/B1 camp-hatch shot/caption is wrong | **P1** |
| Type-on dialogue/captions | Central source exists | Browser proof blocked; Ferry bypasses it |
| Spider/canal bridge panels | No certified event map or explicit no-panel decision | Missing |
| Narration/audio ending | Asset contains fade tail; runtime force-mutes films | **P1** |
| Certification ledger | No per-page capture, hash, route trigger and approval ledger | Missing |

## Release findings register

| ID | Sev. | Consequence | Evidence / owner path | Acceptance criterion |
|---|---:|---|---|---|
| BROWSER-RUNTIME-30 | P1 | No staged browser or uninterrupted gameplay proof | `campaign-ch1.log`, 282 other blocked logs | Install a working pinned browser; rerun full profile with zero environment-blocked checks |
| WEAPON-CANON-30 | P1 | Weapon visuals can drift from crystal plates | `weapon-canon.log` | Register `bladeSingle`/`bladeJoined`; supply `swingAirSingle`, `swingAirDual`, `swingAirJoined`; contract passes without increasing queue |
| VOLT-PACK-CANON-29 | P1 | Tutorial economy contradicts story | `docs/STORY_CANON.md`, `js/opening.js` | One authority and runtime path; owner story currently favors a 12-scrap purchase; migrate saves and update tests |
| STORY-AUTHORITY-DRIFT-26 | P1 | Player route and documentation disagree | campaign/script/parity docs, `script-route` | One boss order in runtime, docs, tests and manhwa event map |
| K2-SEWER-QUEST-ORDER-25 | P1 | Player can receive a reward before the quest | Rivet/MIREJAW source | Rivet ask durably gates boss/reward; reload-safe test from ordinary progression |
| DROWNED-NO-SWIM-CANON-30 | P1 | Gameplay violates explicit owner rule | drowned route source | Replace swimming/treading with authored no-swim traversal and tutorial |
| HUM-QUEST-GUIDANCE-29 | P1 | Player lacks a durable next step | Hum quest/UI source | Objectives are derived from save state on entry/reload and always point forward |
| SPIDER-CHARACTER-AUTHORED-ART-30 | P1 | Improved stand-ins can still be mistaken for final fired art | late-main gameplay sheets and `ART_QUEUE` | Preserve the improved pass; when approved sheets return, cut transparent parts, anchors and credits, then capture six species in-engine |
| WIDOWLOOM-IDENTITY-CONTRAST-30 | P1 verification | Late pass appears to fix the ant silhouette, but browser grade/motion proof is blocked | `spider_cave2_widow.png`, `grade`, `spider-cave` | Browser contracts pass at target viewport; fired-art replacement follows the queue without regressing silhouette/contrast |
| PIRANHA-AUTHORED-ART-30 | P1 | Enemy/world quality falls below hero | piranha/canal sheets | Authored piranha/required props integrated with credits and target-size captures |
| PIRANHA-EYE-TRAIL-30 | P1 | Infection language becomes inconsistent | piranha vs shared eye owner | Use shared finite red-eye trail with cleanup/reduced-motion contract |
| PIRANHA-HIT-FEEL-30 | P1 | Strikes lack the game-wide impact language | piranha combat source | Route through flash, impact audio, metal debris, knockback/recoil, hit-stop, shake/rumble and log |
| CINEMATIC-AUDIO-MUTED-30 | P1 | Music/film ends feel abruptly cut | `js/game.js` film playback | Preserve intended audio, duck/fade into and out of film, test skip and natural ending |
| K1-EXIT-PANEL-CONTINUITY-26 | P1 | Manga shot contradicts threshold action | A14/B1 panel mapping | Correct relevant panel/caption, capture at trigger, certify ledger |
| MANHWA-PARITY-CERT-29 | P1 | Story parity is asserted but unauditable | episode/page inventory | Reconcile 29/32, record page→event→asset→capture→approval or explicit no-panel decision |
| SCENE-CAPTION-FIFO-26 | P1 | Player can lose unread story text | caption queue source | Never discard unread oldest item; deterministic queue/reload test |
| FERRY-OVERLAY-OWNERSHIP-26 | P1 | Dialogue behavior diverges | Ferry/UI source | Ferry uses central overlay/type-on/confirm ownership |
| FERRY-TEXT-REVEAL-01 | P1 | Confirm can select a default before reading | Ferry source | First confirm completes reveal; later confirm chooses explicitly focused option |
| SPIDER-CAVE-ROOMASSET-30 | P1 | Direct-load rooms can silently lose art | `assets/roomassets.json` | FS2/FS3/F5 keys present, preload-safe, and direct Save-Data load capture passes |
| WORLD-FALL-01 | P1 | High-speed vertical movement can tunnel | collision source | Swept vertical collision across crossed rows; deterministic high-delta test |
| WORLD-NEW-ROOM-CENSUS-30 | P1 | “All caves pass” excludes new rooms | `cave-ground` | Include spider/canal rooms and every traversable column in census |
| FRAME-INVARIANCE-22 | P1 | Combat changes with frame rate | combat update paths | Equivalent outcomes at supported frame-step patterns |
| COMBAT-RNG-DOMAIN-30 | P1 | Cosmetics can alter gameplay randomness | Hum/piranha/NULLFANG source | Separate deterministic gameplay and cosmetic RNG domains |
| PACK-PURCHASE-ATOMIC-26 | P1 | Currency/reward can split on failure | Pack transaction source | Transaction is idempotent, atomic and recovery-tested |
| NPC-ATOMIC-01 | P1 | NPC rewards/dialogue can duplicate or vanish | NPC transaction source | Durable state machine with retry/reload tests |
| BOSS-REWARD-ATOMIC-22 | P1 | Boss reward can duplicate or disappear | boss reward source | One atomic settlement record, replay-safe |
| SHELL-CRAFT-ATOMIC-30 | P1 | Materials/output can split | shell craft source | Atomic consume/create transaction and crash recovery test |
| HUM-FORGE-ATOMIC-30 | P1 | Forge can lose materials or duplicate sword | Hum forge source | Atomic forge with durable receipt and migration |
| FRIENDLY-MOTION-UNINTERRUPTED-30 | P1 | Saved Sage may still appear to slide | source only; browser blocked | Purify→leave→reload→re-enter with ordinary input and frame captures |
| PIRANHA-TUTORIAL-PERSIST-30 | P1 | Lesson can repeat or disappear after reload | water tutorial source | Persist immediately on earned transition; reload test without pre-injected flags |
| CANVAS-OVERLAY-A11Y-26 | P1 | Canvas-only story UI is inaccessible | UI source | Semantic mirror, focus ownership and screen-reader test |
| TEXT-SCALE-01 | P1 | Text may be unreadable at user scale | UI source | Supported text scaling without clipping at target viewports |
| CHAR-MENU-RTL-29 | P1 | RTL menu behavior unproved | menu source | Runtime RTL layout/input capture and assertions |

## Commands and verification

```text
python tools/studio/audit.py --profile full --output docs/studio/runs/2026-11-30/automated
node tests/quest-payment-contract.cjs
node tests/alpha-order-contract.cjs
node tests/pack-migration-contract.cjs
node tests/wolf-mount-contract.cjs
node tests/alpha-bow-persist-contract.cjs
node tests/infection-eye-authority-contract.cjs
python -m unittest tools.studio.test_audit
node build.cjs
```

The four build targets pass. The six restored contracts and `archive-clean` pass. The audit collector’s nine unit tests pass. The full audit still fails because `weapon-canon` fails and the browser-backed evidence is blocked.

## Integration boundary

This is a review branch, not a release branch. Safe next action is to integrate the bounded semantic fixes onto the then-latest `main`, resolve the P1 register in authority order, install a working pinned browser, and rerun the full audit. Do not claim “implemented,” “tested,” “visually verified,” “integrated,” or “deployed” as synonyms; each requires its own evidence.

