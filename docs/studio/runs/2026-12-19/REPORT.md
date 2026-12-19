# CLAWBYTE senior studio review — 2026-12-19

## Decision

**HOLD — P1.** Production, `odyssey`, and the integration branch are pinned at
`ba96616eaef24c12aa9a3b1a0f6a62272960a218`. This review found and fixed a
production combat regression on the review branch: a turned/deflected boss hit
could leave Volt gain disabled forever for GRAVEHORN and MIREJAW because their
special update paths returned before the timer was cleared. The corrected
helper now runs before every specialised boss return and is covered at 30, 60,
and 120 Hz.

This branch does **not** certify Chapter One, live motion, gameplay-size art,
audio, haptics, accessibility, mobile controls, or deployment. The audit runner
has a Chromium wrapper but no Chromium executable or Playwright payload, so it
could not create a page. Browser checks are therefore **not executed**, not
gameplay failures. Production was not merged or deployed.

Never integrate `codex/studio-review-2026-12-12`; its large files are known to
be truncated.

## Pin and scope

| Item | Evidence |
|---|---|
| Production / integration | `main`, `odyssey`, and `claude/clawbyte-repo-migration-byhyl8` = `ba96616eaef24c12aa9a3b1a0f6a62272960a218` |
| Production delta reviewed | `ba96616 Fix the stuck turnedT flag that zeroed every boss hit's volt gain` |
| Previous verified review | `codex/studio-review-2026-12-18` = `aedf553c17f82932e816d10eb6573dfcc1899b67` |
| Review branch | `codex/studio-review-2026-12-19`, cleanly based once on the December 18 review |
| Source fix | `fd8b1c51bf02cf28357e55b28ba69765c8bbd19a` |
| Install / build / package | `npm ci`, all four HTML builds, and app packaging passed; package = 2,036 assets + 2 pages, 304.3 MB |
| Full audit | 377 checks: 52 passed; 325 browser checks blocked before page creation |
| Final browser-free subset | 50 unique checks passed: build, server identity, and 48 explicit contracts |
| Continuous ordinary-input campaign | **not run**: no browser page could be created |
| Integrated / deployed | **no / no** |

The 15 senior responsibilities were instantiated in six independent read-only
groups: story/cinema (1/6/9), player/UI (2/15), quest/NPC (3/13/14),
combat/boss (4/5/12), art/VFX (8/10), and world/producer (7/11).

Remote content commit `0413d66452335621e4789a4a2d80946db3f6af1c`
was fetched back and matched the local content tree
`b0a6dfdb7051cc239a609a764741244f08168d94` exactly. The parent-to-content
ledger covers 441 paths / 24,564,906 bytes with zero byte-count/SHA-256
mismatches and zero conflict/prefix-truncation markers. A temporary corrupt
API-upload commit was removed by force-with-lease before this readback and is
not reachable from the published branch.

## What changed in this review

1. Added `combatTurnWindowStep(e, dt)` with a zero clamp and routed Enemy/Sage
   and Boss updates through it.
2. Moved the Boss timer step before the GRAVEHORN and MIREJAW early returns.
   Production's narrower fix only covered the ordinary Boss path.
3. Extended `tests/combat-impact-contract.cjs` to prove the deflected hit earns
   no Volt, the window ends at 30/60/120 Hz, the next legal hit earns exactly
   11 Volt, and the Boss call remains ahead of both custom returns.
4. Rebuilt `index.html`, `odyssey.html`, `forge.html`, and
   `forge-odyssey.html` from source.
5. Corrected the review's cave scope. FS3 is the mandatory spider approach to
   WIDOWLOOM; SW6 and SW8 are the mandatory canal/weir approach to MIREJAW.
   They are not optional Chapter One caves and must not be redesigned under
   the old `CAVE-MEANING-1211` claim.
6. Regenerated no image, animation, audio, or video. Approved assets and other
   authors' work were preserved.

## Evidence boundary

| Evidence class | Result |
|---|---|
| Locked install | `npm ci` passed: 161 packages; npm withheld the `ffmpeg-static` install script. |
| Build / package | `npm run build` and `npm run app:pack` passed. |
| Full staged audit | Attempted from `fd8b1c51`. `/usr/bin/chromium` is a wrapper; `/usr/lib/chromium/chromium` and Playwright's browser payload are absent. 52 checks passed; 325 stopped before page creation. |
| Browser-free certification | 50 unique checks passed, including story, route, combat, Alpha, TALONHOST, B4, packaging, archive, and release contracts. |
| Continuous real-input playthrough | Not completed. No state-injected scenario is reported as a playthrough. |
| Graphics | Native hero, Alpha, wolf, TALONHOST, and Aerie assets were inspected. No consecutive live 960×540 or phone-size frames were available. |
| Physical / device | No physical touch, controller rumble, phone vibration, speaker/headphone, screen-reader, RTL-root, or high-contrast evidence. |

