# CLAWBYTE senior studio review — 2026-12-16

## Decision

**HOLD — P1.** Production/integration remain at
`65d38310d53dab0c387f5a7648b7454fd722008e`. No newer game or integration
change landed after the verified December 15 review. This review branch fixes
review-authority drift and replay chronology; it does not certify Chapter One,
live animation, audio, haptics, mobile, accessibility, or deployment.

Never integrate `codex/studio-review-2026-12-12`; its large files are known to
be truncated. Production was not affected.

## Pin and scope

| Item | Evidence |
|---|---|
| Production/integration | `main`, `odyssey`, and `claude/clawbyte-repo-migration-byhyl8` = `65d38310d53dab0c387f5a7648b7454fd722008e` |
| Previous verified review | `codex/studio-review-2026-12-15` = `ee59200ae857366e9d3a8bac9bdaff0dd4d5141c` |
| Review branch | `codex/studio-review-2026-12-16`, based once on the verified December 15 head |
| Upstream delta | none; today begins with the exact December 15 reviewed tree |
| Source/build | four HTML variants rebuilt; app package = 2,036 assets + 2 pages, 304.3 MB |
| Full audit | 377 checks: 49 pass / 328 fail; 325 are the missing Chromium payload, and the three static failures found during the run were repaired and rerun |
| Final bounded subset | 18/18 pass, including build/server identity and every impacted browser-free contract |
| Integrated / deployed | **no / no** |

Remote content commit `60e05b24dce1500945a5d4f8441e3dc7d4be48ba`
was fetched back and matched local content tree
`476bbc9eceb855df3eeea993d570500134b29a96` exactly. The cumulative
`main`→content ledger covers 521 paths / 26,316,333 bytes with zero prefix
truncation markers. The first upload's four shortened HTML blobs were rejected
and repaired before this PASS.

The 15 responsibilities were instantiated in six read-only groups:
story/cinema (1/6/9), player/UI (2/15), quest/NPC (3/13/14), combat/boss
(4/5/12), art/VFX (8/10), and world/producer (7/11). Each verdict remains
separate below.

## The authority defect found today

The review pipeline and role mandate said `marble/forge → GRAVEHORN`, but the
machine-readable story and runtime require GRAVEHORN to be defeated before the
raw marble can be extracted:

`GRAVEHORN → raw marble → forge → CHIME → TALLYMAN → NULLFANG → optional Alpha`

Evidence:

- `tests/story-sheet.json` and `docs/STORY_SHEET.md` order `gravehorn`,
  `quarry`, `forge`, `chime`, `first_sage`, `nullfang`, `alpha`.
- `js/progress.js::progressGoal()` requires `bossHorn` before `pl_cshard`.
- `js/world.js` opens the CHIME climb with `crystal`.
- `js/game.js::GATE_DOORS.CV3` locks the TALLYMAN ring on `bossChime`.
- `js/quests.js::QUESTS.alpha_pack.after` is `bossGlitch`.

The bounded patch synchronizes `PIPELINE.md`, `roles.json`, the campaign-role
mandate, `STORY_SCRIPT.md`, `COMIC_PARITY_AUDIT.md`, `CAVES_CH1.md`, and
`js/panels.js`. The replay sequence now places CHIME before the legacy `sage`
event and identifies that event as TALLYMAN, an Agent. The expanded contracts
fail if these authorities drift again.

## Evidence boundary

| Evidence | Result |
|---|---|
| Locked install | `npm ci` passed: 161 packages. npm withheld the `ffmpeg-static` install script. |
| Build/package | `npm run build` and `npm run app:pack` passed. |
| Browser-free contracts | Story/studio authority, quest transaction, Alpha order/bow persistence, landing order/release, combat impact, TALONHOST eyes/latency, artifact integrity and repair lifecycle pass. |
| Staged browser checks | Attempted in the full audit. `/usr/bin/chromium` is a wrapper whose `/usr/lib/chromium/chromium` payload is absent; failures occur before page creation. |
| Continuous real-input playthrough | Not completed. `campaign-ch1` cannot create a browser page. No injected harness is reported as a playthrough. |
| Graphics | Native hero, Alpha, pack-wolf, and TALONHOST sheets inspected. No live 960×540 or phone-size consecutive-frame approval. |
| Physical/device | No physical touch, controller rumble, phone vibration, speaker/headphone, screen-reader, RTL-root, or high-contrast evidence. |

