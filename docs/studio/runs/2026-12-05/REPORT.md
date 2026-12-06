# CLAWBYTE senior studio review — 2026-12-05

## Executive decision

**HOLD — P1. Do not merge or deploy this branch as a release.**

The active integration branch is materially ahead of `main` and contains valuable completed work: FURNACE CHOIR's authored motion and fire-breath encounter, GLACIERE's expanded 21-strip vocabulary and true turn, HOARFROST's 14-move combat set, controller glyphs, Landing Points, and major site-size cleanup. Preserve those assets and systems; do not regenerate them.

The review also found that the December 4 safeguards were not ancestors of the active integration branch. This branch reapplies those safeguards semantically, repairs two hard-cut boss cues, corrects the chapter-one route authority to **forge → CHIME → TALLYMAN → NULLFANG**, and guarantees that all authored Furnace/Glaciere/Hoarfrost boss strips have measured room-prefetch ownership.

Release certification is still unavailable on this host. `/usr/bin/chromium` is a wrapper whose `/usr/lib/chromium/chromium` target is absent. The full fail-closed audit therefore reports **51 passes, 311 browser blocks, and zero executed failures**. The only uninterrupted ordinary-input harness, `campaign-ch1`, is blocked. Static and staged evidence must not be described as an end-to-end playthrough.

This branch has not been merged or deployed.

## Review identity

| Item | Value |
|---|---|
| Repository | `zaferdajani/HZD-99` |
| Review branch | `codex/studio-review-2026-12-05` |
| Latest `main` reviewed | `c72f05a0538d8026644ad836eb59ffcbbb283900` |
| Active integration reviewed | `origin/claude/clawbyte-repo-migration-byhyl8` at `9ed16e4693a53bba3d84d96052fd3c16d12a8564` |
| Integration tree | `9ecbb2f9804ed67876e8b972c937bfddb4782392` |
| Integration delta from `main` | 23 commits; 253 paths; 27,824 insertions; 4,786 deletions |
| Previous review | `origin/codex/studio-review-2026-12-04` at `e9b17407611d66283a589c5204cd7f3cc138b6f1` |
| Previous review integration | Not integrated; it is not an ancestor of the active integration branch |
| Clean source commit audited | `ae1aff1e11af8a4e1db566fcabbf642252d5f774` |
| Clean source tree audited | `96122bfe4264f1a807609641c2bea730cf09ac63` |
| Audit server SHA-256 | `e2a9bfd4bd591799b13c33e90f6a89aa2971908a04c06190d45417eb58f4a165` |

The full audit began from an empty `git status`. Generated HTML was rebuilt from source. The report and automated evidence are the only post-audit additions.

## Evidence boundary

| Evidence class | Result | Claim allowed |
|---|---:|---|
| Full audit records | **362** | Complete fail-closed inventory |
| Executed source/VM/infrastructure checks | **51 passed** | Static contracts and non-browser behavior only |
| Browser-backed checks | **311 blocked** | No gameplay pass and no gameplay failure claim |
| Executed failures | **0** | All checks that actually ran passed |
| Build/package | Pass; 2,017 assets, two packaged pages, 311.4 MB | This checkout builds and packages |
| Published site budget | Pass; 2,005 files, 340.1 MB under 360 MB | Current Pages artifact is within budget |
| Uninterrupted ordinary-input playthrough | **Blocked** (`campaign-ch1`) | No end-to-end chapter-one certification |
| Staged gameplay harnesses | Browser-blocked | Not a substitute for the campaign run |
| Direct gameplay-scale asset inspection | Glaciere 21, Furnace 16 and Hoarfrost 14 motion families | Silhouette/state-family observations only |
| In-engine target-size composition | Not run | No grounding, timing, camera or compositing certification |
| Phone touch, listening and hardware haptics | Not run | No device certification |

Automated evidence is under `automated/`. Direct asset contact sheets are under `evidence/`:

