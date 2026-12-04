# HOARFROST — the ice griffin of the Peaks (mini-boss, the Frozen Archives)

**Size class: GIANT** (boss-scale §1): about 170 px tall standing and 260 px long against her 36 — a griffin at its own
size. Art class: whole-body strips from ChatGPT's fourteen move sheets (2026-12-03), every cell registered on one
root (its feet) by `tools/hoarfrost-cut.py`. Code: `js/hoarfrost.js` (its own machine, wrapping Boss
update/draw/die for this kind only). Room: **D7, the Peaks** — up the Cold Stacks' shaft (D4, two decks to the hole
in its roof at the top-left), 44 tiles wide, no decks, framed 15% in from whole and sliding sideways only (js/engine.js
`BOSS_FRAME_IN`). Harness: `tests/hoarfrost.cjs`; ladder: `tests/boss-ladder.cjs` I; bot `tests/gauntlet/bots/hoarfrost_skilled.cjs`.

## Signature and weak point

THE ICE DIVE: it climbs on its wings over her, hangs with its wings spread and folds them (the tell, 0.85 s; it
watches her and LOCKS at 60% of it), dives along a straight line so its talons land where she stood, and the ice
bursts there (the generated `dive_impact`, anchored on the ground, hurting while its spikes stand: 0.2 s). It
pulls out low with its wings flared: **the wing joints are bare** (1.25 s, 1.05 in phase two) — a blow at the
shoulders (where the wings meet the body: the cell's measured `wing` point, from above its feet line) lands whole.
Everywhere else its frost plates turn a blow to a tenth.

## The deck (no move twice running; the dive at least every fourth move)

| sentence | tell | blow (the drawn shape) | opening, rung |
|---|---|---|---|
| climb → hangwarn → dive → impact → bare → recover | 0.85 s hang, locks at 0.51 s | the diving body's own cell (2 cores); the impact's frame (1) | bare 1.25 s at the joints — positional (behind/over) |
| flingwarn → fling → fspent | 0.7 s, wings back | 3 feathers (5 in phase two), each its own arc to a spot 58 px apart round where she stood, landing together after 1.0 s, turning end over end (the strip's frames, by distance flown) | joints 0.5 s — conditional |
| rakewarn → rake → rspent | 0.6 s, rears | its cell's mask in its front 45% (the talons) | joints 0.45 s — conditional |
| beakwarn → beak → bspent | 0.5 s, head back | its cell's mask in its front third, above its middle: an answer to her in the air in its face, never to her on the ground | joints 0.45 s, from above only — positional |
| phase two: screechwarn → screech → climb → … dive | 0.7 s, rears | the screech's rings (generated), out from its beak along the line to her, turned down to her ground | none (a connector into the dive) |
| phase two: gustwarn → gust → gspent | 0.7 s, wings up | two hail gusts (generated) running along the floor at her | joints 0.45 s |
| phase two: the double dive (dive2) | as the dive | as the dive, twice — the first impact no opening | bare after the second |
| greed: hide → burst | four plate-turned blows inside 1.6 s (once in 7 s) | hail thrown both ways along the floor | — |

No tell is shortened in phase two. The hit-group break (6 whole blows inside 2.4 s) dazes it 2 s, open everywhere.

## Phases and the end

At half: the break — struck back on its haunches (hurt frames), then up, wings wide, it screeches (no blow). The
deck gains the screech, the gust and the double dive, and decides faster (0.45-0.65 s between moves).

The blow that would end it brings it to its knees (the `end` strip). She **purifies** it with the blade, the
sages' ritual (`js/purification.js`) — but a mini-boss pays no life (its `brOffer` wrapper takes the ritual's answer before
the sages' fork). Purified it rises, looks at her with its own pale-blue eyes (the `awake` sheet's first frames)
and flies off. It pays a cell, scrap, and **the Quill** (`rl_quill`, a piece of the Archives); and it names the
kingdom's agent: REDACTOR struck its name out of the Archives (`hf_pure`). `flags.bossHoarfrost` keeps it gone.

## Heard

Recordings only (`tools/hoarfrost-audio.py`, assets/CREDITS.md): a red-tailed hawk slowed to its size for the
screech and the wind-up (the wind-up climbs), giant wings for its strokes, ice and gravel for the impact, a sword's
swing and a plate scratch for the talons and the beak.

## Measured (tests/hoarfrost.cjs, 2026-12-04)

The reader: 3/3 won in 44-57 s, 0-1 cores lost, open 0.21-0.23 of the fight (the rhino: 0.82). The masher, the
back-bouncer and the heal-trader: never won (the closest left it at 87/368). Standing still anywhere on its floor
she is struck inside 25 s.

## Art still missing

`docs/logbook/web/griffin_more.md`: **griffin.sheet.turn** (it turns today by hopping and is mirrored at the top of
the hop — a flip) and **griffin.sheet.pure** (purified it uses the awake frames and flies off on the air sheet,
whose eyes are still purple). The screech sheet (special2) was drawn with pale-blue eyes, so its eyes change colour
when it screeches; that is the sheet as drawn.