## Fifteen senior role verdicts

| # | Responsibility | Verdict | Evidence-backed reason |
|---|---|---|---|
| 1 | Cinematic Designer | HOLD P1 | Ritual staging exists, but media is force-muted while room music can continue; no audible ingress/tail proof. |
| 2 | Player Systems | HOLD P1 | Opening gifts the Volt Pack while canon/shop require purchase; objective what/why is not unified across HUD, pause, and map. |
| 3 | Quest Craft | HOLD P1 | Core order is now synchronized; FS3, SW6, and SW8 still lack distinct saved consequences. |
| 4 | Encounter Designer | HOLD P1 | Shared boss full-AABB damage can remain active during non-contact states outside scattered exclusions. |
| 5 | Boss Designer | HOLD P1 | Kits and purification are authored; TALONHOST still compresses to 35% width while turning. |
| 6 | Campaign Mission Director | HOLD P1, narrowed | Human route and panel ordering are corrected and contract-guarded here; uninterrupted route and page-level parity remain absent. |
| 7 | Mission Producer | HOLD P1 | Safe lineage/build/readback; continuous browser/device evidence and a future integration-branch readback remain release gates. |
| 8 | Character Artist | HOLD P1 | Native hero/Alpha/pack/TALONHOST art is strong; starts, stops, contacts, turns, and landings remain unapproved in live gameplay. |
| 9 | Cinematic Director | HOLD P1 | Replay chronology is corrected without new art; all manhwa episodes remain draft/WIP with no fully certified page. |
| 10 | VFX Artist | HOLD P1 | Finite red/purple trails are bounded; `wolfRoll12`, `agTallyHitHigh`, and `agTallyHitLow` lack measured eye anchors. |
| 11 | World Technical Director | HOLD P1 | Cave ledger now labels staged evidence and correct route; B4 legacy traversal and cave outcomes remain unverified/live-open. |
| 12 | Combat Engineer | HOLD P1 | Hit-feel contract passes; no seeded NULLFANG/Alpha/TALONHOST 30/60/120 equivalence or physical audio/haptic proof. |
| 13 | Mission Engineer | HOLD P1 | Generic quest payment is atomic, but Ratchet restoration and Alpha reward use multiple durable writes and can leave partial saves. |
| 14 | NPC Engineer | HOLD P1 | Generic `calm` AI returns before the authored TALLYMAN behavior, producing random post-purification pottering. |
| 15 | UI Engineer | HOLD P1 | Progressive reveal/debounce exists; root `lang`/`dir`, core canvas semantics, live touch, and assistive-technology proof remain absent. |

## Bounded changes

1. Corrected the studio review route to put GRAVEHORN before the raw marble and
   forging, and retained post-NULLFANG optional Alpha.
2. Corrected the story script, comic parity audit, and cave ledger to place
   CHIME before TALLYMAN and identify TALLYMAN as an Agent.
3. Corrected the panel library and migration order so CHIME precedes the legacy
   `sage` save ID; no existing save key or asset was removed.
4. Marked `tests/caves-ch1.cjs` accurately as staged state-injection evidence,
   not an uninterrupted real-input run.
5. Expanded `story-authority-contract.cjs` across runtime/human route, cave
   evidence wording, comic audit, replay ordering, TALLYMAN identity, and all
   five existing manhwa locales.
6. Replaced the obsolete Sage-before-CHIME `script-route` assertion with the
   current GRAVEHORN→marble→forge→CHIME→TALLYMAN route contract.