- `glaciere-gameplay-scale-contact.png` — SHA-256 `f6dfc124cf682f13ea0e16a3c8480bcfb5c8ff6820d1617611ddba64dc5ad2dd`
- `furnace-gameplay-scale-contact.png` — SHA-256 `79923adbc075422797331d5b499d9644695cd7ef04ac6a505915bc7926a51178`
- `hoarfrost-gameplay-scale-contact.png` — SHA-256 `026101d4b6815207029853b35ffdadd58b53cc3c1226561fdb71c44a19c2a1c5`

The sheets scale first authored cells to approximate runtime body heights. They are not engine screenshots and do not prove animation timing.

## Change since the December 4 report

| Topic | Verified December 5 delta |
|---|---|
| Integration | Active work moved 23 commits / 253 paths beyond `main`; December 4 review remained unintegrated |
| FURNACE CHOIR | 16 coherent authored body strips plus planted low fire breath and revised no-halo presentation |
| GLACIERE | 21 strips, including snowstorm and a true yaw turn; broader than December 4's 19-strip set |
| HOARFROST | 14-move ice-griffin set and dedicated audio/VFX integrated; no true turn or purified sheet yet |
| Input/UI | 93 controller/touch glyph assets and a Landing Points test entry integrated |
| Site | Published artifact reduced to 340.1 MB and remains inside the 360 MB budget |
| Chapter-one authority | Route docs, panel order and contract now agree on forge → CHIME → TALLYMAN → NULLFANG |
| Boss cold start | C3, D3 and D7 manifests now close over every authored boss strip with nonzero measured bytes |
| Audio endings | GLACIERE storm tell and HOARFROST landing now decay at least 35 dB below peak |
| Audit accounting | December 4: 355 records, 48 pass, 307 blocked. December 5: 362 records, 51 pass, 311 blocked, zero executed failures |

## Bounded fixes implemented on this branch

| Area | Change | Verification |
|---|---|---|
| Quest settlement | Atomic reward/item/completion persistence and one-time forge/harness recovery | `quest-payment-contract` pass |
| Alpha order | Optional Alpha offer only after NULLFANG purification | `alpha-order-contract` pass |
| Pack/mount | Legacy migration, rider preloads and no same-summon stamina refill | Three focused contracts pass |
| Alpha ceremony | Covenant bow persists once per save | `alpha-bow-persist-contract` pass |
| Infection authority | Ordinary infected red; bosses/Alpha purple; cured silent; NULLFANG extra anchors restored | Eye authority contracts pass |
| Trail authority | Removed generic Enemy's independent red body-centre ribbon | Single-authority contract pass |
| NPC lighting | Removed live NPC body-centred disc/halo/rim | `npc-light-contract` pass |
| Final canon | Eye agents purified; only the Unsung destroyed | `final-arc-canon` pass |
| Wake authority | One seated UNPLUG, self-dismount and right exit retained in docs/tests | Focused contracts and build pass |
| Chapter-one order | Story script, cave guide, panel sequence, compatibility order and tests corrected | `script-route` and `panels` source contract pass |
| Boss preload | Deterministic full-family closure for Furnace, Glaciere and Hoarfrost; every key has measured bytes | `boss-roomassets-contract` pass |
| Audio tails | Reproducible post-limiter releases for GLACIERE storm tell and HOARFROST landing, OGG and AAC | `tails`: 367 one-shots pass; 9 loops excluded |
| Art deduplication | Completed skill/juice/piranha and new boss assets remain closed against duplicate generation | `art-ledger-status` pass |
| Audit integrity | Browser preflight and transitive Playwright detection restored | Audit unit suite 9/9 pass |

## Fifteen senior-role verdicts

