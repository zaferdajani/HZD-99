# CLAWBYTE senior studio review — 2026-12-03

## Executive decision

**HOLD — P1. Do not merge or deploy this branch as a release.**

Today's `main` adds a real ninth opening-film shot for VENOMSPIRE and a large, provenance-indexed source-art intake. It does **not** add a playable Cradle wake, integrate the new creature sheets, complete the final arc, or prove professional motion. The review branch preserves all of that intake, restores the tested December 2 progression/save/eye/mount safeguards, repairs newly incorrect final-arc cast metadata, and records the remaining work without regenerating finished assets.

Release certification remains blocked by this host's browser. `/usr/bin/chromium` exits 127 because `/usr/lib/chromium/chromium` is absent. The audit correctly classified all browser-backed harnesses as **blocked**, including `campaign-ch1`. No uninterrupted ordinary-input chapter-one run, fresh in-engine gameplay-size motion review, phone-touch run, listening test, or hardware-haptic result exists for this date.

## Review identity

| Item | Value |
|---|---|
| Repository | `zaferdajani/HZD-99` |
| Review branch | `codex/studio-review-2026-12-03` |
| Latest `main` reviewed | `9db70acf132f55c7ded5d13a6a06200a4052101f` |
| Main tree | `8da6fb5b2fabe0530d7fcee19c00d68fb3a7688a` |
| Active integration refs | `origin/main`, `origin/odyssey`, and `origin/claude/clawbyte-repo-migration-byhyl8` all point to `9db70ac` |
| Previous review | `origin/codex/studio-review-2026-12-02` at `9c241c786e02ade0b38f51d408da8042498246d0` |
| Previous base | `a058afec28580858046892b864ae602946198098` |
| Delta from previous base | 21 commits, 340 changed paths; 284 under `assets/source/` |
| Clean source commit audited | `8c8a2ee548160e4d29cc8f76d732dfa99dd31a6e` |
| Clean source tree audited | `5c1dc53c8ef83c29467ea56c3e7314e898637dc3` |
| Review branch URL | https://github.com/zaferdajani/HZD-99/tree/codex/studio-review-2026-12-03 |
| Remote delivery commit | `6ca03a60f93748d564fb6146ee787dce2f81ea8d` (initial published review tree) |
| Served build ID | `ad6b41c31a08` |
| Served `index.html` SHA-256 | `1355eca729a362786f1bca3f21dd28918cf99a6a830022c4c5a18ea090dd91fa` |
| Served `odyssey.html` SHA-256 | `c8820b399e774f4cd49f64f4cdaca3b4e19d1dd32abab9091d9779f07bebc2ac` |

The final full audit began with an empty `git status`. Start and end server identity matched the requested checkout. Generated HTML was built and audited at the hashes above; it is not hand-edited.

## Evidence boundary

| Evidence class | Result | Claim allowed |
|---|---:|---|
| Registered harnesses | **328** | Inventory only |
| Source/VM/infrastructure audit records | **46 passed** | Static contracts and non-browser behavior only |
| Browser-backed harnesses | **286 blocked** | No gameplay pass or gameplay failure claim |
| Total full-audit records | **332: 46 pass, 286 blocked, 0 executed failures** | Complete fail-closed accounting, not a release pass |
| Build/package | Build pass; pack pass; 1,714 assets and two pages, 295.4 MB | This checkout builds and packages |
| Uninterrupted ordinary-input playthrough | **Blocked** (`campaign-ch1`) | No end-to-end chapter-one claim |
| Staged runtime checks | Browser-blocked | Not substituted for campaign evidence |
| Direct asset inspection | Six representative full-size sources; four reduced presentation sheets | Source-art observations only |
| Phone touch, physical audio, hardware haptics | Not run | No device certification |

The browser blocker is recorded in each relevant log under `automated/`: `Chromium executable is broken (exit 127): /usr/bin/chromium ... /usr/lib/chromium/chromium: not found`.

## Change since the December 2 report

| Topic | Verified delta |
|---|---|
| Active refs | Production, Odyssey, and the integration branch remain aligned |
| Source intake | 282 new `assets/source/logbook/*.webp`: 184 move sheets, 28 approval plates, 70 other sources; all map to `docs/logbook/takes.json` |
| Intake status | 282 generated and provenance-indexed; 269 have blob references and 13 have job/page provenance without a blob field; no committed owner-approval/cut/runtime manifest |
| December 3 subset | 65 ChatGPT images were checksum-verified and archived; checksum verification is not artistic approval |
| Runtime film | VENOMSPIRE `intro6b` is wired in still/video/light manifests and nine-shot film tests; 1280×720, 24 fps, 6.041667 s |
| Wake/Cradle | Design and source candidates exist; W1 has no playable Cradle/unplug controller or room-asset ownership |
| Character motion | Source-sheet total rose from 374 to 558; exact new WebP runtime consumers found: zero |
| Final arc | New paintings/sheets remain source concepts; cast metadata shipped with major identity errors, corrected here |
| December 2 safeguards | Still absent from `main`; restored and retested on this branch |

