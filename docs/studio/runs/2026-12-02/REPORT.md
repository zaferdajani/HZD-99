# CLAWBYTE senior studio review — 2026-12-02

## Executive decision

**HOLD — P1. Do not merge or deploy this branch as a release.**

The latest `main` contains substantial, provenance-complete art intake and real runtime presentation work: nine skill-effect strips, 28 material/ground-impact strips, new water sequences, kingdom ground bodies/fringes and rebuilt skill reels are wired. The 418 new archived source pictures are not 418 integrated animations. Character move sheets still require selection, cutting, anchors, runtime state ownership and target-size approval.

The review branch restores the bounded safeguards that remained isolated on the December 1 branch, corrects a new final-arc canon conflict, prevents already-landed art from being regenerated, and keeps the Unsung finale honestly labelled as a concept rather than shipped gameplay. It does not regenerate art, merge to production or deploy.

Release certification remains blocked by the host browser. The full audit recorded every browser-backed harness as **blocked**, not failed or passed. Therefore there is no fresh uninterrupted real-input chapter-one playthrough, gameplay-size motion approval, phone-touch run, listening test or hardware-haptic result.

## Review identity

| Item | Value |
|---|---|
| Repository | `zaferdajani/HZD-99` |
| Review branch | `codex/studio-review-2026-12-02` |
| Latest main reviewed | `a058afec28580858046892b864ae602946198098` |
| Main tree | `a41181201a986a1679591f38cc389886b8d5e0f1` |
| Active integration refs | `origin/main`, `origin/odyssey`, `origin/claude/clawbyte-repo-migration-byhyl8` all point to `a058afe` |
| Previous review | `origin/codex/studio-review-2026-12-01` at `b465d3e`, based on `e732e1a` |
| Delta since previous base | 6 commits, 514 changed paths; 418 new `assets/source/` files |
| Review branch URL | https://github.com/zaferdajani/HZD-99/tree/codex/studio-review-2026-12-02 |
| Remote delivery commit | https://github.com/zaferdajani/HZD-99/commit/debe80b0bb6c9b476d0f637e0fa1dae3b658fe93 |
| Clean source commit audited | `32488b2a050c40d33c16b05ff64e444f4f36041e` |
| Clean source tree audited | `5a7a6273b358da977fd2281b5f35de8eca002428` |
| Served build ID | `fd58e644cfe3` |
| Served index SHA-256 | `b4c2ae70648c2f17c5dc692215a0dbfa13793f9523d1902624de7a42f31b8b64` |
| Served Odyssey SHA-256 | `2d1a86f533e5ac864ef71a4cb2dec6cf359cec05c712d31a11ca264a6fdda4a9` |

The audit began with an empty `git status`. Start and end served-identity checks matched the pinned checkout.
Direct Git authentication was unavailable, so the branch was published through the repository API. The four large
generated HTML pages were built and audited at the hashes above, but the remote review tree deliberately leaves their
`main` versions in place; Claude must rebuild them after semantic integration. Source, tests, evidence, report and
prompt are present on the remote review branch.

## Evidence boundary

| Evidence class | Result | Claim allowed |
|---|---:|---|
| Registered harnesses | **327** | Inventory only |
| Source/VM harnesses | **41 passed** | Static contracts and non-browser behavior only |
| Browser-backed harnesses | **286 blocked** | No gameplay pass or gameplay failure claim |
| Audit infrastructure | Build, pack, start identity and end identity passed | The requested checkout built and served stable bytes |
| Full audit summary | **331 records: 45 pass, 286 blocked, 0 executed failures** | Honest terminal accounting, not a release pass |
| Uninterrupted ordinary-input playthrough | **Blocked** (`campaign-ch1`) | No end-to-end chapter-one claim |
| Fresh in-engine gameplay-size review | **Blocked** | No professional motion/scale/feet/anchor certification |
| Direct asset inspection | Representative skill, juice, ground and source-sheet frames | Art-source observations only; not engine composition |
| Physical audio, touch and haptics | Not run | No speaker, controller, phone or vibration claim |

Browser blocker recorded by the audit:

`Chromium executable is broken (exit 127): /usr/bin/chromium: 153: exec: /usr/lib/chromium/chromium: not found`

## Change since the previous report