All repository paths and 5,161 asset files were materialized. Raw audit logs are
retained under `automated-final/`; `static-final/` is the final browser-free
subset. A pre-correction audit attempt was superseded and deliberately excluded
from the publication bundle so only evidence from the corrected source remains.

## Fifteen senior role verdicts

| # | Responsibility | Verdict | Evidence-backed reason |
|---|---|---|---|
| 1 | Cinematic Designer | HOLD P1 | The purification film contains AAC, but runtime force-mutes it; no single audio owner or fade/crossfade/skip proof exists. |
| 2 | Player Systems | HOLD P1 | A current-version partial save (`storyVersion=4`, `opTold=1`, `heal=0`) can still route to legacy Volt Pack purchase talk instead of the canonical gift. |
| 3 | Quest Craft | HOLD P1 | Canonical Chapter One caves have authored purposes, but the complete 25-room cave-tagged set lacks an evidence-backed outcome census. FS3/SW6/SW8 are mandatory routes, not optional redesign targets. |
| 4 | Encounter Designer | HOLD P1 | Shared boss contact still begins from broad body AABBs plus exclusions rather than positive per-state active-contact windows. |
| 5 | Boss Designer | HOLD P1 | Kits and purification exist; TALONHOST still compresses to 35% width while turning. |
| 6 | Campaign Mission Director | HOLD P1 | Static order is canonical; an uninterrupted ordinary-input Chapter One run is absent. |
| 7 | Mission Producer | HOLD P1 | Lineage, build, and package are safe; browser, device, gameplay, and publication readback gates remain. |
| 8 | Character Artist | HOLD P1 | Native pose coverage is substantial; live starts, stops, contacts, turns, landings, grounding, and silhouette remain unapproved. |
| 9 | Cinematic Director | HOLD P1 | Draft pages 12–13 retain the purchase model; pages 23–26 retain the old Agent/Sage order ahead of CHIME pages 30–32. Manifest integrity is not parity. |
| 10 | VFX Artist | HOLD P1 | Finite red/purple trails are bounded; 12 `wolfRoll12` cells and `agTallyHitHigh/Low` lack measured eye anchors. TALLYMAN cure-clear behavior differs from guardians. |
| 11 | World Technical Director | HOLD P1 | Approved Aerie art and prompt require three solid perches; runtime maps two. Real serialized B3→B4→B5 traversal is absent. |
| 12 | Combat Engineer | HOLD P1 | The new turned-hit regression contract passes; full fixed-seed boss outcome parity and physical audio/haptic evidence are still absent. |
| 13 | Mission Engineer | HOLD P1 | Ratchet and Alpha rewards are non-atomic; Alpha can persist completion before reward/ceremony completion. |
| 14 | NPC Engineer | HOLD P1 | Generic calm AI still owns purified TALLYMAN before authored recovery, producing random pottering instead of purposeful movement. |
| 15 | UI Engineer | HOLD P1 | Progressive text exists, but `lang`/`dir`, canvas semantics, live touch, and assistive-technology proof remain absent. |

## Findings ledger

“Static” never means live gameplay.