7. Removed the now-unused published `sage_bell.webp` derivative after the
   corrected post-CHIME TALLYMAN sequence stopped referencing it. Its original
   fired source remains archived at
   `assets/source/manhua/ch1/game/sage_bell_asfired.jpg`.
8. Strengthened `studio-authority-contract.cjs` with the full
   GRAVEHORN→marble→forge route.
9. Rebuilt the four HTML variants and app package.
10. Regenerated **no** image, animation, audio, or video asset.

## Findings

| ID | Sev | Status | Consequence/evidence | Acceptance |
|---|---:|---|---|---|
| `REVIEW-ROUTE-DRIFT-1216` | P1 authority | **fixed + contract** | Review docs placed forging before the soldier guarding the stone. | Expanded story/studio contracts remain green. |
| `HUMAN-STORY-AUTHORITY-1215` | P1 | **fixed source, live parity open** | Script, parity audit, caves, and panels disagreed with machine/runtime order. | One page→beat→room→trigger→asset→state matrix plus continuous run. |
| `CAVE-LEDGER-CANON-1215` | P1 evidence | **fixed source + contract** | Ledger claimed player interaction despite injected saves/rooms/flags and used stale order/identity. | Contract remains green; separate ordinary-input census still required. |
| `MISSION-ATOMIC-REWARD-1216` | P1 | new/open | Alpha completion and Ratchet restoration persist in multiple steps; failure can durably omit later rewards/flags. | One cloned-save transaction per event, rollback tests at every former write, partial-save migration. |
| `VOLT-AUTHORITY-1211` | P1 | open | Canon/shop say purchase; `opExplain` gifts `heal`, `pack`, and `tutBuy`. | One owner-approved acquisition model across runtime, text, migration, and tests. |
| `OBJECTIVE-RECALL-1211` | P1 | open | HUD and map use different resolvers; pause lacks what/why. | One localized what/why/destination record through reload/language change. |
| `TALLYMAN-RECOVERY-1211` | P1 | open | Generic calm branch returns before intentional friendly Agent behavior. | Persisted kneel→rise→intentional walk/help with live grounding and reload proof. |
| `CAVE-MEANING-1211` | P1 | open | FS3, SW6, and SW8 have no unique visible reload-persistent consequence. | One distinct action-earned outcome each; preserve F5 `humSeal2`. |
| `GENERIC-BODY-CONTACT-1207` | P1 | open | Boss full-body fallback can damage during tell/rise/recovery. | Positive per-kind contact-window table; safe non-contact overlap. |
| `BOSS-RATE-PARITY-1211` | P1 | open | Major boss harnesses are predominantly fixed at 60 Hz. | Seeded state/contact/damage/terminal equivalence at 30/60/120 Hz. |
| `TALON-TURN-1211` | P1 | open | `Math.max(0.35, Math.abs(fv))` visibly risks paper-card collapse. | Volume-preserving turn with stable COM, feet, optic, collider. |
| `EYE-AUTHORITY-GAPS-1214` | P1 | open | Three displayed hostile pose sets lack pixel-measured anchors. | Measure 12 wolf-roll + two TALLYMAN hit points; do not guess/regenerate. |
| `EYE-CURE-CONTRACT-1214` | P1 | owner decision | Runtime stops emission and fades born wisps ≤1.875 s; later handoff asked same-step purge. | Choose fade or immediate clear and align runtime/tests/checkpoint. |
| `FILM-AUDIO-OWNERSHIP-1213` | P1 | open | Ritual media has AAC, but runtime force-mutes the film. | One audio owner; no hard cut, double score, silence gap, or skip mismatch. |
| `ACCESSIBILITY-1211` | P1 | open | Root remains `lang=en`; main canvases expose no semantic status surface. | Five-language lang/dir + keyboard/AT/RTL/high-contrast verification. |
| `B4-MIGRATION-1213` | P1 evidence | static pass/live blocked | Version-4 wall migration is contract-tested, not traversed from a real legacy save. | B3→B4→B5, perches, death/pouch/reload on serialized v3 save. |