| Topic | Verified delta |
|---|---|
| Active refs | Main, Odyssey and the integration branch remain aligned |
| Art intake | 418 new source files have Higgsfield/page/blob provenance in `docs/logbook/takes.json` |
| Runtime art | Nine skill, 28 juice, water and kingdom-ground derivatives are credited and wired |
| Character animation | 374 total `sheet_*.webp` candidates now exist; the new character sheets are explicitly approval sources, not runtime states |
| Skill cards | Ten skill reels were rebuilt from current gameplay/effects |
| Final arc | Unsung/Stave/HUSH design and 41 generation blocks exist; no Unsung runtime encounter or ending reel exists |
| Eye trails | Shared finite system remains strong in source; piranha, spiders and a legacy body-centre trail remain outside authority |
| December 1 safeguards | They were absent from `main`; this branch ports and retests them |

## Bounded fixes implemented on this branch

| Area | Change | Verification |
|---|---|---|
| Quest settlement | Completion, consumption and unique rewards settle in one persisted transaction; broken completed forge/harness saves recover idempotently | `quest-payment-contract` pass |
| Alpha order | Optional Alpha offer requires NULLFANG purification | `alpha-order-contract` pass |
| Pack migration | Legacy Pack/mount saves retain earned capability once, even on current story versions | `pack-migration-contract` pass |
| Wolf mount | Rider states preload; remounting the same summon cannot refill stamina | `wolf-mount-contract` pass |
| Alpha ceremony | The covenant bow persists once per save | `alpha-bow-persist-contract` pass |
| Infection authority | Ordinary infected bodies are red; guardians including Alpha are purple until freed; cured bodies stop; NULLFANG rear anchors are supplied separately | `infection-eye-authority-contract` pass |
| NULLFANG determinism | Cover rustle/leaf cosmetics use the encounter's private random domain | Syntax/build and focused contracts pass |
| Meeting continuity | Removed the obsolete non-contact p14 swipe from shipped runtime while retaining its source master | `panel-continuity`, `archive-clean` pass |
| Audit integrity | Broken/missing browser preflight, transitive Playwright detection, timeouts and nine unit cases | `python3 -m unittest tools.studio.test_audit` pass |
| Final-arc canon | Eye agents remain purified; only the Unsung is destroyed | `final-arc-canon` pass |
| Production status | Unsung finale labelled concept/generation brief until runtime evidence exists | `final-arc-canon` pass |
| Art queue | Skill/juice art marked landed; three piranha strips marked partial and preserved | `art-ledger-status` pass |

## Fifteen senior-role verdicts

| # | Senior responsibility | Verdict | Evidence-based conclusion |
|---:|---|---|---|
| 1 | Senior Cinematic Designer | **HOLD P1** | Panel source contracts pass; film audio, old exit shot and caption lifecycle remain wrong; playback blocked |
| 2 | Senior Game Designer — Player Systems | **HOLD P1** | One-control tutorial/source progression pass; Volt Pack authority and real-device proof remain open |
| 3 | Senior Mission Designer — Quest Craft | **Issues P1** | Cave→marble→forge route is meaningful; Alpha order/atomic rewards fixed here; visible Alpha story remains thin |
| 4 | Principal Encounter Designer | **HOLD P1** | NULLFANG/Alpha identities are distinct; piranha bypass and continuous encounter evidence remain open |
| 5 | Senior Boss Designer | **HOLD P1** | Boss warnings/contact/recovery are authored; new sheets remain approval candidates and target-size transitions are unverified |
| 6 | Senior Mission Designer — Campaign | **HOLD P1** | Runtime order is stronger; derived story/manhwa documents still protect obsolete routes and finale |
| 7 | Senior Mission Producer | **HOLD P1** | Branch/evidence accounting pass; browser and release gates do not |
| 8 | Senior Character Artist | **HOLD P1/P2** | New source silhouettes are promising; selection, matte cleanup, feet, scale and full state integration are incomplete |
| 9 | Senior Cinematic Director | **HOLD P1** | Final-arc concept is coherent after canon repair, but manhwa/opening/ending parity is not certified |
| 10 | Senior VFX Artist | **HOLD P1** | Shared finite trail source is good; piranha/spider/legacy trail violations remain |
| 11 | Senior Technical Director — World Systems | **HOLD P1** | Cave terrain contract passes; preloads, underwater bypass and swept collision remain open |
| 12 | Senior Gameplay Engineer — Combat | **HOLD P1** | Shared hit stack exists; cold-first-use VFX, owner coverage, piranha and frame equivalence remain unproved |
| 13 | Senior Gameplay Engineer — Mission | **Conditional source pass / HOLD** | Atomic settlement and migration fixed/tested; full route behavior is browser-blocked |
| 14 | Senior Gameplay Engineer — NPC | **Conditional source pass / HOLD** | Ratchet lifecycle passes and friendly walk is selected in source; live purification→walk→reload remains blocked |
| 15 | Lead UI Engineer | **HOLD P1** | Caption FIFO, Ferry ownership, semantic canvas access, touch and target-size Arabic remain open |

