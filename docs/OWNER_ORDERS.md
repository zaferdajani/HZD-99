# The owner's standing orders — in full

`CLAUDE.md` carries each of these as one line (THE LEDGER and HOW TO WORK HERE).
This is the whole text of every order, in his words, with why it was given and
what it changed. It was moved here from `CLAUDE.md` on 2026-11-17, unedited, so
that the rules file could be short enough to be read first and followed. Read
the section an order's ledger line points to before changing anything it
governs.

## Story authority

Read `docs/STORY_CANON.md` for the owner's robot-cat narrative, first NPC,
cave-before-sage quest and one-control-at-a-time tutorial. It takes precedence
over conflicting older story descriptions.

## Finish the complete task (owner-authorized, 2026-09-07)

Treat every requested feature and accepted correction as part of the completion criteria. Continue autonomously through implementation, integration, testing, fixes, and any authorized deployment. A completed phase, commit, plan, or queued generation is not completion of the task.

Give brief progress updates while continuing to work. Do not end a turn merely to announce unfinished work or ask whether to continue.

Stop only when the complete task is verified or a concrete blocker requires the owner's input. Before stopping, finish all independent work that remains possible. Explain the exact blocker and ask only for the minimum action needed.

Never claim completion without verification, silently reduce scope, or weaken tests to obtain a pass. These instructions do not override security controls or required approvals.

## Standing deployment authorization (owner-authorized, 2026-09-07)

For `zaferdajani/HZD-99`, the owner authorizes publishing completed, verified updates to `main` and mirroring them to `odyssey`, including deployment to GitHub Pages. Do not force-push or bypass branch protections.

## NO BACKLOG RECITALS (owner's standing order, 2026-08-16)

**"Never tell me 'still not done' at all. You are not a kid that I need to
keep monitoring. You have the resources and approvals that you needed."**

Do not close a report with a list of what remains. The owner has already
given the approvals and the credits; enumerating the backlog at him is asking
to be supervised, and it spends his attention on work he has already
authorised instead of on the work that landed.

- **Report what SHIPPED**, what it fixes, and anything he must decide or that
  another session must wire.
- **The queue lives in `docs/ART_QUEUE.md`.** That file is the backlog. It is
  where remaining work is tracked, and it is complete enough that no verbal
  recital adds anything.
- Say something is unfinished ONLY when he needs it: a blocker he alone can
  clear, or a defect shipped that he would otherwise discover himself.
- Then keep firing. The list is run top to bottom without being narrated.

## A CORRECTION IS A RULE FOR THE WHOLE GAME (2026-11-17)

**"Why do you not remember what I told you and improve?"** — the owner, after
being told that a session starts with no memory of the last one. He is right to
ask, and the answer has two halves that must not be confused.

**What carries over is only what is written here.** No session remembers the
one before it. A correction survives as a rule in this file, a harness in
`tests/`, a skill in `.claude/skills/`, or the code — and nowhere else. A
correction that is fixed in one place and written nowhere is a correction he
will have to make again, and that is this session's failure, not his.

**And a correction has been applied too narrowly.** He refused the light round
enemies three times before it was removed outright. After NO LIGHT ROUND A BODY
became a standing order, the ember ring behind the Eye's agents — the same
thing — stayed in the game until it was noticed by accident and he was ASKED
whether to keep it. The rule already answered that.

So, for every correction he gives:

1. **Fix the instance he pointed at.**
2. **Sweep.** Search the whole game for every other place that breaks the same
   rule — other enemies, other rooms, other kingdoms, the comic, NOSTOS — and
   fix those in the same change. If one is a real judgement call, fix the clear
   ones and name that one; do not ask about things the rule already decides.
3. **Write it down**: the rule here in his words with the date, and a harness
   that fails if it comes back. A fix with neither is not finished.
4. **Report the sweep**: what else was found and fixed, in one or two lines.

Do not answer a correction with an explanation of why it was that way.

## THE SEWER AND THE SHELL (owner, 2026-11-24)

"Instead of caves in the next kingdom... One of the caves would be a sewer...
just like in Super Mario, where you enter the sewer from an opening, with the
same graphics that you created the gates for the second kingdom... you hold the
door on the floor, the metallic door, which looks like a waffle... you open it
up with a cracking metallic rusty sound, and you dive inside... you start from
the top, falling on a platform that goes down... Imagine Ninja Turtles...
Crocodile should give you shield out of his skin... bring back to that kingdom
NPC to craft a shield... Putting the shield on will probably make you slower,
but adds defense bonus... make going to the crocodile a quest."

His answers when asked: the sewer is UNDERTOW's three caves; the smith is a
new robot pipe-smith in the sewer; swimming not yet (decide later); the shield
rides on her back like a shell.

What it is (`js/sewer.js`, `tests/sewer.cjs`): the relay gallery's ring is a
floor hatch she hauls open in her own art and drops through onto a lift down a
shaft; Rivet the pipe-smith asks for MIREJAW's shed skin, MIREJAW gives it,
Rivet forges the hide shell, and the tunnel to UNDERTOW opens. The shell slows
her, turns blows from behind (heating like the brace) and takes a core off a
heavy blow; Gear puts it on and takes it off. The sewer's enemies are the bats
and hopper the caves already had — a new sewer species would need its whole
move set first (the rule below).

## THE PIRANHAS' WATER (owner, 2026-11-30)

**"As for the second kingdom, where there is water, the theme is water, so there should be
a watery challenge or passage or chapter in the kingdom that has piranha, fish inside water,
so if you fall down, you get hit."**

