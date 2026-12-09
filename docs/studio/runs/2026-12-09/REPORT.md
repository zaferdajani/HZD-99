# CLAWBYTE senior studio review — 2026-12-09

## Executive decision

**HOLD — P1. Do not merge or deploy this branch as a release.**

Production, integration and `odyssey` have not changed since the 2026-12-08 review. This branch preserves all seven TALONHOST-era main commits and carries the unmerged Dec 8 safeguards forward. It makes one new bounded correction: the Landing Points QA route and machine-readable story sheet now enforce **forge → CHIME → TALLYMAN → NULLFANG → optional Alpha**. CHIME no longer requires the later NULLFANG result, forging cannot offer Alpha early, and the Alpha-road pod now belongs to the post-NULLFANG state. A no-browser contract fails closed if this chronology regresses.

The build and package pass. The full fail-closed audit records **381 results: 58 pass, 323 blocked, zero executed failures**. Chromium is absent, so staged browser tests, target-size in-engine inspection and the uninterrupted real-input campaign did not run. Static evidence is not a release certificate.

No artwork was generated, replaced or silently promoted. This branch is review-only and has not been merged or deployed.

## Review identity

| Item | Value |
|---|---|
| Repository | `zaferdajani/HZD-99` |
| Review branch | `codex/studio-review-2026-12-09` |
| Production base | `ed46e30906dab2804cdddb1e03944d07a6d2e01a` |
| Ref state at intake | `main`, `origin/main`, `odyssey` and `claude/clawbyte-repo-migration-byhyl8` all at the production base |
| Previous review | `origin/codex/studio-review-2026-12-08` at `3629a15cdd9a029b5524ea19149e4eee8084183e` |
| Previous review integrated | No; carried forward semantically on this branch |
| New production changes since Dec 8 | None |
| Built source | Dec 8 review tree plus the Dec 9 Landing/story correction |
| Live production | Not changed or claimed by this review; live bytes were not used as gameplay evidence |
| New artwork | None |
| Production merge/deploy | None |

## Evidence boundary

| Evidence class | Result | Claim allowed |
|---|---:|---|
| Full audit records | **381** | Complete fail-closed inventory |
| Executed checks | **58 passed** | Build, package, source, VM and static-contract claims |
| Browser-backed checks | **323 blocked** | Neither gameplay pass nor gameplay failure |
| Executed failures | **0** | Every check that ran passed |
| Build/package | Pass; 2,020 assets; 293.3 MB assets + 8.8 MB pages = 302.1 MB | This checkout builds and packages |
| Audit units | 9/9 pass | Missing-browser and unknown-test handling remain fail closed |
| Staged gameplay harnesses | Blocked | No staged fight/tutorial result |
| Uninterrupted ordinary-input campaign | Blocked (`campaign-ch1`) | No chapter-one certification |
| Artwork inspection | Runtime files, dimensions, hashes and state mappings inspected natively | Delivery-state claims only |
| In-engine 960×540 capture | Not run | No target-size animation, grounding, framing or VFX approval |
| Physical phone/controller/audio/haptics | Not run | No physical-device certification |

The staged room/fight harnesses inject controlled state. The `campaign-ch1` harness is the separate ordinary-input route with no injected inventory, flags or teleports. Both are blocked here; neither is represented as played.

## Comparison with 2026-12-08

| Topic | Dec 9 delta |
|---|---|
| Production/integration | No new commits; base remains `ed46e309` |
| Audit | Dec 8: 380 records, 57 pass, 323 blocked. Dec 9: 381 records, 58 pass, 323 blocked |
| QA chronology | Fixed Landing road/pod order and removed early Alpha offer |
| Story authority | Fixed impossible CHIME prerequisite and machine-readable TALLYMAN identity |
| Regression protection | Added `landing-story-order-contract` and registered it as no-browser |
| TALONHOST delivery | No change: replacement runtime art, aerie and film still absent |
| Graphics review | Reconfirmed existing TALONHOST body/nest/film hashes; no completed asset regenerated |
| Open evidence | Browser, uncut campaign, target-size captures and physical device checks remain blocked |

## Bounded fix implemented