## Owner story and chapter-one route

The authoritative route remains:

1. HZD-99 wakes because shutdown kept the corrupted song out.
2. Movement, jump and interaction are taught one at a time while moving forward to Ratchet.
3. Ratchet's hidden battery/wires are restored; he explains the protective marble.
4. CV1/CV1B/CV2/CV3 establish route, survey, Deaf System, pod, GRAVEHORN and raw marble.
5. Raw marble returns to Ratchet and becomes the first purification sword.
6. The first-kingdom critical order is GRAVEHORN → CHIME → TALLYMAN → NULLFANG.
7. The final boss hit does not kill NULLFANG; a deliberate hold completes purification and returns a friendly golden sage.
8. Alpha is optional and is offered only after NULLFANG is purified.

Source contracts support this order. It was not proven in one uninterrupted ordinary-input run on this date.

### Meaningful-cave census

| Route | Meaningful content present | Open proof/quality gap |
|---|---|---|
| `CV1/CV1B/CV2/CV3` | Optional core pocket, survey/cache, Deaf System beacon, pod, GRAVEHORN, raw-marble repository and return-to-forge loop | Continuous wake→cave→forge→purify run blocked |
| `GA1D` | TALLYMAN purification, map fragment/revelation and local network calming | Full route and friendly reload capture blocked |
| `F4→FS1→FS2→FS3→F5` | Spider escalation, webs, pod/reward, WIDOWLOOM/VENOMSPIRE payoff | FS3/F5 cold-load ownership and gameplay-size proof open |
| `SW2→SW6→SW7→SW8→SW3` | Canal pressure, ferry/flotsam, piranha, MIREJAW and weir payoff | Piranha completeness, room preload and no-cross canon open |
| Static cave contract | `cave-ground` passes 25 caves and 1,004 floor columns | Terrain classification only; not a live-world certificate |

## Gameplay-size art and animation review

Fresh in-engine frames were blocked. Representative direct assets were inspected at reduced presentation size and are labelled **asset inspection**, not gameplay observation.

| Asset/system | Evidence | Status |
|---|---|---|
| Skill/juice runtime strips | `assets/fx/skill/*`, `assets/fx/juice/*`, manifests and consumers | Wired; representative frames read clearly; cold-first-use and in-engine scale unverified |
| Kingdom ground | Six 1024×1024 ground bodies plus fringes wired by `kingdom-ground.js` | Rich material detail; seam/repeated-landmark behavior requires an engine pan |
| New character sheets | 374 `sheet_*.webp` candidates; 97 added in this delta | Approval archive only; do not wire blindly |
| SLAGFATHER walk example | Direct source inspection | Distinct weight shift, but colored matte/fringe debris needs cleanup before cutting |
| MOTHER-V walk example | Direct source inspection | Eight near-identical orb poses do not yet establish a convincing walk; top-edge artifacts present |
| NULLFANG/Alpha | Current runtime states plus newer source candidates | Existing fight remains; new candidates are not runtime motion |

## Animation, combat and VFX matrix

| System | Source status | Release status |
|---|---|---|
| Ordinary infected eyes | Red, finite shared trail | Authority contract passes; live anchors/motion blocked |
| Guardians/bosses | Purple, including Alpha until freed | Authority contract passes; live capture blocked |
| Purified/friendly body | Emission stops and existing particles age/clear | Source contract passes |
| Trail lifetime/budget | Finite, quality-capped, reduced-motion aware | Browser budget/cleanup checks blocked |
| Piranha eyes | No shared owner/anchors; baked purple remains | **Open P1** |
| Spider eyes | Multiple visible violet lenses but one reported anchor in several paths | **Open P1** |
| Legacy body smear | Independent body-centre red trail remains in `entities.js` | **Open P1** |
| Shared hit feel | Flash, two-source sound intent, debris, give, hit-stop, shake, rumble and log | Static contract passes; device/output proof blocked |
| Piranha hit feel | Private damage path bypasses shared material/recoil/rumble/log stack | **Open P1** |
| First-use VFX | Async loads can outlive a 0.36–0.60 s effect instance | **New P1** |
| Frame equivalence | No executed 30/60/120/coarse-step scenario | **Open P1 verification** |

