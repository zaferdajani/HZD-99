# CLAWBYTE senior studio review — 2026-12-20

## Decision

**HOLD — P1.** There is no new production or integration delta since the
December 19 review. `main`, `odyssey`, and
`claude/clawbyte-repo-migration-byhyl8` remain at
`ba96616eaef24c12aa9a3b1a0f6a62272960a218`; this review was based directly on
the verified December 19 head
`d3d3493b561e13d125ab3b303e9c7c7a0a84475e`.

This review made one bounded source improvement: live language changes now
synchronize the browser document language and direction, and the game canvas
has a localized accessible name, keyboard focus target, and visible focus
ring. A browser-free contract covers all five supported locales and Arabic
RTL. This is a **partial accessibility fix**, not screen-reader or full-canvas
accessibility certification.

Two VFX authority corrections and one mission isolation were found:

- hostile `wolfSit6` is not a tame-only exception; its six wild-sit cells need
  measured red-eye anchors;
- the existing cure contract already requires emission/glow to stop
  immediately while born wisps fade, so guardian restoration must not purge
  wisps instantly;
- the Alpha offer can persist as active before its backstory dialogue is
  acknowledged, permanently suppressing that story after interruption.

The approved NULLFANG ritual video itself has a graceful black/audio tail.
Runtime force-mutes the element, so film-audio ownership remains the blocker.
No asset was regenerated. No production branch was merged or deployed.

## Pin and scope

| Item | Evidence |
|---|---|
| Production / integration | `main`, `odyssey`, `claude/clawbyte-repo-migration-byhyl8` = `ba96616eaef24c12aa9a3b1a0f6a62272960a218` |
| Previous verified review | `codex/studio-review-2026-12-19` = `d3d3493b561e13d125ab3b303e9c7c7a0a84475e` |
| Review branch | `codex/studio-review-2026-12-20`, based once on the verified December 19 head |
| Remote content commit / tree | `a62f0d72035a21c27645a97ca60fb8daf933d11e` / `b7a7bed83a7e2703d9a2bf6f764fe2ea0da1d500`; fetched tree exactly matched local |
| Production / integration delta | none |
| Install | `npm ci` passed: 161 packages; `ffmpeg-static` install script remained withheld |
| Build / package | all four HTML outputs built; app package = 2,036 assets + 2 pages, 304.3 MB |
| Full audit | 378 checks: 53 passed; 325 browser-dependent checks stopped before page creation because the Chromium executable is absent |
| Continuous ordinary-input campaign | **not run**; no browser page could be created |
| Integrated / deployed | **no / no** |

The 15 responsibilities were reviewed in six independent senior groups:
story/cinema (1/6/9), player/UI (2/15), quest/NPC (3/13/14), combat/boss
(4/5/12), art/VFX (8/10), and world/producer (7/11).

## What changed in this review

1. Added `setLanguage()` and `syncDocumentLanguage()` in `js/i18n.js`.
2. Routed stored, keyboard, and touch language changes through that one helper.
3. Added localized game-canvas names in English, Arabic, Turkish, Chinese, and
   Russian; Arabic applies `dir="rtl"`, all other locales apply LTR.
4. Added interactive canvas semantics, keyboard focusability, and a visible
   `:focus-visible` outline in `dev.html`.
5. Added `tests/language-root-contract.cjs` and registered it as browser-free.
6. Rebuilt `index.html`, `odyssey.html`, `forge.html`, and
   `forge-odyssey.html`; repacked the native web bundle.
7. Corrected the manhwa manifest path from the nonexistent
   `assets/manhua/edition.json` to `assets/manhua/chapters.json` in this report
   and the handoff prompt.
8. Regenerated no image, animation, audio, or video.

## Evidence boundary

| Evidence class | Result |
|---|---|
| Source and authority review | all 15 role charters, pipeline, canon, previous report, current source, tests, and manifests inspected |
| Build / package | passed |
| Browser-free checks | 53 audit items passed, including build/package and 51 non-browser contracts |
| Browser-backed checks | 325 stopped at launch: `/usr/bin/chromium` is a wrapper and `/usr/lib/chromium/chromium` is absent |
| Continuous real-input playthrough | not executed; staged/static checks are not called gameplay |
| Graphics | approved hero, Alpha, wolf, TALONHOST, Aerie assets inspected at native/source scale only |
| Gameplay-size art | no consecutive live 960×540 or phone frames; not approved |
| Physical/device | no speaker/headphone, controller motor, phone vibration, touch, screen-reader, high-contrast, or RTL assistive-technology session |
| Media | ritual MP4 metadata/waveform/tail inspected; audible runtime result not verified |