| # | Senior responsibility | Verdict | Evidence-based conclusion |
|---:|---|---|---|
| 1 | Senior Cinematic Designer | **HOLD P1** | Fade plumbing exists, but scene captions evict unread text after three entries; Draft 3's 40-page authority has no full parity ledger; film audio/end fades are device-unverified. |
| 2 | Senior Game Designer — Player Systems | **HOLD P1** | Static tutorial/save contracts pass. Volt Pack purchase-vs-gift authority conflicts, slow-line Wake protection expires, Landing Points is globally exposed, and keyboard/pad/touch feel is unverified. |
| 3 | Senior Mission Designer — Quest Craft | **Conditional source pass / HOLD P1** | Chapter-one order and Alpha gate are corrected here. Early caves pay meaningful outcomes; later FS3/F5/SW6/SW8 remain thin and cold-load ownership is incomplete. |
| 4 | Principal Encounter Designer | **HOLD P1** | Boss state machines are substantially authored, but gameplay choices still share global `Math.random()` with presentation work. No uninterrupted fight ran. |
| 5 | Senior Boss Designer | **Conditional art pass / HOLD P1** | Glaciere and Furnace families read professionally at scale. Hoarfrost has no authored turn/pure sheet, mirrors abruptly, and can reuse infected art after purification. |
| 6 | Senior Mission Designer — Campaign | **HOLD P1** | The critical route is now documented consistently. Volt authority remains contradictory; HOARFROST has no full mission goal/pointer/return consequence; staging can seed Alpha early. |
| 7 | Senior Mission Producer | **HOLD P1** | Branch integrity, provenance, build and fail-closed accounting pass. Continuous campaign, target-size engine capture, phone, audio and haptics gates do not. |
| 8 | Senior Character Artist | **Conditional pass** | Preserve the 21 Glaciere, 16 Furnace and 14 Hoarfrost families. Hoarfrost needs bounded missing-state work, not a wholesale refire. |
| 9 | Senior Cinematic Director | **HOLD P1** | Current panel order is corrected. Forty-page Draft 3 parity, caption lifecycle, audio fades and uninterrupted presentation remain uncertified. |
| 10 | Senior VFX Artist | **Conditional source pass / HOLD P1** | Red/purple finite shared eye trails and cleanup contracts pass. Piranha lacks shared ownership and spider multi-eyes collapse toward one trail point. |
| 11 | Senior Technical Director — World Systems | **HOLD P1** | Boss manifest closure is fixed here and site size passes. Later cold rooms, destination-sampled body collision and drowned-route bypass remain risks. |
| 12 | Senior Gameplay Engineer — Combat | **Conditional source pass / HOLD P1** | Hit contract and all audio tails pass statically. RNG separation, real hit feel, controller vibration, sound hierarchy and 30/60/120 equivalence remain unproved. |
| 13 | Senior Gameplay Engineer — Mission | **Conditional source pass / HOLD** | Atomic payments, migration and Alpha order pass. Reload/progression and continuous mission traversal remain browser-blocked. |
| 14 | Senior Gameplay Engineer — NPC | **HOLD verification** | Halo violation is fixed. TALLYMAN's calm branch can potter before the tame/static branch, so the prior “forced slide” claim is not proven; ordinary purification→walk→reload still needs capture. |
| 15 | Lead UI Engineer | **HOLD P1** | Glyph asset coverage is strong. Landing Points still draws literal controls outside glyph authority; RTL is not mirrored; Ferry and canvas-only story UI bypass shared accessibility semantics. |

## Owner story and chapter-one route

The authoritative forward sentence is:

1. An electrical short wakes HZD-99 in the occupied Cradle; she escaped the corrupted Song because she was offline.
2. One seated UNPLUG interaction frees her; she dismounts herself, learns movement and exits right.
3. Ratchet's letter and battery/wire board explain his self-disconnection; repairing him establishes the protective marble.
4. The early cave teaches traversal, contains real discoveries and culminates in GRAVEHORN and raw rounded marble.
5. Ratchet forges the glowing white purification sword.
6. HZD-99 silences CHIME, then rescues TALLYMAN, then reaches NULLFANG.
7. NULLFANG's final normal hit does not kill him. A deliberate hold gathers white motes, charges the sword, extracts the dark virus and returns the living sage in gold.
8. Alpha is an optional wolf side quest only after NULLFANG is purified.

The route is now protected in source and documents, but it was not completed through ordinary input in one run.

### Meaningful-cave census

