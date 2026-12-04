# CLAWBYTE senior studio review — 2026-12-04

## Executive decision

**HOLD — P1. Do not merge or deploy this branch as a release.**

`main` has advanced materially since the December 3 review. The Cradle wake is now playable in W1 with dedicated bare-handed hero motion, and GLACIERE now has a 19-strip motion set, grounded five-perch traversal, distinct attacks, dedicated VFX and recorded foley. These are real integrated improvements and must not be regenerated.

Release certification is still unavailable on this host. `/usr/bin/chromium` is only a wrapper and exits 127 because `/usr/lib/chromium/chromium` is absent. The full audit therefore classified browser-dependent work as **blocked**, including the only uninterrupted ordinary-input harness, `campaign-ch1`. No browser result was converted into a pass or a game failure.

This branch restores the previous review's unintegrated progression/save/canon/eye/mount safeguards onto the new `main`, removes two visual-authority violations, corrects the one failing GLACIERE audio tail, and preserves the new Wake/GLACIERE work. It has not been merged or deployed.

## Review identity

| Item | Value |
|---|---|
| Repository | `zaferdajani/HZD-99` |
| Review branch | `codex/studio-review-2026-12-04` |
| Latest `main` reviewed | `019724df1973614fdc946ffbb8f088fbd40c8d5a` |
| Main tree | `04a04ced178c7ac5d01ac998e1626aaf3c6bf745` |
| Active integration refs | `origin/main`, `origin/odyssey`, and `origin/claude/clawbyte-repo-migration-byhyl8` all point to `019724df` |
| Previous review | `origin/codex/studio-review-2026-12-03` at `892157e2a390ad76ed9d498e8ee84fe39156d85a` |
| Previous review integration | Not integrated; its three commits are unique to that review branch |
| Delta from December 3 base | 41 `main`-side commits; 468 changed paths, 25,529 insertions and 5,357 deletions |
| Clean source commit audited | `d1c08c2b31f570487dd4c80bb2992bd0dabd8eed` |
| Clean source tree audited | `574e6c02a59c81ff941a0f0ab93f0e6054100ff3` |
| Audit server SHA-256 | `034bfe437062551628b7b21f65edb0fcdcf6890b06eace849aa30ac3784d020f` |
| Review branch URL | https://github.com/zaferdajani/HZD-99/tree/codex/studio-review-2026-12-04 |

The final full audit began with an empty `git status`. Generated HTML was rebuilt from source and is not hand-edited.

## Evidence boundary

| Evidence class | Result | Claim allowed |
|---|---:|---|
| Full audit records | **355** | Complete fail-closed inventory |
| Source/VM/infrastructure checks | **48 passed** | Static contracts and non-browser behavior only |
| Browser-backed checks | **307 blocked** | No gameplay pass or gameplay failure claim |
| Executed failures after correction | **0** | The earlier audio-tail failure was fixed and rerun |
| Build/package | Pass; 1,908 assets, two pages, 303.9 MB | This checkout builds and packages |
| Uninterrupted ordinary-input playthrough | **Blocked** (`campaign-ch1`) | No end-to-end chapter-one certification |
| Staged gameplay harnesses | Browser-blocked | Not substituted for a real-input campaign run |
| Direct asset inspection | 4 Wake strips and 19 GLACIERE strips at reduced presentation size | Source/runtime-asset observations only |
| In-engine gameplay-size capture | Not run | No compositing, registration, timing or camera certification |
| Phone touch, listening, hardware haptics | Not run | No device certification |

Evidence is under `automated/`. The reduced-size contact sheet is `evidence/wake-glaciere-runtime-strips.jpg` (SHA-256 `ed8641121fb7020e92ac387cfe8d8eecaf42e02c3f9c1f32cd3ca3e3a27e379b`). It is deliberately labelled as direct strip inspection, not a gameplay screenshot.

## Change since the December 3 report

| Topic | Verified December 4 delta |
|---|---|
| Cradle wake | W1 now owns the Cradle, surge, bare Haya wake/unplug/get-down/first-step/hatch motion and wake audio; one seated UNPLUG input, self-dismount, right exit |
| Wake art | Four 8-cell 2560×320 runtime strips are transparent, on-model and bare-handed at reduced size; completed work, do not regenerate |
| GLACIERE | 19 runtime strips, per-cell anchors, five ice perches, committed ballistic movement, planted tells/recoveries, snowstorm/thunder VFX and recorded foley |
| Story/manhwa | Obsolete p14 meeting swipe removed; Wake authority prose reconciled; generated event map no longer carries the stale Wake table |
| Prior safeguards | December 3 branch was not integrated; safeguards were reapplied semantically and retested against current `main` |
| Visual authority | Live NPC body-centred disc/halo removed; generic enemy legacy torso-smear removed in favor of the finite eye-anchored system |
| Audio ending | `glc_storm_tell` failed at −29.2 dB relative to peak, was faded after limiting, and now passes the 359-file tail contract |
| Audit accounting | December 3: 332 records, 46 pass, 286 blocked. December 4: 355 records, 48 pass, 307 blocked, zero final failures |