| ID | Sev / status | Reproduction and evidence | Paths / owner | Consequence | Required fix and acceptance |
|---|---|---|---|---|---|
| `TURNED-VOLT-CUSTOM-1219` | P1 / **fixed + contract** | Turn a GRAVEHORN or MIREJAW hit, let the body take its custom early-return path, then land a legal hit. Source order and 30/60/120 contract now pass. | `js/types.js`, `js/entities.js`, `tests/combat-impact-contract.cjs`; Combat Engineer | Before this branch, the first deflection could deny Volt for the whole fight. | Preserve helper, zero clamp, and pre-return call. The turned hit pays zero; the next legal hit pays exactly 11 at all three rates. |
| `CAVE-SCOPE-CORRECTION-1219` | P1 review error / **corrected** | Compare December 18 report against `docs/CAVES_CH1.md`, `js/hum-world.js`, `js/world.js`, `tests/spider-cave.cjs`, and `tests/piranha.cjs`. | Review documentation; Quest Craft + World TD | FS3/SW6/SW8 were wrongly called optional redundant Chapter One caves. | Never redesign those rooms under `CAVE-MEANING-1211`. Audit the actual 25 cave-tagged rooms by authored outcome before naming redundant spaces. |
| `REVIEW-LINEAGE-CONFLICT-1219` | P1 publication guard / **resolved before push** | Initial local merge produced conflict markers in generated HTML. It was abandoned, and this branch was recreated directly from `aedf553c`. | Git lineage; Mission Producer | Publishing the discarded lineage would retain a reachable bad commit. | Push only the clean branch and verify the remote tree. No conflicted commit may be reachable from the published head. |
| `VOLT-GIFT-SWEEP-1218` | P1 / open | Restore `{storyVersion:4, ratchetRepaired:1, opTold:1, opPod:1, tut:1, heal:0}`; `migrateStory` exits and `opPackTalk` can show purchase copy in all five locales. | `js/opening.js`, localization; Player Systems + Mission Engineer | Canonical free gift can become an unexplained purchase. | One atomic gift transaction, partial-save migration, and no reachable purchase copy. Test every old boundary and all locales; award exactly once without currency or backtracking. |
| `MISSION-ATOMIC-REWARD-1216` | P1 / open | Fail persistence between Ratchet restoration, inventory, charge, flags, and save; reload/retry. | opening/quest persistence; Mission Engineer | Partial saves can revive Ratchet without the complete canonical reward/state. | Commit restoration and gift as one transaction; presentation after commit. Every old boundary rolls back or resumes; retry pays once. |
| `ALPHA-REWARD-ATOMIC-1218` | P1 / open | Fail after Alpha completion but before pack arm, 60 scrap, or final persist. | `js/packcall.js`; Mission Engineer | Save can say Alpha is complete while omitting its reward bundle. | Commit completion, pack state, inventory, currency, quest, and ceremony phase once; failure injection proves resume/rollback and exactly-once payment. |
| `ALPHA-BOW-RESUME-1217` | P1 / open | Reload after `alphaBowed=1` but before the 5.7-second ceremony ends. | `js/packcall.js`; Mission Engineer | Reload can suppress the one-time bow ceremony permanently. | Persist a resumable phase; mark final only after recoverable presentation. |
| `OBJECTIVE-RECALL-1211` | P1 / open | A partial story state can show HUD `op_o_chime` while map/route resolves `pg_goal_up`; pause has no shared resolver. | objective surfaces; Player Systems + UI | Player loses what, why, or destination. | One localized `{what, why, destination}` authority shared by HUD, pause, and map through reload and locale change. |
| `TALLYMAN-RECOVERY-1211` | P1 / open | Purify and reload TALLYMAN; generic calm movement can run before the authored recovery. | `js/entities.js`, `js/sage-motion.js`; NPC Engineer | The saved Agent can slide or potter randomly. | Persist kneel→rise→face→intentional grounded walk/help; no sliding, random drift, or duplicate gift. |
| `GENERIC-BODY-CONTACT-1207` | P1 / open | Overlap each boss during tell, turn, idle, rise, and recovery. | shared boss collision; Encounter Designer | Non-attacking poses may damage the player. | Positive per-kind/per-state contact windows; non-contact overlaps safe and active limb/collider matches the tell at 30/60/120 Hz. |
| `BOSS-RATE-PARITY-1211` | P1 / open | Replay fixed-seed NULLFANG, Alpha, and TALONHOST traces at 30/60/120 Hz. | boss harnesses; Combat Engineer | Timing, damage, and terminal outcomes may vary by rate. | Compare state/contact/damage/outcome traces within declared tolerances. |
| `COMBAT-DEVICE-EVIDENCE-1218` | P1 evidence / open | Play normal, charged, and sword hits on speakers/headphones, touch, and controller. | combat/audio/haptics; Combat Engineer | Static contracts cannot certify hit weight, mix, rumble, or vibration. | Verify flash, dual-source sounds, metal debris, knockback, shake, hit-stop, damage, rumble/vibration without fatigue. |
| `TALON-TURN-1211` | P1 / open | Reverse TALONHOST and inspect consecutive frames; runtime clamps horizontal turn scale to 0.35. | `js/talon.js`; Boss Designer + Character Artist | Boss collapses into a thin card. | Volume-preserving turn using approved art; stable COM, feet, optic, silhouette, and collider. |
| `EYE-AUTHORITY-GAPS-1214` | P1 / open | Render every hostile pose and compare anchor registry. | `js/media.js`, eye anchors; VFX Artist | Missing eye points can produce guessed trails. | Pixel-measure 12 `wolfRoll12` cells plus `agTallyHitHigh/Low`; keep `wolfSit6` intentionally tamed. |
| `EYE-CURE-CONTRACT-1214` | P1 / owner rule required | Guardians immediately call `infEyeClearOwner`; TALLYMAN changes tame/calm/pure state but can leave wisps fading up to 1.875 s. | infection/purification VFX; VFX + Producer | Cure ending is inconsistent. | Choose bounded fade or immediate purge and enforce one rule for normal, reduced-motion, reload, skip, and cure. |
| `FILM-AUDIO-OWNERSHIP-1213` | P1 / open | Finish, skip, and abort ritual with mute changes and tab loss. | `js/game.js`, film/audio controllers; Cinematic Designer | Music can cut, overlap, go silent, or restore stale. | One audio owner with fade/duck/crossfade and graceful restoration on desktop/mobile. |
| `MANHWA-ROUTE-SWEEP-1218` | P1 / open | Inspect pages 12–13, 23–26, and 30–32 against current canon. | `assets/manhua/edition.json`, art; Cinematic Director | Published interludes could contradict gift and order. | Refire or exclude inaccurate pages; gift replaces purchase and CHIME precedes TALLYMAN everywhere publishable. |
| `AERIE-PERCH-PARITY-1218` | P1 / open | Compare prompt 017 and `talon_aerie.webp` with `AERIE.dishes`; art shows three, runtime maps two. | `assets/backgrounds/talon_aerie.webp`, `js/aerie.js`, `tests/aerie.cjs`; World TD | One authored traversal surface is absent. | Map a verified third solid surface without guessing the sloped girder or regenerating art; prove landing, death/reload, B4 route, and phone framing. |
| `ACCESSIBILITY-1211` | P1 / open | Change five locales/Arabic; navigate by keyboard, AT, and high contrast. Root remains `lang=en`; canvas lacks semantic role/name/status/tabindex. | HTML/localization/UI; UI Engineer | Direction and core state are not reliably exposed. | Sync `lang`/`dir`; localized semantics/status/focus; verify keyboard, AT, RTL, contrast, touch, progressive text, reduced motion. |
| `B4-MIGRATION-1213` | P1 evidence / static pass, live blocked | Load a real serialized v3 save and traverse B3→B4→B5, death, pouch, and reload. | B4 migration/world/save; World TD | Static conversion may still trap a real player. | Complete the route without injected position/flags and include the verified three-perch Aerie path. |

