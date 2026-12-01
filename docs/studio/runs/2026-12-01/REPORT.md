# CLAWBYTE senior studio review — 2026-12-01

## Executive decision

**HOLD — P1. Do not merge or deploy this branch as a release.**

The latest main contains substantial real progress: authored spider parts and three piranha strips are wired, the cave and canal routes have meaningful mechanics, global hit feedback is stronger, NULLFANG's encounter logic is richer, and the first-kingdom route is source-complete enough to audit. It is still not certifiable. The only uninterrupted ordinary-input chapter-one playthrough and all staged browser/gameplay-size checks were blocked by a broken Chromium installation. Several source-level contradictions also remain: film audio is force-muted, the exit manga shot uses the retired hatch route, derived story documents protect an old boss order, piranha/spider infection visuals violate red-versus-purple authority, and the newest move sheets are approval sources rather than runtime animation.

This branch implements only bounded, testable safeguards. It does not regenerate completed art, merge to main, open a production PR, or deploy.

## Review identity

| Item | Value |
|---|---|
| Repository | `zaferdajani/HZD-99` |
| Review branch | `codex/studio-review-2026-12-01` |
| Latest main reviewed | `e732e1a894350445299870a488789a7d0f03d5aa` |
| Main tree | `a3ab42e368231c95b30cb3f3dc39846fb50116e6` |
| Active integration refs | `origin/main`, `origin/odyssey`, and `origin/claude/clawbyte-repo-migration-byhyl8` all point to `e732e1a` |
| Previous review | `origin/codex/studio-review-2026-11-30` at `0009e9d`, based on `22a2867` |
| Delta since prior base | 31 commits, 895 changed files, including 779 asset paths |
| Clean source commit audited | `334e1fc68f2c302a27383e59875e2229743f5d99` |
| Clean source tree audited | `ef60d4d55396f29964cad55c1db6bfa3c17d0bbc` |
| Served build ID | `93fa9e05283b` |
| Served index SHA-256 | `aa164ceb36f578b4f3eed8de8e833ab7d773ed8b8ad3a0f2ec3493eefecff9f1` |
| Served Odyssey SHA-256 | `a19797ffc7629450d7e0034171df10b3c3fcc01b50a35f769e3bd7bdc861732a` |

The audit started from a clean commit. The generated report, logs, and rebuilt pages are committed afterward; they do not change the runtime source audited.

## Evidence boundary

| Evidence class | Result | Claim allowed |
|---|---:|---|
| Registered harnesses | **325 total** | Inventory only |
| Source/non-browser harnesses | **39 passed** | Static contracts and VM/source behavior only |
| Browser-backed staged harnesses | **286 blocked** | No gameplay pass or failure claim |
| Audit infrastructure records | Build, pack, start identity and end identity all passed | The requested checkout built and the served bytes stayed stable |
| Full audit summary | **329 records: 43 pass, 286 blocked, 0 fail** | Honest terminal accounting, not release certification |
| Uninterrupted ordinary-input playthrough | **Blocked** (`campaign-ch1`) | No end-to-end chapter-one claim |
| Fresh gameplay-size browser inspection | **Blocked** | No current in-engine motion/art certification |
| Physical audio, touch and haptics | **Not run** | No speaker, controller, phone or vibration claim |

Blocker recorded in every browser log:

`/usr/bin/chromium: 153: exec: /usr/lib/chromium/chromium: not found`

The repaired audit collector now labels those checks **blocked** before launch instead of misreporting them as gameplay failures.

## Bounded fixes implemented on this branch

| Area | Change | Verification |
|---|---|---|
| Quest settlement | Reward consumption, completion and unique rewards persist atomically; broken legacy forge/harness saves repair idempotently | `quest-payment-contract` pass |
| Alpha sequencing | Alpha remains an optional post-NULLFANG quest and cannot be offered after forge alone | `alpha-order-contract` pass |
| Pack migration | Legacy saves retain the earned Pack capability exactly once, even when story version is already current | `pack-migration-contract` pass |
| Wolf mount | Rider assets prefetch; voluntary remount cannot reset stamina on the same summon | `wolf-mount-contract` pass |
| Alpha ceremony | Covenant/bow presentation persists once per save | `alpha-bow-persist-contract` pass |
| Infection authority | Ordinary infected bodies are red; infected guardians including Alpha are purple until freed; cured bodies stop emitting; NULLFANG rear anchors are supplied without rewriting generated art metadata | `infection-eye-authority-contract` pass |
| NULLFANG determinism | Cover rustle and leaf cosmetics use a private RNG domain | Syntax/build and focused contracts pass |
| First meeting continuity | Removed the obsolete p14 swipe from the non-contact entry→roar→stalk→retreat sequence; retained the fired source outside shipped runtime art | `panel-continuity` and `archive-clean` pass |
| Audit integrity | Broken/missing browser preflight, transitive Playwright detection, and nine unit cases | `python3 -m unittest tools.studio.test_audit` pass |
| Test classification | Three image tests corrected from source-only to browser-backed | Full audit reports them blocked, not passed |