| Route | Meaningful content present | Open proof/quality gap |
|---|---|---|
| `CV1/CV1B/CV2/CV3` | Optional core pocket, survey/cache, Deaf System beacon, pod, GRAVEHORN, raw marble and forge return | Continuous Wake→cave→forge→CHIME→TALLYMAN→NULLFANG run blocked |
| `GA1T/GA1D` | Maintenance threshold, TALLYMAN fight/purification, cell/map consequence and local network calming | Friendly rise/walk/reload capture blocked; TALLYMAN/keeper naming aliases remain |
| `F4→FS1→FS2→FS3→F5` | Jumper→trapdoor→orb-weaver/huntsman escalation, pod and WIDOWLOOM payoff | `FS3` and `F5` have empty/thin cold manifests and weak room-local outcomes |
| `SW6→SW7→SW8→SW3` | Piranha pressure, current/flotsam, weir/pod and MIREJAW payoff | `SW6`/`SW8` cold ownership thin; hold-right+jump can bypass intended route |
| Static cave terrain | `cave-ground` source contract passes | Terrain classification is not traversal, reward or first-frame proof |

## Gameplay-scale art and animation review

The contact sheets use first authored frames at approximate runtime body height. They support silhouette/state-family assessment only.

| Runtime family | Direct finding | Decision |
|---|---|---|
| GLACIERE — 21 strips | Strong consistent silhouette, clear crouch/air/brace/hurt/collapse/special vocabulary, readable snowstorm and a true yaw turn | Preserve all assets; verify hoof registration, state routing and turn timing in engine |
| FURNACE CHOIR — 16 strips | Coherent dragon proportions, planted walk/vent/hymn/slam and distinct drop/land/turn/purify poses | Preserve; verify wing/ground contact, fire-breath tell and body scale in engine |
| HOARFROST — 14 moves | Strong griffin design and distinguishable attacks; no `turn` or `pure` move in `HF_MOVES`; special2/purified reuse risks pale infected eyes | Keep current set; author only missing transition/pure states after runtime proof |

## Animation, combat and VFX matrix

| System | Source status | Release status |
|---|---|---|
| Infection eyes | Ordinary red; bosses/Alpha purple; finite 1.5 s world-space trail; cure stops emission | Static authority passes; live roster blocked |
| Generic torso trail | Removed | Single-authority contract passes |
| Piranha/spider eyes | Partial custom coverage; not full shared multi-eye authority | **Open P1** |
| Shared hit feel | Armor/damage, white flash, material debris, hit-stop, shake and attacker/defender give exist | VM contract passes; live intensity/device output blocked |
| Boss preload | C3/D3/D7 own every authored strip with measured byte cost | Contract passes; cold browser proof blocked |
| Boss AI randomness | Encounter decisions consume global presentation-sensitive randomness | **Open P1 determinism** |
| Purification | Shared hold, motes, sword charge/slash, extraction and gold return exist | Boss-specific coverage and audio/black fades unverified |
| Audio tails | 367 one-shots end ≥35 dB below peak; 9 intentional loops excluded | Pass |

## Manhwa and cinematic parity

| Requirement | Finding | Status |
|---|---|---|
| Current written authority | `docs/story-draft3/CHAPTER-ONE.md` defines 40 pages plus cover | Authority present |
| Runtime event map | 14 sequences; CHIME now precedes TALLYMAN | Corrected static order |
| Per-page parity certificate | No 40-row hash→event→room/save→runtime→test→capture→approval ledger | **Missing P1** |
| Retired p14 meeting derivative | Deleted; non-contact corridor meeting retained | Static pass |
| Caption reading | Progressive reveal exists, but `sceneCaps` shifts unread entries after three | **Open P1** |
| Film/music ending | Fade code exists; natural end/skip/error and authored audio not physically listened | **Open P1** |

## Findings register

