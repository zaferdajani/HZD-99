# CLAWBYTE senior studio review — 2026-12-15

## Decision

**HOLD — P1.** Production and the integration aliases remain at
`65d38310d53dab0c387f5a7648b7454fd722008e`; no upstream game change landed after the December 14 review. This
branch carries the verified December 14 tree once, corrects the human Chapter One sheet to the playable
`GRAVEHORN → CHIME → TALLYMAN → NULLFANG → optional Alpha` route, and changes all 15 replayable manhwa strings in
English, Arabic, Turkish, Chinese and Russian from free/liberate to **purify**. It does not certify Chapter One, live
animation, audio, haptics, mobile or accessibility.

Never integrate `codex/studio-review-2026-12-12`; its large files are truncated. Production was not affected.

## Pin, comparison and delivery state

| Item | Evidence |
|---|---|
| Production/integration | `65d38310d53dab0c387f5a7648b7454fd722008e` for `main`, `odyssey` and `claude/clawbyte-repo-migration-byhyl8` |
| Previous verified review | `codex/studio-review-2026-12-14` at `4e742d653f92a19d7fb2cb03dc78b0794dc0882c`, tree `5a4fd0ccad88a394989d1dc25e54a82223cc89bb` |
| Review branch | `codex/studio-review-2026-12-15`, remote content commit `8d4bf65b6d1d71d153ed5f6768dde8e89a135619`, tree `a21b495100c370f303e0f0ab2593e1650cd83282` |
| Upstream delta | none; no branch newer than the December 14 review exists |
| Source/build | four HTML variants rebuilt; app package 2,037 assets + two pages, 304.5 MB |
| Full audit | 377 recorded checks: 52 pass / 325 fail; every failure is blocked at the missing Chromium payload before page creation |
| Final static subset | 45 recorded checks: 42 pass / 3 fail; 41/41 genuinely browser-free named contracts pass; three mislabeled hero tests launch the missing browser |
| Integrated / deployed | **no / no** |

The published content tree was fetched back and matched the local content tree exactly. The cumulative main-to-content
ledger covers 113 paths / 21,372,420 bytes with Git blob IDs, byte counts, SHA-256 and clean prefix-marker scans in
`remote-readback.tsv`; `remote-readback.md` records the method and large-file proof. The final branch head is the
documentation-only successor containing those ledgers and this report update, so its SHA is not self-embedded.

The 15 responsibilities were instantiated in six read-only groups: story/cinema (1/6/9), player/UI (2/15),
quest/NPC (3/13/14), combat/boss (4/5/12), art/VFX (8/10), and world/producer (7/11). Verdicts remain separate.

## Evidence boundary

| Evidence | Result |
|---|---|
| Locked install | `npm ci` passed: 161 packages. npm withheld the `ffmpeg-static` install script; the already-reviewed explicit system-FFmpeg fallback kept the pixel contract functional. |
| Source/contracts | Canon order, human sheet order, five-locale purification wording, Alpha gate, atomic quest payments, B4 migration, finite trail authority and TALONHOST anchors passed. |
| Staged browser checks | Attempted. `/usr/bin/chromium` is a wrapper, but `/usr/lib/chromium/chromium` is absent. Failures occur before page creation. |
| Continuous real-input playthrough | `campaign-ch1` was attempted separately and failed before page creation. **No continuous gameplay occurred.** |
| Graphics | Native hero, Alpha, pack-wolf and TALONHOST sheets were inspected again. No live 960×540 consecutive-frame renderer or gameplay-size approval was possible. |
| Physical/device | No phone, controller, vibration, speaker/headphone, screen reader, RTL-root or high-contrast verification. |

## Fifteen senior role verdicts