## Corrected cave authority census

This is the complete Chapter One cave authority in `docs/CAVES_CH1.md`. The
compound Alpha rooms are one optional den chain. FS3/SW6/SW8 belong to later
mandatory boss approaches and are deliberately excluded from this table.

| Cave / space | Authored purpose | Persistent result | Review verdict |
|---|---|---|---|
| A5 | Mind Node, chest, log, chalk road, Magnet crest, quarry entrance | node/chest/crest; marks change after forge | meaningful in source; live unverified |
| A7 | quarry survey and Ratchet deep errand | `termRead[20]`, coin relic | meaningful in source; live unverified |
| CV1 | bound crawler, side mouth, climb pocket | spare core, chest, opened rubble | meaningful in source; live unverified |
| CV1B | survey, rest, map chart, shortcut | charting and shortcut | meaningful in source; live unverified |
| CV2 | Deaf System founding log and lure payoff | `beacon` evidence | meaningful story evidence; live unverified |
| CV3 | GRAVEHORN and buried raw marble | `bossHorn`, `pl_cshard`, post-forge passage | mandatory meaningful cave; live unverified |
| GA1T | post-forge/post-CHIME refuge log and junction | route to rest/TALLYMAN; later calm | meaningful bridge; live unverified |
| GA1 | rest before TALLYMAN; later NULLFANG shortcut | rest and `bossGlitch` shortcut | meaningful utility; live unverified |
| GA1D | TALLYMAN purification and revelation | calm network, cell/card, gift | meaningful climax; recovery motion open |
| A11 | hidden pocket | coin relic | small but distinct; live unverified |
| A12 | NULLFANG-dash return challenge | star relic | deliberate ability return; live unverified |
| A13 | Deaf watch log and Servo evidence | terminal evidence + coin | meaningful lore lead; live unverified |
| A10 / GA2 / GA2T / GA2D | optional post-NULLFANG Alpha den and Pack Sage | friendly wolves, cell, scrap, kit | route gate passes statically; atomic reward/bow open |

`cave-ground` statically finds 25 cave-tagged rooms and 1,004 cave floor
columns. That establishes scope/ground coverage, not meaningful outcomes. A
separate room-by-room outcome audit is still required before calling any of the
remaining cave-tagged rooms redundant.