| ID | Sev. | Status | Player consequence / smallest safe acceptance |
|---|---:|---|---|
| `BROWSER-RUNTIME-1205` | P1 blocker | Open | Install working pinned Chromium; rerun full audit, `campaign-ch1`, target-size captures and device checks |
| `DEC4-SAFEGUARDS-1205` | P1 | Fixed here | Semantically integrate current contracts; do not cherry-pick over newer code blindly |
| `CH1-ORDER-1205` | P1 | Fixed here | Keep forge→CHIME→TALLYMAN→NULLFANG in docs, panels and contract |
| `BOSS-PREFETCH-CLOSURE-1205` | P1 | Fixed here | Preserve deterministic C3/D3/D7 full-family keys and nonzero bytes |
| `GLC-HF-AUDIO-TAIL-1205` | P1 audio | Fixed here | Preserve reproducible post-limiter fades in OGG/AAC; `tails` stays green |
| `ENCOUNTER-RNG-DOMAIN-1205` | P1 | Open | Separate seeded gameplay RNG from visual/audio RNG; identical 30/60/120 traces |
| `VOLT-AUTHORITY-1205` | P1 | Open | Decide purchase or gift once across canon, runtime, objectives, migration and tests |
| `DRAFT3-PARITY-1205` | P1 | Open | Complete 40-row parity certificate; do not substitute older 29/32-page sets |
| `SCENE-CAPTION-FIFO-1205` | P1 | Open | Serialize unread captions; fourth entry must never evict story text |
| `FILM-AUDIO-LIFECYCLE-1205` | P1 | Open | Crossfade picture and audio on natural end, skip and error; physical listen required |
| `LANDING-POINTS-PROD-1205` | P1 | Open | Gate QA entry out of production and route every control label through glyph authority |
| `HOARFROST-STORY-1205` | P1 | Open | Add earned goal, pointer, return consequence and post-purification state without refiring good art |
| `HOARFROST-TURN-PURE-1205` | P1 art | Open | True turn and pure-state transition only; no mirror snap or infected eye reuse |
| `PIRANHA-EYE-1205` | P1 | Open | Shared stable owner/per-cell anchors, finite cleanup and reduced-motion behavior |
| `SPIDER-MULTI-EYE-1205` | P1 | Open | Stable per-eye tags/max; ordinary red, WIDOWLOOM purple, no cross-eye joining |
| `LATE-CAVE-MEANING-1205` | P1 | Open | Give FS3/F5/SW6/SW8 explicit discovery/reward/mission consequence and cold-first-frame ownership |
| `WORLD-COLLISION-SWEEP-1205` | P1 | Open | Swept AABB/bounded substeps while preserving one-way platforms, steps and terrain snap |
| `DROWNED-BYPASS-1205` | P1 | Open | Preserve authored bank/float route while blocking hold-right+jump swim-through |
| `TALLYMAN-LOCOMOTION-1205` | P2 verify | Open | Ordinary purification→rise→walk→reload capture; do not claim forced sliding without reproduction |
| `CANVAS-A11Y-1205` | P1 | Open | Semantic DOM/focus/live regions for story, objectives and choices; keyboard/touch/RTL validation |

## Commands and outcomes

```text
npm ci
python3 -m unittest tools.studio.test_audit
node tests/run.cjs art-ledger-status final-arc-canon npc-light-contract boss-roomassets-contract infection-eye-authority-contract infection-trail-single-authority-contract quest-payment-contract wolf-mount-contract pack-migration-contract alpha-bow-persist-contract alpha-order-contract script-route tails vfx-primitives
npm run app:pack
CHROMIUM_PATH=/usr/bin/chromium python3 tools/studio/audit.py --profile full --output docs/studio/runs/2026-12-05/automated
```

- Locked dependency install: pass.
- Audit unit tests: 9/9 pass.
- Focused review harnesses: 14/14 pass.
- Full build/package: pass; 2,017 packaged assets, 311.4 MB.
- Published site: pass; 2,005 files, 340.1 MB.
- Full audit: 362 records; 51 pass; 311 blocked; zero executed failures.
- `campaign-ch1`: blocked, so uninterrupted chapter-one evidence does not exist.
- No production merge and no deployment occurred.

## Integration boundary

Integrate this branch semantically onto the then-current active branch. Preserve newer valid Furnace, Glaciere, Hoarfrost, glyph, Landing Points and site-size work, and preserve all provenance/source masters. Do not regenerate completed assets. Rebuild generated HTML after integration. A working browser, uninterrupted ordinary-input campaign, target-size engine captures, physical audio listening and device haptics are mandatory before any release claim.