Raw per-check evidence is retained losslessly in
`automated-final/raw-logs.tar.gz`; `AUTOMATED.md`, `results.json`, and the
served-build identity remain directly readable beside it. The audit records tool
status as `fail` for browser launch errors; this report classifies all 325 as
**infrastructure-blocked** because every one contains the same missing
`/usr/lib/chromium/chromium` launch failure before a page is created. They are
not reported as gameplay failures or passes.

## Fifteen senior role verdicts

| # | Responsibility | Verdict | Evidence-backed reason |
|---|---|---|---|
| 1 | Cinematic Designer | HOLD P1 | The asset has a graceful tail, but runtime force-mutes it and owns no complete score duck/restore lifecycle. |
| 2 | Player Systems | HOLD P1 | Current-version partial saves can still reach the legacy Volt Pack purchase instead of the canonical free gift. |
| 3 | Quest Craft | HOLD P1 | Chapter One caves have authored purposes; the full 25-room runtime outcome/reload census remains incomplete. |
| 4 | Encounter Designer | HOLD P1 | Shared boss contact still begins with broad body AABBs plus exclusions instead of positive active-state hit volumes. |
| 5 | Boss Designer | HOLD P1 | Distinct kits and purification exist; TALONHOST still compresses to 35% width while turning. |
| 6 | Campaign Mission Director | HOLD P1 | Static canonical order passes; an uninterrupted fresh-save Chapter One run is absent. |
| 7 | Mission Producer | HOLD P1 | Lineage/build/package are sound; browser, gameplay, device, and remote-readback gates remain. |
| 8 | Character Artist | HOLD P1 | Native sheets are extensive and consistent; live grounding, contacts, starts/stops, turns, and landings remain unapproved. |
| 9 | Cinematic Director | HOLD P1 | Draft pages retain purchase-era and Agent/Sage order contradictions; actual manifest is `chapters.json`. |
| 10 | VFX Artist | HOLD P1 | Finite eye-trail architecture is bounded, but 20 hostile cells lack measured anchors and guardian cure purges rather than fades. |
| 11 | World Technical Director | HOLD P1 | Approved Aerie art requires three perches; runtime maps two. Real legacy B3→B4→B5 traversal is absent. |
| 12 | Combat Engineer | HOLD P1 | December 19 turned-hit fix remains verified; full seeded boss-rate parity and physical hit-feedback evidence remain open. |
| 13 | Mission Engineer | HOLD P1 | Ratchet and Alpha transactions are non-atomic; the Alpha offer can persist before its story is shown. |
| 14 | NPC Engineer | HOLD P1 | Generic calm AI still owns purified TALLYMAN before a persisted authored recovery choreography. |
| 15 | UI Engineer | HOLD P1 | Root language/direction and canvas focus/name are fixed statically; live status mirror, AT, touch, contrast, and focus-return proof remain open. |

## Findings ledger

“Static pass” never means live gameplay.