## Manhwa parity matrix

| Beat | Playable authority | Draft asset evidence | Status |
|---|---|---|---|
| Ratchet restoration / Volt Pack | permanent free gift; forward progression | pages 12–13 retain purchase-era invoice/copy | HOLD; refire or exclude |
| GRAVEHORN / marble / forge | first soldier; raw marble; Purifier forged | manifest references exist | source order correct; publication unverified |
| CHIME | first Sage; opens maintenance route | pages 30–32 | must precede TALLYMAN |
| TALLYMAN | Agent, not Sage; after CHIME | legacy pages 23–26 precede CHIME in draft ordering | HOLD; reorder/refire/exclude |
| NULLFANG | first major Sage after Agent clue | mapping is statically valid | live transition unverified |
| Alpha | optional post-NULLFANG side quest | must never block main route | static gate passes; live unverified |

`node tools/validate-comics.cjs` checks manifest integrity. It does not certify
narrative parity, artwork quality, order in a playable interlude, or publication
readiness.

## Animation, VFX, combat, and performance matrix

| Area | Verified source / native evidence | Open release gate |
|---|---|---|
| Hero | approved multi-yaw painted sheets; hero states sheet 7680×320 | no consecutive live gameplay-scale movement/contact review |
| Alpha | prowl sheet 5792×231 plus distinct bite/claw/leap/howl/yield coverage | no live gait/contact/rate proof; reward ceremony resume broken |
| Pack wolf | stalk sheet 2220×115 plus rank-separated presentation | no live paw contact/turn/stop review |
| TALONHOST | idle sheet 2992×335; eye-anchor contract coverage | 35% turn squash; no live phase/readability proof |
| Aerie | approved 1774×887 arena visibly contains three intended perches | runtime maps two; phone/gameplay collision proof blocked |
| Infection VFX | ordinary red; boss/miniboss/Agent/Sage purple; 1.125–1.875 s; caps 90/170/260/320; teleport >90 clears; speed >520 suppresses smoke; reduced-motion glow only | 14 named anchors missing; cure ending inconsistent; live occlusion/trail-end proof blocked |
| Hit feel | flash, debris, knockback, shake/hit-stop, charged variants, stats/logging have contracts; turned-hit Volt regression fixed | physical mix/haptic proof and full boss rate-equivalence absent |
| Purification | hold prompt, white gather/slash, flash/freeze/shake, dark extraction, golden return authored | film audio owner, graceful ending, continuous live timing unverified |

## Before / after bounded patch

| Before | After |
|---|---|
| `turnedT` could stay positive indefinitely on custom boss update paths. | Shared helper decrements and clamps the window to zero before any custom boss return. |
| Production fix covered the ordinary Enemy/Boss path but not all specialised returns. | Enemy/Sage, GRAVEHORN, MIREJAW, and the ordinary Boss path share one timing rule. |
| No regression proved Volt denial ended across supported rates. | Contract proves zero Volt on the turned hit, zeroed timer, and exactly 11 Volt on the next legal hit at 30/60/120 Hz. |
| December 18 review called FS3/SW6/SW8 optional redundant Chapter One caves. | Review and Claude prompt identify them as mandatory WIDOWLOOM/MIREJAW approaches and require an evidence-first 25-room outcome audit. |
| A conflicted local integration attempt had reachable bad generated HTML. | It was abandoned; publishable branch was recreated from the verified December 18 head with clean lineage. |

## Verification commands and results

| Command | Result |
|---|---|
| `npm ci` | pass |
| `npm run build` | pass; four pages built |
| `npm run app:pack` | pass; 304.3 MB package |
| `node tests/combat-impact-contract.cjs` | pass |
| `node tests/studio-authority-contract.cjs` | pass |
| `node tests/story-authority-contract.cjs` | pass |
| final browser-free audit subset | 50/50 unique checks pass |
| full audit | 52 pass; 325 browser checks blocked before page creation |
| continuous ordinary-input campaign | not executed |

## Release blockers and explicit non-claims

- The review is **HOLD P1**, not approval to merge or deploy.
- No continuous ordinary-input Chapter One completion occurred.
- No browser frame, physical-device, audible-mix, rumble/vibration, touch,
  screen-reader, RTL, or high-contrast session occurred.
- Native asset inspection is not gameplay-size animation approval.
- Staged saves/positions are not a playthrough.
- Passing static contracts does not prove art direction, encounter feel, or
  narrative comprehension.
- The source combat fix is bounded and verified; every other P1 remains open
  unless its row explicitly says fixed/corrected/resolved.
