# CLAWBYTE senior studio review — 2026-12-11

## Executive decision

**HOLD — P1. Do not merge or deploy this branch as a release.**

Production `main`, Odyssey and the inspected Claude integration branch are still pinned to `fb4fadb9ae1c22fea829b6284f02a3e807e64073`. No production commit landed after the 2026-12-10 review, and that review branch was not integrated. This review therefore carries the Dec 10 bounded fixes onto a fresh branch, validates them again, and adds two narrowly verified corrections without regenerating approved artwork:

1. TALONHOST's skilled gauntlet bot now makes every boss-dependent decision from the required 250 ms-delayed `ctx.seen` snapshot; a source contract rejects live `bo.*` reads.
2. Native pixel inspection disproved the earlier count-only eye test: 12 of 120 TALONHOST eye anchors were on feathers, neck or body. Those 12 metadata points are corrected, and the contract now decodes every approved WebP strip and requires every anchor to touch a visible red optic within four source pixels.

The app builds and packages. The full inventory records **373 checks: 48 pass and 325 fail closed at browser launch** because the configured Chromium executable does not exist. A post-fix focused run records **47/47 passes**. The 325 launch failures are blocked evidence, not observed gameplay regressions and not gameplay passes. No staged browser scenario, uninterrupted real-input campaign, gameplay-size composite, deployment or production merge occurred.

## Review identity and branch safety

| Item | Value |
|---|---|
| Repository | `zaferdajani/HZD-99` |
| Review branch | `codex/studio-review-2026-12-11` |
| Pinned production base | `fb4fadb9ae1c22fea829b6284f02a3e807e64073` |
| Carried Dec 10 review | Remote `57643706f413d903c33cbfd17a150e7833211507`; not in `main` |
| Latest main/integration/Odyssey | Same pinned production base |
| Production merge/deploy | None |
| Raster/video/audio regeneration | None |
| Approved art bytes changed | No; only eye-coordinate metadata changed |

## Evidence boundary

| Evidence class | Result | Meaning |
|---|---:|---|
| Full automated inventory | 373 checks | Complete fail-closed inventory for this checkout |
| Executed checks | 48 pass | Build and static/VM/source contracts only |
| Browser-backed checks | 325 blocked at launch | Neither pass nor observed product failure |
| Post-fix focused run | 47/47 pass | Final changed contracts and selected static gates |
| Build/package | Pass; 2,037 assets, 295.6 MB + 8.9 MB pages = 304.5 MB | Checkout builds and packages |
| Staged browser gameplay | **Not executed** | No injected Landing Point/fight/tutorial result is certified |
| Uninterrupted ordinary-input playthrough | **Not executed** | `campaign-ch1` stopped before page creation |
| Native artwork inspection | Completed for representative hero, pack, Alpha, TALLYMAN and all TALONHOST families | Source-pixel findings only |
| Gameplay-size composite | Blocked | No feet/camera/cadence/trail approval in the live renderer |
| Physical phone/controller/audio/haptics/AT | Not executed | No physical-device or accessibility certification |

The exact blocker is unchanged: `/usr/bin/chromium` ultimately attempts missing `/usr/lib/chromium/chromium`, while Playwright's configured `/opt/pw-browsers/chromium` is also absent. `campaign-ch1` is the suite's ordinary-input continuous harness; every other browser harness is staged and must be reported separately.

## Comparison with 2026-12-10

| Topic | Dec 10 conclusion | Dec 11 evidence |
|---|---|---|
| Upstream code/art | New TALONHOST/aerie production base | No newer production delta |
| Audit | 372: 47 pass, 325 browser-launch-blocked | 373: 48 pass, 325 browser-launch-blocked |
| Reader fairness | Bot still read live `bo.cx`, `bo.st`, `bo.hp` | **Fixed**; only delayed `ctx.seen`; contract added |
| TALONHOST eye anchors | 120 structurally present; visual proof blocked | Native audit found 12 wrong; **all 120 now pixel-validated** |
| TALLYMAN friendly motion | Report called it static/kneeling | Source correction: generic `calm` patrol runs first and drives the purified walk strip; intentional kneel→rise→follow remains absent |
| Late caves | FS3/F5/SW6/SW8 grouped as thin | F5 already grants persistent visible `humSeal2`; scope narrowed to FS3/SW6/SW8 |
| Campaign/manhwa | Order fixed in runtime/story sheet | Active studio mandates and `STORY_SCRIPT.md` still contradict canon |

## Fifteen senior-role verdicts