## Bounded fixes implemented on this branch

| Area | Change | Verification |
|---|---|---|
| Quest settlement | Rewards, item consumption, completion, and unique grants settle in one persisted transaction; broken completed forge/harness saves repair once | `quest-payment-contract` pass |
| Alpha order | Optional Alpha offer now requires NULLFANG purification | `alpha-order-contract` pass |
| Pack migration | Legacy Pack/mount saves retain earned capability exactly once | `pack-migration-contract` pass |
| Wolf mount | Rider states preload; remounting the same summon cannot refill stamina | `wolf-mount-contract` pass |
| Alpha ceremony | Covenant bow persists once per save | `alpha-bow-persist-contract` pass |
| Infection authority | Ordinary infected bodies red; guardians including Alpha purple until freed; cured bodies silent; NULLFANG rear anchors supplied | `infection-eye-authority-contract` pass |
| NULLFANG determinism | Cover leaf/audio cosmetics use a private visual random stream | Syntax/build and focused contracts pass |
| Meeting continuity | Removed obsolete non-contact p14 swipe while retaining source master history | `panel-continuity` pass |
| Audit integrity | Broken/missing browser preflight, transitive Playwright detection, timeout classification, and nine unit cases | `python3 -m unittest tools.studio.test_audit` pass |
| Final-arc canon | Eye agents remain purified; only the Unsung is destroyed; concept status stays explicit | `final-arc-canon` pass |
| Final-arc cast | MOTHER-V is a shell, the Eye a face/lens, HUSH a weapon, the Unsung the destroyed final boss, and the Stave a prison; every agent is purified | Expanded `final-arc-canon` pass |
| Art deduplication | Landed skill/juice/piranha art remains closed against regeneration | `art-ledger-status` pass |

## Fifteen senior-role verdicts

| # | Senior responsibility | Verdict | Evidence-based conclusion |
|---:|---|---|---|
| 1 | Senior Cinematic Designer | **HOLD P1** | VENOMSPIRE is integrated; playable wake, exit continuity, film-audio fade, and caption lifecycle remain open |
| 2 | Senior Game Designer — Player Systems | **HOLD P1** | Tutorial contracts pass; atomic saves fixed here; Volt authority and real-device/economy proof remain open |
| 3 | Senior Mission Designer — Quest Craft | **HOLD P1** | Early caves have authored payoffs; Alpha order fixed here; wake and continuous route remain unproved |
| 4 | Principal Encounter Designer | **HOLD P1** | Boss kits are distinct in source; piranha path/preload and real-input encounter evidence remain open |
| 5 | Senior Boss Designer | **HOLD P1** | Purification fallback and boss state sets exist; target-size motion, feet, eye anchors, and film coverage are not certified |
| 6 | Senior Mission Designer — Campaign | **HOLD P1** | Runtime order is newer than several derived story documents; playable wake and uninterrupted campaign are absent |
| 7 | Senior Mission Producer | **HOLD P1** | Branch/evidence accounting passes; browser and release gates do not |
| 8 | Senior Character Artist | **HOLD P1/P2** | Intake is source-only; pre-forge hero carries a sword, two sheets retain green, Unsung walk is near-static |
| 9 | Senior Cinematic Director | **HOLD P1** | Opening scorpion is landed and cast canon repaired here; 32-page parity and final-arc runtime remain incomplete |
| 10 | Senior VFX Artist | **HOLD P1** | Shared finite system is strong; piranha, spider, and legacy body-smear violations remain |
| 11 | Senior Technical Director — World Systems | **HOLD P1** | Cave topology contract passes; cold-room ownership, drowned bypass, swept collision, and new-world integration remain open |
| 12 | Senior Gameplay Engineer — Combat | **HOLD P1** | Shared hit contract passes; piranha bypass, RNG/frame equivalence, runtime sound/haptics remain unproved |
| 13 | Senior Gameplay Engineer — Mission | **Conditional source pass / HOLD** | Atomic settlement, migration, and Alpha gate fixed/tested; full route is browser-blocked |
| 14 | Senior Gameplay Engineer — NPC | **Conditional source pass / HOLD** | Ratchet lifecycle passes and friendly TALLYMAN walk is selected in code; gameplay-size purification→walk→reload is blocked |
| 15 | Lead UI Engineer | **HOLD P1** | Caption FIFO, Ferry overlay ownership, semantic canvas access, touch, and Arabic target-size checks remain open |

