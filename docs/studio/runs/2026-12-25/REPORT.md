# CLAWBYTE senior studio review — 2026-12-25

## Decision: HOLD — P1

Production `main`, `odyssey` and `claude/clawbyte-repo-migration-byhyl8` were all
at [78656098](https://github.com/zaferdajani/HZD-99/commit/78656098f641ea0dbc2ca9a74c1a524c9724bf84),
unchanged since the [December 24 report](https://github.com/zaferdajani/HZD-99/blob/28df086c3bb7c2641016f35d6373d6621d51f9e0/docs/studio/runs/2026-12-24/REPORT.md).
The fresh `codex/studio-review-2026-12-25` branch starts clean at Dec24 review
`28df086c3bb7c2641016f35d6373d6621d51f9e0`, tree
`073249105889be8f522889556620c05008efa0d4` (two review-only commits
ahead, zero behind production). This preserves the verified bystander rescue
fix without implying it shipped. Main has both studio inputs; its role 6 ordering
predates the canon/runtime CHIME → TALLYMAN order. No production merge, no Pages
or app deployment, no live-site claim.

## Changes verified on this candidate

Candidate [source commit](https://github.com/zaferdajani/HZD-99/commit/6e641ab4f43998a8b1f7f650e85dbac60fa7f767).

| Finding | Baseline reproduction | Candidate and acceptance |
|---|---|---|
| `EYE-CURE-CONTRACT-1220` — fixed in candidate, VFX/combat | Running the actual `purificationRestoreStage()` with a seeded purple wisp dropped the pool for that owner 1 → 0 immediately and deleted owner tracking. | `js/purification.js` calls `infEyeStopEmission()` instead. That clears the render anchors/emitter debt without killing already-born wisps or unregistering the owner. VM measured 1 immediately, 1 at 250 ms, 0 by 113 ticks (1.883 s at 60 Hz); no extra birth or glow; subsequent owner removal still purges. No change to reward, film, room cleanup, or the 1.875 s lifetime cap. |
| `TALLYMAN-CHIME-CUE-1225` — fixed in candidate, cinematic/mission | Running actual `panelsList()` with CHIME defeated still returned `pc_s_point`, which in all five locales tells the player to climb toward the already-silenced bell. Only the following bell panel was gated. | `js/panels.js` gates both obsolete directions on `!bossChime`. The four story panels remain; legacy pre-CHIME reads retain both directions. Dialogue and approved panel art unchanged. This fixes the in-game sequence rule, not the separate draft reader chronology. |
| `AGENT-BYSTANDER-GO-HOME-1224` — preserved, review-only | Dec24 staged baseline: GA1D resident vanished and reappeared without an individual rescue record. | Dec24 remains parent: area-calmed residents stay, direct sword rescues fade and stay gone, body smear is cleared independently of eye wisps. Re-run `sage-quiet` and `story-rescue` on the Dec25 build; see final results below. |

Before patch, `node tests/studio-transitions-contract.cjs` exited 1 with
both expected failures; after patch it passed. Its production-function
contexts are isolated fixtures, not playthrough. The staged browser test
`infection-eyes` additionally exercises rendered motion and the actual
restoration helper with a seeded cured state. Duration is **active simulation
time**; CUT/DIALOG can pause that clock. The change does not claim residual
wisps are visible after every real cinematic or alter the clock under video.

## Fifteen senior verdicts

Parallel responsibilities grouped 1/3/6/9/13, 4/5/8/10/12, 2/7/11/14/15.
Verdicts are independent of the aggregate PASS/FAIL on scripted tests.

| # | Responsibility | Verdict and evidence |
|---|---|---|
| 1 | Cinematic Designer | P1 open. Ritual element is forced muted; skip/error recovery and fade/score ownership not heard on a device. |
| 2 | Player Systems | P1 open. Normal free Pack and spare differ from the interrupted-v3 purchase/omitted-spare paths; HUD and map can disagree. |
| 3 | Quest Craft | Partial. 15 staged room inventories, 25 floor definitions; chest type is not proof of distinct payout. |
| 4 | Encounter Designer | P1 open. Shared boss AABB uses exclusions, not explicit damaging poses. Staged contact is not full-fight fairness. |
| 5 | Boss Designer | P1 open. TALONHOST can narrow to 35%; complete 30/60/120 Hz fight comparisons absent. |
| 6 | Campaign Mission Director | P1 open. Intended CHIME-before-Agent sequence preserved; Alpha still accessible before NULLFANG. |
| 7 | Mission Producer | HOLD. Candidate based on exact current production plus Dec24; default-enabled QA landing cannot certify progression. |
| 8 | Character Artist | Partial. Original lion and wolf silhouettes and optics inspected in assembled gameplay views; paw occlusion and continuous motion still unresolved. |
| 9 | Cinematic Director | Partial. Fixed TALLYMAN runtime misdirection; seven separate draft reader chapters still have known parity issues. |
| 10 | VFX Artist | Partial. Candidate fixes dropped wisps at restore; TALONHOST/20 other anchors and mid-session setting transitions still open. |
| 11 | World Systems | P1 open. Widened B4 old-wall migration not present; Aerie two-rim implementation differs from three-perch brief. |
| 12 | Combat Engineer | Partial. Impact and staged movement evidence, no physical feedback or terminal fight parity. |
| 13 | Mission Engineer | P1 open. Ratchet split writes and Alpha durable offer/reward/bow boundaries need idempotent recovery. |
| 14 | NPC Engineer | Partial. Distinct bystander and personal rescue retained; generic TALLYMAN calm walk is not an authored persisted rise/help. |
| 15 | UI Engineer | P1 open. Root language/canvas focus fixes remain unintegrated; raw `{INT}` visible in ritual prompt; physical touch/AT unverified. |

## Open integration checklist

| ID / owner | Reproduction and effect | Acceptance |
|---|---|---|
| `ALPHA-PRE-NULLFANG-1224` P1 / campaign | `game.js:3242–3246,3362–3363,13137` and `wolves.js:916`: forge/booth and door check blade without `bossGlitch`. An approved-order lock is bypassed; Dec24 VM proved early offer. | Require NULLFANG in all offers/entrances without trapping legacy occupants; compare fresh/old saves and retain optional post-lion route. |
| `VOLT-GIFT-SWEEP-1218`, `MISSION-ATOMIC-REWARD-1216`, `OBJECTIVE-RECALL-1211` P1 / player & mission | `opening.js:213–228`: durable explanation/errand before Pack, then durable Pack before spare. v3 `opTold` prevents replay. No-Pack snapshot can hit `opPackTalk`; HUD marble vs route Pack. Source isolates second no-spare snapshot; not observed as a fresh-run failure. | Fault-inject both writes; atomic idempotent free Pack, spare and quest; one localized objective source. |
| `ALPHA-OFFER-ATOMIC-1220`, `ALPHA-REWARD-ATOMIC-1218`, `ALPHA-BOW-CONTRACT-INVERTED-1221` P1 / mission | `wolves.js`, `game.js`, `packcall.js`: completion flags persist before presentation/reward/sequence finishes. | Resumable offer and ceremony, one reward transaction, save-injection before and after every phase; no duplicate cells. |
| `QA-LANDING-VOLT-DRIFT-1223` P2 / producer | `landing.js:45–66` is enabled for Robo and synthesizes Pack flags rather than invoking the earned gift. | Opt-in QA with separate slot, reuse real grants and compare actual progression. |
| `TALLYMAN-RECOVERY-1211` P1 / NPC | Dec24 staged walk verified; reload resets location/phase. | Persist purposeful rise/turn/help with clean feet and one map/cell grant. |
| `GENERIC-BODY-CONTACT-1207`, `BOSS-RATE-PARITY-1211`, `TALON-TURN-1211` P1 / combat + art | Shared `entities.js` body overlap; `talon.js` turn compresses to 35%; staged attack tests don't certify parity. | Explicit limb volumes and positive states; passive overlap safe; volume-preserving turns and fixed-seed full fights through purification. |
| `EYE-AUTHORITY-GAPS-1214` P1 / VFX | Latest source lacks prior measured TALONHOST patch and 20 roll/sit/TALLYMAN-hit anchors. | Port 120 measured TALONHOST anchors/purple remap; measure remaining 20 from approved pixels, no body-center guess. |
| `EYE-SETTINGS-TRANSITION-1225` P2 / VFX/performance | Source VM Ultra→low retained 320 live against cap 90, because pool recycling is not trimming; mid-trail reduced-motion change kept active smoke. Auto downshift/options can happen during play. | Verify mid-emission downgrade never exceeds selected budget, and reduced motion hides existing smoke as well as preventing new births. Don't regress retained fade for unchanged settings. |
| `B4-MIGRATION-1213` / `AERIE-PERCH-PARITY-1218` P1 / world | Dec24 old-v3 key probe created no widened-wall keys. Actual plate has two rims and high girder; third perch is a brief-vs-runtime question, not a proven broken collider. | Migrate a genuine old save and traverse after reload/death. Measure reachable art and tile row in actual arena before changing geometry; don't map high girder by a guessed row. |
| `FILM-AUDIO-OWNERSHIP-1213`, `COMBAT-DEVICE-EVIDENCE-1218` P1 / audio + combat | Muted ritual and missing end/skip/abort audio verification. | Keep approved film/score; own fade, duck and restore; verify named speakers, controllers and phone vibration. |
| `PURIFICATION-RAW-BINDING-1225` P2 / UI; accessibility P1 | Exact-source canvas call still renders literal `{INT}`; options, keyboard focus and language direction incomplete. | Resolve visible instruction to current binding in five locales; test remap, touch, accessible name, Arabic RTL, forced colors and focus on real devices/AT. |

## Cave and manhwa parity

| Surface | Current evidence | Next gate |
|---|---|---|
| A5/A7 | Staged lesson/Magnet/entrance; survey and read-before-ask payout. | Record interactions, payoff, persistence and return role per variant. |
| CV1/CV1B | Staged CV1 pocket awards scrap, not a life; CV1B charts quarry, no save pod. Today's uninterrupted run broke the side-mouth rubble, entered CV1B and read the quarry survey at 07:23; both `termRead` and `pgSurvey` appeared in the trace. | Fix stale cave docs and census predicate: a `chest:core` string alone must not pass as a beyond-scrap reward. The survey is a distinct verified action; the later rescue and reload effects still need coverage. |
| CV2/CV3 | Founding log and bench; GRAVEHORN and raw marble; return ring gated on forged blade AND CHIME. | Separate intended action and revisit from a successful staged room load. |
| GA1/GA1T/GA1D | Rest/shortcut/refuge log; TALLYMAN, map and visible calming, continuity fix candidate only. | Persist purposeful Agent help and confirm lane with real input. |
| A11/A12/A13; GA2/GA2T/GA2D | Coin, dash-star return, Servo log; den rest, separate ledger, LEASH fragment. | Verify actual rewards and post-lion gates in chronological input run. |
| 25 generated definitions | Floor geometry, not 25 unique live outcomes. `caves-ch1` asserts room inventory for 15 and can count any chest as meaningful. | Complete `CAVE-OUTCOME-CENSUS-1220`: actual room overrides (especially GB1), action, payout, persisted state/revisit and purpose. Preserve meaningful FS3 and SW6→SW7→SW8 approaches. |
| Runtime TALLYMAN sequence | Four original story panels retained after CHIME; pre-CHIME legacy directions remain. | Subjectively verify panel pace and dialogue in natural Chapter One. |
| Draft reader pages 12–13, 23–32 | Still conflict on Pack invoice, Agent/Sage identity and CHIME versus TALLYMAN order. 7 chapters and 29 referenced files validate structurally. | Per-page runtime behavior, earned gear, props, text and proof; rework only contradictory content. |

## Visual, performance and play evidence

Chromium 143.0.7499.0 headless, installed separately from game dependencies.
Build ID `647b6170fec0`.
Served candidate `index.html` SHA-256
`d527a2181a50df4b1e1057920989e890ecf484113f86f1e59711ec179926f488`;
capture server matched byte for byte. The shots under `frames/` stage boss,
position and pose and use the assembled Canvas renderer (not sprite crops).
Desktop is 960×540; emulated landscape phone is 844×390. Readable health
bars and silhouettes do not prove grounding, hitboxes, high-speed transitions
or real mobile performance. I opened all four captures: A4 foreground plants
still cover part of the attacking lion's legs; A10 has good wolf/Haya separation
against the dark ground, but the lit optic is small at phone scale. Each still
has one purple eye anchor. Injected objective/position in those frames is not
evidence of ordinary access. No game assets generated, redrawn or replaced.

The staged lion-motion trace ran the turn through cells 0–15, measured
30/27 wind-ups with none beginning mid-turn, and measured one pounce follow-up
as 367 ms recovery, 517 ms tell, 250 ms swipe. These are measured scenarios,
not every encounter or a device guarantee. The browser eye check sampled
56 red wolf wisps, 53 purple Alpha wisps and 52 purple NULLFANG wisps. At
guardian restore 52 → 52 immediately → 52 at 200 ms → 0 by the cap,
zero new births and no infected glow; separately verified room, removal,
teleport, low-tier and startup reduced-motion cases. Not a film-clock trace.

The fresh-save campaign is a separate one-context ordinary-keyboard attempt,
easiest preset, no segment or stop flags, no injected rewards/gear/positions.
No physical phone/controller/speaker, haptics, audible mix, assistive-device,
or 30/60/120 Hz full-fight claim.

| Ordinary run from a cleared profile | Evidence |
|---|---|
| Through opening, Servo and first-meeting | Letter and meeting panels triggered; battery repair, free Pack/spare, Cradle and monument completed. Same normal gift result as Dec24. |
| Quarry route | Broke A5 rubble, fought through CV1, read CV1B survey, crossed CV2. Two CV2 pod approach retries; [one captured frame](campaign-ordinary/frames/008-stuck-CV2.png) shows the raw-marble arrow, not a demonstrated blocked exit. The bot still reached the pod and saved at 09:36–09:44. |
| Final room | Entered CV3 at 09:46 and triggered GRAVEHORN's intro/objective at 09:55; farther than Dec24's CV1 cutoff. |
| Exit | Configured 10-minute limit; `result.json` wall 10:02, exit 1, `certified:false`, no deaths or page errors; seen letter/meet, not CHIME/Agent/Chapter Two. Raw marble, forge and later encounters were not reached. Two planner retries recovered; no permanent softlock proved. |

Replay: `env -u CAMPAIGN_SEGMENT -u CAMPAIGN_STOP CHROMIUM_PATH=/tmp/chromium
CAMPAIGN_VIDEO=0 CAMPAIGN_MAX_MIN=10
CAMPAIGN_OUT=docs/studio/runs/2026-12-25/campaign-ordinary
SERVED_IDENTITY_EXPECT="$PWD/docs/studio/runs/2026-12-25/automated/served-identity.json"
timeout 650 node tests/run.cjs campaign-ch1`. See the ordinary
[`campaign.log`](campaign-ordinary/campaign.log) and
[`result.json`](campaign-ordinary/result.json); this is not a staged pass.

## Evidence summary

`npm ci` installed 161 locked packages (exit 0, optional `ffmpeg-static`
install script withheld); `npm run app:pack` rebuilt four entrypoints and
packed 2,036 assets plus two app pages, 304.4 MB (exit 0).
`node tools/validate-comics.cjs` exited 0 (7 chapters / 29 references).
The following selected collector finished, exit 0: **16/16 named harnesses**
plus build, pack, and both served-build identity checks (20 passing entries
in `automated/results.json`). **Not** the full 363-harness audit.

```sh
CHROMIUM_PATH=/tmp/chromium python tools/studio/audit.py --profile focus \
  --output docs/studio/runs/2026-12-25/automated \
  --tests studio-transitions-contract infection-eyes sage-quiet story-rescue \
  caves-ch1 cave-ground tutorial-clarity story-order panel-continuity opening \
  purification lion-motion alpha-kit combat-impact-contract speed2 platform
```

This includes the direct rescue/purification reward tests, staged cave and
combat fixtures, source contracts, and scripted opening coverage. Speed
sampling is horizontal travel, not complete boss parity. Tests that rewrite
older evidence images locally did not replace any historical file in the
commit. Raw logs retain harness whitespace. The 15 verdicts, report and
single copyable prompt are review-branch artifacts, not a release.
