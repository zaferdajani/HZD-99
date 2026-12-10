# Single Claude integration prompt — 2026-12-10

You are integrating the senior studio review for `zaferdajani/HZD-99`.

Fetch `codex/studio-review-2026-12-10`. Read `docs/studio/runs/2026-12-10/REPORT.md` and `docs/studio/runs/2026-12-10/automated-final/` before editing. The pinned base is `fb4fadb9ae1c22fea829b6284f02a3e807e64073`, containing the latest TALONHOST motion sheets, aerie and B4/B5 seam commits. Preserve every newer commit and every completed/approved asset. Do not regenerate or replace the hero, NULLFANG, Alpha, pack, sword, crystal or the new TALONHOST motion/aerie art. Do not merge or deploy until the required release gates pass.

First integrate the review branch semantically, resolving conflicts in favor of newer production work while retaining these verified fixes and fail-closed contracts:

- chapter-one order is `forge → CHIME → TALLYMAN → NULLFANG → optional Alpha`; `alpha_pack` and every Ratchet/forge offer require `bossGlitch`; Alpha must never appear before NULLFANG;
- Landing Points is enabled only by `?qa=landing`, never on an ordinary title-screen production URL;
- quest payment builds a candidate save, grants/consumes/completes atomically, persists once and rolls back on failure; keep idempotent recovery for old `ratchet_forge` and `patch_harness` half-paid saves;
- Alpha's rescue bow persists immediately;
- TALONHOST uses shared guardian-purple infected-eye authority, blue after cure, 120 per-cell anchors across all fourteen strips, and the finite shared `infEyeArt` trail inside the exact sprite transform;
- keep bounded site-size handling for runtime-generated `ps_0..15` and `xb_0..15` glyphs;
- preserve and run `quest-payment-contract`, `alpha-bow-persist-contract`, `talon-eye-contract`, `alpha-order-contract`, `landing-release-contract` and `landing-story-order-contract`.

Then close the remaining P1 work in this order:

1. Restore a working pinned Chromium and rerun the full collector. Do not relabel launch failures as passes. Run staged scenarios separately from one uninterrupted ordinary-input Wake→Ratchet→CV1/CV2/CV3→forge→CHIME→TALLYMAN→NULLFANG campaign with no injected flags, inventory, teleports or direct state mutation. Reload after forge, TALLYMAN and NULLFANG.
2. Give purified TALLYMAN a deterministic authored `kneel → rise → walk/patrol/follow` lifecycle using the existing walk strip. Permanently disable hostile AI, projectiles and contact damage after cure. Persist/reconstruct the friendly state across room return and reload. The sage must not slide in kneel/sleep art.
3. Fix TALONHOST fairness. `tests/gauntlet/bots/brood_skilled.cjs` must decide only from 250 ms-delayed `ctx.seen`, never live `bo` state/position/HP. Replace generic body-overlap damage with named active contact windows; idle, tell, turning and recovery cannot hurt. Prove deterministic 30/60/120 Hz traces and three reader seeds.
4. Replace the 35%-width turn squash with authored turning that preserves body volume, silhouette and anticipation. Resolve the three-perch requirement explicitly; align visible perches with collision, test ordinary B3→B4→B5 and reverse traversal, remove dependence on a global 64 px transition lift, migrate the old 28–29 wall save state to the new 42–43 layout, and prove respawn/save recovery.
5. Clean only the cyan/green alpha fringe around TALONHOST head, wings and tail. Do not redraw anatomy or regenerate sheets. Verify the awake-frame foot baseline and all grounded cells at real 960×540 scale before changing offsets. Remove or constrain old `lairNest`/`eagleParts` fallback presentation so the old boss cannot flash on load/error paths. Reconcile provenance archives/manifests without changing approved runtime bytes.
6. Complete TALONHOST purification canon with an approved film and runtime return: Haya raises the earned marble sword; white snow-like motes gather; the blade becomes intensely white; she slashes; flash/hit-stop/shake lead to black; black-red virus energy leaves the living boss and is absorbed/neutralized by the sword; the same sage returns golden with calm blue eyes. Video and music fade naturally at the end. Skip/error/codec fallback grants exactly once and returns to the same golden friendly state. Do not present the old paw-touch film as complete.
7. Reconcile `docs/STORY_SCRIPT.md` (Iron Eagle/hanging/slamming) with runtime peregrine/falcon floor wake and stoop attacks. Add TALONHOST/B4 to the manhwa map or classify related images as non-runtime framing. Reconcile Draft 3 pages 24–27 and produce a cover+40-page ledger with hashes, runtime event, room/save state, required art/action, test, 960×540 capture and approval.
8. Give FS3, F5, SW6 and SW8 one persistent player-visible discovery, reward, relationship change or shortcut each, acknowledged before exit. Resolve Volt Pack purchase-versus-gift once across canon, runtime, objectives, five locales and tests. Add dynamic root `lang`/`dir`, a focusable labelled semantic game owner and bounded live DOM regions for objective, dialogue, prompt and critical status; verify with assistive technology.

Visual and sensory acceptance is mandatory. Capture hero, Ratchet, TALLYMAN, caves, Alpha and every TALONHOST state at real gameplay size. For infected creatures verify ordinary red and boss purple eyes remain attached through translation, scale, flip and airborne states; occluded eyes emit nothing; trails have finite birth/life/fade and clear immediately on purification. Verify touch, controller glyphs, audio mix and haptics on physical targets before making mobile/audio/haptic claims.

Run at minimum:

`npm ci`

`npm run app:pack`

all affected no-browser contracts and audit unit tests

`CHROMIUM_PATH=<working-pinned-binary> python tools/studio/audit.py --profile full --output <new-run-dir>`

The Dec 10 collector is not a gameplay pass: 372 checks were recorded, 47 static/non-browser checks passed, and 325 browser checks were blocked because `/usr/bin/chromium` points to a missing executable. If Chromium, physical hardware or approved cinematic assets remain unavailable, report those exact blockers and do not call chapter one, TALONHOST, art, mobile, audio, haptics or release complete. Push integration work to a review/integration branch for owner approval; never force-push, bypass protection or deploy production from this prompt.