## Owner story and chapter-one route

The authoritative forward route remains:

1. The cracked junction surges the occupied Cradle and wakes HZD-99 by accident.
2. The player unplugs her, then learns movement, jump, and interaction one control at a time.
3. Ratchet's hidden battery/wires are restored; he explains the protective marble.
4. The early cave supplies raw rounded marble and establishes GRAVEHORN.
5. Ratchet forges the first purification sword.
6. First-kingdom order is GRAVEHORN → CHIME → TALLYMAN → NULLFANG.
7. The final boss hit exposes the deliberate hold-to-purify action; the living golden sage returns.
8. Alpha is optional and becomes available only after NULLFANG.

Source contracts support most of the established route after the branch fixes. The new Cradle opening is still a design/source-art package, not playable flow. The route was not proven in one ordinary-input run.

### Meaningful-cave census

| Route | Meaningful content present | Open proof/quality gap |
|---|---|---|
| `CV1/CV1B/CV2/CV3` | Optional core pocket, survey/cache, Deaf System beacon, pod, GRAVEHORN, raw marble, forge-return loop | Continuous wake→cave→forge→TALLYMAN→NULLFANG run blocked |
| `GA1D` | TALLYMAN fight/purification, map fragment, local network calming | Friendly walk/reload only source-inspected; target-size capture blocked |
| `F4→FS1→FS2→FS3→F5` | Spider escalation, webs, pod/reward, WIDOWLOOM/VENOMSPIRE payoff | `FS3`/`F5` have empty cold-room manifests; no direct-load proof |
| `SW2→SW6→SW7→SW8→SW3` | Canal pressure, ferry/flotsam, piranha, MIREJAW, weir payoff | `SW6`/`SW8` empty manifests, leap/bite unowned, swim-across bypass open |
| Static cave contract | 25 caves and 1,004 floor columns pass `cave-ground` | Terrain classification only; no payoff/traversal certificate |

## Gameplay-size art and animation review

Fresh engine composition was blocked. Representative candidates were inspected directly at full resolution and as 512-pixel sheets (roughly 64–128 pixels per cell). These are **direct asset inspections**, not gameplay observations.

| Candidate | Direct finding | Intake decision |
|---|---|---|
| Ten hero wake/Cradle/save sheets | Every sheet visibly carries the cyan sword before the forge | **Reject for pre-forge use; do not wire** |
| Hero charge/save wake | Opaque pure-green exterior remains | Hold for transparent cut/matte cleanup |
| Icewolf walk | Readable silhouette and distinct leg poses at reduced size | Candidate only; requires selection, cutting, anchors, timing, room owner, engine loop |
| Unsung idle/walk | Near-identical frames and weak weight transfer; sliding risk | Hold for motion revision; do not call this a walk |
| Mother song sheet | Baked textured background and near-duplicate bodies | Hold for approved cut/revision |
| Final ending painting | Attractive illustration, but concept-only and not runtime parity evidence | Keep source; do not label ending shipped |
| Cradle plate | Detailed readable object on chroma green | Candidate; requires canonical selection, extraction, W1/save integration |

The intake ledger needs one committed record per selected take: source hash, owner verdict, cutter, runtime key/state, pivot, foot line, eye/contact/hitbox anchors, intended scale, preload owner, and gameplay-size capture. `"in"` currently means received in source, not shipped.

## Animation, combat, and VFX matrix

| System | Source status | Release status |
|---|---|---|
| Ordinary infected eyes | Red, finite shared trail | Authority contract passes; live roster blocked |
| Guardians/Alpha | Purple until freed | Authority contract passes; live anchors/motion blocked |
| Cure/cleanup | New emission stops; existing particles age/clear | Source contract passes |
| Lifetime/budget | 1.125–1.875 s; quality caps 90/170/260/320; reduced motion supported | Browser budget/cleanup checks blocked |
| Piranha eyes | Baked purple; no shared owner/anchors | **Open P1**; preserve strips, mask/overlay and anchor them |
| Spider eyes | Ordinary violet; several visible lenses but often one reported point | **Open P1**; ordinary red, WIDOWLOOM purple, stable multi-eye tags |
| Legacy body smear | Independent body-center red trail remains | **Open P1**; remove after shared coverage |
| Shared hit feel | Flash, sound intent, debris, give, hit-stop, shake, rumble, log | Static contract pass; output/device proof blocked |
| Piranha hit feel | Private `pirBreak()` bypasses shared impact/log/recoil/rumble | **Open P1** |
| Boss motion | Authored NULLFANG/Alpha/TALLYMAN states | Browser/target-size/grounding proof blocked |
| Frame equivalence | No executed 30/60/120/coarse scenario | **Open P1 verification** |
| Purification | Five in-engine fallbacks; only NULLFANG has a movie | Function source present; presentation coverage and audio ending open |