What it is (`js/drowned.js`, `js/piranha.js`, `tests/piranha.cjs`): three rooms on the
required road between the reedbank and MIREJAW — SW6 the drowned canal, SW7 the culvert run,
SW8 the weir head (its pod, and the broken sill she drops through into the wallow, which is
now reached only this way; the reedbank's old rotten drop is gone). Bobbing flotsam that dips
under her, a buoy that rides deep, a rusted lid that sinks, waterlogged planks drifting on a
current under a sagging vault that forbids a high jump, a pipe swinging on chains over the
last water. The schools follow her shadow; a LOW jump over their water brings a fin up (the
tell, 0.42 s, heard) and then a leap at her she can strike in the air; a high jump is never
followed. Falling in: she floats with her head out, slowed, and the school bites — a core a
bite at her flinch pace — until she jumps out, or after a few seconds the water gives her
back to the bank (never a pit). The Outfall under Bilge's raft has a school too (off the raft
you are bitten, then pulled out, as before); MIREJAW's wallow has none (his fight stays his).
Not a free swim (his "swimming not yet" of 2026-11-24 stands): she cannot dive or cross by
swimming. The fish, the flotsam, the swing and the vault are code stand-ins on THE FIRING LIST
(`docs/ART_QUEUE.md`, the drowned canal) until their art is fired.

## A NEW SPECIES GETS ITS WHOLE MOVE SET (owner's rule, 2026-11-22)

**"From now on, when you create a new species enemy, it all needs to have complete
artwork concept, and then you adjust accordingly. So you have to have a template for
each function: dying, hitting, defending, jumping, crouching, etc. So you have to see
all the movements possible and create artwork for it. It's a rule."** The template and
the procedure are `docs/SPECIES_MOVESET.md`; the record is `assets/movesets.json`;
`tests/species-moveset.cjs` fails a species under the rule that lacks a function, shares
a strip between two, or has a strip the fight never draws. Said the same day: **"The
alligator should go on diagonal move, not like sliding, but like either swimming using
its tail or legs... or to walk on the inclines"** — every strip that carries a body turns
over by the distance it covers (`MJ_STRIDE`, `tests/mirejaw.cjs` NOTHING SLIDES).

## ART IS HIGGSFIELD'S, CODE IS OURS (owner's standing order, restated 2026-08-16)

**"All arts, videos, images, STRUCTURES should be created through
Higgsfield. You are not good at it. You can create the code, you can
create the gameplay, but not the art."** Structures is the word that
changed: the booth, the city gate monument, the cave mouths — anything
that reads as a built or natural THING — are Higgsfield plates, not
procedural drawings. Every procedural structure currently in the game
(drawBooth, drawGateDoors, drawCaveMouth) is a wiring stand-in awaiting
its fired plate on THE FIRING LIST (§2f, §2g), and no new structure may
be added without its brief going on that list in the same commit.

## NO LIGHT ROUND A BODY (owner's standing order, 2026-11-16)