| # | Senior responsibility | Verdict | Evidence-based conclusion |
|---:|---|---|---|
| 1 | Senior Cinematic Designer | **HOLD P1** | Fallback purification choreography exists in source; playback, fade, skip/error continuity and target-size result are unverified. |
| 2 | Senior Game Designer — Player Systems | **Conditional source pass / HOLD P1** | Tutorial sequencing and route pointer exist; Volt authority, objective recall and continuous play remain open. |
| 3 | Senior Mission Designer — Quest Craft | **Conditional source pass / HOLD P1** | Forge/lion gates and post-NULLFANG Alpha causality are coherent; Alpha backstory remains thin and late-cave value is incomplete. |
| 4 | Principal Encounter Designer | **HOLD P1** | Reader-latency defect is fixed here; generic body contact and 30/60/120 Hz encounter parity remain open. |
| 5 | Senior Boss Designer | **HOLD P1** | Boss identities are distinct; TALONHOST turn collapse, contact fairness, arena contract and purification presentation are uncertified. |
| 6 | Senior Mission Designer — Campaign | **Conditional source pass / HOLD P1** | Runtime route is forge→CHIME→TALLYMAN→NULLFANG→optional Alpha; no ordinary-input run proves it. |
| 7 | Senior Mission Producer | **HOLD P1** | Branch/build discipline passes; browser, target-size, campaign and physical gates remain open. |
| 8 | Senior Character Artist | **HOLD P1** | Hero/pack/Alpha/TALLYMAN/TALONHOST coverage is real; TALONHOST turn volume, fringe and grounded awake cell require live approval. |
| 9 | Senior Cinematic Director | **HOLD P1** | Draft/manhwa/runtime ledgers drift; B4/TALONHOST is unmapped and old TALONHOST film is noncanonical. |
| 10 | Senior VFX Artist | **HOLD P1** | TALONHOST anchors are now corrected and pixel-gated; TALLYMAN/wolf gaps and same-step cure cleanup remain. |
| 11 | Senior Technical Director — World Systems | **HOLD P1** | Aerie exists; third-perch decision, bidirectional traversal, old-wall migration and live respawn are open. |
| 12 | Senior Gameplay Engineer — Combat | **HOLD P1** | Hit-feel source systems are substantial; contact windows, timing parity and physical audio/haptics are unverified. |
| 13 | Senior Gameplay Engineer — Mission | **Conditional source pass / HOLD P1** | Atomic payments and migrations pass static contracts; storage/reload and campaign continuity are blocked. |
| 14 | Senior Gameplay Engineer — NPC | **HOLD P1** | TALLYMAN can patrol using purified walk art, but lacks deterministic kneel→rise→follow/help purpose and live persistence proof. |
| 15 | Lead UI Engineer | **HOLD P1** | Progressive text/debounce exists; root language/direction, semantic canvas ownership, objective recall and AT proof remain incomplete. |

## Bounded fixes verified on this branch

| ID | Before | After | Verification |
|---|---|---|---|
| `TALONHOST-READER-LATENCY-1208` | Skilled bot read live boss position/state/HP despite claiming human reaction latency | All boss-dependent decisions use `ctx.seen`; no live `bo.*` access | New `talon-reader-latency-contract` passes |
| `TALONHOST-EYE-PIXELS-1211` | 12/120 anchors visibly landed away from the optic; count/range test still passed | Corrected `run[0,7]`, `atk2[1]`, `atk3[6..12]`, `stuck[0,4]` metadata | All 120 cells decode and pass ±4 source-pixel optic validation |

Inherited Dec 10 fixes were revalidated: canonical Alpha order, QA-only Landing Points, atomic quest payment/migration, Alpha bow persistence, guardian-purple TALONHOST remap/finite trail hook, and bounded dynamic pad-glyph audit handling.

## Owner story and chapter-one route

The intended runtime route remains:

1. Haya wakes accidentally and learns controls contextually.
2. She finds Ratchet's note and unique cell, solves the repair board and restores him.
3. Ratchet explains the protective marble; caves teach the corrupted Song and lead to raw marble.
4. Ratchet consumes raw marble to forge the white purification sword.
5. Haya completes CHIME, purifies TALLYMAN, then reaches and purifies NULLFANG.
6. Only after NULLFANG does Ratchet offer optional Alpha, whose covenant makes the pack friendly.

Source gates support that order, including the lion-den crystal requirement. Two major comprehension gaps remain: `progressGoal()` is not exposed as a persistent reopenable objective statement, and Volt Pack runtime grants conflict with purchase/gift text and canon.

## Meaningful-cave census