| ID | Before | After | Verification |
|---|---|---|---|
| `LANDING-STORY-ORDER-1208` | Landing replayed Alpha before TALLYMAN/NULLFANG; forge tried the Alpha offer; A10R was assigned after CHIME | Landing replays CHIME → TALLYMAN → NULLFANG → Alpha; Alpha offer runs only after NULLFANG; A10R is post-NULLFANG | New static contract pass |
| `CHIME-SHEET-ORDER-1209` | Machine-readable CHIME beat required `bossGlitch`, which NULLFANG sets later | CHIME requires the forged blade only; TALLYMAN is identified as an Eye agent | New static contract pass; `script-route` pass |

Changed source/contracts: `js/landing.js`, `tests/story-sheet.json`, `tests/landing-story-order-contract.cjs`, `tests/run.cjs`, plus rebuilt HTML outputs. No runtime art file changed.

## Fifteen senior-role verdicts

| # | Senior responsibility | Verdict | Evidence-based conclusion |
|---:|---|---|---|
| 1 | Senior Cinematic Designer | **HOLD P1** | Caption sequencing is guarded, but TALONHOST has no mapped panel/event lifecycle and no uncut ritual was viewed. |
| 2 | Senior Game Designer — Player Systems | **Conditional source pass / HOLD P1** | Landing/story chronology is repaired statically; tutorial comprehension and save recovery were not played. |
| 3 | Senior Mission Designer — Quest Craft | **Conditional source pass / HOLD P1** | Ratchet→marble→forge and Alpha order are coherent in source; Volt Pack authority and late cave payoff remain split/open. |
| 4 | Principal Encounter Designer | **HOLD P1** | TALONHOST has a stronger state machine, but its reader bot still reads live boss state instead of delayed perception. |
| 5 | Senior Boss Designer | **HOLD P1** | Runtime still uses the old front-facing TALONHOST atlas, small nest and old film. |
| 6 | Senior Mission Designer — Campaign | **Conditional source pass / HOLD P1** | QA chronology now matches canon; no uninterrupted Wake→NULLFANG traversal ran. |
| 7 | Senior Mission Producer | **HOLD P1** | Branch safety/build/audit pass; release gates and actual TALONHOST delivery remain incomplete. |
| 8 | Senior Character Artist | **HOLD P1** | Alpha/pack have substantial authored sheets; TALONHOST handoff is production input, not integrated art. |
| 9 | Senior Cinematic Director | **HOLD P1** | Draft 3 pages 24–27 and the script remain out of sync with TALLYMAN/Unsung/boss-eye canon; no 41-page certificate. |
| 10 | Senior VFX Artist | **Conditional source pass / HOLD P1** | Static finite red-ordinary/purple-boss eye authority passes; target-size motion/cure proof and new TALONHOST anchors are absent. |
| 11 | Senior Technical Director — World Systems | **HOLD P1** | Early cave topology is authored; B4 is still the old two-ledge arena and collision/playthrough evidence is blocked. |
| 12 | Senior Gameplay Engineer — Combat | **Conditional source pass / HOLD P1** | Hit-feel systems exist; generic body-overlap damage can still fire during non-contact boss states. |
| 13 | Senior Gameplay Engineer — Mission | **Conditional source pass / HOLD P1** | Transactions/order/migrations pass statically; reload and ordinary-input proof are absent. |
| 14 | Senior Gameplay Engineer — NPC | **HOLD P1** | Purified TALLYMAN cannot attack, but normal tame logic zeros velocity, leaving friendly walk art unreachable. |
| 15 | Lead UI Engineer | **HOLD P1** | Progressive text/input guards exist; root language/direction and semantic canvas/live status remain incomplete. |

## Owner story and chapter-one route

The intended route protected by source is:

1. Haya wakes accidentally in the Cradle, unplugs and learns one control at a time.
2. She finds Ratchet's note, battery and repair board, restores him and learns why the marble protected him.
3. She moves forward through the early caves: discovery, Deaf System evidence, GRAVEHORN and raw marble.
4. Ratchet consumes the raw marble and forges the first white purification sword.
5. Haya silences CHIME, purifies TALLYMAN and then fights NULLFANG.
6. The deliberate sword ritual purifies the living sage; only then does Ratchet offer optional Alpha.

The Dec 9 fix protects items 4–6 in the QA/state sheet. It does not prove the route was understandable or traversable with real input.