## Manhwa and cinematic parity

| Requirement | Finding | Status |
|---|---|---|
| Opening sage montage | VENOMSPIRE is a ninth shot after the guardians, with shared narration | Integrated; playback visually unverified on this host |
| Playable wake | Source candidates and `WAKE_ROOM.md` exist; runtime still uses the old panel flow | **P1 gap** |
| Chapter-one exit | Still shows retired hatch instead of A4→A14→B1 door | **P1 gap** |
| Revised pages | 29 manifest slides versus 32 revised pages; 08, 16, 20 absent; seven episodes draft | **P1 mismatch** |
| Per-page certification | No complete hash→event→room/save→behavior→test→capture→approval ledger | Missing |
| Final arc identities | Cast metadata corrected on this branch | Fixed and statically tested |
| Final arc runtime | Paintings/sheets/prompts only | Correctly concept-only |
| Film ending/audio | Video elements are forced muted; no natural authored-audio fade | **P1** |

## Findings register

| ID | Sev. | Status | Player consequence / reproduction | Smallest safe fix and acceptance |
|---|---:|---|---|---|
| `BROWSER-RUNTIME-1201` | P1 blocker | Open | No live gameplay, target-size art, audio, mobile, or campaign evidence | Install working pinned Chromium; full audit has no environment blocks; ordinary-input campaign completes |
| `DEC2-SAFEGUARDS-1203` | P1 | Fixed here | Main still lacked save/order/eye/mount/canon safeguards | Integrate semantically; eight contracts and audit units pass on latest main |
| `FINAL-CAST-CANON-1203` | P1 | Fixed here | Cast called shell/face/weapon/final enemy/prison “purified sages” and agents killed | Correct roles/statuses; expanded `final-arc-canon` passes |
| `HERO-WAKE-GEAR-1203` | P1 art blocker | Open/rejected take | New pre-forge wake sheets show an unearned sword | Select/refire without sword; transparent cut; cold-load W1 capture; gear contract |
| `HERO-SOURCE-KEY-1203` | P2 | Open | Two hero sheets retain opaque green | Transparent exterior and no green fringe at 1×/2× |
| `UNSUNG-WALK-MOTION-1203` | P1/P2 | Open | Near-static cells would slide the final boss | Clear planted-foot/weight-transfer loop at final size/speed |
| `MOVE-SHEET-INTAKE-1201` | P2 blocker | Open/enlarged | 558 source sheets can be mistaken for playable animation | Approval/cut/runtime/anchor/scale/capture manifest, one family at a time |
| `WAKE-PLAYABLE-1203` | P1 | Open | Correct Cradle opening exists only as design/source art | W1 chair→unplug→move→jump ordinary-input flow; save/reload/touch tests |
| `VOLT-AUTHORITY-1201` | P1 | Open | Gift runtime conflicts with purchase canon/tests | Adopt latest gift ruling once across canon/runtime/migration/tests |
| `STORY-AUTHORITY-DRIFT-26` | P1 | Open | Passing `script-route` protects obsolete order | One canonical event graph; GRAVEHORN→CHIME→TALLYMAN→NULLFANG everywhere |
| `K1-EXIT-PANEL-CONTINUITY-26` | P1 | Open | Player sees a hatch never used | Approved door-threshold art or text-only transition; no hatch in fresh run |
| `CINEMATIC-AUDIO-MUTED-30` | P1 | Open | Film audio/music cannot fade naturally | Respect audio settings after gesture; duck/crossfade on end/skip/error; listen on device |
| `SCENE-CAPTION-FIFO-26` | P1 | Open | Fourth caption can discard unread text | Serialize/read-complete queue; four-caption reload test |
| `FERRY-OVERLAY-OWNERSHIP-26` | P1 | Open | Custom Ferry UI bypasses reveal/debounce/focus/semantic layer | Shared overlay lifecycle; keyboard/gamepad/touch/Arabic tests |
| `CANVAS-OVERLAY-A11Y-26` | P1 | Open | Core story UI is unavailable to screen readers | Synchronized semantic DOM, focus, live region, choice controls |
| `PIRANHA-EYE-TRAIL-30` | P1 | Open | Ordinary enemy reads boss-purple and lacks finite red eye smoke | Stable owner, per-cell anchors, red overlay, cleanup/reduced-motion tests |
| `SPIDER-EYE-HUE-ANCHORS-1201` | P1 | Open | Ordinary spiders read boss-purple and most lenses do not trail | Ordinary red/WIDOWLOOM purple; stable per-pose multi-eye tags |
| `INF-EYE-LEGACY-BODY-TRAIL-1201` | P1 | Open | Body-center smear breaks eye-only language and budgets | Remove after shared coverage; assert body center never emits |
| `PIRANHA-HIT-FEEL-30` | P1 | Open | Piranha lacks shared recoil/material/haptics/logging | One shared adapter, exactly one impact/log/reward |
| `PIRANHA-COLD-ASSET-1203` | P1 | Open | First leap/bite may pop in on direct load | Own swim/leap/bite in every first-instantiation room; cold-cache test |
| `SPIDER-CAVE-ROOMASSET-30` | P1 | Open | FS3/F5/SW6/SW8 manifests are empty due global-residency measurement | Per-room cold closure; direct-load first-frame/state tests |
| `DROWNED-NO-CROSS-1201` | P1 | Open | Controlled swim may bypass flotsam/piranha route | Entry-side recovery constraint; max-input challenge test |
| `WORLD-FALL-01` | P1 | Open | Fast body may tunnel through a tile | Sweep every crossed row/column; maximum-displacement deterministic tests |
| `NULLFANG-RNG-DOMAIN-1203` | P1 | Partial | Visual/audio calls can perturb fight decisions | Separate encounter and cosmetic RNG; identical trace across draw/audio/rates |
| `FRAME-INVARIANCE-22` | P1 verify | Open | Damage/phases/purification may vary by cadence | Equivalent 30/60/120/coarse scenarios |
| `PURIFICATION-FILM-COVERAGE-1203` | P2 | Open | One sage has film, four use fallback | Retain fallback; add only reviewed films with graceful audio ending/parity |
| `MANHWA-PARITY-CERT-29` | P1 | Open | Source art can be mistaken for gameplay parity | Complete 32-row ledger and registered parity contract |
| `FINAL-PROVENANCE-1203` | P2 | Open | 13 new source records lack blob pointer | Populate blob pointer or document job/page+archived-file schema |