| Route | Source outcome | Dec 11 verdict |
|---|---|---|
| `CV1/CV1B` | Traversal, cache, survey/map consequence | Present; ordinary-input readability unverified |
| `CV2` | Deaf System evidence about the corrupted Song | Present; panel/campaign proof blocked |
| `CV3` | GRAVEHORN, raw marble, forge return | Persistent transaction present; uncut traversal unverified |
| `GA1T/GA1D` | TALLYMAN trial, cure and consequence | Present; friendly lifecycle/purpose still P1 |
| `A7` | Persistent shaft-survey terminal | Meaningful source outcome present |
| `SW1/SW5` | Bilge fare-or-pole route | Meaningful route present; gameplay proof blocked |
| `FS1–FS3` | Spider teaching escalation; FS3 checkpoint/scrap | FS3 lacks a unique persistent communicated outcome |
| `F5` | WIDOWLOOM grants/persists `humSeal2` and visibly presents it | Source-compliant; runtime comprehension unverified |
| `SW6/SW7` | Piranha lesson/exam | Mechanical lesson exists; SW6 has no persistent outcome |
| `SW8` | Pod, scrap and committed drop | Functional staging; no unique persistent outcome |
| `SW3` | MIREJAW sigil and culvert shortcut | Eventual route payoff; does not satisfy SW6/SW8 individually |

`LATE-CAVE-MEANING-1205` remains open but is narrowed to **FS3, SW6 and SW8**.

## Manhwa and cinematic parity

| Requirement | Finding | Status |
|---|---|---|
| Campaign order | Runtime/story sheet use CHIME→TALLYMAN→NULLFANG→Alpha | Active `roles.json`, mission role and pipeline still publish older order |
| Story authority | `STORY_SCRIPT.md` conflicts with canon on Mother/Unsung, agents/sages, NULLFANG eye, TALONHOST identity and Alpha timing | **Open P1** |
| Illustrated scope | Draft 3 asks for cover+40 pages; `manhua/edition.json` contains 32 WIP pages and calls itself Draft 4 | **Open P1** |
| TALONHOST/B4 event | No B4 event in manhwa map/runtime panels | **Open P1** |
| Purification | Engine fallback contains hold, white motes, slash, black, extraction and gold return | Source-present; live continuity unverified |
| Old TALONHOST movie | Eight-second eagle flash/restoration clip lacks hero, raised sword and extraction; current source bypasses it | Do not treat as canonical completion |
| Visible wording | Localized library titles still expose “free” where owner requires “purify” | **Open P1** |
| Film ending | Natural music/video fade and retry/skip/failure continuity | Unverified |

## Graphics, animation, combat and VFX

| System | Evidence | Status |
|---|---|---|
| Hero | Core idle/walk/run/hurt/air/land strips are unique and grounded | Strong native art; live scale blocked |
| Pack/Alpha | 19 pack strips/128 unique cells; Alpha has 10 combat strips/112 unique cells | Motion coverage real; live gameplay blocked |
| TALLYMAN | Ten authored assets; calm path drives purified walk strip | Missing deterministic kneel→rise→follow/help behavior |
| TALONHOST | 14 families/120 cells; peregrine identity reads clearly | Major art upgrade retained |
| TALONHOST turn | Renderer scales horizontal silhouette to 35% around the flip | **Open P1** |
| TALONHOST edge/grounding | Green/cyan fringe risk; awake cell 7 ≈9 px below declared root | **Open P2**, verify live before editing |
| TALONHOST eyes | 120/120 anchors now touch visible optics within four source pixels | **Fixed and pixel-gated** |
| Remaining eye coverage | TALLYMAN gather points at staff; two hit poses lack maps; wolf roll/sit lack maps; some lunge/thrash eyes are occluded but emit | **Open P1** |
| Trail lifecycle | Finite 1.125–1.875 s, capped and suppressed by reduced motion | Generic tame/cure may leave old wisps until natural expiry |
| Reader fairness | Delayed-snapshot source contract passes | **Fixed source claim**; seeded browser fights blocked |
| Contact fairness | Generic whole-body overlap can hurt in neutral/tell/recovery states | **Open P1** |
| Hit feel | Flash, hit-stop, shake, debris, recoil/knockback, clash audio and haptics exist | Live/physical proof blocked |
| Aerie | 1774×887; two collision-backed dish perches; global transition lift and legacy wall migration risk | **Open P1** |

## Findings register