## Meaningful-cave census

| Route | Authored outcome | Dec 9 status |
|---|---|---|
| `CV1` | Early traversal and hidden core/scrap pocket | Source-present; ordinary-input clarity blocked |
| `CV1B` | Survey/map consequence and return-later cache | Source-present; runtime comprehension blocked |
| `CV2` | Deaf System log explains corrupted Song | Source-present; manhwa mapping incomplete |
| `CV3` | GRAVEHORN, raw marble and forge return | Static progression pass; uncut cave→forge run blocked |
| `GA1T/GA1D` | TALLYMAN threshold, purification and map consequence | Hostility guard passes; intentional friendly locomotion missing |
| `SW1/SW5` | Bilge pay-or-find-pole ferry route | Source-present; browser proof blocked |
| `FS3/F5` | Spider gauntlet/rest and WIDOWLOOM | Persistent communicated room outcome remains thin |
| `SW6/SW7/SW8` | Piranha lesson, traversal exam and pod/drop | Reward/bypass clarity and persistent consequence unverified |

`LATE-CAVE-MEANING-1205` remains P1: FS3, F5, SW6 and SW8 need a persistent discovery, reward, relationship change or shortcut communicated before exit.

## Manhwa and cinematic parity

| Requirement | Finding | Status |
|---|---|---|
| Written authority | Draft 3 cover plus 40 pages | Present |
| Chapter-one order | Forge → CHIME → TALLYMAN → NULLFANG → optional Alpha | Source/QA repaired |
| Page certificate | No 41-row hash→event→room/state→test→capture→approval ledger | **Missing P1** |
| Pages 24–27 | Still use old “SAGE” staging/order | **Open P1** |
| TALONHOST event | No TALONHOST/B4 entry in runtime panel/event map | **Open P1** |
| Script canon | Still contains Eye/seven-sages/red-guardian/MOTHER-V-cleansed drift | **Open P1** |
| Purification film | Current TALONHOST prompt omits raised sword ritual and virus extraction | **Open P1** |
| Film/music ending | Natural fade/end/skip/error behavior not watched or heard | **Unverified** |

## Graphics, animation, combat and VFX

| System | Evidence | Status |
|---|---|---|
| TALONHOST body | `eagle_parts.webp`, 1500×575, SHA-256 `6b8b91d6…56402cb` | Old front-facing crest/cable atlas still shipping |
| TALONHOST arena | `lair_nest.webp`, 620×477, SHA-256 `f335e9e2…9f09ec5e`; B4 remains 32×17/two ledges | Replacement 21:9 three-perch aerie absent |
| TALONHOST film | `purify_brood.mp4`, 960×540, 8.041667 s, SHA-256 `1a22542f…6f2338e` | Old film still shipping |
| TALONHOST handoff | Manifest requests 14 move sheets, feather, aerie and film; README says 13 | Production input only; count/spec correction needed |
| Handoff eye color | Prompts request deep red boss eye | Contradicts purple boss authority |
| Handoff ritual | Paw touch; no raised sword/white motes/slash/black transition/virus extraction | Contradicts purification canon |
| Alpha/pack | Multiple authored core/ride strips and mapped eye cells | Native assets inspected; target-size composite blocked |
| Infection eyes | Ordinary red, bosses/Alpha purple, cure stops emission, 1.5 s finite trail | Static contracts pass; live motion/fade blocked |
| Hit feel | Defense-aware damage, hit-stop, shake, debris, sounds, recoil/knockback, rumble | Source present; sensory proof blocked |
| Boss contact | Shared rectangle overlap can damage during telegraph/idle/recovery states | **Open P1** |
| TALLYMAN | Walk renderer exists; tame update zeros velocity | Friendly movement behavior missing |

No image-generation pass was run because no approved completed asset needed regeneration and the required TALONHOST replacement family is not safely reducible to a single image.

## Findings register