### Important correction to the prior report

The November 30 report said clean Alpha and Eye instruments should be excluded from infection effects. That was not consistent with the repository's infection authority. The current contract follows `docs/INFECTION_EYES_CHECKPOINT.md`: Alpha is an infected guardian and therefore has purple eyes/trails until `alphaFreed()`; ordinary infected creatures are red; purified bodies emit nothing. The prior exclusion was deliberately **not** carried forward.

The previous report also overstated the drowned rule. Head-out floating, slowing, bites and automatic rescue are allowed. Diving or crossing a span by swimming is forbidden. The open defect is controlled underwater crossing, not the existence of every floating/swim state.

## Change since the previous report

| Topic | Current verified delta |
|---|---|
| Active branches | Main and both integration refs are aligned; the old divergence finding is closed |
| Weapon canon | Previous executed failure is closed: 29 keys are registered and the contract passes; 25 queued strips and three air variants remain backlog |
| Spider characters | Generated parts, rigs and runtime paint paths now exist; WIDOWLOOM reads more clearly as a spider in source art |
| Piranhas | Authored swim/leap/bite strips are wired; wider moveset, hit-system and red-eye integration are still open |
| Water/ground/combat | Main added water/ground presentation and stronger shared hit feedback |
| Move-sheet intake | 277 `sheet_*.webp` files exist under `assets/source/logbook`; they are source candidates, not runtime integration proof |
| Review safeguards | The six November safeguards were still absent from main and were reapplied semantically against current code |
| Story meeting | Main improved NULLFANG's first entrance, but still referenced an old swipe panel; this branch removes that contradiction |
| Cave meaning | Chapter-one cave, spider route and canal route all have identifiable mechanics/payoffs; cold-load and uninterrupted traversal proof remain blocked |

## Fifteen senior-role verdicts

| # | Senior responsibility | Verdict | Evidence-based conclusion |
|---:|---|---|---|
| 1 | Senior Cinematic Designer | **HOLD P1** | NULLFANG meeting continuity is fixed here; exit panel and film audio remain wrong |
| 2 | Senior Game Designer — Player Systems | **HOLD P1** | Tutorial source contracts pass, but Pack authority, accessibility and real-input proof remain open |
| 3 | Senior Mission Designer — Quest Craft | **Issues P1** | Main cave chain is meaningful; Alpha order/atomic rewards are fixed here; Alpha's visible backstory is still too thin |
| 4 | Principal Encounter Designer | **HOLD P1** | Distinct boss/species logic exists, but piranha bypasses shared combat and no live encounter capture ran |
| 5 | Senior Boss Designer | **HOLD P1** | NULLFANG/Alpha source identity is stronger; film audio, move-sheet integration and frame invariance are unproved |
| 6 | Senior Mission Designer — Campaign | **HOLD P1** | Runtime order is correct; derived script/manhwa/campaign documentation still protects the old route |
| 7 | Senior Mission Producer | **HOLD P1** | Branch safety and evidence accounting pass; release gates are blocked |
| 8 | Senior Character Artist | **Issues P1** | Spider/piranha art advanced; baked hues, anchors, pose coverage and approval/runtime mapping remain incomplete |
| 9 | Senior Cinematic Director | **HOLD P1** | 29 draft slides do not certify the 32-page inventory; exit and opening coverage remain incomplete |
| 10 | Senior VFX Artist | **HOLD P1** | Shared finite trail source is strong; piranha, spider eyes and a legacy body-center smear violate authority |
| 11 | Senior Technical Director — World Systems | **HOLD P1** | Routes are meaningful; cold-room preloads, swept collision and drowned no-cross proof remain open |
| 12 | Senior Gameplay Engineer — Combat | **HOLD P1** | Shared hit contract passes; piranha, frame-step equivalence, audiovisual output and devices are unverified |
| 13 | Senior Gameplay Engineer — Mission | **Conditional pass / HOLD** | Atomic settlement and save migration are fixed and tested; full route behavior is browser-blocked |
| 14 | Senior Gameplay Engineer — NPC | **Conditional source pass / HOLD** | Servo has purpose and freed Sage selects an awake walk; no live purification→leave→reload capture |
| 15 | Lead UI Engineer | **HOLD P1** | Caption FIFO, Ferry ownership, semantic canvas access, RTL and target-size text remain open |