## Manhwa and cinematic parity

| Requirement | Finding | Status |
|---|---|---|
| NULLFANG first meeting | Obsolete swipe removed from the non-contact sequence | Fixed and statically tested |
| Chapter-one exit | Still depicts the retired hatch instead of A4→A14→B1 | **P1** |
| Revised inventory | 29 manifest slides versus 32 revised pages; 08, 16 and 20 omitted | **P1 mismatch** |
| Per-page certification | No complete hash→event→runtime condition→test→capture→approval ledger | Missing |
| Venomspire opening | Canon requires the scorpion sage but runtime still has the old eight-shot opening | **P1 parity gap** |
| Final arc | Unsung/Stave/HUSH treatment and prompts only | Correctly labelled concept here |
| Film ending | Picture dissolve exists; video is forced muted and audio cannot naturally crossfade | **P1** |

## Findings register

| ID | Sev. | Status | Player consequence / reproduction | Smallest safe fix and acceptance |
|---|---:|---|---|---|
| `BROWSER-RUNTIME-1201` | P1 blocker | Open | No live gameplay, target-size art, audio, mobile or campaign evidence | Install working pinned Chromium; full audit has no environment blocks; continuous campaign completes |
| `DEC1-SAFEGUARDS-1202` | P1 | Fixed here | Main lacked six save/order/eye/mount safeguards | Integrate semantically; all six contracts pass on latest main |
| `FINAL-ARC-CANON-CONFLICT-1202` | P1 | Fixed here | New finale said agents died despite explicit purification ruling | Agents purified everywhere; Unsung alone destroyed; contract passes |
| `ART-LEDGER-DRIFT-1201` | P2 | Fixed for landed Dec. 1 families | Queue could regenerate skill, juice and piranha art already on disk | Queue labels landed/partial; `art-ledger-status` passes |
| `VFX-COLD-FIRST-USE-1202` | P1 | Open | First skill/hit/death effect may expire before cold image decode | Preload owned/room-relevant families or hold bounded effect clock until ready; delayed-media first-use test |
| `VFX-OWNER-COVERAGE-1202` | P1 | Open | Inventory checks do not prove real action owner/hotspot/scale for 37 families | Drive each real owner and capture contact/ground hotspot, cold cache and reduced motion |
| `PIRANHA-EYE-TRAIL-30` | P1 | Open | Small enemy stays boss-purple and has no finite eye smoke | Stable owner, per-cell anchors, red runtime overlay and cleanup/reduced-motion tests |
| `SPIDER-EYE-HUE-ANCHORS-1201` | P1 | Open | Ordinary spiders look boss-purple; most visible lenses do not trail | Ordinary red/WIDOWLOOM purple; stable per-pose multi-eye tags |
| `INF-EYE-LEGACY-BODY-TRAIL-1201` | P1 | Open | Body-centre smear breaks eye-only language and budgets | Remove after shared coverage; assert canvas/body centre never emits |
| `PIRANHA-HIT-FEEL-30` | P1 | Open | Piranha lacks shared recoil, haptics, material and telemetry | Route confirmed contact through one shared adapter; one impact event, no duplicate reward |
| `PIRANHA-MOVESET-1201` | P1 | Open | Swim/leap/bite omit tell, hurt, death and recovery | Preserve three strips; approve/cut only missing states and register them |
| `MOVE-SHEET-INTAKE-1201` | P2 blocker | Open | 374 source sheets may be mistaken for integrated motion | Approval manifest: verdict, hash, cutter, runtime key/state, pivots/feet/eyes/hitbox/scale and target-size capture |
| `SPIDER-CAVE-ROOMASSET-30` | P1 | Open | Cold direct loads can show fallback/pop-in in FS3/F5/SW6/SW8 | Exact first-frame/state preloads; cold-cache direct-load acceptance |
| `DROWNED-NO-CROSS-1201` | P1 | Open | Controlled water movement can bypass intended flotsam route | Constrain to entry-side recovery while keeping float/bites/jump-out/rescue |
| `WORLD-FALL-01` | P1 | Open | High-speed bodies can tunnel through one-tile collision | Sweep crossed rows/columns; deterministic max-step tests |
| `WORLD-TEXTURE-REPEAT-1202` | P2 verify | Open | Large repeated ground landmarks may reveal tiling | Gameplay-size two-room pan; seam-blend derived landed master only if observed |
| `FRAME-INVARIANCE-22` | P1 verify | Open | Damage, phases or purification may vary by frame rate | Equivalent scenarios at 30/60/120/coarse steps |
| `VOLT-AUTHORITY-1201` | P1 | Open | Fresh and migrated players receive conflicting buy/gift instructions | Adopt latest gift ruling across canon, runtime, migration and tests |
| `STORY-AUTHORITY-DRIFT-26` | P1 | Open | Writers/artists can restore obsolete boss order/finale | One canonical event graph regenerates script/manhwa/parity docs |
| `K1-EXIT-PANEL-CONTINUITY-26` | P1 | Open | Cinematic shows a hatch the player never used | Remove/replace only with approved A4→A14→B1 threshold art; fresh run contains no hatch |
| `CINEMATIC-AUDIO-MUTED-30` | P1 | Open | Film music/effects are silent and cannot fade naturally | Respect mute state after gesture; duck/crossfade score on end/skip/error; device listening |
| `SCENE-CAPTION-FIFO-26` | P1 | Open | Fourth caption discards unread oldest text | Serialize/read-complete lifecycle; four-caption reload test |
| `FERRY-OVERLAY-OWNERSHIP-26` | P1 | Open | Ferry bypasses type-on/debounce/semantic UI | Route through central overlay; reveal then separate confirm on keyboard/gamepad/touch |
| `CANVAS-OVERLAY-A11Y-26` | P1 | Open | Assistive technology cannot read central dialogue/objectives | Synchronized semantic DOM, focus and live-region contract |
| `MANHWA-PARITY-CERT-29` | P1 | Open | Artwork presence can be mistaken for approved gameplay parity | Complete 32-row page ledger and registered parity contract |
| `OPENING-VENOMSPIRE-1202` | P1 | Open | Ending cannot mirror a scorpion-sage fall absent from opening | Approved fall shot in still/video manifests and mirrored ending ledger |
| `ALPHA-STORY-1201` | P2 | Open | Lite override removes wolf's former role, corruption, destination and reward motivation | Two or three concise staged beats retaining why/where/reward |