| ID | Severity / status | Reproduction / evidence | Consequence | Smallest fix and acceptance |
|---|---|---|---|---|
| `ACCESSIBILITY-LANG-1220` | P1 / **fixed + contract** | Change each locale through stored, keyboard, or touch paths; contract asserts root `lang`/`dir`, localized canvas name, focus target, and visible focus. | Previously screen readers stayed English/LTR and the core canvas had no focus/name. | Preserve centralized setter and all five labels. Browser/AT testing remains required. |
| `TURNED-VOLT-CUSTOM-1219` | P1 / **verified resolved** | December 19 contract confirms a turned blow pays 0 Volt, timer closes at 30/60/120 Hz, next legal blow pays 11. | Regression could deny Volt for a whole custom boss fight. | Preserve helper before GRAVEHORN/MIREJAW early returns. |
| `MANHWA-MANIFEST-PATH-1220` | P2 review path / **corrected** | December 19 cited nonexistent `assets/manhua/edition.json`; actual manifest is `assets/manhua/chapters.json`. | Integrator could inspect the wrong path and miss contradictions. | All Dec20 commands/matrices use `chapters.json`. |
| `WOLFSIT-ALLOWLIST-STALE-1220` | P1 / new | `sitWild` renders `wolfSit6` with `wild:1`; no map exists for six cells. | Hostile sitting wolf loses infected red glow. | Pixel-measure six approved cells; tame/calm actors remain suppressed by class logic. |
| `EYE-CURE-CONTRACT-1220` | P1 / clarified open | `tests/infection-eyes.cjs` requires no new emission/glow after cure, existing wisps mid-fade, zero by 1.875 s; guardian restore calls immediate clear. | Guardian smoke snaps off while generic cure fades. | Stop emission/glow immediately, retain born wisps ≤1.875 s; keep immediate purge for teleport/removal/room change. |
| `ALPHA-OFFER-ATOMIC-1220` | P1 / new isolation | Ratchet sets `alphaLead` and persists active quest before installing/acknowledging offer dialogue; interrupt and reload. | Side quest can appear without its backstory and the offer never replays. | Persist pending/shown/acknowledged phases; resume unacknowledged pages exactly once. |
| `VOLT-GIFT-SWEEP-1218` | P1 / carried | Restore current-version partial `{ratchetRepaired:1,opTold:1,heal:0}`; migration exits and legacy purchase path remains reachable. | Free permanent gift becomes an unexplained purchase/backtrack. | One atomic free-gift invariant independent of coarse version; retire all reachable purchase copy; test all five locales. |
| `MISSION-ATOMIC-REWARD-1216` | P1 / carried | Interrupt after each Ratchet cell/charge/flag/quest/Pack/spare persist boundary. | Battery, repaired state, quest, Pack, and spare cell can split. | One cloned-save transaction; presentation after commit; failure injection proves rollback/resume and exactly-once reward. |
| `ALPHA-REWARD-ATOMIC-1218` | P1 / carried | Interrupt after Alpha cell persist but before Pack arm, equip, 60 scrap, or final save. | Completed Alpha can lack rewards. | Commit completion, quest, cell, Pack state/arm/equip, currency, and ceremony phase once. |
| `ALPHA-BOW-RESUME-1217` | P1 / carried | Reload after `alphaBowed=1` but before 5.7-second ceremony completes. | Bow ceremony is suppressed forever. | Persist resumable phase/progress; final acknowledgment only after recovery is possible. |
| `OBJECTIVE-RECALL-1211` | P1 / carried | Partial story state can show CHIME on HUD while map/route resolves above camp; pause has no shared authority. | Player loses what/why/destination. | One localized `{what,why,destination,room}` resolver shared by HUD, pause, map, route, reload, and locale change. |
| `TALLYMAN-RECOVERY-1211` | P1 / carried | Purify/reload TALLYMAN; tame/calm early return routes him into generic random calm movement. | Restored Agent potters or slides instead of acting intentionally. | Persist kneel→rise→face→grounded purposeful walk/help; resume every phase without duplicate reward. |
| `GENERIC-BODY-CONTACT-1207` | P1 / carried | Overlap bosses during idle, tell, turn, rise, and recovery. | A visually passive pose may damage the player. | Positive kind/state active-contact table and limb-aligned collider; safe non-contact overlaps at 30/60/120 Hz. |
| `BOSS-RATE-PARITY-1211` | P1 / carried | Fixed-seed complete NULLFANG, Alpha, TALONHOST fights at 30/60/120. | State/contact/damage/outcome may diverge. | Compare traces within declared tolerances through purification endpoint. |
| `COMBAT-DEVICE-EVIDENCE-1218` | P1 evidence / carried | Play normal, charged, and sword hits on real audio, controller, Android, and iPhone paths. | Static ownership cannot certify weight, mix, rumble, or vibration. | Capture flash, two-source sound, metal debris, recoil, hit-stop, shake, log, and bounded haptics without fatigue. |
| `TALON-TURN-1211` | P1 / carried | Reverse TALONHOST; horizontal scale clamps at 0.35 near facing zero. | Boss collapses like a flat card and misaligns silhouette/contacts. | Volume-preserving approved-art turn; stable COM, feet, optic, collider at desktop and phone size. |
| `EYE-AUTHORITY-GAPS-1214` | P1 / carried, count corrected | `wolfRoll12` (12), `agTallyHitHigh` (1), `agTallyHitLow` (1), plus wild `wolfSit6` (6) have no measured entries. | Infection signature disappears on 20 hostile cells. | Pixel-measure approved art only; no guessed center fallback and no regeneration. |
| `FILM-AUDIO-OWNERSHIP-1213` | P1 / carried | Ritual MP4 is 13.25 s H.264/AAC; audio fades by 12.5 s and picture is black by 12.833 s. Runtime sets `muted/defaultMuted` and never clears them. | Approved soundtrack is inaudible; score lifecycle on finish/skip/failure/tab loss is undefined. | One film-audio owner honoring global mute, ducking/restoring score on every exit path; verify audibly on desktop/phone. |
| `MANHWA-ROUTE-SWEEP-1218` | P1 / carried | Inspect `chapters.json`, pages 12–13, 23–26, 30–32. Purchase/invoice and pre-CHIME Agent ordering remain in draft. | Publishable interludes could contradict gift and canon. | Reuse good pages; refire/exclude only contradictions; gift → marble/forge → CHIME → TALLYMAN → NULLFANG → optional Alpha. |
| `AERIE-PERCH-PARITY-1218` | P1 / carried | Approved 1774×887 Aerie shows three intended perches; `AERIE.dishes` defines two. | Center authored traversal surface is not solid. | Measure live approved geometry before adding one collider; prove all three land/depart, B3/B5 route, death/reload, and phone framing. |
| `B4-MIGRATION-1213` | P1 evidence / static pass, live blocked | Static v3→v4 wall migration passes; no real serialized B3→B4→B5→B4→B3 run. | Real save may still embed/reseal/trap or fail raised B5 sill. | Ordinary input with real v3 save, death/pouch/reload and all three verified perches. |
| `CAVE-OUTCOME-CENSUS-1220` | P1 evidence / carried scope | Geometry covers 25 tagged rooms, but later guardian networks share grotto/tunnel/deep templates; runtime overrides such as sewer GB1 matter. | “Meaningful” cannot be certified from floor coverage and tags. | 25-row runtime-selected ledger: entrance, action, payoff, persistence, reload/revisit, route role, override, evidence class. |

