# CLAWBYTE senior studio review — January 2, 2027

**Decision: HOLD Chapter One and presentation sign-off.** Review scope only. The Chapter Two teaser correction and recovered opening save fix are not integrated or deployed.

## Intake and comparison

Main, `claude/clawbyte-repo-migration-byhyl8` and `odyssey` were all [`78656098`](https://github.com/zaferdajani/HZD-99/commit/78656098f641ea0dbc2ca9a74c1a524c9724bf84). Read `docs/studio/PIPELINE.md` and `docs/studio/roles.json` from that pin; October fallback not needed. The previous complete report is [December 31](../2026-12-31/REPORT.md). The [recovered January 1 proof commit](https://github.com/zaferdajani/HZD-99/commit/c6a87bfaf260025ecb327ed6d6f5dc1dc1ecf32b) is two commits ahead of that review, 28 ahead of main, and the exact parent used today. No Jan 1 branch, final report or terminal ordinary run artifact was present on GitHub. The two recoverable commits contain the verified save fix and staged proofs; no need to regenerate or reimplement them.

The owner’s November 25 correction governs: tutorial → GRAVEHORN → release a charge to collect raw marble → Ratchet forges the blade → CHIME → TALLYMAN (first Agent, awards the map) → NULLFANG (the Sage) → A4 vine door → A14 frontier → B1. Alpha/Wolf King is optional **after** NULLFANG. Purify instead of killing. Older use of “Sage” in Agent fixture names is not narrative authority.

## Changes on this candidate

- **CH2-HATCH-PARITY:** Remove only `game/hatch` from the robot auto-teaser. The [1280×720 before frame](../2027-01-01/visual/b1-hatch-staged.png) shows the old climb, by Ratchet and a teal lion, after crossing a frontier he was not on. The existing cards now start with the Conduits, then UNDERTOW, iron talons, and title. No artwork generated, deleted, or regraded. The artwork and unused localized caption remain available as repository assets. `ch2`, B1 condition and replay bookkeeping remain unchanged, as do A14's in-game short card, physical exits and all NOSTOS route logic. Under normal scheduling NOSTOS does not use these panels. Updated the parity ledger, and replaced the old inclusion-only hatch check with an exact live card-order contract.
- **Recovered NPC-CELL-DEBIT:** January 1’s stage allowed a debit-only write on the old path and denied the writes that woke Ratchet/Servo, yielding an empty inventory and still-dark NPC on reload. The recovered [regression](../2027-01-01/checks/target-rerun.log) proves atomic cell/wake/owed-state write and retry for both, plus Servo's durable intro/coil accept and preservation of completed quests. This prevents a fresh bad split; it does not restore already-stranded historic saves or make Ratchet's later wrist acknowledgment atomic.
- No combat values, eye maps, rooms, collision, save formats, languages, source art, audio or video changed on January 2.

## Fifteen role verdicts

| Role | Disposition |
|---|---|
| Senior Cinematic Designer | B1 timing and exact content are different checks; the content correction does not validate decoded opening overlaps or the purification audio fade. |
| Senior Game Designer — Player Systems | Earned battery, free permanent Pack and separate Servo spare are distinct. Staged denied-write and retry behavior improved; no physical input certification. |
| Senior Mission Designer — Quest Craft | CV3 false Open still competes with charge-release and Scrapplate. A7 paid read is not CV1B's map preview; A11 duplicate deserves an explicit payoff. |
| Principal Encounter Designer | CHIME warning/rest body contact and safe Toll recovery are verified in the earlier staged geometry, not a human difficulty verdict. |
| Senior Boss Designer | NULLFANG is the actual Sage. Purification timing, first golden return and grounded friendly gait remain unverified in ordinary play. |
| Senior Mission Designer — Campaign | Current route matches the owner's documented vine exit; Alpha still offered/admitted early on blade alone. |
| Senior Mission Producer | Review branch only. Recovered evidence is dated and distinguished from this run; no complete-playthrough or full-suite claim. |
| Senior Character Artist | [At 1280×720 in today's ordinary A2 encounter](visual/nullfang-meet-turn-keyboard.png), the hero, plated lion and small hostile wolf read distinctly; purple/red eyes are visible on the settled sides, and grass obscures some paw contact. Historical turn blending shows a doubled shoulder contour. Warm/still Alpha comparisons are not anticipation/recovery sign-off. |
| Senior Cinematic Director | Removes an obsolete shot, not an approved scene. Three good threat/location plates remain; manhwa pages must still agree with props, actions and equipment timing. |
| Senior VFX Artist | Sampled red/purple trails are finite. Settled roster and missing live yaw anchors remain distinct issues. |
| Senior Technical Director — World Systems | Shared `sr_coin` suppresses a second discovery across A11/A13; t5 read receipts ignore physical placement. |
| Senior Gameplay Engineer — Combat | Preserve CHIME damage/timing; label currently unnamed projectiles and separately repair the keyboard driver's recovery/floor model. |
| Senior Gameplay Engineer — Mission | Atomic Servo intro belongs to the recovered patch. Verify once-only exits, retained completion and early Alpha restrictions on integration. |
| Senior Gameplay Engineer — NPC | Atomic wake tested using actual storage refusal; wrist acknowledgment can still progress in RAM if not safely saved. |
| Lead UI Engineer | Battery retry copy is localized; the older stacked CV3/HUD notices and phone handling are not resolved by the teaser patch. |

## Open findings and acceptance

| ID | Evidence / status | Owner and acceptance |
|---|---|---|
| ALPHA-OFFER-ACCESS (P1) | Blade-only early offer and A2→A10R→A10 on unchanged source; [earlier staged gate results](../2026-12-30-3/checks/alpha-gates.log). | Campaign: one eligibility predicate for offer and both forward legs, blade + purified NULLFANG + explicit optional acceptance. Preserve reverse exits, completed saves and fight seals. |
| RATCHET-WRIST-ACK (P2) | `js/ratchet-release.js::ratchetReleaseFinish` advances after an unchecked save, separate from atomic wake. | NPC: proposed snapshot before flags/callback; on refusal keep the pending beat, do not refund a successfully spent cell, support re-entry and once-only explain. Test denied write on screen and after reload. |
| CAVE-COIN-PAYOFF (P2) | [Recovered probe](../2027-01-01/checks/cave-coin.log) shows both A11/A13 route orders share one physical receipt. Today's [isolated pre-owned relic probe](checks/coin-isolated.log) confirms the A11 pickup disappears with no relic, scrap, or card, and A13's coin is suppressed while its terminal stays. The receipt is only in memory immediately after pickup; a normal crossing flush then writes it to disk. The prior shared-profile probe alone could not isolate that timing. | World/Quest: retain relic uniqueness but give each physical cave an explicit distinct discovery/alternate one-time reward. Test both orders and actual A7-first path with isolated slot/reload. |
| EYES-YAW/ROSTER (P2) | [Current byte-pinned renderer probe](checks/eyes-yaw.log), matching the recovered result: settled offsets ±88 px; the right fixture mixes `face` and `faceVis`, selecting an unintended turn at cell 0. Deliberate warm front-turn cell 8 also draws zero eyes, with both 16-cell turn-strip keys absent from the manifest. Cold authored yaw readiness still depends on the old strip (prior source probe). | VFX/Character: pair settled facing fields; separately annotate actually visible optics, approve ground contact and blend without duplicate emitters; test both directions cold/warm and reduced motion, at rest/motion/stop/cure/leave. |
| CHIME CONTACT / TELEMETRY (P2) | [Earlier staged geometry](../2026-12-31/checks/chime-staged.json): one-core body contact while warning/rest, safe `tollrest`, two-core landing at 63 px and zero at 65; shots lack origins. Driver records the floor on a per-poll object and treats safe recovery as hazardous. | Combat/Encounter: distinct note/ring/Peal/chord sources with identical cadence and reach. Repair driver independently; replay an exact tell/recovery without tuning to the bot. |
| CV3-INTERACT-HUD / READ-INSTANCE (P2) | [Prior ordinary CV3 frame](../2026-12-31/visual/011-pillar-claws.png) shows false E/Open plus charge and Scrapplate. Heal/scrap also overlap in A9. t5 shared by CV2/E6; A7 t20 is unique. | UI/World: filter only attack-only interact prompt; clear its own hint, defer the reward lesson; map receipts by physical placement and migrate narrowly. |
| LAIR / FILMFLOW (validation) | Two older A4/A14 threshold assertions also failed on Dec 31's pinned parent; actual grounded exit not proven. Earlier cinematic fade overlap estimates intermittent; do not equate them with decoded timestamps or in-game sound mix. | World/Cinematic: prove real landing, visible samples, decoded overlap and actual audio/black return without lowering thresholds. |

## Cave census, parity and presentation

| Area | Purpose / gap |
|---|---|
| A5 / A7 | Chalk, magnet crest, Mind Node and buried cave; survey only pays when read. Test A7 before A11/A13 with current relic inventory. |
| CV1 / CV1B | CV1 cache pays scrap despite its old label; CV1B chart discloses four quarry rooms without unlocking map or saving, then returns to CV1. |
| CV2 / CV3 | CV2 has the actual Cradle and founding log; CV3 GRAVEHORN and charge-release raw marble, then a separate post-CHIME path to the Agent. |
| GA1T / GA1 / GA1D | t6, Cradle and TALLYMAN's map, not an early Sage. Do not revive old post-lion-shortcut or reversed order in cave docs. |
| A11–A13; A10R/A10 and GA2 chain | Secret relics, hidden star, A13 lore; open shared-coin payoff defect. Optional wolf route is authored but not verified end-to-end; gate it after NULLFANG. |
| Opening and manhwa | Recheck p5 bulb surge, p11 receiver, p12 free Pack, p27/28/32 cable and p31 case against authored runtime actions. Passing manifest is not page parity. |
| Teaser and motion | Evaluate the restored portrait and waking gait separately from a reloaded pet clip. No regenerated plates or formal complete pose/device tier approval. |

## Current test evidence

Node 24.24.0, Chromium 143.0.7499.0 with matching software graphics libraries. [Source/build](https://github.com/zaferdajani/HZD-99/commit/09ee93e61af8d1c7c9f15a86298e8bf023c36296) tree `e726ddd34278b8e979103f0c4562973f17d0e055`, build `3f865a45a1b8`, index SHA-256 `03a68024d37f900c61ac788e42e679d6083f2f774db6799ab6afb255d9168747`. [Served identity](checks/candidate.json) pins both shipped pages, service worker, eyes manifest and representative low tier. This is not live Pages.

- [Build](checks/build.log), [native web asset pack](checks/native.log) and [comic manifest](checks/comics.log) passed; four HTML outputs, 2,037 packaged assets, seven comic chapters and 29 referenced images. No signed device build or hardware test.
- [Current 1280×720 renderer](visual/b1-conduits-staged.png), [active card list](checks/b1-candidate.log): staged in B1 (not ordinary access), assets decoded enough to show the visible blue/cyan ring and sword-equipped hero in the Conduits entrance. The exact card list begins with `ch2_a`, not the archive. Compared that frame directly with the [retired ladder shot](../2027-01-01/visual/b1-hatch-staged.png) on the parent. No received changes to art bytes.
- [Panels](checks/panels.log), [den gates](checks/den-gate.log), and the recovered [cell regression on today's build](checks/npc-cell-save.log) passed. Panels tested the exact four cards, no early teaser, no visible B1 gameplay frame before it opens, staged A14 walk, grounded handback, and persisted no-replay; its caption/skip checks include browser-emulated touch. No claim for the full registered suite, live production, physical touch, actual phone audio/haptics or performance.
- All **9 selected checks** passed: the three above, [caves](checks/caves-ch1.log), [story order](checks/story-order.log), [forge dialogue](checks/forge-dialogue.log), [purification stage](checks/purify-stage.log), [restored pet motion](checks/pet-motion.log), and [infection lifecycle](checks/infection-eyes.log). [Exit table](checks/exits.txt) and [post-check identity](checks/checks-pin.log). The latter test confirmed red ordinary and purple bosses, no new infected smoke after cure, zero remaining after the lifetime, a 90-particle phone cap and glow without smoke in reduced motion. It does not certify eye anchors on every pose. The 373-test release suite was not executed in full.

```sh
npm ci --ignore-scripts
npm run build
node tools/pack-www.cjs
node tools/validate-comics.cjs
# In a separate terminal, node tests/serve.cjs
node tests/served-identity.cjs --write /tmp/clawbyte-jan2.json
export CHROMIUM_PATH=/path/to/chromium SERVED_IDENTITY_EXPECT=/tmp/clawbyte-jan2.json
node tests/run.cjs panels npc-cell-save den-gate infection-eyes caves-ch1 story-order forge-dialogue purify-stage pet-motion
NODE_PATH="$PWD/node_modules" TEASER_SHOT=/tmp/b1.png node docs/studio/runs/2026-12-31/probe-teaser-render.cjs
NODE_PATH="$PWD/node_modules" node docs/studio/runs/2027-01-02/probe-duplicate-coin.cjs
env -u CAMPAIGN_SEGMENT -u CAMPAIGN_STOP -u CAMPAIGN_SKIPFILM CAMPAIGN_VIDEO=0 CAMPAIGN_MAX_MIN=12 CAMPAIGN_OUT=/tmp/clawbyte-jan2-ordinary timeout 770 node tests/run.cjs campaign-ch1
node tests/served-identity.cjs --expect /tmp/clawbyte-jan2.json
```

## Ordinary keyboard run

The candidate starts from a fresh profile, waits for the opening reel, selects easiest through the menu, and drives normal keyboard inputs with read-only steering (no seed, position, inventory or flags, no film skip or segment). This is separate from all staged B1/engine harnesses. The previous complete review's ordinary run reached CHIME but did not clear Chapter One.

| Time | Observed January 2 |
|---|---|
| 00:05–02:27 | Opening reel, difficulty, single unplug, W2 city gate, A0 and A0B; five letter panels. |
| 02:30–03:09 | Own cell from Ratchet's toolbox, [four-piece board](visual/repair-board-keyboard.png), cell spent with Ratchet awake and the wrist owed at 02:47, revive cut, wrist release, separate permanent Pack and Servo spare. |
| 03:09–04:22 | Pod, charge-release winch, monument and meadow. Servo woke at 04:08 after consuming only the spare. At 04:18 his introduction and coil acceptance completed; [actual keyboard frame](visual/servo-keyboard.png). |
| 04:55–05:50 | NULLFANG entered in A2, all three meeting panels played, and the lion [turned away in-game](visual/nullfang-meet-turn-keyboard.png). The keyboard driver needed several tries at the cracked floor before dropping into quarry A5. |
| 06:05–10:05 | Entered CV1. Repeated crawler attempts used several minutes under the software renderer, then the keyboard broke the CV1B branch rock, entered at 09:36 and genuinely read the chart at 09:49 (`pgSurvey` plus both dialogue lines). Returned through CV1 and entered CV2 at 10:05. |

| 10:05–12:01 | Died in CV2 at 11:00 before obtaining its Cradle save, respawned normally at the previous A0B checkpoint, and reached CV2 again at 11:46. The [final frame](visual/ordinary-end.png) is back in CV2 with the marble objective still active. |

**Not certified.** [Ordinary trace](ordinary/campaign.log) and [machine result](ordinary/result.json): the 12-minute cap ended at 12:01, with one death, one navigation stall and no page errors. Letter and first-meeting panels played; forge, CHIME, TALLYMAN, purification, A14 and B1 were not reached on this route. The software renderer often ran below real time (for example 0.40× at 08:26); do not read this as a balance test or a regression from the longer Dec 31 run. [Exit status](checks/ordinary-exit.log) and [unchanged candidate bytes at exit](checks/end-pin.log).