## Owner story and chapter-one route

The current authoritative route is:

1. HZD-99 wakes because shutdown kept the corrupted song out.
2. The player moves forward, discovers Ratchet, reads the repair clue and restores his battery/wires/relay.
3. Ratchet explains the protective marble and assigns the raw-marble quest.
4. The player continues through meaningful cave spaces: `CV1` route/pocket, `CV1B` survey/cache, `CV2` Deaf System beacon and pre-fight pod, then `CV3` GRAVEHORN and the raw-marble pillar.
5. The player returns to Ratchet and forges the purification blade.
6. The blade unlocks the agent/Sage route; GRAVEHORN → CHIME → TALLYMAN → NULLFANG remains the current first-kingdom order.
7. The lion is not killed. The final hit enters a hold-to-purify sequence, white energy gathers, the blade strikes, the virus is extracted, and the friendly golden Sage returns.
8. Alpha is optional and is offered only after NULLFANG is free.

Static progression, repair and opening contracts support this order. It has **not** been proven in one uninterrupted ordinary-input run on this date.

### Authority conflicts still requiring correction

- **Volt Pack:** `STORY_CANON.md` and `STORY_SCRIPT.md` still demand a 12-scrap purchase. Runtime and the tutorial implement the later quoted 2026-11-20 owner correction: Ratchet gives the Pack as thanks when restored. The latest owner correction should become the single authority, with stale purchase code/docs/tests removed or migrated.
- **Boss order:** runtime follows GRAVEHORN → CHIME → TALLYMAN → NULLFANG, but `STORY_SCRIPT.md`, `MANHUA.md`, `COMIC_PARITY_AUDIT.md`, comments and campaign headers still describe Sage before CHIME.
- **Drowned movement:** floating/rescue is allowed; controlled underwater crossing is not. Source math still appears capable of crossing SW6 before rescue.

## Meaningful-cave census

| Route | Meaningful content present | Open proof/quality gap |
|---|---|---|
| `CV1/CV1B/CV2/CV3` | Optional core pocket, survey/cache, Deaf System beacon, pod, GRAVEHORN, raw-marble repository and return-to-forge loop | Continuous wake→cave→forge→purify run blocked |
| `F4→FS1→FS2→FS3→F5` | Spider species escalation, webs, pod/reward and WIDOWLOOM/VENOMSPIRE payoff | FS3/F5 cold-load keys and gameplay-size proof missing |
| `SW2→SW6→SW7→SW8→SW3` | Canal pressure, ferry/flotsam, piranha, MIREJAW and weir payoff | Piranha states/preloads, UI ownership and no-cross canon open |
| Static cave census | `cave-ground` passes 25 caves and 1,004 floor columns | Browser kingdom/world census is blocked; it is not a full live-world certificate |

## Gameplay-size art and animation review

Fresh in-engine target-size capture was impossible because every browser-backed visual check was blocked. Source and already-integrated sheets were inspected directly, and are classified accordingly:

| Asset/system | Evidence inspected | Status |
|---|---|---|
| NULLFANG source run | `assets/source/logbook/nullfang/sheet_run_0.webp`, 2048×1158, SHA-256 `c68a08b2…f294c9b` | Approval source only; not current runtime motion |
| Alpha source attack | `assets/source/logbook/alpha/sheet_atk1_0.webp`, 2048×1158, `5e801f3d…90f32b` | Approval source only; visible matte/debris needs cleanup before cutting |
| Piranha bite | `assets/characters/swamp/water/piranha_bite.webp`, 2048×256, `4168fc87…9bc6b` | Runtime-integrated 8-frame strip; baked purple eye is wrong for a small enemy |
| WIDOWLOOM source walk | `assets/source/logbook/widowloom/sheet_walk_0.webp`, 2048×1158, `8f335b96…6632f0` | Approval source only; current runtime uses generated parts/rig |
| New move library | 277 `sheet_*.webp` files under `assets/source/logbook` | Preserve; approve/cut/register deliberately, never call integrated by presence |