## Implemented, tested, inspected, integrated, and deployed

| State | This run |
|---|---|
| Implemented | Bounded safeguards and cast-canon correction listed above |
| Tested | 46 audit passes; 286 browser checks blocked; audit unit suite 9/9 pass |
| Directly inspected | Representative hero, Cradle, Icewolf, Unsung, Mother, and ending candidates at source and reduced sizes |
| In-engine visually inspected | **No** — browser blocked |
| New art integrated | Only the already-landed `intro6b` film delta on `main`; no new WebP candidate wired by this review |
| Integrated to production | **No** |
| Deployed | **No** |

## Commands and outcomes

```text
git fetch origin --prune
npm ci
python3 -m unittest tools.studio.test_audit
node --check <touched JavaScript files>
node tests/run.cjs alpha-bow-persist-contract alpha-order-contract infection-eye-authority-contract pack-migration-contract quest-payment-contract wolf-mount-contract panel-continuity combat-impact-contract art-ledger-status final-arc-canon prompt-paste
node build.cjs
npm run app:pack
CHROMIUM_PATH=/usr/bin/chromium python3 tools/studio/audit.py --profile full --output docs/studio/runs/2026-12-03/automated
```

- Locked dependencies installed: pass.
- Audit unit tests: 9/9 pass.
- Focused source contracts: pass. Direct `film`/`filmflow` attempts were environment-blocked.
- Build: pass. Package: pass, 1,714 assets plus two pages, 295.4 MB.
- Full audit: 332 records; 46 pass; 286 blocked; zero executed failures.
- `campaign-ch1`: blocked, so uninterrupted chapter-one certification does not exist.
- `script-route`: passes but protects obsolete derived story order; it is an open authority defect, not positive campaign evidence.

## Integration boundary

Integrate this branch semantically onto the then-current `main`. Preserve all 282 new source WebPs, the `intro6b` still/video/light assets, and `prompt-paste`. Do not mass-wire the 558-sheet source pool and do not regenerate the completed skill, juice, piranha, or new intake families. Rebuild generated pages after semantic integration. A working browser, an uninterrupted ordinary-input campaign, and target-size engine captures are mandatory before any release claim.