## Implemented, tested, observed, integrated and deployed

| State | This run |
|---|---|
| Implemented | Bounded source fixes and audit/report tooling listed above |
| Tested | 41 source/VM contracts plus build/pack/identity; 286 browser harnesses blocked |
| Directly inspected | Representative skill, juice, ground and character source assets |
| In-engine visually inspected | No — browser blocked |
| Integrated to production | No |
| Deployed | No |

## Commands and outcomes

```text
npm ci
python3 -m unittest tools.studio.test_audit
node --check <touched JavaScript files>
node tests/run.cjs alpha-bow-persist-contract alpha-order-contract infection-eye-authority-contract pack-migration-contract quest-payment-contract wolf-mount-contract panel-continuity combat-impact-contract
node tests/run.cjs art-ledger-status final-arc-canon
node build.cjs
npm run app:pack
CHROMIUM_PATH=/usr/bin/chromium python3 tools/studio/audit.py --profile full --output docs/studio/runs/2026-12-02/automated
```

- Audit unit tests: 9/9 pass.
- Focused source contracts: pass.
- Four generated pages build; packaged `www/` contains 1,709 assets plus two pages.
- Full audit: 327 requested harnesses; 41 pass; 286 blocked; no executed harness fails.
- `campaign-ch1` is blocked, so uninterrupted chapter-one certification does not exist.

## Integration boundary

Integrate this review branch semantically onto the then-current main. Preserve newer work and every one of the 418 archived source files. Do not interpret generation provenance, approval, cutting, runtime registration, target-size capture and player verification as the same state. Rebuild generated pages; do not hand-merge them. A working browser and the ordinary-input campaign are required before any release claim.