**"Why still framed with light ?!!!"** — the third refusal of the same thing
("framed by a white frame, which is weird", 2026-10-16; "light aura... it
breaks the blending with the surrounding", 2026-11-15). From 2026-10-12 every
hostile body carried a pale rim outside its silhouette to lift it off dark
rooms. It was thinned twice and refused each time, because it is the LINE he
refuses, not its strength. It is removed from the engine (`js/foeread.js` keeps
only the stencil, for a body's pigment and its hit flash).

- **Never draw a rim, halo, keyline, outline or glow round an enemy, a guardian
  or an NPC to make it read.** A body that sinks into its room is a job for its
  own art and that room's light.
- **An infected agent wears nothing behind it either** (owner, 2026-11-17:
  "remove the ring"). While she carried crystal light `drawSage` laid a dark
  disc with an ember ring stroked round it behind the body. It is withdrawn;
  the crystal's sense still counts the agent, and `tests/fired-art.cjs` holds
  that the body draws the same pixels with the light in her hands as without.
- `tests/contrast.cjs` holds it: a body drawn through the frame's own call has
  no pixel the bare body lacks. It still prints how much of each silhouette
  reads off its room — a record for the art, not a bar to buy with a line.

## THE STUDIO IS VIBESOLUTIONS (owner's standing order, 2026-09-10)

**"VibeSolutions ... is the name using to become my creating company name. I
will add all the projects all the released and published projects to be from
this name so all the projects I created here or other platforms will be
registered under VibeSolutions."**

Everything this repository releases publishes under that name. It is ONE
constant in two places that must stay in step — `STUDIO` in `js/game.js` (the
in-game footer, drawn by `drawFooter` on the title screen and the pause card)
and `STUDIO` in `build.cjs` (the `author`/`publisher` meta and the structured
data in every built page). `package.json`, `assets/CREDITS.md`, `README.md` and
`docs/STEAM.md` carry it in prose.

- **It is not an i18n key.** A company name is a proper noun and is the same in
  every language the game speaks; routing it through `t()` invites a translated
  trademark.
- **The person is not erased.** The structured data publishes as the
  Organization and keeps `creator` as the person who made it.
- `tests/brand.cjs` measures it — the meta in both shipped pages, and the two
  screens actually drawing the name — because a footer is the kind of thing
  that disappears in a refactor and nobody looks twice at the bottom-left.

## THE LIVE LINK (owner's standing order, 2026-08-18)

**Live: https://zaferdajani.github.io/HZD-99/**

That is the ONLY URL any session may quote. The old
`zaferdajani.github.io/odyssey/` path is dead — it returns GitHub's
"Site not found" 404, so a report that ends with it hands the owner a
broken link. The name changed; the link changed with it.

It is also the URL the deploy check must md5 against: comparing
`git show HEAD:index.html` to a 404 page produces a mismatch that looks
exactly like a failed deploy, and that is how twenty minutes were spent
chasing a deploy that had in fact succeeded.

## 2026-11-25 — the agent before the lion; grass; game effects

- **The agent comes right before NULLFANG, and the mini-bosses build it up.** *"I think it's
  better for the story to build the suspense about the agent, hint about the agent from all of
  the mini bosses that talks about the agent that controls this kingdom. It's the agent from
  whoever took Mother's song, representing her or representing it in this kingdom. It should be
  right before Nilfang."* Chapter one is now: the forge → CHIME → TALLYMAN → NULLFANG.
  GRAVEHORN, beaten, warns that the Eye's hand rules the kingdom; CHIME's last note names
  TALLYMAN below the quarry and wakes its ring (docs/STORY_CANON.md, tests/story-sheet.json).
- **Grass.** *"find free library for the grass instead of these green lines"* · *"grass that can
  move with the characters ... whenever I walk on it or an enemy walk on it"* · *"do not make
  the game heavy"* · *"It shouldn't look like squares stuck together. It should be continuous
  without edges."* A CC0 painted card, bending columns, no edges (js/grass.js, tests/grass.cjs).
- **Effects are a game's, not a comic's.** Of the white impact frame with black action lines:
  *"As a gamer, do you think this is a proper effect? It looks more like a comic effect than an
  actual game effect."* (tests/no-comic-fx.cjs).
- **Enemies see her.** *"Give the enemies self awareness, not just roaming around ... once they
  see me, they come to me. All of them"* — and the small shield machine is a big armoured walker.
- **NULLFANG's arena:** zoomed out, metal banana-leaf cover he hides in; the leaves where he will
  burst from move first, a split second of warning.
- **Insects:** butterflies, dragonflies by the swamp, moths in caves — small, flying away, not
  interactive, for a richer world.
- **NULLFANG's burst and cover.** *"Try to use whatever art we have to create whatever missing
  from Nilfang. Burst art."* (built from the clump's own leaves: they open round him and tear) ·
  *"you only added two trees. So nilfang will either go to one or the other ... adding more
  different shapes of trees ... that covers the whole space"* (seven clumps, five shapes).
- **The door to Kingdom 2, and the paid game.** *"cover the door with leaves and plants that stick
  to it, just like the climbing plants. That when I free Nilfang, it simply removes it. It does a
  move like a roar ... And the trees will just respond and create an opening ... we can let
  whatever Nilfang gives give it to me right now, while this door leads to the second kingdom,
  which I will provide for users for payments. Now, the first kingdom will be free testing. If
  they want to go to the second kingdom, they will have to buy the full game ... instead of going
  up into the sky, into the light, which means you will remove the light from the screen before
  it ... Going to the door will give me an entrance to a place where I will have to use my dash to
  reach the second kingdom. And this door should look different than the ones before and similar
  to the ones within the second kingdom. To make the story connected."*
- **The web is for testers, always.** *"as long as we're on the web app, all people who access the
  web are actually testers. So even if it shows it's a paid version or buy it or whatever, which
  will direct users later on for the full version, depending on their platform, still users on
  the link can access the second kingdom and all other kingdoms freely."* The paid gate stops
  only store builds without the full game; the web link never stops anyone.
  The stores (owner, 2026-11-25): *"The stores I'm talking about are going to be for mobile as iOS,
  Android store, and probably Steam."* — the paid gate checks the App Store, Google Play and Steam
  entitlements on those builds; the web link stays open to testers.
  At the threshold, first an end-of-kingdom moment: *"You can show it as end of, okay, or
  something catchy for the first kingdom. And moving on to the next one. The quest is still
  going. And then it shows the payment or whatever gate or the message."*

## THE WOLF MOUNT — ordered 2026-11-25; started the same day (owner: *"Actually start the wolf right now."*)

The owner: *"the logic of alpha wolf that gives me the ability to summon wolves. Improving this
skill by spending shards at certain NPCs should allow me to later on mount the wolf ... I can use
the wolf when it's summoned as mounted and fight with it. Hits will reduce the wolf's hit until
it's tired and depleted. That's when the wolf will run back away, will retire and leave you back
to fight. Mounting a wolf should give me extra abilities, have its own artwork, have its own
abilities and fun to play with. I should be able to use it to defeat certain enemies ... maybe
Kingdom 3 or 4, I should be needing this, where I find an NPC that tells me about the secret of
mounting wolves through a certain task that allows me to learn it when I finish the task ...
Maybe not in the next kingdom, make it in the one after that. Keep it recorded when you do the
kingdom adjustments. Try to create the artwork yourself if you can, from whatever you have. This
adjustment should start after next Friday, 9 p.m. so that we wouldn't consume the remaining of
the tokens that I have"* · *"While mounted, I should also be able to use dash as a skill and
create skills that I can use using the wolf, such as scratch, jumping, howling. Maybe that will
stun the enemy a little bit."*

What it is, so the kingdom work keeps room for it:
- **Unlock path:** the Alpha's summon (already hers) → upgraded with shards at chosen NPCs → the
  MOUNT itself is learned in **Kingdom 3** (not 2): an NPC there tells the secret and sets a task;
  finishing the task teaches it. The task is still to be designed — record the NPC and the task
  in that kingdom's plan when it is built.
- **Mounted:** she rides the summoned wolf and fights from it. The wolf has its own health: hits
  wear it down until it is spent; then it runs off and leaves her on foot. Its own art (from the
  wolf art we have where possible), its own moves: **dash** (her dash, mounted), **scratch**,
  **jump**, **howl** (a short stun). Some later enemies are built to need it.
- **When:** started 2026-11-25 on the owner's word (the earlier "after next Friday" is withdrawn).

**Built 2026-11-25** (`js/wolfmount.js`, held by `tests/wolf-mount.cjs`):
- **The upgrade (shards):** Ratchet's shelf sells **THE PACK, LONGER** (760 shards) once the pack
  is hers — through the ask-before-buy shop, never by the question that opens it. Her called
  wolf stays 15 s instead of 10 and bites for 22 instead of 14 (`packStat`, `G.save.packLv`).
- **The Kingdom 3 task — THE TINKER'S HARNESS:** in the Foundry (zone C) the Tinker (`patch`),
  once his own errand (`patch_quiet`) is done and she has the pack, says a wolf that trusts her
  will carry her, and asks that **her called wolf bring down three of his machines**. Only kills
  the wolf makes count (`questPackKill`), not hers. Paid, he fits its harness: `flags.wolfMount`.
- **Mounting:** call the wolf, stand beside it, press the interact key (or UP). Off at will:
  DOWN + JUMP. The wolf grows to carry her (1.9× its pack size) and she sits on its back in her
  own landing crouch, bobbing with its stride — the filmed wolf strips and her own cells; no new
  art was generated (0 credits).
- **Mounted moves:** it runs 1.45× and leaps 1.22× higher; ATTACK is its **scratch** (the
  lunge strip, hitting a box at the claws' reach in front of it, recorded claw and bite); DASH
  is its **lunge** (1.4× further, hurts what it runs through, none of her dash's light — no
  echoes, wake, ring or flare); the ARM button is its **howl** (the recorded howl; machines
  within 280 px are staggered 1.2 s; a guardian only flinches 0.35 s; dust, no ring of light).
- **The wolf's stamina:** a bar on the HUD (WOLF). Blows land on the wolf, not on her cores;
  the howl costs a little; it tires with use. Spent, it shakes her off onto her feet and lopes
  away, and the call waits its cooldown.

**Reversed 2026-11-26** (owner: *"the wolf I'm riding on should be at the same size as the wolf I
am summoning — you're summoning a small one and then riding a big one. You probably should summon
the beaten Alpha and ride it ... at the beginning I can only summon one of the small ones ... I
upgrade, it becomes stronger, which allows me to summon the Alpha instead ... alongside the upgrades
I can mount it ... a new skill tree opening ... showing at the end Alpha mount"* · *"it's only going
to happen in the later stages of the game. Shard amounts will be tested ... It should not be easy,
but it should not be hard."*). The 1.9×-scaled small wolf with her landing crouch on its back is
deleted. What stands now (`js/packtree.js`, `js/wolfmount.js`):

### THE PACK LADDER

| rung | where | price | what |
|---|---|---|---|
| THE PACK | the Alpha's yield (Kingdom 1) | — | one small wolf, 10 s, bites 14 |
| A STRONGER WOLF | Ratchet's shelf | **700** | the small wolf stays 15 s, bites 22 |
| CALL THE ALPHA | Ratchet's shelf | **1150** | the purified Alpha comes instead, at his own size (the boss's box and draw scale), 12 s, call cooldown 22 s; fights with his filmed CLAW (26 a rake); she keeps all her attacks; he never touches her |
| THE ALPHA'S HOWL | Ratchet's shelf | **400** | his second power: every ~6.5 s he howls (recorded) and machines within 300 px stagger 1.1 s (a guardian 0.3 s) |
| RIDE THE ALPHA | Patch-7's shelf (the Foundry, Kingdom 3) after his harness task | **800** | ride the Alpha she calls: dash = lunge, attack = scratch (rear and swipe), arm = howl, his own stamina; drawn only from the filmed whole-rider strips (`alRideGallop/Leap/Rear`) |

Ratchet sells his three rungs on ONE row of his shelf, always the next rung. The harness task
(`patch_harness`) now waits for CALL THE ALPHA and counts only machines the called Alpha brings
down. Everything is bought by asking (the shop's question card); the tree screen buys nothing.
The tree screen opens from Pause ▸ Skill trees, the O key, and a corner button on a phone.

### What the kingdoms pay, and how it was measured (2026-11-26)

`node tools/shardincome.cjs` counts every source of shards in every room the way the code pays it
(purified person-machine 14 + the purification ladder; a construct's wreck 4-9; floor scrap;
quarry caches 80; bosses' `bossScrap` + the Alpha's 60 / a mini-boss's 40; agents' gifts; errands;
woken NPCs 25). A cave or chamber counts for the kingdom whose door leads into it. That is a
**clean sweep**: every room once, every foe, every errand.

| | rooms | clean sweep | cumulative | of which floor scrap | bosses |
|---|---|---|---|---|---|
| Kingdom 1 | 29 | **3827** | 3827 | 1593 | Alpha, NULLFANG, CHIME, GRAVEHORN |
| Kingdom 2 | 24 | **2539** | 6366 | 1365 | TALONHOST, MIREJAW, PRISM, CARRIER |
| Kingdom 3 | 11 | **1380** | 7746 | 512 | FURNACE, MOTH |
| Kingdom 4 / 5 | 10 / 10 | 1278 / 1231 | 9024 / 10255 | | |

Partway through Kingdom 2 (half its rooms) is about **5100** cumulative.
Kingdom 1's critical path alone (the campaign bot's route, 18 rooms, no Alpha den, no LEASH) counts
**1695** plus its errands and ladder.

**What was NOT measurable, said plainly:** the chapter-one campaign bot (`tests/campaign-ch1.cjs`)
was run against this build and got STUCK in A2 at 4:24 (it cannot find the way down to A5 any
more): it had collected every shard in reach by then (98 held after the
12-shard Volt Pack), so it confirms floor scrap is picked up, but it gives no end-of-kingdom figure,
and there is no bot for Kingdoms 2 and 3. The owner's own play gives a lower anchor: *"632 scrap in
the first kingdom"* held after buying (2026-11-16) and the shop's note *"chapter one pays about 700"*
(2026-11-20) — both from the critical path, before the Alpha's den and the agents' chambers were
full of scrap. So a REAL player has roughly **55-80 % of the clean sweep** (missed side rooms,
errands not taken, pouches lost to deaths) — an estimate, not a measurement.

What the shelf competes with: crests 450-740 (five, 2830), Power Regulator 990, the dear life 1600,
the horn-star volley 600/900/1300 — 8220 in all, more than Kingdoms 1-3 pay. A player cannot buy
everything; the wolf is a choice.

**The prices against the income** (held by `tests/pack-prices.cjs`, which recounts the kingdoms
live and fails when a price leaves its band):

| rung | price | share of its kingdom's clean sweep | band | goal of |
|---|---|---|---|---|
| A Stronger Wolf | 700 | 18 % of K1 | 12-30 % | the end of Kingdom 1 |
| Call the Alpha | 1150 | 45 % of K2 | 30-65 % | the end of Kingdom 2 |
| The Alpha's Howl | 400 | 29 % of K3 | 15-45 % | Kingdom 3 |
| Ride the Alpha | 800 | 58 % of K3 | 40-85 % | Kingdom 3, after the harness |

The howl and the ride together are 87 % of Kingdom 3's clean sweep (band 60-100 %): at a real
player's 55-80 % they need some of Kingdom 2's savings — not easy, not out of reach. The wolf's
whole ladder is 3050, 39 % of everything Kingdoms 1-3 pay. These are the numbers to change when
the owner has played them.

## 2026-11-28 — insect kingdoms

*"Add insect kingdoms."* Asked whether he meant turning Kingdoms 3-5 into insect kingdoms, new
kingdoms on top, or insect foes inside the existing ones, he chose **new kingdoms on top**, each
with an insect sage. Designed in `docs/INSECT_KINGDOMS.md` (THE HUM and THE UNDERLEAF, between the
Crystal Cache and the Virus Nest); art queued as ART_QUEUE 2ch, ~530 credits, HUSHQUEEN first as
the proof (~38). Higgsfield held 0.12 credits that day, so nothing is in the game yet.
- **Build it now, its gadgets the gift** (same day): *"Start building the kingdom with its logics and
  special quests ... First kingdom gave us the sword, second kingdom gave us the potential to use the
  shield from the crocodile ... As for insects, give me other gadgets. For example, Queen Hornet ...
  would give me Stinger or Venom to apply to my sword ... Whenever I hit them, their life will be
  decreased by the venom ... for a certain period of time."* → js/venom.js, js/hum-road.js (Wick's
  forge: the stinger and three royal nectars), tests/venom.cjs.
- **Stand-ins now, Higgsfield later:** *"once [Higgsfield] has enough credits, we can improve those
  characters graphics ... Can't you do it yourself?"* — the Hum's characters are drawn in code until
  the art is fired; the fights do not change when it lands.
- **The spider and the scorpion:** *"a spider that has webs as special powers ... threads across the
  screen. Needs to be hit to continue ... On the floor, some remaining webs I should avoid standing on
  ... stuck effect for a couple of seconds. Spider can come from the roof down using a thread that I
  will have to hit. Others will walk, crawling ... Black Widow. Also, instead of getting the poison
  from wasp, we can make it from a scorpion ... Make it epic. Write the code for it. Wait for
  [Higgsfield]."* → WIDOWLOOM (mini-boss), the webs, the dangler and spiderling, VENOMSPIRE the
  scorpion sage (docs/HUM_BUILD.md).

## 2026-11-29 — the character logbook; NOSTOS is retired

- **The logbook:** *"generate every single NPC, character, boss, enemies, mini bosses for all kingdoms
  ... their attack, defense, stun, death, defeat, special moves ... the gear ... First, you need the
  separate parts, and then you need the full body ... generate an image first ... for me to approve,
  and then use it as a reference ... from different angles."* → tools/logbook-roster.cjs,
  tools/logbook.cjs, docs/CHARACTER_LOGBOOK.md, the approval page (docs/logbook/approve.html). Fired
  from Claude Cowork: Higgsfield's unlimited packs refuse Claude Code (docs/logbook/COWORK.md).
- **NOSTOS is not our game any more:** *"Nostros is an old legacy game that I started alongside
  Clobite. I'm not working on it anymore. Do not confuse it with Clobite. We are working on a cat
  hero robot in a robot world."* — no art, sweep or plan for NOSTOS; the work is CLAWBYTE only.

## 2026-11-29/30 — the spider cave
- **The order:** *"the spider arc or chapter should start with the spider cave. Think Lord of the Rings
  ... gloomy, full of threads, background with faded spider moving, sliding down or up ... Facing all
  types of spiders until I reach Black Widow. Make sure the webs are well made ... not cartoonish.
  It's a 3D work, so they should look more like Silk from Silk Song."* → F4 the cave mouth, FS1–FS3,
  js/spider-cave.js, js/hum-spiders.js (jumper, trapdoor, orb-weaver, huntsman), the silk from the
  generated cave set (tools/spidercave-art.cjs), tests/spider-cave.cjs.
- **His first look at it:** *"Widow looks like an ant !!!! And color saturation and contrast is
  horrible !!!!"* — ledger: the character row (15×) and the art row (7×, its own colour). The spiders'
  parts sheets are batched for the browser agent (docs/logbook/web/spiderparts.md).


## 2026-11-30 — the world, kingdom by kingdom

*"Create kingdom concepts, cave concepts. Each kingdom has chapters, caves, tunnels that is appropriate to the general
theme ... you might use cracks instead of doors in some places ... create not just the characters ... the terrain,
the effects, visual effects, terrain effects, backgrounds, all of that through the unlimited Higgsfield ... Do not
spare anything."* → `docs/WORLD_CONCEPTS.md` and the pages `docs/logbook/web/world_*.md` and `intro_sages.md`
(`tools/world-web.cjs`). The insect kingdom is one kingdom (STORY_CANON). Also the same day: the terrain of every
kingdom to the first kingdom's standard, real water with waves, ripples, splashes and their sounds, and *"juice ...
for all kingdoms and enemies"*.

## 2026-12-01 — the final arc: THE UNSUNG

*"give grok the ultimate enemy concept, the one that controlled mother ... the gamer will think that he is going to
release mother, but instead they will see mother trapped, unaffected by her song because she is the one who sings it,
but trapped behind something flashy, innovative, evil, devilish ... an alien related to the agents in shape, but with
more evil intent. Flashier, more skills, weapons, maybe a red sword or a purple sword with the black aura ... The
closure should be as good as the opening, if not better."* → `docs/FINAL_BOSS.md`; the pictures
`docs/logbook/web/finalboss.md` (`tools/finalboss-web.cjs`, 41 blocks). Same day: *"go with the finished art. Apply it."*

## 2026-12-02 — prompts he pastes are exact; terrain in every face

*"This is your failure because you are not giving me prompt. I'm just copying text that you give me, which is not
very precise and accurate."* → every prompt file handed over has real links for its references, plain text, whole
prompts and their last words named (`tests/prompt-paste.cjs`; ledger art row). *"any terrain blocks that will
produce ledges, straight lines that needs generating, do it now"* → `docs/logbook/web/terrain_redo.md` (8). *"if
there's any art terrain, you should generate it in multiple angles and multiple textures to use it as freely as you
need in any angle and space within the game"* → `docs/logbook/web/terrain_kit.md` (42): each kingdom's roof edge,
wall edge, and second and third textures (`tools/world-web.cjs`). Higgsfield refuses Unlimited from Claude Code, so
these run through the website.

## 2026-12-02 — the wake, played; the Cradle is the standard

*"start the game with the character being on the chair, using the artwork of the comic ... short happens, in the
wiring that produces the surge in electricity that wakes up the character ... press a certain key to unplug from the
mainframe and then start moving and go out ... the chair, the charging pod, that should look similar later on in all
the other charging bots that we find that we use for saving ... This could be the standard."* → `docs/WAKE_ROOM.md`,
`docs/logbook/web/wake_room.md` (15 blocks, round 1; `tools/wake-web.cjs`).

## 2026-12-04 — Glaciere and the dragon: new art is coming

*"I am rebuilding Glacier and the dragon artwork. The ones we had was basic for a boss. I needed something better
graphically. So you will be using that new art to replace what we have and ask for anything else you need. But if
the boss art that we have right now is good, we can use it as base for, if it's a dragon, for a different mini boss.
As for Glacier, I think we can't remove it, or we can't use it because it's too close to the actual boss."*
→ When his new sheets arrive they replace GLACIERE's and the dragon's art outright (the perch fight, js/glaciere-perch.js,
keeps its moves and takes the new bodies). The present dragon art may become the base of a different mini-boss; the
present Glaciere art is NOT reused for anything (too close to the real boss).

## 2026-12-04 — nothing waits in a list

*"So what kept you from doing the keyboard, read button, bosses, hoarfrost fight? Adjusting the site's size,
removing any unneeded assets."* → nothing did: work he has already asked for is done, not listed back to him.

## 2026-12-04 — MOTION_B arrives; the art record; moves come in packs

The MOTION_B zips (Glaciere body ×2 + VFX, Furnace Choir body ×3 + VFX, handover) → verified, archived in the
private art record *"GPT already created a new one on my GitHub for Claude artwork. And in it has, I think, branches
that you can upload those art on it as a record"*: zaferdajani/CLAWBYTE-Art, branch handoff/motion-b-sages-20261204.
Cut by tools/glaciere-cut.py and tools/furnace-cut.py at one scale. *"I hope you know which one does which attack is
assigned to how many frames. I don't want you to miss a mix. They should come in packs"* → every move plays its own
eight-frame pack; tests/furnace.cjs fails if a state borrows another move's pack.

## 2026-12-04 — the dragon breathes fire; the joined sword answers it

*"Make sure you have fire breathing skill for this dragon. Probably will happen when it's on the ground, gathering
fire, then shoots a beam of fire that I need to jump and evade. Unless I do have the throwing sword skill. When I
connect them together, then I can throw it as a boomerang that fights the fire while moving, cutting it into two
lines, up and down, going up and down at the end of it, just like a snake tongue."* and *"The throwing sword exists
as the supercharged two swords stuck together with the piece that we will find later, that we did not specify when
... which challenge will bring it to me, which NPC will forge it."* → the breath: grounded gather, a low beam she
jumps. The joined sword's returning throw splits the beam in two, forking up and down at its end. Open: where the
connector is found, by which challenge, and who forges it (canon: the connector unlocks the joined weapon; today it
is gated AFTER the Furnace, so it must move before him for the counter to exist).
→ **Decided 2026-12-06 ("Do what's best"):** Patch-7, the Tinker, casts the connector in his forge (C5B, off C2,
before the Furnace's gate) the first time she brings both blades; the second blade is the Prowler's. The old pickup
behind the Furnace (C4) stays only for a save that walked past him. tests/connector-forge.cjs. GLACIERE's throne:
redrawn for D3's six-tile crown, the fight kept (prompts: docs/logbook/web/glaciere_throne.md).

## 2026-12-04 — the sages wait for her, and speak once

*"instead of appearing randomly, they will appear in their own platform, doing their own waiting, saying one
catchphrase. So Nilfang will be saying, I've been expecting you, or what took you so long? Glacier will say, I've
been expecting you. And for the dragon ... it says, who do we have here? And it wakes up. So GPT will hand you all
the prompts and the graphics needed for this and how to apply it."* → wait for GPT's hand-over; then each sage's
entrance is its own platform, its own waiting loop, one line (5 tongues), and the dragon wakes on his.

## 2026-12-04 — landing points for testing

*"add in the main menu something that we can remove later on ... saving points ... landing points that I can
choose from. When I click it, I load the game starting from there. Fully loaded with whatever skills and items
that can be found previously"* → a test-only title-menu list of every save place, behind one flag.
## 2026-12-04 — landing points, for testing (removable)

*"For testing mode, there should be a way, or you should add in the main menu something that we can remove later
on, which is saving points. Basically allows me to start wherever there is a pod or a place that saves the game
alongside the game ... So you keep it as landing points that I can choose from. When I click it, I load the game
starting from there. Fully loaded with whatever skills and items that can be found previously during all the
previous section."* → `js/landing.js` (one switch, `LP_ON`): the title's "Landing points · TEST" opens every pod,
by kingdom; choosing one starts a run in its own save slot at that pod, its loadout paid by the game's own grant
points in story order. `tests/landing-points.cjs` holds it. To remove it: the steps in the file's header.

## 2026-12-04 — GPT directly; stop looking for credits

*"New rule, we are using GPT now directly, since it already is the model that was generating through Higgs field.
So stop looking for credits."* → art is briefed as GPT blocks (docs/logbook/web/*.md → tools/chatgpt-web.cjs →
docs/logbook/chatgpt/CLAWBYTE_CHATGPT.md); no Higgsfield generation from here.

## 2026-12-04 — the Forge Hymn's circle, and the VFX rule

GPT's review, pasted by the owner: *"Fix Furnace Choir's Forge Hymn first ... the this.hymn block draws two stroked
arcs. Replace that art, not the attack logic ... Project-wide VFX rule: No bare arc()/stroke() circles, smooth expanding
ovals, outline glows, or scaled single stills as final combat effects ... If the asset is missing or unreadable, mark
that move blocked rather than calling it done ... Keep the fix out of production until that evidence is reviewed."*
→ docs/VFX_BLOCKED.md, docs/logbook/web/forge_hymn.md, tests/vfx-primitives.cjs; ledger art row 13x.
*"You already have a bright chest. Make it brighter when the firing is happening. Shinier, glowing. Just before it
shoots the fire."* → js/furnace.js fcCore (his own hottest pixels, added as light, peaking at the release).
## 2026-12-04 — Kingdom 1: the lion's lair (pasted from GPT)

"Implement and test Kingdom 1 only, in the canonical integration workspace. Use the darker distant city and
the warm lair beyond the cave. Keep A2 as the one pre-fight appearance with the original comic and forward
retreat. At A4, Nullfang wakes on the higher rock, lands, and starts the real fight without replaying the comic.
Use continuous foliage cover, with only the chosen exit leaves shaking before the ambush. Move the existing exit
under the same rock. Test the oblique threshold, vine reveal after purification, old saves, and both return
anchors. Preserve the dash route toward the water section. Match the painted ground to the real collision surface
and check near, middle, and far landings. Record the full route, one ambush dodge and one hit, and the door
opening at phone gameplay scale. Flag what fails or isn't tested. No merge or deployment."

Done in js/lair.js (the lair's plate world-locked to the door under the rock, the wake on the rock, the drop,
the continuous hedge and the launch point's fronds, the oblique curtain over the socket), js/glimpse.js (the
A0 glimpse retired), js/story-opening.js (the post-forge break is heard, not seen). Held by tests/k1-lair.cjs,
tests/glimpse.cjs, tests/nf-break.cjs. BLOCKED on the START HERE pack that has not arrived: the darker distant
city layer, the cave passage into the lair, the right-side Conduits gate art, the "I've been waiting for you"
line (no approved recording).

## 2026-12-04 — the lair beside his references: "Go ahead, fix those four and remove the banana clumps"

(He compared the lair's four beats — wake on the rock, landing, ambush cover, door after purification —
with his reference frames.) What changed:

- THE BANANA CLUMPS ARE GONE from A4. His hiding places are six points along the one low hedge band
  (js/world.js A4 `cover`, `'h'` nodes; js/nfcover.js); only the chosen point's fronds bend in the tell; in
  front of the bodies only the stretch of hedge round him is drawn, so it never covers her or a hazard;
  hidden, nothing of him shows — not even his light, which had glowed through the leaves (js/game.js
  drawLights). Tell timings, target lock and damage unchanged.
- THE GREEN LINES: the room's own grass crest and the meadow's flora are not drawn over the painted ground;
  the plate also covers the closing wall column at the east end (no straight lit wall).
- THE GRADE: the lair is not under the STARLESS world sheet (40% black, an empty fight trail hashes to it) or
  the rot's violet, nor the scan overlay's second vignette. Wake beat luminance 74 -> 134 (his 134), warm
  share 0.39 -> 0.48 (his 0.42); landing 72 -> 128, cover 74 -> 125 (his 126), door 77 -> 100 (his 99).
- THE GATE AFTER PURIFICATION stands clear in its painted socket: the hedge ends short of it, its surface lets
  the dark tunnel show through (`field: 0.5`), no stand-in monument while its plate loads.
- His ambush no longer locks out behind an endless swipe at the wall (js/nullfang-duel.js nfAmbChoose).
- Not fixed, flagged: past the plate's west edge the room shows the plate mirrored (a second sun, a second
  cart wheel) on the left of the screen in the west half — it needs the plate painted wider (art, not code).
  The lair's level painted ground and the kingdom's rolling-ground rule disagree: at roll 0.32 the floor stays
  within 4 px of the painting, and tests/kingdom-ground.cjs (A4 swell 8.2 of 10, a 110 px flat) and
  tests/solid-bodies.cjs (no 12 px slope in A4) fail; both pass on the base build. His call.

Held by tests/k1-lair.cjs (F, G) and tests/nf-ambush.cjs.


## 2026-12-05 — his decisions on the lair's round 2: "keep the branch in review, use an A4-only floor exception, and finish the art before merging"

(His words as passed on, condensed.) "Keep the lair's 8 px roll; the boss arena can be flatter. Feet, landings and
the tunnel entrance must match the painting more than they need 2 px more variation. Keep the terrain rule
everywhere else." In kingdom-ground and solid-bodies the A4 minimum-roll assertion is replaced, for A4 by name, by
ground contact (feet and paws on the painted top) and gate access (the threshold at floor height, never from the
raised rock). "Yes to the wider backdrop and to one continuous broad-leaf hedge": the backdrop extended with no
mirroring and no duplicated sun or cart wheel, measured before anything is painted; the hedge keeps all six hiding
spots and reads as ONE mass. "Keep the perch collisions, but paint over the silver palm ledges so they read as
natural rock or roots." The grey A3 approach is in the visual pass: its green line stalks replaced, its route not.
Whatever art is still missing is written as GPT blocks. MERGE: wait — the proof is ONE uncut run at phone scale, A3
to the tunnel, with this branch's regressions reported apart from what was already failing.

With them came the START HERE pack (the same mountain: the gloom city, the gate in the rock under his perch, the
painted walkable terrain, the cave passage) and the independent layers again. Done (js/lair.js, js/game.js,
js/world.js, js/grass.js, tools/k1lair-cut.py):

- THE ONE GATE is the pack's oblique gate (03), set in the plate's socket where 02 shows it (0.38 of its size, its
  steps' foot on the floor line at the door), in place of the ring; the curtain closes its arch; the walk in goes up
  its steps toward its own tunnel; its thick left rock is drawn over her as she goes in. A4.at and A14.ax are one
  anchor (K1_GATE_AT). The purified lion's walk is as long as the arena he crosses, and he roars at his stop,
  facing the door. Its cool stone takes the lair's warm light (a multiply, flagged: a warm repaint is a GPT block).
- THE FLOOR: roll 0.32 kept; the gate's pad levelled at the arena's own floor; her feet, his paws on the collision
  top along the whole arena, within 5 px of the painted top; the gate answers only on the floor.
- THE PERCHES are rock: the pack's painted terrain (05) as their crown on a stem of the kingdom's rock, the same
  collision.
- THE HEDGE: tiles overlapping by almost half, each a little larger or smaller than its neighbours; the one strip
  it should be is a GPT block.
- HIS LINE: "I've been waiting for you." (5 tongues) after the drop, before the roar; no comic.
- A3: the kingdom's far plane is the gloom city (01) in place of the pixel-style city; at A3's east end the cave
  passage (06) opens onto the warm lair at the seam; the code-drawn grass stalks that showed while the grass picture
  loaded are gone (nothing grows until it arrives; the room is rebuilt then).
- MEASURED for the wider backdrop: 168 world px (224 plate px) uncovered at the west camera limit in every framing,
  24 world px (31 plate px) at the top in the fight's framing, nothing at the east limit — the same at 844x390 and at
  16:9 (the world view is 960x540 logical, letterboxed). His 600 px estimate was more than twice the need.
- STILL MISSING, written as GPT blocks (docs/logbook/web/k1_lair.md, in docs/logbook/chatgpt/CLAWBYTE_CHATGPT.md):
  the plate wider (until then its west edge is still mirrored: the second sun stays), the one hedge strip, the rock
  perch outcrops (until then their stems are shaped in code and filled with the kingdom's rock). Not done: A14
  restaged as a damp passage (04 is a concept; A14's dash geometry is unchanged).

Held by tests/k1-lair.cjs (A-H), tests/kingdom-ground.cjs and tests/solid-bodies.cjs (the A4 exception),
tests/nf-ambush.cjs, tests/k2-door.cjs, tests/prompt-paste.cjs.

Then the review of round 3 (2026-12-05, before he sees it again), four things visible in the side-by-sides:

- A3's EAST END still read as "a bright green wavy line over dark rock" — his "green lines". The grass card there is
  graded once into the colour of the grass on the dark side of the cave passage (06): measured there 58,90,61, the
  card 104,174,67, each channel scaled by the ratio (js/grass.js GRASS_GRADE). The band on screen went from luminance
  110 (top tenth 150) to 81 (top tenth 100); 06's dark-side grass is 88. Its route and its shape are unchanged.
- THE GATE stood on the meadow as a separate boulder ring, cooler than the plate. 03's own boulder is matted off
  (tools/k1lair-cut.py gate_matte: an outline along the ring's outer cables and the steps' plinth, pulled in 16 px and
  softened 5): only the metal ring, its boxes, its steps and the tunnel are drawn, so the socket's rock in the plate
  (01) frames it and comes over its outer edge, as in 02; the ring moved 22 plate px right into the socket's mouth.
  The GPT block for a warm repaint of the boulder is dropped: nothing of the boulder is drawn now. The near jamb drawn
  over her as she walks in is only the pillar's inner face now (it cut the purified lion's head off beside the steps),
  and it darkens with the room at the end of the walk (it stood lit over the black). After a real wake he stands at
  his stop whole in the frame (his body 1040..1124 world px in a view of 776..1408).
- HIS LINE was ghosted. A spoken line is now its own caption kind ('voice', js/overlay.js CAP_VOICE): 31 px on the
  960 frame (18 px on the phone's 566 px canvas, was 13) on a band 90% dark through its middle; measured at full,
  17:1 text to band. It stays 3.8 s once typed and fades in 0.8 s; the same few words in all five tongues.
- THE STACK after the purification (five reward lines and the infection box at once) is not this branch's: none of
  those lines or that box was added or changed here. Left as it was, listed as found.

Then his GPT art for the three blocks arrived (2026-12-05: A4_Meadow_Wide_Clean_Socket, A4_Continuous_Broadleaf_Hedge,
A4_Natural_Rooted_Rock_Perch; archived whole in assets/source/k1lair/ with the pack's README, QA and checksums). In the
game (tools/k1lair-cut.py, js/lair.js):

- THE MEADOW, WIDER. The pack's 1024 x 577 picture is the game's 1671 x 941 plate (registered: mean difference 2.5 of
  255 at no shift), so the plate is not downgraded: its new west and top strips are taken from the wide picture at
  the plate's own scale (1.632) and joined over 24 px: 268 px west, 57 on top (1939 x 998). Measured in the real build
  at 844x390 and 16:9 (the same: the view is letterboxed), at both ends of the room, in the fight's frame and after
  it: nothing uncovered anywhere (in the fight's frame the painting reaches 33 world px past the view's west edge and
  23 over its top; after it, 13 past the east edge). The mirrored west edge is gone: the painting is drawn once, at its
  own place, never mirrored and never stretched. One sun and one cart wheel on screen at the west limit.
- THE HEDGE, ONE STRIP. Its foliage is 2048 x 277 (7.4 : 1); the band is 1200 world px from the west wall to short of
  the gate. (b) at the old 122 px it is 902 px long and would have to repeat: not done. (a) laid once at one scale it
  is 162 px tall (the reference's own hedge, measured on its cover plate, is about 157). It is drawn once, its foot
  following the floor column by column; all six hiding places keep their rules (he is not drawn, his light and the
  grass bending are off) and over each the leaves stand at least 101 px above the ground against his 56. Its end
  leaves are tapers; the sixth hiding place ends where the east taper begins.
- THE PERCH. Its grass line (row 53 of the picture) is laid on each perch's walkable top and the line's width
  (941 px) on the deck's 160; the rock and roots go down 134 px into the painted floor. It replaces the stem shaped in
  code entirely; the collisions are the room's. It is drawn with the floor in front of the hedge: at 162 px the hedge
  hid the 128 px pillar whole.
- FLAGGED: the hedge's five big fan crowns stand at an even beat and read as a repeat although nothing repeats; the
  perch's top is wider than its waist (about 20 px over air each side of its 160); the wide picture's top strip has
  light-blue rectangles along its upper edge, and the fight's frame reaches the bottom of them (small blue notches at
  the very top of the screen); the taller hedge darkens the wake beat by about 3 levels (k1-lair G: 114 to 118 against its floor of 115).