## Bounded fixes implemented on this branch

| Area | Change | Verification |
|---|---|---|
| Quest settlement | Atomic persistence for rewards/items/completion and one-time recovery of broken forge/harness saves | `quest-payment-contract` pass |
| Alpha order | Optional Alpha offer requires purified NULLFANG | `alpha-order-contract` pass |
| Pack migration | Legacy Pack/mount saves retain earned capability once | `pack-migration-contract` pass |
| Wolf mount | Rider states preload; same-summon remount cannot refill stamina | `wolf-mount-contract` pass |
| Alpha ceremony | Covenant bow persists once per save | `alpha-bow-persist-contract` pass |
| Infection authority | Ordinary infected red; bosses/Alpha purple; cured silent; NULLFANG rear anchors merged | `infection-eye-authority-contract` pass |
| Trail authority | Removed generic Enemy's independent red body-centre ribbon | `infection-trail-single-authority-contract` pass |
| NPC lighting | Removed live NPC body-centred dark disc, radial halo and rim | `npc-light-contract` pass |
| NULLFANG cosmetics | Cover leaf/audio cosmetics use a private random stream | Syntax/build plus focused contracts pass |
| Meeting continuity | Deleted obsolete clean p14 derivative and retired its non-contact swipe | `panel-continuity` pass |
| Wake authority | Runtime already used one seated UNPLUG/self-dismount/right exit; docs and test prose now match | Build and focused tests pass |
| Manhwa map | Regenerated from current event sources; stale Wake sequence table removed | `panel-continuity` and map generation pass |
| Final-arc canon | Agents are purified; only the Unsung is destroyed; cast identities corrected | `final-arc-canon` pass |
| Art deduplication | Completed skill, juice and piranha art remains closed against duplicate generation | `art-ledger-status` pass |
| Audit integrity | Browser preflight, transitive Playwright detection, timeout classification and nine unit cases restored | `python3 -m unittest tools.studio.test_audit` — 9/9 pass |
| GLACIERE audio | Storm tell receives a post-limiter 250 ms release in OGG and AAC deliveries; generator reproduces it | `tails` pass across 359 files |

## Fifteen senior-role verdicts

| # | Senior responsibility | Verdict | Evidence-based conclusion |
|---:|---|---|---|
| 1 | Senior Cinematic Designer | **Conditional source pass / HOLD P1** | Playable Wake now exists and matches the latest input order. Caption lifecycle, film audio crossfade and runtime playback remain uncertified. |
| 2 | Senior Game Designer — Player Systems | **HOLD P1** | Focused tutorial/save contracts pass; Volt Pack authority, real-device feel, economy and continuous player learning remain unresolved. |
| 3 | Senior Mission Designer — Quest Craft | **Conditional source pass / HOLD P1** | Atomic rewards and Alpha order are fixed. Cave outcomes exist, but route documents drift and no continuous route was played. |
| 4 | Principal Encounter Designer | **Conditional source pass / HOLD P1** | GLACIERE now has a readable perch→tell→cast→return→punish sentence. Encounter RNG is still coupled to frame/cosmetic work and continuous proof is absent. |
| 5 | Senior Boss Designer | **Conditional art/source pass / HOLD P1** | GLACIERE and NULLFANG have strong authored state sets; NULLFANG rear anchors are restored here. Target-size grounding, timing and purification presentation are unverified. |
| 6 | Senior Mission Designer — Campaign | **HOLD P1** | W1 progress is real, but derived story artifacts still protect obsolete forge/sage/CHIME ordering and the 32-page manhwa ledger is incomplete. |
| 7 | Senior Mission Producer | **HOLD P1** | Branch, provenance and fail-closed evidence gates pass; browser, campaign and device gates do not. |
| 8 | Senior Character Artist | **Conditional pass / HOLD runtime certification** | Wake and GLACIERE are completed, provenance-backed runtime art and should not be regenerated. Playback registration/scale remain browser-blocked. |
| 9 | Senior Cinematic Director | **HOLD P1** | Wake is playable and final cast canon is corrected; revised pages 08/16/20 remain outside the 29-slide manifest and no complete parity certificate exists. |
| 10 | Senior VFX Artist | **HOLD P1** | Shared finite eye trails are sound and the duplicate torso ribbon is removed here; piranhas and multi-eye spiders still do not fully follow the shared authority. |
| 11 | Senior Technical Director — World Systems | **HOLD P1** | Cave topology passes and meaningful escalations exist. Empty cold-room manifests, drowned-water bypass and destination-only collision remain risks. |
| 12 | Senior Gameplay Engineer — Combat | **HOLD P1** | Shared hit contract and audio tails pass. Gameplay RNG, 30/60/120 equivalence, live sound, haptics and real-input boss fights remain unproved. |
| 13 | Senior Gameplay Engineer — Mission | **Conditional source pass / HOLD** | Quest settlement, migration and Alpha gate are statically verified; the ordinary-input mission route is blocked. |
| 14 | Senior Gameplay Engineer — NPC | **HOLD P1** | Halo violation is removed, but rescued TALLYMAN's normal update forces `vx=0`; the walk strip selected by `vx>12` is only reached by injected test state. |
| 15 | Lead UI Engineer | **HOLD P1** | Scene-caption FIFO can discard unread text; Ferry bypasses the common overlay lifecycle; canvas story UI lacks synchronized semantic DOM; touch/RTL are unverified. |

