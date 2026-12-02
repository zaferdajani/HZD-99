# The wake room: the first thirty seconds, played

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

## The beats (about 30 seconds, no text but one word)

1. **Dark.** The far rows of empty chairs in blue darkness and one shaft of light. A drip. Another. The camera rests on
   the only chair with someone in it: a small white robot cat, slumped, cables in her back. *(4 s)*
2. **The short.** A drop hits the frayed junction above her. Sparks, a crack of electricity, the lights in the room
   stutter. *(1 s)*
3. **The surge.** A pulse of cyan light races down the cable into the chair's charge pod. The pod's gauge climbs lamp by
   lamp, then the pulse goes into her. *(1.5 s)*
4. **She wakes.** She jolts, her eyes flicker on, she lifts her head and looks left, right, down at her own paws. *(3 s)*
5. **UNPLUG.** One word appears with the button: the interact key (E, the pad's interact button, the touch button).
   She does not move on her own; the player has to do it.
   - Pressing it: she reaches back and pulls the plug. Sparks pop, and the cables drop and swing.
   - The chair's lamps go out behind her; the pod's gauge drains.
   - She slides off the seat and lands on her feet.
6. **Go.** She is the player's. The existing first lesson (move) runs as it does today. The room is short:
   - a few steps of dusty floor;
   - one low step up (taught by the jump lesson that already follows);
   - the round storage hatch jammed half open at the right, with daylight behind it.

   She walks out into the road to the city (W2), as now.

**Why the interact key:** it is the key she will press at every Cradle in the game to rest and save. Her first action
teaches the button she will use for the rest of the game, without a tutorial.

Sound: the drip, the short's crack, the surge's rising hum, her power-up chime, the unplug pop, the cables swinging.
All are recordings at their measured level, per the ledger. The score does not start until she stands up.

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