| ID | Sev. | Status | Smallest safe acceptance |
|---|---:|---|---|
| `LANDING-STORY-ORDER-1208` | P1 QA | **Fixed here** | Keep static chronology contract passing; run Landing Points browser derivation |
| `CHIME-SHEET-ORDER-1209` | P1 story | **Fixed here** | CHIME requires blade, not later NULLFANG; TALLYMAN is an agent |
| `BROWSER-RUNTIME-1207` | P1 blocker | Open | Install pinned Chromium and rerun full audit |
| `CONTINUOUS-CAMPAIGN-1207` | P1 blocker | Open | One uncut ordinary-input Wake→forge→CHIME→TALLYMAN→NULLFANG run |
| `TARGET-SIZE-CAPTURE-1207` | P1 blocker | Open | Capture hero/NPC/caves/Alpha/every boss at actual gameplay size |
| `TALLYMAN-FRIENDLY-MOTION-1208` | P1 | Open | Peaceful kneel→rise→walk/patrol/follow with persistence and uncut capture |
| `TALONHOST-DELIVERY-STATE-1208` | P1 art | Open | Produce, approve and wire named outputs; do not report handoff as art |
| `TALONHOST-ARENA-CONTRACT-1208` | P1 world | Open | Approved 21:9 aerie, three collision-backed perches, exits/camera/respawn/save proof |
| `TALONHOST-PURIFY-CANON-1208` | P1 art | Open | Raised sword→white motes→slash→black→virus extraction→golden living sage |
| `TALONHOST-EYE-CANON-1208` | P1 | Open | Purple infected boss eyes, blue restored eyes, per-cell visible/occluded anchors |
| `TALONHOST-READER-LATENCY-1208` | P1 | Open | Reader bot uses only 250 ms-delayed `ctx.seen`; reject live `bo` reads |
| `GENERIC-BODY-CONTACT-1207` | P1 | Open | Damage only during authored active contact windows at 30/60/120 Hz |
| `TALONHOST-CINEMATIC-MAP-1209` | P1 | Open | Map B4 trigger/state/skip/capture or explicitly classify as non-runtime framing |
| `STORY-SCRIPT-CANON-1209` | P1 | Open | Reconcile Unsung/agents/purple bosses/Mother-held authority and add contract |
| `DRAFT3-PARITY-1207` | P1 | Open | Reconcile pages 24–27 and complete the 41-row certificate |
| `VOLT-AUTHORITY-1205` | P1 | Open | Choose purchase or gift once across canon/runtime/objectives/tests/locales |
| `LATE-CAVE-MEANING-1205` | P1 | Open | Persistent communicated outcome for FS3/F5/SW6/SW8 |
| `CANVAS-A11Y-1205` | P1 | Open | Root `lang`/`dir`, semantic focus owner, controlled live DOM regions and AT proof |
| `WORLD-COLLISION-SWEEP-1205` | P1 | Open | Deterministic 30/60/120 Hz world/arena collision traces |
| `PHYSICAL-AUDIO-HAPTICS-1207` | P1 gate | Open | Target phone/controller/speakers/headphones verification |

## Commands and outcomes

```text
npm ci
npm run app:pack
python3 -m unittest tools.studio.test_audit
node tests/landing-story-order-contract.cjs
node tests/alpha-order-contract.cjs
node tests/script-route.cjs
node tests/landing-release-contract.cjs
node tests/tallyman-pure-ai-contract.cjs
node tests/infection-eye-authority-contract.cjs
node tests/infection-trail-single-authority-contract.cjs
python3 tools/studio/audit.py --profile full --output docs/studio/runs/2026-12-09/automated
```

- Dependencies: locked install completed; 161 packages.
- Build: four HTML targets pass (5.00 MB, 3.78 MB, 5.02 MB, 3.79 MB).
- Package: 2,020 assets, 293.3 MB plus 8.8 MB pages = 302.1 MB.
- Audit units: 9/9 pass.
- Focused chronology and authority contracts: pass.
- Full audit: 381 records; 58 pass; 323 blocked; zero executed failures.
- `campaign-ch1`, staged fights, Landing Points, caves, purification, TALONHOST, eye-motion and target-size visual harnesses: blocked by missing Chromium.

## Delivery boundary

| State | Result |
|---|---|
| Implemented in review branch | Dec 8 safeguards plus corrected Landing/story chronology |
| Tested | Build/package, audit units and 58 non-browser/static checks |
| Visually inspected | Runtime asset files at native size; no fresh in-engine composite |
| Integrated into production | No |
| Deployed | No |

The single integration prompt is in `CLAUDE_PROMPT.md`.
