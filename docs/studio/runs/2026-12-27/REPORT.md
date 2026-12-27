# CLAWBYTE senior studio review — 2026-12-27

## Decision: HOLD Chapter One

Pinned [production `78656098`](https://github.com/zaferdajani/HZD-99/commit/78656098f641ea0dbc2ca9a74c1a524c9724bf84), integration `claude/clawbyte-repo-migration-byhyl8`, and `odyssey`: all the same commit, unchanged from yesterday. Both studio inputs are on `main`. Reviewed the repository authority, owner canon, role briefs, [pipeline](https://github.com/zaferdajani/HZD-99/blob/78656098f641ea0dbc2ca9a74c1a524c9724bf84/docs/studio/PIPELINE.md), [roles](https://github.com/zaferdajani/HZD-99/blob/78656098f641ea0dbc2ca9a74c1a524c9724bf84/docs/studio/roles.json), and the [Dec26 report](https://github.com/zaferdajani/HZD-99/blob/e2c17e6f42693825c4df8d94cb29f4fcfc73c9b2/docs/studio/runs/2026-12-26/REPORT.md). The role-6 brief and old cave ledger do not supersede CHIME-before-TALLYMAN.

`codex/studio-review-2026-12-27` starts at Dec26 `e2c17e6f42693825c4df8d94cb29f4fcfc73c9b2` (tree `53ff985f34050fa688a523cec6f6992df6f5fddb`). Candidate source [d82f351](https://github.com/zaferdajani/HZD-99/commit/d82f3518e5ae272ecb7513d882aaf7052f19511e) (tree `2a968dd8cdddbc757a34eed3bb89d491c789ab93`) retains Dec24–26 rescue, trail settings and touch prompt fixes. No raster, audio or video was generated, repackaged as new source artwork, or replaced. No merge, deployment, or live-build claim.

## Bounded changes and acceptance

| Finding / owner | Before | Candidate verification |
|---|---|---|
| `FORGE-HANDIN-CONSUME-1226` P1 / mission | `questPay` wrote done + consumed marble + IQ before the sword/camp write. Rejected writes could still play the acquisition. Old v3 reload didn't repair the partial state. | `questPayForge` builds a proposed snapshot; one `persist(snapshot)` commits bag, quest, blade, camp and IQ. Live maps keep identity; a failed write retains marble/active quest and opens no reward. Stale duplicate callback pays nothing. On read, only exact current-version Robo completion with proven GRAVEHORN win, extraction, done quest, no item and no blade is repaired, without IQ or a replayed film. Source contract exit 1 on parent / 0 on candidate ([before](forge-baseline.log), [after](forge-candidate.log)); assembled Chromium rejection, retry, duplicate and real reload produced the expected bytes ([probe](probe-staged.log)). Storage failure remains visible via the existing save feedback. |
| `EYE-AUTHORITY-GAPS-1214` P1 / VFX (TALONHOST portion) | Dec26 pose audit: zero reported anchor in 11 sampled TALONHOST poses; no optic-origin smoke. | Ported `assets/eyes-talon.json` byte-for-byte from [Dec14](https://github.com/zaferdajani/HZD-99/tree/4e742d653f92a19d7fb2cb03dc78b0794dc0882c): blob `2a56898cb52742fd0ce02ecdd61df4129423b65a`. All 14 approved strip blobs and the geometry metadata matched; FFmpeg verified all 120 anchors against source optic pixels. `drawTalon` now reports the sprite cell with its world transform; hot infection pixels use a cached purple runtime variant without editing the strips. Both actual rendered facings, one purple optic per frame, 23 wisps per viewport in the staged motion sample, and 23→23→0 at artificial cure over 2 s active time with no new births/optic glow. The color threshold is not a claim that every source pixel is recolored. |

Open under the same eye-family finding: NULLFANG has genuine unmapped front/back 16-cell turns plus remaining wolf roll/sit and TALLYMAN hit anchors. Do not transplant the unrelated older 24-cell turn map. B4 TALONHOST turn width, camera/foot staging, performance and contact rules were not changed.

## Fifteen senior verdicts

Design/campaign (1/3/6/9/13), combat/art/VFX (4/5/8/10/12) and player/world/UI (2/7/11/14/15) were grouped across three independent read-only reviewers; producer consolidated and ran the candidate.

| # | Responsibility | Verdict |
|---|---|---|
| 1 | Cinematic Designer | Issues: forge grant now precedes playback safely; late skip/decode may still lose the acquisition confirmation. Verify natural, skip and error paths separately. |
| 2 | Player Systems | Issues: forge case addressed; battery/spare and free-Pack split saves still need recovery. The guided opening does not prove storage resilience. |
| 3 | Mission Designer — Quest Craft | Issues: CV1B survey is distinct; five later `t5` copies share CV2's read key. Wrong “Open” extraction cue and unrelated Scrapplate chip remain. |
| 4 | Principal Encounter Designer | Issues: source predicate still permits passive lion daze/recover/crouch and TALONHOST swoop-warning overlap damage. No gameplay damage changes in this patch. |
| 5 | Boss Designer | Partial: authored lion wind-up and distinct wolf attack coverage are staged; no complete seeded 30/60/120 Hz fight verdict. |
| 6 | Mission Designer — Campaign | Issues: Alpha still offered pre-lion. New exact-source fixture identified silent activation when Ratchet's active deep errand overwrites the offer. |
| 7 | Mission Producer | HOLD: separate review branch, no production changes. Default-visible Robo QA Landing uses `_land` but grants synthetic progress and cannot certify order. |
| 8 | Character Artist | Partial: unchanged sprite sheets; current TALONHOST optic legible on desktop, small against B4 metal backdrop on phone. Prior lion lower-leg occlusion and falcon turn narrowing remain. |
| 9 | Cinematic Director | Issues: contact and equipment shots checked structurally; older reader Pack, agent sequence, cable/lift/placement gaps still lack equivalent playable staging. |
| 10 | VFX Artist | Improved: mapped TALONHOST optics, finite cleanup proven in isolated staged motion; lion turn cells and other uncovered assets remain. |
| 11 | Technical Director — World | Issues: Dec26 assembled cave inventory not a unique reward census. B4 legacy wall and Aerie perches not changed. |
| 12 | Gameplay Engineer — Combat | Partial: arithmetic and selected attack/impact traces, not full reaction-lag parity or physical sound/haptics. TALONHOST skilled bot reads live state, not delayed `ctx.seen`. |
| 13 | Gameplay Engineer — Mission | Candidate pass for the specific forge transaction and exact v3 recovery; Alpha and NPC multi-write gaps open. |
| 14 | Gameplay Engineer — NPC | Issues: source mock storage still leaves Ratchet/Servo dark with spent cell or awake with no owed scene. No broad migration inferred from zero battery count. |
| 15 | Lead UI Engineer | Issues: CV3 generic Interact remains on desktop and touch. Prior localized Purify copy retained; real accessibility, RTL and physical hardware not certified. |

## Remaining findings → acceptance

| ID and severity | Evidence and acceptance |
|---|---|
| `NPC-CELL-COMMIT-1226` / `VOLT-GIFT-SWEEP-1218` P1 | Mocked actual save functions: consumption can survive before wake, and wake before owed release/intro. Gift can save explanation before Pack or Pack before spare. Commit consumption/revival/owed beat and free Pack/spare exactly once. Ratchet repair fixtures must use real `cell,positive,negative,bridge` keys, not the Dec26 length-only placeholders. Without uniquely identifying evidence, do not infer a failed Servo wake from zero generic cells. |
| `ALPHA-PRE-NULLFANG-1224` / `ALPHA-OFFER-HIDDEN-1227` P1 | Yesterday's uninterrupted play saw the early offer after forging. Today, exact `doInteract` with mocked active deep quest marked `alphaLead`/active without displaying the lines, both pre/post-lion (`game.js:3362,3384–3404`). Gate new forward legs A2→A10R and A10R→A10 on lion + blade and make the prompt agree. Preserve earned Alpha state and safe legacy exits, existing active-fight seal, one visible offer even with a competing errand, and exactly-once award/bow. |
| `POST-LION-CAMP-HATCH-1227` P2 | `sl_ratchet_conduits` in all five `i18n.js` locales points to old camp climb after `bossGlitch`; actual `GATE_STORY.A4` is the ring under the lion's rock, via A14→B1. Test the localized advice against physical traversal; fix prose without reverting the route. |
| `MARBLE-PILLAR-CUE-1226` P2 | Dec26 ordinary shot shows E—Open and competing V—Scrapplate. Charge/release is the real action (`entities.js:3669–3696`); touch Interact highlight separately follows `G.near` (`touch.js:327`). Show authored remapped `{ATK}` guidance, give objective priority without deleting the Scrapplate lesson, retain GRAVEHORN and charge rules. Ratchet's standing greeting also asks for the marble during valid handover; skip that one stale greeting, not the hand-in. |
| `CAVE-LOG-REPETITION-1226` / `CAVE-OUTCOME-CENSUS-1220` P2 | CV2 and five later tunnels share literal `t5` and `termRead[5]`, only CV2 probe sets beacon. Give lore/action and unique read ids where warranted; explicitly classify purposeful transit. Test outcome + reward + save/revisit, not static chest IDs. |
| `EYE-ROSTER-FACING-1226` P1 | [Exact `beastTurnState` probe](probe-lion-turn.log) with roster's changed `dir/faceVis` but unchanged `face` selects `beastStudioTurnFront` cell 0. Settled face with all three fields aligned does not select a turn; the away turn selects `beastStudioTurnBack`. Measure real front/back art, explicitly verify actual facing and both natural turn directions; don't loosen a coverage assertion. |
| `GENERIC-BODY-CONTACT-1207` / `TALON-TURN-1211` / `BOSS-RATE-PARITY-1211` P1 | Active volumes and positive hit states, inert rest/telegraphs, planted supports, full-volume falcon turn vs current 0.35 width floor. Keep approved assets. Compare full fights at 30/60/120 Hz with a truly delayed reader and physical audio/haptics. Cached recolor copies can consume memory; no iPad first-use cost or GPU profile. |
| `B4-MIGRATION-1213` / `AERIE-PERCH-PARITY-1218` P1 | Two playable dish perches vs three in handoff; B4 wall widening has no validated old-save migration. Validate old serialized key and ordinary player path without shifting collision to match an unverified picture. |
| `TALLYMAN-RECOVERY-1211` / `FILM-AUDIO-OWNERSHIP-1213` P1 | Author and persist purposeful rise/turn/help separately from fragment payout; retain Dec24 residents and Dec25 panels. Ritual clip is muted and music owned by game. Verify audible fade and restore on end, skip, error and abort; keep approved score and film. |

## Caves, manhwa and visuals

The [Dec26 staged 25-room inventory and direct terminal evidence](../2026-12-26/cave-inventory.json) still matches unchanged cave source. Today’s `cave-ground` and `caves-ch1` are geometry and selected staged action gates, not a fresh full cave census.

| Surface | Evidence / requirement |
|---|---|
| A5, A7, CV1, CV1B | Magnet and quarry entrance, A7 read-before-ask; CV1 pays scrap despite `chest:core`; CV1B charts four rooms and has no Cradle. Keep them distinct and correct old ledger. |
| CV2, CV3 and return | Founding log/beacon & Cradle; GRAVEHORN guards raw pillar. Blade-only ring is locked, blade+CHIME opens the GA1T path. Cue/readability and post-return real-input proof remain. |
| GA1/T/D, A10→GA2/T/D, A11–13 | Rest, Refuge and Warden logs, map-TALLYMAN and LEASH; pocket relics/Servo log. Full rescue/payout/revisit not verified across each. |
| GB1 and later networks | Live Robo sewer override: Rivet’s shell-gated passage and UNDERTOW. Later rest/tunnel/chamber repetitions require differentiated clues/payoffs; preserve purposeful FS3/SW6–8 traversal. |
| Manhwa | Letter/staging and post-CHIME runtime panels tested separately. Draft pages 12–13 still imply purchase; 23–32 use older CHIME/Agent chronology and uncertain cable/lift/prop staging. Map each panel to earned gear, room, interactive trigger and runtime equivalent; structural 7-chapter/29-reference pass is not parity. |

I inspected fresh B4 [desktop 960×540](frames/desktop-talon.jpg) and [emulated phone 844×390](frames/phone-talon.jpg) scenes. The falcon silhouette and thin violet line separate on desktop; on phone the line and armor caption are small and close to the nest’s busy edges. The [staged cure desktop](frames/desktop-cured.jpg) and [phone](frames/phone-cured.jpg) are effect snapshots, not ordinary post-ritual behavior. Compared previous [lion](../2026-12-26/frames/phone-A4.jpg) and [Alpha](../2026-12-26/frames/phone-A10.jpg) captures. Lion lower paws still read poorly against foreground; Alpha has a distinct silhouette but small optic. No complete animation/contact, physical phone/RTL screen reader, audio/haptic, or frame-rate certification.

## Verification and fresh-save scope

Locked npm install; Chromium 143.0.7499.0 headless. Candidate build `c404f48723b1`; served `index.html` SHA-256 `dfe2e037706336be488f2d788cfef696efc81c461d6d58c36b425d7980fec730`. [Identity](automated/served-identity.json) and [test results](automated/results.json) pin the served candidate. The standalone staged probe and the uninterrupted run use the same built HTML. The collector began with the candidate source on the Dec26 checkout; the captured source commit contains those exact build inputs.

Focused collector exit 1: **18/20 named checks passed**, build and start/end served identity passed. Separate `node tools/pack-www.cjs` exit 0 (2,037 assets + two app pages, 304.5 MB); `platform` and [`one-scope`](one-scope.log) passed. The full 366-harness run was not completed. Candidate `infection-poses` turned yesterday's 11 TALONHOST failures into all six anchors per pose (66/66), each with movement smoke and at most 0.3 world px from visible body in the sweep. The same sweep failed FURNACE CHOIR `atlas:idle`: `99.0` in three left samples on both candidate runs. This is the harness sentinel for **no solid pixel in its search window**, not a measured 99 px offset. The [isolated atlas check](atlas-targeted.log) passed, worst 1.4 px; in the [pinned full parent comparison](pose-parent.log) atlas passed and TALONHOST still failed. Treat this as a candidate sequence-dependent failure until diagnosed; don't claim universal coverage. `infection-roster` still fails the NULLFANG forced-turn sample (41 kinds). See the [candidate repeat](pose-repeat.log).

Replay focused verification (not the full suite):

```sh
CHROMIUM_PATH=/tmp/chromium python tools/studio/audit.py --profile focus \
  --output docs/studio/runs/2026-12-27/automated \
  --tests studio-forge-save-contract talon-eye-contract studio-settings-contract \
  studio-transitions-contract campaign-contract infection-eyes infection-poses infection-roster \
  repair-browser caves-ch1 cave-ground den-gate story-order panel-continuity textreveal \
  purification purification-controls lion-motion alpha-kit combat-impact-contract
```

The staged desktop/phone and storage probe uses `CHROMIUM_PATH=/tmp/chromium GAME_URL=http://127.0.0.1:18427/index.html node docs/studio/runs/2026-12-27/probe-staged.cjs` against `TEST_PORT=18427 node tests/serve.cjs`. `node tools/validate-comics.cjs` exit 0 (seven chapters, 29 references).

### Uninterrupted ordinary input

One cleared browser context, actual keyboard events only, easiest in-game difficulty, no segment/stop flags or injected checkpoints/equipment. Bot read-only observations drive controls; not a human blind-test, physical phone, or FPS benchmark. Unrelated staged checks use separate browser profiles.

| Time | Observed progression |
|---|---|
| By 03:38 | Cradle, gate, letter, four-part board, Ratchet revival, free Pack/spare, Cradle lesson, Volt Burst/monument, Servo, first NULLFANG meeting. |
| 05:23 | Read the CV1B quarry survey; paper/maps state updated. Returned via CV1 toward CV2. |
| 06:31–07:58 | CV2 pod approach retry and repeated healing with no expenditure at low host simulation rate. Runner uses 1.5 s wall time per hold; game requires 0.85 s simulated time. At observed ~0.49×, 1.5 s may produce only ~0.74 s of progress. Same run later healed from 3 to 5 cores without a reset or injected state. Treat this as a likely timing weakness in the runner, not a softlock. |
| 09:04 onward | Runner logged zero horizontal speed at CV2 `x=1925` while holding Right: 3/7 cores, 66 volts, crawler 25 HP at `x=1984`, next to the bench. The runner's edge-distance formula yields about 47 px, above its 40 px switch to attack. Its generic-threat branch renews the navigation stall clock. This accounts for an approach-only loop in the trace; it does not prove why the character stopped or that a human cannot jump, turn, retreat, or attack from there. Replay that approach with those inputs before changing game collision or reach. |

**Timed out at 15:00, exit 1; Chapter One not certified.** The [trace](campaign-ordinary/campaign.log), [machine result](campaign-ordinary/result.json), and [final 1280×720 frame](campaign-ordinary/frames/009-end.png) agree on the CV2 stop with “Find the raw marble” still displayed, the Cradle offering `E — Rest`, and the nearby crawler still alive. Three milestones cleared (`opening`, `servo`, `first-meeting`); letter 5/5 and first encounter 3/3 panels observed, no recorded order error, zero deaths, zero uncaught page errors and one logged navigation retry. No entry to CV3, GRAVEHORN, forge, CHIME, TALLYMAN, final NULLFANG fight, purification, rock ring, or Chapter Two teaser on this fresh-input run. Unlike the Dec26 ordinary run, which reached CHIME after forging, today’s verified forge and cure evidence is strictly staged.

```sh
env -u CAMPAIGN_SEGMENT -u CAMPAIGN_STOP -u CAMPAIGN_SKIPFILM \
  CHROMIUM_PATH=/tmp/chromium CAMPAIGN_VIDEO=0 CAMPAIGN_MAX_MIN=15 \
  CAMPAIGN_OUT=docs/studio/runs/2026-12-27/campaign-ordinary \
  SERVED_IDENTITY_EXPECT="$PWD/docs/studio/runs/2026-12-27/automated/served-identity.json" \
  timeout 955 node tests/run.cjs campaign-ch1
```
