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
| Senior Character Artist | At 1280×720 the hero and plated lion read distinctly; archived turn shows a doubled shoulder silhouette and obstructed foot contact. Warm/still Alpha comparisons are not anticipation/recovery sign-off. |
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
| CAVE-COIN-PAYOFF (P2) | [Recovered probe](../2027-01-01/checks/cave-coin.log) shows both A11/A13 route orders grant the same unique relic and suppress the second physical coin. Pre-owning the relic yields no new scrap/relic/card immediately on the A11 pickup. The pre-owned case's reload branch may reuse prior row storage and needs isolation to prove its persistence. | World/Quest: retain relic uniqueness but give each physical cave an explicit distinct discovery/alternate one-time reward. Test both orders and actual A7-first path with isolated slot/reload. |
| EYES-YAW/ROSTER (P2) | [Recovered live renderer](../2027-01-01/checks/jan-art-eye-probe.log): settled offsets ±88 px; the right fixture mixes `face` and `faceVis`, selecting an unintended turn. Independently warm authored yaw cells have no anchors; both 16-cell turn-strip keys are absent. Cold authored yaw readiness also still depends on the old strip. | VFX/Character: pair settled facing fields; separately annotate actually visible optics, approve ground contact and blend without duplicate emitters; test both directions cold/warm and reduced motion, at rest/motion/stop/cure/leave. |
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

## Ordinary keyboard run

The candidate starts from a fresh profile, waits for the opening reel, selects easiest through the menu, and drives normal keyboard inputs with read-only steering (no seed, position, inventory or flags, no film skip or segment). This is separate from all staged B1/engine harnesses. The previous complete review's ordinary run reached CHIME but did not clear Chapter One.

**Not certified.** The checkpoint trace reached Ratchet's letter through ordinary input. No completed Chapter One trace at this checkpoint.