## Owner story and chapter-one route

The intended forward route is:

1. A short causes the occupied Cradle to surge; HZD-99 wakes because she did not hear the corrupted Song.
2. One seated UNPLUG interaction frees her; she gets down herself, learns unsteady movement and exits right.
3. Ratchet's battery/wire repair restores him and reveals the protective marble.
4. The early cave supplies raw rounded marble and establishes GRAVEHORN.
5. Ratchet forges the white purification sword.
6. First-kingdom order is **GRAVEHORN → CHIME → TALLYMAN → NULLFANG**.
7. NULLFANG's final hit exposes hold-to-purify; the white sword extracts the virus and the living golden sage returns.
8. Alpha becomes an optional side quest only after NULLFANG is purified.

Current runtime/source supports much of this route, and W1 is no longer source-art-only. It was not proven in one uninterrupted ordinary-input run. `tests/script-route.cjs` still passes while protecting an obsolete forge→sage→CHIME order, so that pass is not campaign evidence.

### Meaningful-cave census

| Route | Meaningful content present | Open proof/quality gap |
|---|---|---|
| `CV1/CV1B/CV2/CV3` | Optional core pocket, survey/cache, Deaf System beacon, pod, GRAVEHORN, raw marble, forge-return loop | Wake→cave→forge→CHIME→TALLYMAN→NULLFANG continuous run blocked |
| `GA1D` | TALLYMAN fight/purification, map fragment, local network calming | Friendly walk is unreachable under normal update; purification→walk→reload capture blocked |
| `F4→FS1→FS2→FS3→F5` | Jumper→trapdoor→orbweaver/huntsman escalation, pod, WIDOWLOOM payoff | `FS3` and `F5` room manifests are empty; cold-first-frame proof absent |
| `SW6→SW7→SW8→SW3` | Piranha pressure, current/flotsam, weir/pod, MIREJAW payoff | `SW6`/`SW8` manifests empty; swim input can bypass intended float/bank challenge |
| Static cave contract | 25 caves and 1,004 floor columns pass `cave-ground` | Terrain classification only; not traversal or reward certification |

## Gameplay-size art and animation review

Fresh engine composition was blocked. Runtime strips were inspected directly in a contact sheet with cells reduced to roughly 50 pixels high. These findings are **direct asset observations**, not gameplay observations.

| Runtime family | Direct reduced-size finding | Decision |
|---|---|---|
| Haya Wake seat/unplug/steps/hatch | Bare-handed/no sword; clear look, reach, pull, get-down, stumble, crawl/stand and exit poses; silhouette stays on-model | Preserve; do not regenerate. Verify seat/foot registration and W2 exit in engine. |
| GLACIERE walk/run | Leg alternation, center-of-mass change and gallop extension are visible; not a repeated still | Preserve; verify foot slide and scale pumping in engine. |
| GLACIERE air/brace | Crouch, lift, apex, fall, hoof-first contact, compression and settle read as different beats | Preserve; verify ballistic path and planted landing at 960×540 and phone landscape. |
| GLACIERE attacks/specials | Attack, thunder, storm, hurt, collapse and purification silhouettes are distinguishable | Preserve; verify correct state-to-cell routing and anchors in runtime. |