The latest source sheets show stronger silhouettes than old stand-ins, but several frames repeat pose structure, contain colored matte fragments, or bake eye colors inconsistent with runtime infection authority. They should not be wired blindly.

## Animation, combat and eye-trail matrix

| System | Source status | Release status |
|---|---|---|
| Ordinary infected eyes | Red finite trail | Static authority contract passes; live motion blocked |
| Guardian/boss infected eyes | Purple finite trail, including Alpha until freed | Static authority contract passes; live motion blocked |
| Purified body | Stops emitting; trail state cleared | Static authority contract passes |
| Trail lifetime/quality | Shared system is finite, capped, reduced-motion aware | Browser budget/cleanup checks blocked |
| NULLFANG rear eyes | Supplemental 30-cell authored anchors merged at build | Static contract pass; live facing capture blocked |
| Piranha eyes | Authored strip has baked purple; entity does not own shared trail | **Open P1** |
| Spider eyes | Ordinary parts show multiple purple lenses but runtime reports incomplete anchors | **Open P1** |
| Legacy enemy smear | `entities.js` still draws an independent body-center red trail | **Open P1** |
| Shared hit feel | Flash, debris, clash, recoil, hit-stop, shake/rumble/log contract exists | Static contract pass; live/device proof blocked |
| Piranha hit feel | Local break effects bypass full shared material/log/trail ownership | **Open P1** |
| NULLFANG/Alpha motion | Existing runtime authored states; new sheets are not wired | Source improved; professional motion not certified |
| Purification | Hold, white gather, slash, black transition, extraction and return exist | Source coherent; film sound and full run blocked |

## Manhwa and cinematic parity

| Requirement | Finding | Status |
|---|---|---|
| First NULLFANG meeting | Obsolete swipe removed; only gunmetal stalk/face panels remain | **Fixed and statically tested** |
| Chapter-one exit | Still uses camp-hatch image/caption although route is A4→A14→B1 | **P1** |
| Page inventory | 29 unique draft slides vs 32 revised pages | **P1 mismatch** |
| Certification | No complete page→event→asset hash→trigger→capture→approval ledger | Missing |
| VENOMSPIRE opening appearance | Brief exists; approved runtime still/video does not | Blocked planned work; do not regenerate |
| Type-on text | Central reveal system exists | Ferry bypass and unread caption eviction remain |
| Film ending | Picture fade exists in source | Runtime forces cut video muted; audio ending cannot be heard |

## Open findings register