| # | Senior responsibility | Verdict | Evidence-backed reason |
|---|---|---|---|
| 1 | Cinematic Designer | HOLD P1 | Purification staging/fallback exists and routed ritual media has AAC, but every film is force-muted while room score continues; no audible transition proof. |
| 2 | Player Systems | HOLD P1 | Opening still gifts the Volt Pack while canon/shop require purchase; HUD and map use different objective resolvers and pause has no what/why recall. |
| 3 | Quest Craft | HOLD P1 | Human core order/Alpha wording is fixed here; FS3, SW6 and SW8 still lack distinct persistent outcomes. |
| 4 | Encounter Designer | HOLD P1 | Shared boss full-AABB fallback can still damage during non-contact states outside scattered exclusions. |
| 5 | Boss Designer | HOLD P1 | Distinct kits and sword ritual remain; TALONHOST still compresses to 35% width during turns. |
| 6 | Campaign Mission Director | HOLD P1 | Runtime/machine sheet and human sheet core order now agree; `STORY_SCRIPT`, old parity audit and panel library chronology remain stale. |
| 7 | Mission Producer | HOLD P1 | Branch lineage and prior readback are safe; continuous browser/device evidence is absent. Final cumulative remote ledger is required before delivery. |
| 8 | Character Artist | HOLD P1 | Native sheets remain detailed and distinct; starts, stops, turns, contacts and landings remain unapproved at gameplay size. |
| 9 | Cinematic Director | HOLD P1 | Five-locale replay terminology is fixed here; manhwa remains WIP with no fully certified page and stale episode chronology. |
| 10 | VFX Artist | HOLD P1 | Red/purple finite trails are bounded; three real hostile eye-map gaps remain, and cure cleanup authority still conflicts with the later review handoff. |
| 11 | World Technical Director | HOLD P1 | B4 migration passes statically; real legacy-save traversal is blocked. Cave ledger chronology/terminology overstates staged evidence. |
| 12 | Combat Engineer | HOLD P1 | Hit-feel stack is substantial; no seeded NULLFANG/Alpha/TALONHOST 30/60/120 parity and no physical audio/haptic proof. |
| 13 | Mission Engineer | HOLD P1 | Human order regression now fails closed; actual storage/reload/campaign traversal remains browser-blocked. |
| 14 | NPC Engineer | HOLD P1 | TALLYMAN walk art exists, but generic `calm` AI returns before authored sage behavior and produces random pottering. |
| 15 | UI Engineer | HOLD P1 | Progressive reveal/debounce exists; document `lang`/`dir` and core canvas semantics remain absent and live touch/AT is unverified. |

## Bounded changes in this branch

1. Corrected `docs/STORY_SHEET.md`: CHIME precedes TALLYMAN; NULLFANG precedes optional Alpha; Alpha requires
   `bossGlitch`; the NULLFANG break uses its real `crystal + nfMeet` predicate; affected prose now says purify.
2. Corrected the visible `pn_s_free`, `pc_blade` and `pc_oath` replay strings in all five locales to purify/cleanse.
   The internal legacy key name remains only an identifier.
3. Added `story-authority-contract`: compares core human/machine order, post-NULLFANG Alpha, break requirements and all
   15 localized replay strings. It is registered as browser-free and passes.
4. Rebuilt `index.html`, `odyssey.html`, `forge.html`, `forge-odyssey.html` and the app package.
5. Regenerated **no** image, animation, audio or video asset.

## Findings