## Animation, combat and VFX matrix

| System | Source status | Release status |
|---|---|---|
| Ordinary infection | Red, finite, eye-anchored, fixed-step world-space smoke | Authority contracts pass; live roster blocked |
| Boss/Alpha infection | Purple until freed | Authority contract and NULLFANG rear map pass; live motion blocked |
| Cure/cleanup | Emission stops; particles age/clear; reduced motion keeps glow without smoke | Static authority present; runtime cleanup blocked |
| Generic Enemy legacy smear | Removed on this branch | Single-authority contract passes |
| Piranha infection | Custom red eye but no shared `infEyeMark` owner/anchors | **Open P1** |
| Spider infection | Ordinary classification red and Widowloom purple, but multi-lens art often reports one point and violet base pigment competes | **Open P1** |
| Shared hit feel | Armor/damage, white flash, material debris, hit-stop, shake, attacker/defender give, charge scaling and bounded log | VM contract passes; timing/intensity/device output blocked |
| GLACIERE encounter | Five perches, committed jumps, floor warning, bounded storm lane and recovery | Source-positive; uninterrupted fight blocked |
| Boss RNG | Gameplay choices share frame/cosmetic random consumption in several encounters | **Open P1 determinism** |
| Purification | Release-then-hold, motes, sword raise/charge/slash, flash/shake, black fade, extraction, gold return | Source present; only NULLFANG has authored movie; live end/fade blocked |
| Audio tails | 350 one-shots measured, 9 loops excluded; all one-shots finish ≥35 dB below peak | Pass after GLACIERE storm-tell correction |

## Manhwa and cinematic parity

| Requirement | Finding | Status |
|---|---|---|
| Playable Cradle wake | Integrated in W1 with dedicated art/audio and latest one-input order | Source/runtime integrated; live playback unverified |
| Wake comic | Correctly absent from the playable Wake | Fixed authority |
| Chapter-one meeting | Obsolete p14 clean derivative removed | Static continuity pass |
| Chapter-one exit | Retired hatch teaser remains in later panel/caption authority | **P1 gap** |
| Revised pages | 32 revised source pages exist; manifest exposes 29 and omits 08/16/20; all remain draft | **P1 mismatch** |
| Per-page certification | No complete hash→event→room/save→runtime→test→capture→approval ledger | Missing |
| Film ending/audio | Film elements remain forced muted; authored audio/score crossfade not device-tested | **P1** |
| Final arc | Cast metadata corrected; concepts remain correctly non-runtime | Static pass / runtime not built |

## Findings register