## Caves, manhwa, animation, and VFX

| Area | Current evidence | Verdict |
|---|---|---|
| CV1–CV3 | GRAVEHORN guards the marble; burst extracts it; Ratchet forges | meaningful, source-correct; continuous traversal blocked |
| CHIME→TALLYMAN | blade opens climb; bell unlocks quarry ring; Agent points to NULLFANG | source/docs/panel order corrected; live blocked |
| Optional Alpha | quest offer is post-NULLFANG and den is outside main route | static contracts pass; live route blocked |
| FS3 / SW6 / SW8 | encounter or rest plus generic reward | open: unique persistent outcomes absent |
| Manhwa | edition and episodes remain WIP/draft | HOLD; no page certified at gameplay/phone size |
| Hero | `hzd_8yaw.webp`, 8 painted yaw views | native fidelity reference only |
| Alpha / pack | 16-cell purple heavy prowl vs 10-cell smaller red stalk | rank distinction reads natively; live motion blocked |
| TALONHOST | 8-cell run and 120 validated optics | strong native art; turn squash open |
| Infection VFX | ordinary red; boss/miniboss/Agent/Sage purple; 1.125–1.875 s; capped 90/170/260/320 | bounded source; three anchors/live ending open |
| Purification | 1.6 s hold, white gather/slash, flash/freeze/shake, dark extraction, gold return | source-authored; live timing/audio blocked |

Native sheets are not proof of gameplay-scale animation. Grounded paws/feet,
scale pumping, eye-trail occlusion, finite endings, and cinematic fade quality
were not approved in consecutive rendered frames.

## Implemented / tested / inspected / integrated / deployed

| State | Result |
|---|---|
| Implemented | authority/document/panel corrections and fail-closed contracts only |
| Tested | install, build, pack, browser-free impacted contracts; full audit attempted |
| Visually inspected | native hero, Alpha, pack, TALONHOST sheets; no live gameplay-size approval |
| Integrated | no |
| Deployed | no |

## Commands and outcomes

| Command | Outcome |
|---|---|
| `npm ci` | pass, 161 packages |
| `npm run build` | pass, four HTML variants |
| `npm run app:pack` | pass, 304.3 MB package |
| `node tests/story-authority-contract.cjs` | pass |
| `node tests/studio-authority-contract.cjs` | pass |
| impacted browser-free contracts | pass |
| full `tools/studio/audit.py --profile full` | 377 checks: 49 pass / 328 fail; 325 failed before page creation at missing Chromium; three static fallout failures were fixed afterward |
| final explicit impacted subset | 18/18 pass, including build, server identity, authority, route, archive, size, quest, Alpha, TALONHOST, landing, combat, and repair contracts |
| `git diff --check` | pass before report generation; rerun at publication |

Repeated browser-launch errors are one environment blocker, not hundreds of
distinct gameplay regressions and not gameplay passes.

## Integration priority

1. Integrate this verified review branch once; never use December 12.
2. Preserve the corrected route and expanded contracts.
3. Make Ratchet/Alpha mission transactions atomic and migrate partial saves.
4. Resolve Volt Pack and eye-cure authority decisions.
5. Implement objective recall, intentional TALLYMAN recovery, and meaningful
   FS3/SW6/SW8 outcomes.
6. Replace generic boss contact and add 30/60/120 parity.
7. Fix TALONHOST turning without regenerating approved art; map only the three
   measured eye gaps.
8. Establish ritual audio ownership and accessibility semantics.
9. Restore a real browser payload, rerun staged checks, then perform a separate
   cleared-storage ordinary-input campaign.
10. Complete physical touch/controller/audio/haptic/RTL/AT gates before
    reconsidering HOLD.

This branch is review-only. It was not merged or deployed.