| ID | Sev | Status | Player/production consequence and evidence | Acceptance |
|---|---|---|---|---|
| `STORY-SHEET-DRIFT-1215` | P1 | **fixed source + contract** | Human sheet placed Alpha before CHIME/TALLYMAN/NULLFANG, omitted `bossGlitch`, and said releases. | New contract stays green and continuous route reaches the same order. |
| `PURIFY-LANGUAGE-1213` | P1 | **fixed replay strings + contract** | `text-manhwa` said free/liberate in 15 visible values across five locales. | Phone-size line-fit and native-speaker review remain required. |
| `HUMAN-STORY-AUTHORITY-1215` | P1 | open, narrowed | `STORY_SCRIPT`, `COMIC_PARITY_AUDIT` and `panels.js` still retain superseded agent/CHIME/Alpha chronology. | One page→beat→room→trigger→asset→state→skip/reload matrix and matching panel-library order. |
| `CAVE-LEDGER-CANON-1215` | P1 evidence / P2 player | new | `CAVES_CH1.md` claims player-interaction measurement but its harness injects state; it still says Sage→CHIME and FREED/RESCUED. | Label staged evidence, update route/Agent/PURIFY terminology, add static authority contract. |
| `B4-MIGRATION-1213` | P1 | static fixed; live blocked | Version 4 maps old B4 wall keys 28–29/11–12 to 42–43/11–12, retaining partial/legacy state. | Real old save crosses B3→B4→B5, both perches, death/pouch/reload. |
| `EYE-CURE-CONTRACT-1214` | P1 | owner decision | Runtime/test/checkpoint stop emission immediately and let old wisps fade ≤1.875 s; later review acceptance asks same-step clearing. | Choose short extraction fade or immediate clear; align every authority and capture cure/reduced-motion. |
| `VOLT-AUTHORITY-1211` | P1 | open | Canon/shop say first purchase; `opExplain` grants `heal`, `pack`, `tutBuy`, and tests assert the gift. | One rule across dialogue/shop/objectives/tests/migration and real fresh-save proof. |
| `OBJECTIVE-RECALL-1211` | P1 | open | HUD uses `opGoalKey`; route/map use `progressGoal`; pause lacks what/why. | One localized what/why/where resolver in HUD, pause and map. |
| `TALLYMAN-RECOVERY-1211` | P1 | open | Generic calm branch randomly reverses and returns before sage-specific peaceful logic. | Persisted kneel→rise→intentional walk/follow/help, approved live and after reload. |
| `CAVE-MEANING-1211` | P1 | open | FS3/SW6/SW8 contain encounter/traversal/rest/scrap but no unique saved consequence. | One distinct visible localized reload-persistent outcome each; preserve F5's seal. |
| `GENERIC-BODY-CONTACT-1207` | P1 | open | Full-body boss overlap remains the fallback outside scattered negative exclusions. | Explicit per-kind active-contact table; tell/turn/rest/recovery overlap safe. |
| `BOSS-RATE-PARITY-1211` | P1 | open | Boss harnesses remain predominantly fixed at 60 Hz. | Seeded state/contact/opening/damage equivalence at 30/60/120 Hz. |
| `TALON-TURN-1211` | P1 | open | `Math.max(0.35, Math.abs(fv))` narrows the approved peregrine. | Volume-preserving turn, stable feet/optic/collider in consecutive gameplay frames. |
| `ACCESSIBILITY-1211` | P1 | open | Root remains fixed `lang=en`; canvases have no meaningful role/name/state. | Five-language `lang`/`dir`, semantic game/status surface, keyboard/AT/RTL/high-contrast proof. |
| `EYE-AUTHORITY-GAPS-1214` | P1 | open, corrected | Real hostile gaps are `wolfRoll12`, `agTallyHitHigh`, `agTallyHitLow`. `wolfSit6` is intentionally tamed and must stay allowlisted. | Measure/pixel-map every displayed infected cell; never guess coordinates. |
| `FILM-AUDIO-OWNERSHIP-1213` | P1 | open | Ritual has AAC; runtime force-mutes film and continues room score. | Choose audio owner, implement fade/crossfade, capture ingress→tail→stage return. |

## Story, caves and manhwa parity

Canonical first-kingdom spine on this branch:

`wake → Ratchet battery/repair → raw marble → forged Purifier → GRAVEHORN → CHIME → TALLYMAN → NULLFANG → optional Alpha`

| Content | Source state | Verdict |
|---|---|---|
| Ratchet→marble→forge | Ordered objectives, repair board and atomic forge payment exist | source/contracts only; continuous run blocked |
| GRAVEHORN→CHIME→TALLYMAN→NULLFANG | Runtime, machine sheet, Landing Points and human sheet now agree | story script/parity/panel library still stale |
| Optional Alpha | Offer, human sheet and both forward den legs require post-NULLFANG state | static pass; live route blocked |
| CV1–CV3 | GRAVEHORN, raw marble and first-sword causality | meaningful; live route blocked |
| A7 / F5 | survey errand / persistent `humSeal2` | meaningful; preserve |
| FS3 | four-kind spider exam, bench and scrap | P1: no unique persistent outcome |
| SW6 | piranha traversal lesson and scrap | P1: no unique persistent outcome |
| SW8 | rest/scrap before MIREJAW | P1: no unique persistent outcome |
| Manhwa pages | edition is WIP; no full page parity-certified | HOLD |
| Replay terminology | all 15 affected values now say purify in five locales | static pass; line-fit/native-speaker review blocked |