| ID | Sev. | Status | Smallest safe acceptance |
|---|---:|---|---|
| `TALONHOST-READER-LATENCY-1208` | P1 | **Fixed here** | Source contract plus 3 seeded staged reader fights using 250 ms reaction |
| `TALONHOST-EYE-PIXELS-1211` | P1 | **Fixed here** | 120/120 decoded cells within four source pixels; live transformed capture still required |
| `BROWSER-RUNTIME-1207` | P1 gate | Open | Working pinned Chromium and complete full collector |
| `CONTINUOUS-CAMPAIGN-1207` | P1 gate | Open | Fresh-save ordinary-input Wake→chapter-two-teaser run, no injection |
| `CH1-OBJECTIVE-RECALL-1211` | P1 | Open | One localized persistent objective/reason in pause/map, sourced from `progressGoal()` |
| `VOLT-AUTHORITY-1205` | P1 | Open | One purchase/gift rule across canon, runtime, objectives, locales and tests |
| `TALLYMAN-FRIENDLY-MOTION-1208` | P1 | Open | Deterministic kneel→rise→walk/follow/help; no hostile residue; reload proof |
| `GENERIC-BODY-CONTACT-1207` | P1 | Open | Named contact windows only; deterministic 30/60/120 Hz traces |
| `BOSS-CONTACT-RATE-PARITY-1211` | P1 | Open | Matching boss states, tells, hits and sources at 30/60/120 Hz |
| `TALONHOST-TURN-AUTHORING-1210` | P1 | Open | No silhouette below 90% width; turn captures across states |
| `TALONHOST-ARENA-CONTRACT-1208` | P1 | Open | Perch decision, B3↔B4↔B5, old-wall migration, death/respawn/reload |
| `TALONHOST-PURIFY-CANON-1208` | P1 | Open | Full raised-sword/extraction/gold-return flow with natural fades and exact-once reward |
| `EYE-COVERAGE-1211` | P1 | Open | TALLYMAN/wolf missing and occluded poses mapped; same-step owner cleanup on cure |
| `STUDIO-CAMPAIGN-MANDATE-ORDER-1211` | P1 | Open | Pipeline/roles/docs agree with canon; drift contract added |
| `STORY-SCRIPT-CANON-1211` | P1 | Open | Active script reconciled or explicitly archived |
| `DRAFT3-PARITY-1207` | P1 | Open | Cover+40 ledger or owner-approved revised illustrated scope |
| `LATE-CAVE-MEANING-1205` | P1 | Open | Persistent visible outcomes for FS3, SW6 and SW8 |
| `CANVAS-A11Y-1205` | P1 | Open | Dynamic `lang`/`dir`, semantic owner/live regions, keyboard/switch/AT proof |
| `REDUCED-MOTION-SCOPE-1211` | P2 | Open | Central bounded shake/flash/motion scaling without combat-timing changes |
| `TALONHOST-MATTE-FRINGE-1210` | P2 | Open | Local edge cleanup only, target-size dark/light A/B |
| `PHYSICAL-AUDIO-HAPTICS-1207` | P1 gate | Open | Target phone/controller/audio/haptic verification |

## Commands, logs and outcomes

```text
npm ci
npm run app:pack
node tests/talon-eye-contract.cjs
node tests/talon-reader-latency-contract.cjs
git diff --check
python tools/studio/audit.py --profile full --output docs/studio/runs/2026-12-11/automated-complete
python tools/studio/audit.py --profile focus --output docs/studio/runs/2026-12-11/focused-final --tests <47 final static checks>
```

- Locked install: pass; 161 packages.
- Build/package: pass; four HTML variants and 304.5 MB app package.
- Full audit: 373 checks; 48 pass; 325 browser-launch-blocked.
- Final focused audit: 47/47 pass.
- Server identity matched at full-audit start and end.
- Evidence: `automated-complete/AUTOMATED.md`, `automated-complete/results.json`, `focused-final/AUTOMATED.md`, `focused-final/results.json` and per-check logs.

## Delivery boundary

| State | Result |
|---|---|
| Implemented today | Delayed TALONHOST reader authority; 12 corrected eye anchors; pixel-aware eye contract |
| Carried/revalidated | Dec 10 story/order/payment/persistence/QA/trail/glyph fixes |
| Tested | Build/package, full fail-closed inventory, 47/47 final focused checks |
| Visually inspected | Native sprite cells and anchor diagnostics, not live gameplay composite |
| Staged browser gameplay | Blocked before page creation |
| Uninterrupted real-input gameplay | Blocked before page creation |
| Integrated into production | No |
| Deployed | No |

The one copyable integration prompt is `CLAUDE_PROMPT.md`.