## Cave authority and scope

The canonical Chapter One chain remains:

| Space | Authored purpose | Persistent result | Verdict |
|---|---|---|---|
| A5 / A7 | Mind Node, chest/log/crest, quarry entrance, deep survey | node/chest/crest, `termRead[20]`, coin | meaningful in source; live unverified |
| CV1 / CV1B | crawler pocket, chest/core, chart/rest/shortcut | opened rubble, loot, chart/shortcut | meaningful in source; live unverified |
| CV2 | Deaf System founding log and lure evidence | beacon evidence | meaningful story evidence; live unverified |
| CV3 | GRAVEHORN and buried raw marble | `bossHorn`, raw marble, post-forge passage | mandatory meaningful cave; live unverified |
| GA1T / GA1 / GA1D | post-CHIME refuge, rest, TALLYMAN purification/revelation | calm network, cell/card/gift, later shortcut | meaningful chain; TALLYMAN recovery open |
| A11 / A12 / A13 | coin pocket, dash-return relic, Deaf watch evidence | distinct relic/evidence results | meaningful in source; live unverified |
| A10 / GA2 / GA2T / GA2D | optional post-NULLFANG Alpha den | friendly wolves, cell, scrap, kit | gate passes statically; atomic offer/reward/bow open |

FS3 is the mandatory spider gauntlet/pod before WIDOWLOOM. SW6→SW7→SW8
is the sole mandatory canal/weir approach to MIREJAW and SW8 contains the pod.
They are later mandatory routes, not optional Chapter One caves and not
redesign targets. The outstanding census covers the actual 25 cave-tagged IDs
and runtime overrides; `cave-ground` proves geometry only.

## Manhwa parity matrix