| ID | Sev. | Status | Player consequence / reproduction | Smallest safe fix and acceptance |
|---|---:|---|---|---|
| `BROWSER-RUNTIME-1204` | P1 blocker | Open | No continuous play, engine capture, mobile, listening or haptic evidence | Install working pinned Chromium; rerun full audit and ordinary-input campaign |
| `DEC3-SAFEGUARDS-1204` | P1 | Fixed here | Main omitted tested save/order/eye/mount/canon safeguards | Integrate semantically; focused contracts remain green on latest main |
| `NPC-BODY-HALO-1204` | P1 art authority | Fixed here | Live NPCs received an unapproved body-centred disc/halo/rim | Preserve authored value, room light and contact shadow; contract passes |
| `INF-EYE-LEGACY-BODY-1204` | P1 | Fixed here | Generic enemies showed eye smoke plus a red torso ribbon that could outlive cure | Shared eye system only; single-authority contract passes |
| `GLC-STORM-TAIL-1204` | P1 audio | Fixed here | Tell stopped at −29.2 dB, audibly risking a cut | Post-limiter 250 ms fade in OGG/AAC and generator; `tails` passes |
| `ENCOUNTER-RNG-DOMAIN-1204` | P1 | Open | Frame rate/effects can change next attack, target or cooldown | Seeded gameplay RNG separate from cosmetic/audio; identical 30/60/120/coarse trace |
| `TALLYMAN-FRIEND-WALK-1204` | P1 | Open | Freed first sage can remain stationary/slide because tame update sets `vx=0`; browser test injects velocity | Give friendly agent an authored locomotion state; ordinary purification→walk→reload proof |
| `STORY-AUTHORITY-DRIFT-1204` | P1 | Open | Passing derived tests protect the wrong order | One generated event graph: GRAVEHORN→CHIME→TALLYMAN→NULLFANG→optional Alpha |
| `VOLT-AUTHORITY-1204` | P1 | Open | Canon says purchase while opening/runtime/test language says Ratchet gift | Adopt one latest ruling across canon, objectives, migration and tests |
| `MANHWA-PARITY-1204` | P1 | Open | 3 of 32 revised pages are absent and draft art can be mistaken for shipped parity | Complete 32-row certificate with hashes, trigger, runtime, test, capture and approval |
| `CH1-EXIT-HATCH-1204` | P1 | Open | Story teaser shows a hatch the player does not use | Approved threshold art or text-only transition; no invented replacement |
| `FILM-AUDIO-LIFECYCLE-1204` | P1 | Open | Music/film can hard-cut or remain muted | Gesture-aware authored audio plus fade/duck on natural end, skip and error; device listen |
| `SCENE-CAPTION-FIFO-1204` | P1 | Open | Fourth caption can evict unread story text | Read-complete serialization and four-caption reload test |
| `FERRY-OVERLAY-1204` | P1 | Open | Ferry UI bypasses common type-on/debounce/focus ownership | Route through common overlay; keyboard/gamepad/touch/RTL validation |
| `CANVAS-A11Y-1204` | P1 | Open | Core story choices/objectives are unavailable to assistive tech | Synchronized semantic DOM, focus and live regions |
| `PIRANHA-EYE-1204` | P1 | Open | Small infected fish lack the finite shared red eye trail | Stable owner, per-cell anchors, cleanup and reduced-motion tests; preserve art |
| `SPIDER-EYE-1204` | P1 | Open | Multiple painted lenses collapse to one trail point; ordinary violet competes with red authority | Stable per-eye tags/max; ordinary red and Widowloom purple |
| `COLD-ROOM-CLOSURE-1204` | P1 | Open | FS3/F5/SW6/SW8 may fetch/fallback after first interactive frame | Deterministic cold-room manifest closure including conditional enemies/bosses |
| `DROWNED-BYPASS-1204` | P1 | Open | Hold-right/jump can swim across intended fall/bite route | Constrain submerged authority; surface/float-dependent escape; ordinary-input proof |
| `WORLD-COLLISION-SWEEP-1204` | P1 | Open | Long-frame/high-speed bodies can tunnel through a one-tile wall/floor | Swept AABB or bounded substeps preserving one-way/step-up behavior |
| `PURIFICATION-COVERAGE-1204` | P2 | Open | Later sages reuse generic extraction instead of a boss-specific beat | Shared ritual plus per-sage camera/VFX profile; clean black/audio fades |

## Implemented, tested, integrated and deployed

| State | This run |
|---|---|
| Implemented | Bounded fixes listed above, preserving Wake and GLACIERE assets |
| Tested | 355 audit records: 48 pass, 307 blocked, 0 final executed failures; audit units 9/9 pass |
| Directly inspected | Four Wake and 19 GLACIERE runtime strips at reduced presentation size |
| In-engine visually inspected | **No** — Chromium unavailable |
| Uninterrupted real-input chapter one | **No** — `campaign-ch1` blocked |
| Integrated to production | **No** |
| Deployed | **No** |

## Commands and outcomes

```text
npm ci
python3 -m unittest tools.studio.test_audit
node --check js/entities.js js/game.js
node tests/run.cjs npc-light-contract infection-trail-single-authority-contract infection-eye-authority-contract alpha-bow-persist-contract alpha-order-contract pack-migration-contract quest-payment-contract wolf-mount-contract panel-continuity combat-impact-contract art-ledger-status final-arc-canon prompt-paste
node build.cjs
npm run app:pack
node tests/tails.cjs
CHROMIUM_PATH=/usr/bin/chromium python3 tools/studio/audit.py --profile full --output docs/studio/runs/2026-12-04/automated
```

- Locked dependency install: pass.
- Audit unit tests: 9/9 pass.
- Focused source/VM contracts: 13/13 pass before the full audit.
- Build/package: pass; 1,908 assets plus two pages, 303.9 MB.
- Initial full audit exposed one audio-tail failure; it was fixed rather than waived.
- Final full audit: 355 records; 48 pass; 307 blocked; zero executed failures.
- `campaign-ch1`: blocked, so uninterrupted chapter-one evidence does not exist.
- `script-route`: pass, but protects obsolete derived story order; it is a defect signal, not campaign proof.

## Integration boundary

Integrate this branch semantically onto the then-current `main`. Preserve the new W1 Wake and D3 GLACIERE work, all source/provenance records, and others' later changes. Do not regenerate completed assets. Rebuild generated HTML after semantic integration. A working browser, uninterrupted ordinary-input campaign, target-size engine captures, physical audio listening and device haptics are mandatory before a release claim. This review branch itself must not be merged or deployed without explicit production authorization.