| ID | Sev. | Player consequence | Evidence | Smallest safe fix / acceptance |
|---|---:|---|---|---|
| `BROWSER-RUNTIME-1201` | P1 blocker | No live gameplay, visual, mobile or continuous-route proof | 286 blocked logs | Install working pinned Chromium; rerun full profile with no environment blocks |
| `VOLT-AUTHORITY-1201` | P1 | Tutorial and story disagree on why/how Pack is earned | canon/script vs `opening.js` | Adopt later gift correction across authority, runtime, migration and tests |
| `STORY-AUTHORITY-DRIFT-26` | P1 | Future work can restore the wrong boss order | script/manhwa/parity docs and comments | One order everywhere: GRAVEHORN→CHIME→TALLYMAN→NULLFANG |
| `CINEMATIC-AUDIO-MUTED-30` | P1 | Purification music/impact ends silently or abruptly | `game.js` forces video muted | Respect user mute, unmute after gesture, duck/crossfade score, test natural end and skip |
| `K1-EXIT-PANEL-CONTINUITY-26` | P1 | Chapter ends on an action the player did not perform | `panels.js`, event map | Replace/omit hatch shot; capture real A4→A14→B1 threshold |
| `MANHWA-PARITY-CERT-29` | P1 | Manga parity is asserted but unauditable | 29/32 inventory | Complete per-page ledger or explicit omission decision |
| `SCENE-CAPTION-FIFO-26` | P1 | Unread story text can be discarded | `overlay.js` | Never evict unread oldest text; deterministic queue/reload test |
| `FERRY-OVERLAY-OWNERSHIP-26` | P1 | Ferry dialogue skips central type-on/debounce/accessibility | `conduits-road.js` | Route through central overlay; first confirm completes reveal |
| `CANVAS-OVERLAY-A11Y-26` | P1 | Story UI is inaccessible to assistive technology | canvas overlay | Semantic mirror, focus ownership and screen-reader contract |
| `ALPHA-STORY-1201` | P2 | Optional wolf quest lacks the requested rich reason to care | rich `i18n.js` lines overridden by `text-lite.js` | Two or three concise staged illustrated beats: former role, corruption, destination, ally/cache reward |
| `PIRANHA-EYE-TRAIL-30` | P1 | Small enemy appears boss-purple and leaves no finite eye smoke | piranha draw/source art | Stable owner, per-cell anchors, runtime red repaint, finite cleanup/reduced-motion tests |
| `PIRANHA-HIT-FEEL-30` | P1 | Species does not share the game's material impact language | piranha damage path | One shared flash/audio/debris/recoil/hit-stop/shake/rumble/log event |
| `PIRANHA-MOVESET-1201` | P1 | Three states cannot support a professional full character | strips + missing moveset entry | Preserve three strips; approve/cut only missing tell/hurt/death/recovery states and register them |
| `SPIDER-EYE-HUE-ANCHORS-1201` | P1 | Ordinary spiders look boss-purple; not every visible eye trails | parts/rig inspection | Per-pose multi-eye anchors; ordinary red/WIDOWLOOM purple runtime emission |
| `INF-EYE-LEGACY-BODY-TRAIL-1201` | P1 | Second body-center smear breaks eye-only language and budgets | `entities.js` | Remove/deprecate after shared coverage; canvas-origin test |
| `SPIDER-CAVE-ROOMASSET-30` | P1 | Direct room load can show fallback/pop-in | empty FS3/F5 and canal keys | Exact state preloads; cold-cache first frame must be authored |
| `DROWNED-NO-CROSS-1201` | P1 | Player can cross underwater despite owner rule | `dcSwim` displacement math | Clamp to entry side/cancel control; retain head-out floating, bites, flotsam, jump-out and rescue |
| `WORLD-FALL-01` | P1 | High-speed bodies can tunnel through one-tile floors/walls | destination-row collision | Sweep crossed rows/columns; deterministic max-step test |
| `FRAME-INVARIANCE-22` | P1 | Combat/purification may change with frame rate | no executed equivalence test | Equivalent damage, hits, phases and holds at 30/60/120/throttled steps |
| `MOVE-SHEET-INTAKE-1201` | P2 blocker | Source candidates may be mistaken for finished runtime motion | 277 logbook sheets | Approval manifest with verdict, cutter, runtime key/state, anchors and target-size capture |
| `ART-LEDGER-DRIFT-1201` | P2 | Team may pay to regenerate already-landed spider/piranha work | `ART_QUEUE.md` vs disk/runtime | Reconcile landed/partial/open items and provenance |
| `CHAR-MENU-RTL-29` | P1 verification | Arabic menu direction/input can regress unnoticed | browser check blocked | Runtime Arabic capture and input/layout assertions |

## Commands and outcomes

```text
npm ci
python3 -m unittest tools.studio.test_audit
node tests/run.cjs alpha-bow-persist-contract alpha-order-contract infection-eye-authority-contract pack-migration-contract quest-payment-contract wolf-mount-contract panel-continuity combat-impact-contract weapon-canon story-progression repair-lifecycle story-opening
node build.cjs
node --check <every touched JavaScript file>
CHROMIUM_PATH=/usr/bin/chromium python3 tools/studio/audit.py --profile full --output docs/studio/runs/2026-12-01/automated
```

- Audit collector unit tests: 9/9 pass.
- Focused contracts: 12/12 pass.
- Four generated pages build.
- Full audit: 325 harnesses registered; 39 source harnesses pass; 286 browser harnesses blocked; no executed harness fails.
- `campaign-ch1` is blocked and therefore no uninterrupted certification exists.

## Integration boundary

Integrate the bounded commits semantically onto the then-latest main, preserving newer work. Resolve the P1 register in authority order, then provision the browser and run the full audit plus the uninterrupted campaign. Do not treat source presence, an approval sheet, a staged harness, an integrated asset, a deployed build and a player-verified result as synonyms.