| Beat | Playable authority | Draft evidence | Status |
|---|---|---|---|
| Ratchet / Volt Pack | permanent free gift, forward tutorial | pages 12–13 retain purchase/invoice | HOLD; refire or exclude |
| GRAVEHORN / forge | first soldier, raw marble, Purifier | manifest references exist | source order correct; sequence unverified |
| CHIME | first Sage; opens maintenance route | pages 30–32 | must precede TALLYMAN |
| TALLYMAN | Agent, not Sage; after CHIME | pages 23–26 precede CHIME in draft ordering | HOLD; reorder/refire/exclude |
| NULLFANG | first major Sage after Agent clue | runtime mapping exists | live transition unverified |
| Alpha | optional post-NULLFANG | must never block main route | static gate passes; offer/reward resume open |

`node tools/validate-comics.cjs` validates seven chapters and 29 image
references. It does not certify narrative parity, phone-size readability, or
publication readiness.

## Animation, VFX, combat, and performance matrix

| Area | Verified source/native evidence | Open release gate |
|---|---|---|
| Hero | 45 files; states sheet 7680×320; broad consistent poses | no consecutive live starts/stops/contact/phone frames |
| Alpha | 13 files; prowl 5792×231; distinct wolf kit | no live gait/contact/rate proof; atomic offer/reward/bow open |
| Pack wolves | 56 beast files; stalk 2220×115 | no live paw/turn/stop review; roll and wild-sit eye anchors missing |
| TALONHOST | 15 files; idle 2992×335; 120 existing eye cells contracted | 35% turn squash; no live phase/readability proof |
| Aerie | approved 1774×887 art shows three intended perches | runtime maps two; collision/phone proof blocked |
| Infection VFX | red ordinary / purple bosses; 1.125–1.875 s; caps 90/170/260/320; no smoke under 10 px/s; teleport >90 clears; >520 suppresses; reduced-motion glow only | 20 hostile anchors missing; guardian cure must fade born wisps; live occlusion/trail-end blocked |
| Hit feel | flash, debris, knockback, shake/hit-stop, audio calls, stats/logging, haptic bounds have source/contracts | physical mix/haptics and full boss-rate equivalence absent |
| Purification | hold/cancel/retry, white gather/slash, flash/freeze/shake, dark extraction, golden restoration authored | film audio owner and live cinematic return unverified |

## Verification commands and results

| Command | Result |
|---|---|
| `npm ci` | pass |
| `npm run build` | pass; four complete pages |
| `npm run app:pack` | pass; 304.3 MB |
| `node tests/language-root-contract.cjs` | pass; five locales + Arabic RTL + canvas focus/name |
| `node tests/combat-impact-contract.cjs` | pass |
| `node tests/studio-authority-contract.cjs` | pass |
| `node tests/story-authority-contract.cjs` | pass |
| `node tests/quest-payment-contract.cjs` | pass; generic payment only, not Ratchet/Alpha transactions |
| `node tests/talon-eye-contract.cjs` | pass for registered TALONHOST cells |
| `node tests/b4-wall-migration-contract.cjs` | pass statically |
| full audit | 53 pass; 325 infrastructure-blocked before page creation |
| continuous ordinary-input campaign | not executed |

## Release blockers and explicit non-claims

- This is **HOLD P1**, not approval to merge or deploy.
- No uninterrupted ordinary-input Chapter One completion occurred.
- No live gameplay-size frame, physical-device, audible-mix, touch,
  rumble/vibration, screen-reader, RTL assistive-technology, or high-contrast
  session occurred.
- Native asset inspection is not animation approval.
- A state-injected or static contract is not a playthrough.
- Browser launch errors are infrastructure blockers, not gameplay failures.
- The accessibility source fix is bounded; canvas live-status mirroring,
  focus return, contrast, and AT/device validation remain open.
- Approved assets must not be regenerated to solve runtime mapping, collider,
  animation, eye-anchor, or audio-ownership defects.
- Never integrate `codex/studio-review-2026-12-12`; its large files are known
  to be truncated.

The parent-to-content readback covers 16 changed paths / 20,559,292 bytes.
Every uploaded blob's Git SHA matched the local Git blob before the tree was
created, and the fetched remote tree matched the local content tree exactly.
`REMOTE_READBACK.md` and `remote-readback.tsv` retain the byte/SHA-256 ledger.

