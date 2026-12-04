# The wake room: the first thirty seconds, played

## AS BUILT (2026-12-03, `js/wakeroom.js`, `tests/wake-room.cjs`)

The owner's order of 2026-12-03 supersedes the beats below where they differ. One room (W1, one screen and a bit,
close up like Ratchet's den), a painting with depth (wake far + mid planes), the Cradle in the middle of it:
1. **Black.** The bulb hung over the Cradle flickers on in the dark, burns, over-brightens and **breaks** (recorded
   glass), its burst throwing an arc down the cable (wake.prop.bulb, wake.fx.bulb_burst).
2. The **surge** runs down into the Cradle's pod (wake.fx.surge, a recorded arc); the **machine starts** (recorded) and
   its **gauge fills red, amber, green** (the gauge light on the pod, then the Cradle's full state).
3. **Her eyes open** and the black fades into the room's light with them. She **looks round** (her trills).
4. **STAND** — her interact key, shown as the picture of her own key or button (js/glyphs.js): she sits forward and
   gets down onto her feet.
5. **UNPLUG** — the same key again: her hand to her shoulder, the plug pops with a spark at her back, the Cradle lets
   its cables hang.
6. **MOVE**: her first steps are the unsteady ones. Off **either edge** the room goes dark, and on the road (W2) the
   storage's hatch, in the background, opens and she comes out of it on all fours and stands up. JUMP, the first
   fight and the gates go on as before.

The five wake pages are gone from the game. The opening film still plays before it (title → film → difficulty →
the black of the wake). Her name (Haya) is not shown: she does not know it yet.


The owner's order, 2026-12-02: *"start the game with the character being on the chair, using the artwork of the comic
... to generate the scenery where the character wakes up, short happens, in the wiring that produces the surge in
electricity that wakes up the character from its slumber, while asking the player to press a certain key to unplug
from the mainframe and then start moving and go out ... its own graphics from the background, its own graphics in the
terrain, the chair, the charging pod, that should look similar later on in all the other charging bots that we find
that we use for saving ... This could be the standard."*

The prompts are in `docs/logbook/web/wake_room.md` (`tools/wake-web.cjs`).

## What it replaces

Today the game opens on five comic panels: she is in the chair, her eyes open, she sits up, she unplugs, the room is
quiet. Then she is held still for two seconds. The player watches her wake and is given her body afterwards.

From now on **the player wakes her**. The comic's panel of her in the chair becomes the room's look. The five panels go
once the room plays them, because the ledger says no comic where the game already shows it.

## The hook

She was not lost. **She was stored.** The Sleep Storage is where the city put its old legacy robots to sleep when newer
ones came. It holds row after row of charging chairs, and every one of them is empty and dark except hers. Something
came for all the others; it missed her because she was asleep.

She does not wake because anyone came for her. **She wakes by accident.** A cracked pipe has been dripping onto a frayed
cable junction above her chair for who knows how long. Tonight a drop lands on the bare wire. The short sends one surge
down the cables into the chair, and the chair, doing the only thing it was built to do, wakes its sleeper.

That is the first thing the player learns without a word: the world is broken, everyone else is gone, and she is here
by luck.

## The beats, panel by panel from the comic we agreed (owner, 2026-12-02)

The game starts here: no film first. The comic's five wake panels (`w_cradle`, `w_eyes`, `w_sit`, `w_unplug`,
`w_quiet`) are recreated in the game with her own moves, and then they go.

| beat | the comic | in the game | her art |
|---|---|---|---|
| 1 | `w_cradle`: asleep, curled in the chair, cables in her back, a shaft of light | the Sleep Storage, dark; the only occupied Cradle; a drip, and the short above her | `hero.sheet.wake` frame 1 on the Cradle |
| 2 | `w_eyes`: her eyes open | the surge runs down the cable into the pod and into her; she jolts, her eyes come on (the camera pushes in) | `hero.sheet.wake` 2-4 |
| 3 | `w_sit`: she sits up and looks at the light | she lifts her head, looks left, right, at her paws, up at the shaft of light | `hero.sheet.wake` 5-8 |
| 4 | `w_unplug`: the plug pulled from her back with a spark | **UNPLUG** on the interact key: she tugs, the plug pops with a spark, the cables swing | `hero.sheet.cable_tug`, `hero.sheet.unplug`; `wake.fx.unplug` |
| 5 | `w_quiet`: she stands on the chair in the light | she slides off, lands, stands; the room is quiet; the player has her | `hero.sheet.unplug` 5-8, `hero.sheet.first_steps` |

**Her voice: an echo of her wondering.** No words. Small sounds in the dark room, with a short metallic echo
because the hall is big and empty:
- a sleepy hum as she wakes;
- a questioning chirp when she looks around;
- a little effort grunt on the tug;
- a startled yip at the spark;
- a soft hum again when she stands.

They are recordings (the ledger): CC0 cat trills, chirps and mews, credited, through a short room echo and a light
metallic filter so she sounds like a small machine, at their measured level, heard over the hum of the room.

## Learning the moves on the way out

She learns by doing, in the order the way out asks for it, one word each, nothing held but the unplug:

1. **UNPLUG** (interact): in the chair. It is also the key she rests with at every Cradle.
2. **MOVE**: across the storage floor past the empty chairs (the step is done when she moves).
3. **JUMP**: a fallen chair across the aisle.
4. **OUT**: the round hatch jammed half open, daylight behind it.
5. On the road to the city (W2), as now: **the first fight** (her claws on one small hostile machine), then the
   gates.

The game has no crouch, ledge grab or wall cling at the start (the wall is earned later), so the opening teaches
only what she can do. **The opening film** no longer comes before the game. Proposed: it plays the first time she
steps out of the hatch into the daylight, as what happened while she slept. Your call.

## THE CRADLE: one machine, the standard

The chair she wakes in and the save points become **the same machine**:
- a reclined armoured charging chair on a swivel base;
- its **charge pod** built into its side: a column of brass rings and glass with a battery core and a gauge of lamps;
- the cables that plug into the sleeper's back.

Every save point in the game is a Cradle. Resting at one is sitting back in the chair she woke in. The gauge fills as
she recharges, and the player sees it is the same machine that saved her life. Today's dome-shaped pod goes.

The kingdoms' Cradles are the same design, worn by where they stand: moss on the meadow's, rust and water stains in the
Conduits, scorched in the Foundry, frosted in the Archives, crystal-grown in the Cache, waxed over in the Hum, overgrown
in the Nest.

## The art, in two rounds

- **Round 1** (`wake_room.md`, 15 blocks, every reference a real link):
  - the Cradle, dormant;
  - the room's concept painting, from the comic's panel;
  - its far and middle backgrounds;
  - its ground, wall, floor edging and roof edging;
  - its props;
  - the hatch she leaves by;
  - three effects: the short, the surge, the unplug;
  - her two moves: waking in the chair, and unplugging and getting up.
- **Round 2**, written once round 1's Cradle is in, so every Cradle is drawn from that one picture:
  - the Cradle lit;
  - the Cradle released, empty with its cables hanging;
  - the Cradle as each kingdom's save point.

## What it changes in the game (built when the art is in)

- **W1:** its own ground and edging, and its far and middle backgrounds. The chair stands at the left, the hatch at the
  right.
- **The opening:** the wake is played; the five wake panels and the two-second hold go.
- **Every save pod** becomes a Cradle: the plate, its lit state while she rests, and its gauge filling.
- **Text:** the one word, UNPLUG, in `js/i18n.js` in five languages.