## Animation, graphics and VFX matrix

| Subject | Inspected evidence | Verdict |
|---|---|---|
| Hero | `hzd_8yaw.webp`, eight distinct painted yaw views | fidelity reference; not live gameplay approval |
| Alpha | `prowl.webp`, sixteen consistent heavy-wolf cells with purple infection | strong identity; live motion/contact blocked |
| Pack wolf | `wolf_stalk10.webp`, ten smaller red-eyed cells distinct from Alpha | rank-and-file identity reads clearly in the sheet |
| TALONHOST | `th_run.webp`, eight peregrine-machine cells; 120 anchors pixel-validate | strong art; turn squash remains P1 |
| Infection | ordinary red; boss/agent/sage purple; 1.125–1.875 s life; caps 90/170/260/320; reduced motion omits smoke | bounded source; three hostile pose gaps and live trail ending remain |
| Purification | sword gate, 1.6 s hold, white gather/slash/flash/freeze/shake, dark extraction and golden return | source-correct; live timing/audio/fade blocked |

Native sheets are not proof of gameplay-scale animation. Grounded paws/feet, scale pumping, trail occlusion and finite
tail endings were not approved in consecutive 960×540 frames because the renderer never launched.

## Implemented / tested / inspected / integrated / deployed

| State | Result |
|---|---|
| Implemented | human story-sheet correction; five-locale replay purification wording; fail-closed contract; rebuilt deliverables |
| Tested | install/build/pack pass; 52/377 full-audit checks pass; 41/41 genuine browser-free named contracts pass |
| Visually inspected | native hero/Alpha/pack/TALONHOST sheets only; no live gameplay-size animation approval |
| Integrated | no |
| Deployed | no |

## Commands and outcomes

| Command | Outcome |
|---|---|
| `npm ci` | pass; 161 packages; `ffmpeg-static` install script withheld by npm policy |
| `npm run build` | pass; four HTML variants |
| `npm run app:pack` | pass; 304.5 MB package |
| `node tests/story-authority-contract.cjs` | pass; human core order + 15 localized values |
| authority/Alpha/Landing/B4/TALONHOST impacted contracts | pass |
| `python -m unittest tools.studio.test_audit` | 4/4 pass |
| `git diff --check` | pass |
| remote content-tree comparison | pass; local and fetched remote tree `a21b495100c370f303e0f0ab2593e1650cd83282` |
| cumulative remote read-back | pass; 113 paths / 21,372,420 bytes / 0 prefix truncation markers |
| full `tools/studio/audit.py` | 377 checks: 52 pass / 325 fail at missing `/usr/lib/chromium/chromium` before page creation |
| `campaign-ch1` | attempted separately within full audit; browser-launch blocker; no gameplay performed |
| final explicit `noBrowser` subset | 45 checks: 42 pass / 3 mislabeled hero-browser failures; 41/41 genuinely browser-free named contracts pass |

Only summaries/results and key logs are published. The repeated Chromium failure is one environment blocker, not 325
distinct gameplay regressions.

## Integration order

1. Integrate only the final verified December 15 branch once; never integrate December 12 or replay older review branches.
2. Preserve the story-sheet and five-locale terminology contract; synchronize `STORY_SCRIPT`, parity audit and panel chronology.
3. Resolve Volt Pack purchase authority and eye-cure fade/clear authority.
4. Implement objective recall, intentional TALLYMAN recovery, meaningful FS3/SW6/SW8 outcomes and accessibility.
5. Replace generic boss contact, add 30/60/120 parity, and fix TALONHOST's turn without regenerating approved art.
6. Pixel-map only the three real hostile eye gaps; retain the explicit tamed/purified/dead/yielded allowlist.
7. Decide film-audio ownership and implement the audible fade/crossfade.
8. Restore Chromium, run staged browser checks, then cleared-storage `campaign-ch1` separately.
9. Complete live 960×540 and physical touch/controller/audio/haptic/RTL/AT gates before reconsidering HOLD.

This branch is review-only. It was not merged or deployed.
