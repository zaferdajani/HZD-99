# The character logbook

Every character in CLAWBYTE / NOSTOS, and every picture it needs, made by `node tools/logbook.cjs` from `docs/logbook/roster.json`. The prompts are in `docs/logbook/jobs.json`; this page is the readable version.

**How it runs.** Each character's APPROVAL plate is made first, two takes, and lands on the logbook page for the owner to approve or send back. Only an approved plate opens the rest: its angles, its parts sheet and its moves are all drawn FROM that picture (it is attached as the reference), so they are the same character. Effects are drawn alone on black and added as light.

**The count.** 80 characters; 158 approval pictures, 272 angles, 102 parts sheets, 636 poses, 79 effects, 16 hero-gear pictures — 1285 in all.

**Smooth motion.** A pose here is a KEY pose. The game moves the parts between key poses every frame (skill `rig-animation`), which is what makes it smooth: a stack of separately generated frames never lines up and plays as a stutter (`tools/intake.cjs` exists because one did).


## The hero and her allies

### HZD-99 — hero

HZD-99, a small robot cat standing on two legs, exactly as her element

| stage | picture | what |
|---|---|---|
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `idle` | standing at rest, paws relaxed at her sides, empty-handed |
| pose | `walk_a` | walking: near foot forward, far arm swinging forward |
| pose | `walk_b` | walking: the other step |
| pose | `run_a` | running, extended stride, leaning forward |
| pose | `run_b` | running, gathered stride, both feet under her |
| pose | `takeoff` | crouched and springing up into a jump, arms swinging up |
| pose | `apex` | at the top of a jump, tucked, looking down |
| pose | `fall` | falling, legs reaching down for the ground, arms up for balance |
| pose | `land` | landing, knees deeply bent absorbing the fall |
| pose | `wall` | clinging to a wall on her right, paws and feet pressed flat to it |
| pose | `dash` | dashing forward low and horizontal, body stretched, cape streaming back |
| pose | `claw_1` | claw swipe: right paw raking forward and down across her body, claws out |
| pose | `claw_2` | second claw swipe: left paw raking up and forward |
| pose | `claw_up` | uppercut with her claws straight overhead |
| pose | `plunge` | diving straight down, both paws together below her, claws first |
| pose | `guard` | guarding: forearms crossed in front of her face, braced, feet apart |
| pose | `parry` | parrying: one paw flicked out to knock a blow aside |
| pose | `hurt` | hit and knocked back: head thrown back, arms out, one foot off the ground |
| pose | `death` | collapsed on her back on the ground, limp |
| pose | `heal` | kneeling, paws on her chest, head bowed, repairing herself |
| pose | `song` | singing the Song: head raised, paws open at her sides, still |
| pose | `call` | calling her wolf: paw raised to her mouth, leaning forward |
| pose | `purify` | raising her crystal blade high overhead in both paws, ready to purify |
| vfx | `claw_arc` | three bright cyan claw-rake arcs side by side, curved |
| vfx | `purify_flakes` | a soft shower of white light flakes swirling upward in a column |
| vfx | `heal` | a gentle ring of cyan repair light rising |
| vfx | `dash_trail` | a long cyan speed streak with soft ribbons |
| gear | `bare` | parts sheet, bare |
| gear | `single` | parts sheet, single |
| gear | `dual` | parts sheet, dual |
| gear | `joined` | parts sheet, joined |
| gear | `jets` | parts sheet, jets |
| gear | `boots` | parts sheet, boots |
| gear | `shirt` | parts sheet, shirt |
| gear | `full` | parts sheet, full |

### Her pack wolf — pet

A small ROBOT WOLF of the graphite-and-ivory pack breed, friendly to the hero: lean, alert, ears up, tail level. Clear cyan eye-lights (not corrupted)

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `rest` | the friendly wolf standing at rest, weight settled, breathing, head level |
| pose | `walk_a` | the friendly wolf walking: near foreleg reaching forward, far hind leg pushing back, body level |
| pose | `walk_b` | the friendly wolf walking, the opposite step: near foreleg planted under the chest, near hind leg reaching forward |
| pose | `run_a` | the friendly wolf running flat out, fully EXTENDED: forelegs reaching far forward, hind legs stretched far back, body low and long |
| pose | `run_b` | the friendly wolf running flat out, fully GATHERED: all four legs bunched under the body, back arched up |
| pose | `bay` | the wolf at bay: head low, hackles up, snarling at an enemy in front |
| pose | `lunge` | the wolf lunging and biting forward, jaws wide, body stretched |
| pose | `sit` | the wolf sitting beside her, tail curled, head up |
| pose | `hurt` | the friendly wolf recoiling from a blow to the head: head thrown up and back, body twisting away, one foreleg lifted, a plate knocked loose |
| pose | `stun` | the friendly wolf dazed: head hanging low and swaying, legs splayed wide to stay up, eye-lights flickering dim |
| pose | `down` | the friendly wolf collapsed on its side on the ground, legs limp, eye-lights faint |
| vfx | `bite` | a short bright bite flash, two curved fang arcs closing |

## Scrap Meadows

### Ratchet — npc

RATCHET the tinker: an old, heavy, rusty humanoid robot smith twice the hero's size, broad shoulders, thick hands, a marble-stone necklace

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| pose | `rest` | Ratchet standing at rest, relaxed |
| pose | `talk_a` | Ratchet talking: head turned to the listener, one hand raised as it explains |
| pose | `talk_b` | Ratchet talking: the other gesture, hand open, head tilted |
| pose | `work_a` | Ratchet at work: hammering a glowing piece on his anvil, hammer raised |
| pose | `work_b` | Ratchet at work, the other half of the motion: hammering a glowing piece on his anvil, hammer raised |
| pose | `notice` | Ratchet noticing someone arrive: turning its head and shoulders toward the viewer |
| pose | `powered_down` | Ratchet powered down: slumped forward, battery hatch open, lights out |

### Old Servo — npc

OLD SERVO: a squat domed old robot on treads, amber rectangular eyes, a bent antenna, its lower half sunk into a big cable-winding drum

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| pose | `rest` | Old Servo standing at rest, relaxed |
| pose | `talk_a` | Old Servo talking: head turned to the listener, one hand raised as it explains |
| pose | `talk_b` | Old Servo talking: the other gesture, hand open, head tilted |
| pose | `work_a` | Old Servo at work: turning the crank of the cable drum |
| pose | `work_b` | Old Servo at work, the other half of the motion: turning the crank of the cable drum |
| pose | `notice` | Old Servo noticing someone arrive: turning its head and shoulders toward the viewer |
| pose | `powered_down` | Old Servo switched off: eyes dark, antenna drooping |

### Pack wolf — enemy

A ROBOT WOLF of the graphite-and-ivory pack breed: lean, long-legged, armour plates over the shoulders and back, a crest of plates down the neck

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `rest` | the wolf standing at rest, weight settled, breathing, head level |
| pose | `walk_a` | the wolf walking: near foreleg reaching forward, far hind leg pushing back, body level |
| pose | `walk_b` | the wolf walking, the opposite step: near foreleg planted under the chest, near hind leg reaching forward |
| pose | `run_a` | the wolf running flat out, fully EXTENDED: forelegs reaching far forward, hind legs stretched far back, body low and long |
| pose | `run_b` | the wolf running flat out, fully GATHERED: all four legs bunched under the body, back arched up |
| pose | `snarl` | the wolf snarling: head low, lips back off steel fangs, hackles up |
| pose | `coil` | the wolf coiled to lunge: weight back on its haunches, head low and forward |
| pose | `lunge` | the wolf lunging, jaws wide, body stretched forward off the ground |
| pose | `crouch` | the wolf crouched flat to pounce |
| pose | `leap` | the wolf in a high pounce, forelegs reaching, nose first |
| pose | `pure` | the wolf purified, sitting calmly |
| pose | `hurt` | the wolf recoiling from a blow to the head: head thrown up and back, body twisting away, one foreleg lifted, a plate knocked loose |
| pose | `stun` | the wolf dazed: head hanging low and swaying, legs splayed wide to stay up, eye-lights flickering dim |
| pose | `down` | the wolf collapsed on its side on the ground, legs limp, eye-lights faint |
| vfx | `bite` | a short bright bite flash, two curved fang arcs closing |
| vfx | `dust` | a low puff of dust kicked from the ground |

### GRAVEHORN — mini

GRAVEHORN, First Soldier of the Eye: a huge armoured war-machine RHINO of riveted gunmetal and blackened bronze, a hump twice the hero's height, a massive front horn and a smaller one behind it, thick pillar legs with hooves

Moves: charge, horn toss, horn missile, rear kick, buck, falling rocks

Weak point: the hump, bare when his horn is away

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `rest` | the rhino standing at rest, weight settled, breathing, head level |
| pose | `walk_a` | the rhino walking: near foreleg reaching forward, far hind leg pushing back, body level |
| pose | `walk_b` | the rhino walking, the opposite step: near foreleg planted under the chest, near hind leg reaching forward |
| pose | `run_a` | the rhino running flat out, fully EXTENDED: forelegs reaching far forward, hind legs stretched far back, body low and long |
| pose | `run_b` | the rhino running flat out, fully GATHERED: all four legs bunched under the body, back arched up |
| pose | `charge_tell` | the rhino about to charge: head down to the floor, a forefoot scraping back |
| pose | `charge` | the rhino charging full speed, head down, horn forward |
| pose | `toss_tell` | the rhino lowest, weight back on its haunches, horn under, ready to toss |
| pose | `toss` | the rhino tossing its horn up and over, head flung high |
| pose | `missile_tell` | the rhino shaking its head, the horn's base glowing hot |
| pose | `hornless` | the rhino WITHOUT its big front horn: an empty socket on the nose, the second horn still on |
| pose | `kick` | the rhino kicking backwards with both hind legs, head down |
| pose | `buck` | the rhino bucking: front legs planted, back arched high, hind legs off the ground |
| pose | `rage` | the rhino in rage: rearing its head up, bellowing |
| pose | `kneel` | the rhino beaten: kneeling on its forelegs, head low |
| pose | `hurt` | the rhino recoiling from a blow to the head: head thrown up and back, body twisting away, one foreleg lifted, a plate knocked loose |
| pose | `stun` | the rhino dazed: head hanging low and swaying, legs splayed wide to stay up, eye-lights flickering dim |
| pose | `down` | the rhino collapsed on its side on the ground, legs limp, eye-lights faint |
| vfx | `horn_trail` | a hot orange spiralling trail behind a thrown horn |
| vfx | `floor_shock` | a low wide shockwave of dust and sparks along the ground, both ways |
| vfx | `rocks` | a few falling rocks with dust trails |

### CHIME — mini

CHIME, an Eye construct: a riveted iron bracket hanging from a chain, with a row of glass tuning tubes hanging under it like a wind chime

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `hover_up` | the chime construct hovering, wings at the TOP of the beat, body level |
| pose | `hover_down` | the chime construct hovering, wings at the BOTTOM of the beat |
| pose | `ring_tell` | the chime's tubes swinging wide apart, ringing |
| pose | `toll_tell` | the chime shivering, tubes pressed together, ready to drop |
| pose | `toll` | the chime slammed down onto the ground, tubes splayed |
| pose | `rest` | the chime sitting on the ground, tubes slack, open |
| pose | `hurt` | the chime construct knocked back in the air by a blow, body tumbling, one wing crumpled |
| pose | `stun` | the chime construct dazed, dropping, wings fluttering weakly |
| pose | `down` | the chime construct fallen on the ground on its back, wings bent, still |
| vfx | `note` | a ring of sound: a pale violet ripple ring with a bright shard at its centre |
| vfx | `burst` | a burst of glass-like violet shards |

### THE ALPHA — mini

THE ALPHA, the wolf king: a big robot wolf of the pack breed, deeper chest, a fuller crest of plates down the neck, scarred armour

Moves: howl, roar, corkscrew leap, claw rake, bite, clinch, rend, fury quake

Weak point: its flank after a missed leap

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `rest` | the Alpha standing at rest, weight settled, breathing, head level |
| pose | `walk_a` | the Alpha walking: near foreleg reaching forward, far hind leg pushing back, body level |
| pose | `walk_b` | the Alpha walking, the opposite step: near foreleg planted under the chest, near hind leg reaching forward |
| pose | `run_a` | the Alpha running flat out, fully EXTENDED: forelegs reaching far forward, hind legs stretched far back, body low and long |
| pose | `run_b` | the Alpha running flat out, fully GATHERED: all four legs bunched under the body, back arched up |
| pose | `howl` | the Alpha howling, head thrown straight up, forelegs braced |
| pose | `roar` | the Alpha roaring at the viewer's left, jaws wide, body leaning forward |
| pose | `leap` | the Alpha in a corkscrew leap, body twisting in the air, claws out |
| pose | `claw` | the Alpha raking with one forepaw, claws spread wide |
| pose | `bite` | the Alpha biting forward, jaws snapping |
| pose | `clinch` | the Alpha shaking its head hard as if worrying something held in its jaws |
| pose | `yield` | the Alpha yielding: bowing low, head to the ground, tail down |
| pose | `ride` | the Alpha galloping with a small robot cat rider on its back — draw the wolf ONLY, a saddle-flat back |
| pose | `hurt` | the Alpha recoiling from a blow to the head: head thrown up and back, body twisting away, one foreleg lifted, a plate knocked loose |
| pose | `stun` | the Alpha dazed: head hanging low and swaying, legs splayed wide to stay up, eye-lights flickering dim |
| pose | `down` | the Alpha collapsed on its side on the ground, legs limp, eye-lights faint |
| vfx | `bite` | two big curved fang arcs snapping closed, bright |
| vfx | `land` | a heavy landing burst of dust and sparks |
| vfx | `roar` | a round shockwave ring of sound pressure |

### NULLFANG — boss

NULLFANG, the Meadow Sage: a great lion-like robot beast of dark gunmetal plates, a crest of tall purple-black blade spikes running from its neck down its back, red eye-lights, bared steel fangs, powerful clawed legs, a long segmented tail ending in a spiked mace

Moves: swipe, rake, pounce, rear, swat, bite, null bolts, floor shocks, roar, ambush from the leaves

Weak point: his flank after a missed pounce

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `rest` | the lion standing at rest, weight settled, breathing, head level |
| pose | `walk_a` | the lion walking: near foreleg reaching forward, far hind leg pushing back, body level |
| pose | `walk_b` | the lion walking, the opposite step: near foreleg planted under the chest, near hind leg reaching forward |
| pose | `run_a` | the lion running flat out, fully EXTENDED: forelegs reaching far forward, hind legs stretched far back, body low and long |
| pose | `run_b` | the lion running flat out, fully GATHERED: all four legs bunched under the body, back arched up |
| pose | `swipe_tell` | the lion raising one forepaw high, claws out, ready to swipe |
| pose | `swipe` | the lion swiping its forepaw down across, claws raking |
| pose | `crouch` | the lion crouched flat, haunches up, about to pounce |
| pose | `pounce` | the lion pouncing, forelegs reaching, claws spread |
| pose | `rear` | the lion rearing up on its hind legs, forepaws high |
| pose | `bite` | the lion biting forward, jaws wide |
| pose | `spit` | the lion spitting a bolt: head thrust forward, jaws open, chest heaving |
| pose | `roar` | the lion roaring, mane flared, head forward and up |
| pose | `lurk` | the lion lurking low in cover, only head and shoulders raised, eyes fixed |
| pose | `purified` | the lion purified, lying down calmly, head up |
| pose | `hurt` | the lion recoiling from a blow to the head: head thrown up and back, body twisting away, one foreleg lifted, a plate knocked loose |
| pose | `stun` | the lion dazed: head hanging low and swaying, legs splayed wide to stay up, eye-lights flickering dim |
| pose | `down` | the lion collapsed on its side on the ground, legs limp, eye-lights faint |
| vfx | `null_bolt` | a crackling violet energy bolt, spherical with a trailing tail |
| vfx | `shock` | a ground shockwave of violet light running along the floor |
| vfx | `claw` | three huge violet claw-rake arcs |
| vfx | `burst` | a violet burst of energy and leaves |

### TALLYMAN — agent

TALLYMAN, an agent of the Eye: a tall robed humanoid machine in a bone-grey robe, an abacus of counting beads across the chest, a long surveyor's staff

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `stand` | the robed agent standing tall and still, the surveyor's staff held upright |
| pose | `walk_a` | the robed agent walking: near foot forward under the robe, robe swinging back |
| pose | `walk_b` | the robed agent walking: the other foot forward, robe swinging the other way |
| pose | `coil` | the robed agent winding up a lunge: body coiled low and back, the surveyor's staff drawn back, ember-red light gathering in the cloth |
| pose | `lunge` | the robed agent lunging full length forward, the surveyor's staff thrust out ahead at arm's length, robe streaming back |
| pose | `gather` | the robed agent gathering power: arms spread low, the surveyor's staff planted, crouched to send a ring along the ground |
| pose | `exhale` | the robed agent spent after the attack: bowed forward, the surveyor's staff drooping, shoulders slack — open to a blow |
| pose | `hit_high` | the robed agent struck high: head snapped back, arms flung up, stepping back |
| pose | `hit_low` | the robed agent struck low: doubled over, one knee buckling |
| pose | `lock` | the robed agent locked by the hero's song: kneeling on one knee, head bowed, frozen |
| pose | `vault` | the agent vaulting high over the room on its staff, robe flying |
| pose | `plumb` | the agent sweeping its staff overhead in a wide arc |
| pose | `pure` | the robed agent after the battle, purified: standing quietly, the surveyor's staff lowered, at peace |
| vfx | `bolt` | a hot ember bolt of red-orange light |
| vfx | `ring` | a low expanding ring of ember fire along the ground |
| vfx | `pillar` | a column of red-orange fire erupting from the floor |
| vfx | `slash` | a wide curved red-orange slash arc |

### LEASH — agent

LEASH, an agent of the Eye: a tall robed humanoid machine in a dark red robe, heavy chains gathered in one hand, a collar ring hanging at its hip

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `stand` | the robed agent standing tall and still, the chains held upright |
| pose | `walk_a` | the robed agent walking: near foot forward under the robe, robe swinging back |
| pose | `walk_b` | the robed agent walking: the other foot forward, robe swinging the other way |
| pose | `coil` | the robed agent winding up a lunge: body coiled low and back, the chains drawn back, ember-red light gathering in the cloth |
| pose | `lunge` | the robed agent lunging full length forward, the chains thrust out ahead at arm's length, robe streaming back |
| pose | `gather` | the robed agent gathering power: arms spread low, the chains planted, crouched to send a ring along the ground |
| pose | `exhale` | the robed agent spent after the attack: bowed forward, the chains drooping, shoulders slack — open to a blow |
| pose | `hit_high` | the robed agent struck high: head snapped back, arms flung up, stepping back |
| pose | `hit_low` | the robed agent struck low: doubled over, one knee buckling |
| pose | `lock` | the robed agent locked by the hero's song: kneeling on one knee, head bowed, frozen |
| pose | `pure` | the robed agent after the battle, purified: standing quietly, the chains lowered, at peace |
| vfx | `chain` | a whip-crack arc of red light following a chain |

## Data Conduits

### Mono, the Oracle — npc

MONO the Oracle: an old robot whose head is a CRT monitor, standing on a shroud of dead cables in place of legs, a merchant's stature

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| pose | `rest` | Mono standing at rest, relaxed |
| pose | `talk_a` | Mono talking: head turned to the listener, one hand raised as it explains |
| pose | `talk_b` | Mono talking: the other gesture, hand open, head tilted |
| pose | `work_a` | Mono at work: reading a spool of tape held up to its screen |
| pose | `work_b` | Mono at work, the other half of the motion: reading a spool of tape held up to its screen |
| pose | `notice` | Mono noticing someone arrive: turning its head and shoulders toward the viewer |
| pose | `powered_down` | Mono powered down: screen dead and grey, one tiny standby lamp |

### Rivet — npc

RIVET the pipe-smith: a squat rusty robot plumber in a diving helmet with a welding visor, a valve wheel on its chest, a big wrench, a gas tank on its back

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| pose | `rest` | Rivet standing at rest, relaxed |
| pose | `talk_a` | Rivet talking: head turned to the listener, one hand raised as it explains |
| pose | `talk_b` | Rivet talking: the other gesture, hand open, head tilted |
| pose | `work_a` | Rivet at work: hammering a pipe joint with the wrench |
| pose | `work_b` | Rivet at work, the other half of the motion: hammering a pipe joint with the wrench |
| pose | `notice` | Rivet noticing someone arrive: turning its head and shoulders toward the viewer |

### Bilge — npc

BILGE the ferryman: an old robot FROG standing upright, a wide-brimmed hat, holding a long ferry pole

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| pose | `rest` | Bilge standing at rest, relaxed |
| pose | `talk_a` | Bilge talking: head turned to the listener, one hand raised as it explains |
| pose | `talk_b` | Bilge talking: the other gesture, hand open, head tilted |
| pose | `work_a` | Bilge at work: pushing the ferry pole down into the water |
| pose | `work_b` | Bilge at work, the other half of the motion: pushing the ferry pole down into the water |
| pose | `notice` | Bilge noticing someone arrive: turning its head and shoulders toward the viewer |

### Iron eagle (flock) — enemy

A small ROBOT EAGLE of TALONHOST's flock: steel feather-plates, hooked beak, strong talons

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `hover_up` | the small eagle hovering, wings at the TOP of the beat, body level |
| pose | `hover_down` | the small eagle hovering, wings at the BOTTOM of the beat |
| pose | `glide` | the eagle gliding, wings spread flat |
| pose | `tell` | the eagle holding in the air, wings thrown wide, talons forward |
| pose | `dive` | the eagle diving steeply, wings folded back, talons first |
| pose | `perch` | the eagle perched on a ledge, wings folded |
| pose | `hurt` | the small eagle knocked back in the air by a blow, body tumbling, one wing crumpled |
| pose | `stun` | the small eagle dazed, dropping, wings fluttering weakly |
| pose | `down` | the small eagle fallen on the ground on its back, wings bent, still |
| vfx | `feather` | a fan of sharp steel feathers flying, each with a short light streak |

### Turret — enemy

A bolted cannon TURRET emplacement: a squat armoured base, a rotating head with one barrel, purple coils around the breech

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `rest` | the turret at rest, quiet, seams dim |
| pose | `tell` | the turret WINDING UP: barrel locked on the target, coils charging |
| pose | `attack` | the turret FIRING: recoiling from a shot, barrel kicked back |
| pose | `spent` | the turret spent and open: barrel drooping, vents open steaming |
| pose | `broken` | the turret broken: plates cracked and hanging, slumped, lights out |
| vfx | `lock` | a thin red targeting beam |
| vfx | `shot` | a bright violet energy shell with a short trail |
| vfx | `muzzle` | a muzzle flash burst |

### The Breaker — enemy

THE BREAKER: a squat electrical breaker drum bolted to a conduit rail, cooling fins on top

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `rest` | the breaker drum at rest, quiet, seams dim |
| pose | `tell` | the breaker drum WINDING UP: fins rising, a charge window lighting up |
| pose | `attack` | the breaker drum FIRING: releasing a charge, fins fully raised, sparks at the base |
| pose | `spent` | the breaker drum spent and open: vented, fins flat, cooling |
| pose | `broken` | the breaker drum broken: plates cracked and hanging, slumped, lights out |
| vfx | `wave` | a crawling wave of electric charge running along the ground |

### CARRIER — mini

CARRIER, an Eye construct: a courier helicopter drone with twin rotors carrying a strapped parcel underneath

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `hover_up` | the courier drone hovering, wings at the TOP of the beat, body level |
| pose | `hover_down` | the courier drone hovering, wings at the BOTTOM of the beat |
| pose | `toss_tell` | the drone swinging its parcel back to throw |
| pose | `toss` | the drone throwing the parcel forward |
| pose | `lunge` | the drone tilted steeply forward, rushing |
| pose | `rest` | the drone landed on the ground, rotors slowing |
| pose | `hurt` | the courier drone knocked back in the air by a blow, body tumbling, one wing crumpled |
| pose | `stun` | the courier drone dazed, dropping, wings fluttering weakly |
| pose | `down` | the courier drone fallen on the ground on its back, wings bent, still |
| vfx | `parcel_burst` | a burst of violet light and paper scraps |

### MIREJAW — mini

MIREJAW: a long armoured robot CROCODILE, about four times longer than tall, ridged back plates, a long heavy tail, powerful jaws

Moves: leap-bite out of the water, death roll, tail slam, bellow

Weak point: the open jaws in its threat gape

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `rest` | the crocodile lying low, belly on the ground |
| pose | `walk_a` | the crocodile walking high on its legs, near foreleg forward |
| pose | `walk_b` | the crocodile walking, the other step |
| pose | `notice` | the crocodile raising its head, hissing |
| pose | `gape` | the crocodile gaping its jaws wide open in threat |
| pose | `leap` | the crocodile leaping up out of the water, jaws wide |
| pose | `roll` | the crocodile in a death roll, turned on its back mid-roll |
| pose | `tail_tell` | the crocodile curling its tail round, ready to slam |
| pose | `tail` | the crocodile slamming its tail sideways |
| pose | `bellow` | the crocodile bellowing, head up, body raised |
| pose | `hurt` | the crocodile recoiling, head thrown aside |
| pose | `stun` | the crocodile dazed, jaws slack, head down |
| pose | `down` | the crocodile turned on its side, still |
| vfx | `splash` | a big splash of murky water thrown up and outward |

### UNDERTOW — agent

UNDERTOW, an agent of the Eye: a tall robed humanoid machine in a drowned, dripping green robe hung with cable-weed

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `stand` | the robed agent standing tall and still, its staff held upright |
| pose | `walk_a` | the robed agent walking: near foot forward under the robe, robe swinging back |
| pose | `walk_b` | the robed agent walking: the other foot forward, robe swinging the other way |
| pose | `coil` | the robed agent winding up a lunge: body coiled low and back, its staff drawn back, ember-red light gathering in the cloth |
| pose | `lunge` | the robed agent lunging full length forward, its staff thrust out ahead at arm's length, robe streaming back |
| pose | `gather` | the robed agent gathering power: arms spread low, its staff planted, crouched to send a ring along the ground |
| pose | `exhale` | the robed agent spent after the attack: bowed forward, its staff drooping, shoulders slack — open to a blow |
| pose | `hit_high` | the robed agent struck high: head snapped back, arms flung up, stepping back |
| pose | `hit_low` | the robed agent struck low: doubled over, one knee buckling |
| pose | `lock` | the robed agent locked by the hero's song: kneeling on one knee, head bowed, frozen |
| pose | `pure` | the robed agent after the battle, purified: standing quietly, its staff lowered, at peace |
| vfx | `wave` | a rolling wave of dark green water |

### TALONHOST — boss

TALONHOST, the Iron Eagle: a great ROBOT EAGLE, steel feather-plates, a huge wingspan, a strobing core in its chest, cruel talons

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `hover_up` | the great eagle hovering, wings at the TOP of the beat, body level |
| pose | `hover_down` | the great eagle hovering, wings at the BOTTOM of the beat |
| pose | `perch` | the eagle hanging from its cable mount, wings folded |
| pose | `volley` | the eagle flinging a fan of feathers forward with its wings |
| pose | `swoop_tell` | the eagle with talons splayed wide, ready to swoop |
| pose | `swoop` | the eagle swooping low, talons first |
| pose | `call` | the eagle with head thrown back, core strobing, calling |
| pose | `purified` | the eagle purified, perched calmly, watching |
| pose | `hurt` | the great eagle knocked back in the air by a blow, body tumbling, one wing crumpled |
| pose | `stun` | the great eagle dazed, dropping, wings fluttering weakly |
| pose | `down` | the great eagle fallen on the ground on its back, wings bent, still |
| vfx | `feathers` | a fan of steel feather projectiles with light streaks |
| vfx | `wind` | a gust of wind streaks |

## The Foundry

### Patch-7 — npc

PATCH-7: a robot in a copper diving helmet with green goggles, a leather apron, one arm ending in a welding torch

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| pose | `rest` | Patch-7 standing at rest, relaxed |
| pose | `talk_a` | Patch-7 talking: head turned to the listener, one hand raised as it explains |
| pose | `talk_b` | Patch-7 talking: the other gesture, hand open, head tilted |
| pose | `work_a` | Patch-7 at work: welding with the torch arm, sparks at the tip |
| pose | `work_b` | Patch-7 at work, the other half of the motion: welding with the torch arm, sparks at the tip |
| pose | `notice` | Patch-7 noticing someone arrive: turning its head and shoulders toward the viewer |

### Cave cat — enemy

A ROBOT CHEETAH: lean, long-legged, brushed gold and tan plates with a dark spine, a long balancing tail

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `rest` | the cheetah standing at rest, weight settled, breathing, head level |
| pose | `walk_a` | the cheetah walking: near foreleg reaching forward, far hind leg pushing back, body level |
| pose | `walk_b` | the cheetah walking, the opposite step: near foreleg planted under the chest, near hind leg reaching forward |
| pose | `run_a` | the cheetah running flat out, fully EXTENDED: forelegs reaching far forward, hind legs stretched far back, body low and long |
| pose | `run_b` | the cheetah running flat out, fully GATHERED: all four legs bunched under the body, back arched up |
| pose | `stalk` | the cheetah creeping low and slow, head down, frozen mid-step |
| pose | `warn` | the cheetah crouched to pounce, haunches up |
| pose | `pounce` | the cheetah pouncing, body stretched, claws out |
| pose | `skid` | the cheetah skidding to a stop, legs braced, dust kicked up |
| pose | `winded` | the cheetah winded, panting, head low |
| pose | `hurt` | the cheetah recoiling from a blow to the head: head thrown up and back, body twisting away, one foreleg lifted, a plate knocked loose |
| pose | `stun` | the cheetah dazed: head hanging low and swaying, legs splayed wide to stay up, eye-lights flickering dim |
| pose | `down` | the cheetah collapsed on its side on the ground, legs limp, eye-lights faint |

### The Kiln Vent — enemy

THE KILN VENT: a squat iron casting pot plumbed into the floor, a heavy lid

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `rest` | the kiln vent at rest, quiet, seams dim |
| pose | `tell` | the kiln vent WINDING UP: lid rattling, glowing orange from within |
| pose | `attack` | the kiln vent FIRING: blasting a column of furnace heat straight up, lid thrown open |
| pose | `spent` | the kiln vent spent and open: cooling, lid ajar, smoke curling |
| pose | `broken` | the kiln vent broken: plates cracked and hanging, slumped, lights out |
| vfx | `column` | a tall column of furnace heat and flame going straight up |

### Slag crawler — enemy

A SLAG CRAWLER: a mound of cooling molten slag with a red-hot core, walking on many stubby stone legs like a crab

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `rest` | the slag crawler at rest |
| pose | `crawl_a` | the slag crawler crawling, legs rippling |
| pose | `crawl_b` | the slag crawler crawling, the other ripple |
| pose | `drip` | the slag crawler dripping a pool of molten slag |
| pose | `hurt` | the slag crawler cracked by a blow |
| pose | `down` | the slag crawler cooled and broken, core dark |
| vfx | `pool` | a flat pool of glowing molten slag on the ground |

### KILN-MOTH — mini

KILN-MOTH, an Eye construct: a big moth of hammered sheet copper, wide scalloped wings, a furnace glow in its body

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `hover_up` | the copper moth hovering, wings at the TOP of the beat, body level |
| pose | `hover_down` | the copper moth hovering, wings at the BOTTOM of the beat |
| pose | `cinder_tell` | the moth beating its wings hard, shaking cinders loose |
| pose | `drop_tell` | the moth folding its wings tight above the target |
| pose | `drop` | the moth dropping straight down |
| pose | `rest` | the moth resting on the ground, wings flat |
| pose | `hurt` | the copper moth knocked back in the air by a blow, body tumbling, one wing crumpled |
| pose | `stun` | the copper moth dazed, dropping, wings fluttering weakly |
| pose | `down` | the copper moth fallen on the ground on its back, wings bent, still |
| vfx | `cinder` | glowing cinders falling with short trails |

### FURNACE CHOIR — boss

FURNACE CHOIR: a corrupted mecha DRAGON whose furnace core glows in its chest, bells hung round the core, broad wings, a long tail

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `rest` | the dragon standing at rest, weight settled, breathing, head level |
| pose | `walk_a` | the dragon walking: near foreleg reaching forward, far hind leg pushing back, body level |
| pose | `walk_b` | the dragon walking, the opposite step: near foreleg planted under the chest, near hind leg reaching forward |
| pose | `run_a` | the dragon running flat out, fully EXTENDED: forelegs reaching far forward, hind legs stretched far back, body low and long |
| pose | `run_b` | the dragon running flat out, fully GATHERED: all four legs bunched under the body, back arched up |
| pose | `lob_tell` | the dragon with mouth glowing hot, head drawn back |
| pose | `lob` | the dragon lobbing a fireball, head thrust forward |
| pose | `tail_tell` | the dragon with its tail coiled high overhead |
| pose | `tail` | the dragon slamming its tail down |
| pose | `fly` | the dragon flying, wings spread wide |
| pose | `drop` | the dragon diving nose-down to slam the ground |
| pose | `breath` | the dragon breathing a blast through bellows in its chest |
| pose | `purified` | the dragon purified, curled at rest |
| pose | `hurt` | the dragon recoiling from a blow to the head: head thrown up and back, body twisting away, one foreleg lifted, a plate knocked loose |
| pose | `stun` | the dragon dazed: head hanging low and swaying, legs splayed wide to stay up, eye-lights flickering dim |
| pose | `down` | the dragon collapsed on its side on the ground, legs limp, eye-lights faint |
| vfx | `fireball` | a molten fireball with a trail of embers |
| vfx | `heat_ring` | an expanding ring of heat shimmer and fire |
| vfx | `pour` | a white-hot pouring stream of molten metal |

### SLAGFATHER — agent

SLAGFATHER, an agent of the Eye: a tall robed humanoid machine wearing a crusted iron apron, holding a big foundry ladle

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `stand` | the robed agent standing tall and still, the ladle held upright |
| pose | `walk_a` | the robed agent walking: near foot forward under the robe, robe swinging back |
| pose | `walk_b` | the robed agent walking: the other foot forward, robe swinging the other way |
| pose | `coil` | the robed agent winding up a lunge: body coiled low and back, the ladle drawn back, ember-red light gathering in the cloth |
| pose | `lunge` | the robed agent lunging full length forward, the ladle thrust out ahead at arm's length, robe streaming back |
| pose | `gather` | the robed agent gathering power: arms spread low, the ladle planted, crouched to send a ring along the ground |
| pose | `exhale` | the robed agent spent after the attack: bowed forward, the ladle drooping, shoulders slack — open to a blow |
| pose | `hit_high` | the robed agent struck high: head snapped back, arms flung up, stepping back |
| pose | `hit_low` | the robed agent struck low: doubled over, one knee buckling |
| pose | `lock` | the robed agent locked by the hero's song: kneeling on one knee, head bowed, frozen |
| pose | `pure` | the robed agent after the battle, purified: standing quietly, the ladle lowered, at peace |
| vfx | `splash` | a splash of molten slag |

### Salamander — enemy

A mechanical fire SALAMANDER: a long low lizard body of blackened iron scales with glowing orange-hot seams, a flat wedge head, a long whipping tail, short splayed clawed legs that cling to walls

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |

### Cinder wyrmling — enemy

A young mechanical WYVERN (two legs, two bat-like wings, no forelegs): soot-black plates with ember-red wing membranes of thin plate, a horned head with a furnace throat glowing through its neck seams, a barbed tail

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |

### Orthrus — enemy

ORTHRUS, a ferocious mechanical TWO-HEADED HOUND: one heavy muscular body of scorched iron plates, two snarling heads on two necks side by side, molten-orange eyes, steel fangs, a spiked collar on each neck, a whip tail

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |

### Basilisk — enemy

A mechanical BASILISK: a great serpent of heavy bronze and black scale-plates, a crowned crest on its head, a single huge lens-eye that glows when it gazes, a long coiling body thick as a barrel

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |

### Forge golem — enemy

A FORGE GOLEM: a hulking two-legged giant of riveted cast-iron blocks and furnace grilles, a molten core glowing through its chest grate, huge anvil fists, a small head sunk between massive shoulders

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |

### MANTICORE — mini

MANTICORE, a mini-boss of the Dragon Kingdom: a huge mechanical beast with a lion's body of burnished brass and black iron plates, a snarling lion-like head with a mane of iron spikes and rows of steel teeth, two bat wings of riveted plate, and a raised scorpion tail ending in a bulb bristling with launchable spikes

Moves: spike volley, pounce, tail sting, wing buffet, roar

Weak point: its tail base after it fires its spikes

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |

## Frozen Archives

### The Nine-Lives Sage — npc

THE NINE-LIVES SAGE, the Archivist: a porcelain orb inside slowly turning rings, on a segmented metal stalk

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| pose | `rest` | the Archivist standing at rest, relaxed |
| pose | `talk_a` | the Archivist talking: head turned to the listener, one hand raised as it explains |
| pose | `talk_b` | the Archivist talking: the other gesture, hand open, head tilted |
| pose | `work_a` | the Archivist at work: its rings turning as it reads |
| pose | `work_b` | the Archivist at work, the other half of the motion: its rings turning as it reads |
| pose | `notice` | the Archivist noticing someone arrive: turning its head and shoulders toward the viewer |

### Shield-walker — enemy

A SHIELD-WALKER: a squat two-legged riot mech behind a tall riveted steel door-shield with hazard stripes and a red sensor slit

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `rest` | the shield-walker standing behind its shield |
| pose | `walk_a` | the shield-walker stepping forward heavily |
| pose | `walk_b` | the other heavy step |
| pose | `coil` | the shield-walker drawing the shield back to bash |
| pose | `bash` | the shield-walker bashing forward with the shield |
| pose | `winded` | the shield-walker winded, shield lowered |
| pose | `hurt` | the shield-walker knocked back |
| pose | `down` | the shield-walker slumped behind its fallen shield |
| vfx | `spark` | a bright clink spark of a blow turned on steel |

### The Rime Coil — enemy

THE RIME COIL: a waisted condenser bobbin bolted to the floor, frosted

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `rest` | the rime coil at rest, quiet, seams dim |
| pose | `tell` | the rime coil WINDING UP: frost creeping up its coils, humming |
| pose | `attack` | the rime coil FIRING: snapping out a frost ring |
| pose | `spent` | the rime coil spent and open: dark, frost melting off |
| pose | `broken` | the rime coil broken: plates cracked and hanging, slumped, lights out |
| vfx | `frost_ring` | a ring of frost crystals growing outward on the ground |

### LATTICE — mini

LATTICE, an Eye construct: a growing frost crystal shaped like a great snowflake lattice

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `rest` | the frost lattice at rest, quiet, seams dim |
| pose | `tell` | the frost lattice WINDING UP: arms growing longer, ice cracking |
| pose | `attack` | the frost lattice FIRING: firing ice spikes |
| pose | `spent` | the frost lattice spent and open: arms snapped short, dull |
| pose | `broken` | the frost lattice broken: plates cracked and hanging, slumped, lights out |
| vfx | `ice_column` | a jagged column of ice bursting up from the ground |
| vfx | `spike` | a flying ice spike with a frost trail |

### GLACIERE — boss

GLACIERE, the Frozen Purifier: a long, elegant corrupted void UNICORN of frosted plates, a long spiral horn, crystal spines along its back, floating hooves

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `rest` | the unicorn standing at rest, weight settled, breathing, head level |
| pose | `walk_a` | the unicorn walking: near foreleg reaching forward, far hind leg pushing back, body level |
| pose | `walk_b` | the unicorn walking, the opposite step: near foreleg planted under the chest, near hind leg reaching forward |
| pose | `run_a` | the unicorn running flat out, fully EXTENDED: forelegs reaching far forward, hind legs stretched far back, body low and long |
| pose | `run_b` | the unicorn running flat out, fully GATHERED: all four legs bunched under the body, back arched up |
| pose | `lance_tell` | the unicorn lowering its horn, light drawn into it |
| pose | `lance` | the unicorn thrusting its horn forward |
| pose | `shard_tell` | the unicorn with the crystals on its spine rising |
| pose | `dash` | the unicorn dashing in a long flat bound |
| pose | `nova` | the unicorn rearing, crystals bursting outward |
| pose | `purified` | the unicorn purified, standing at peace |
| pose | `hurt` | the unicorn recoiling from a blow to the head: head thrown up and back, body twisting away, one foreleg lifted, a plate knocked loose |
| pose | `stun` | the unicorn dazed: head hanging low and swaying, legs splayed wide to stay up, eye-lights flickering dim |
| pose | `down` | the unicorn collapsed on its side on the ground, legs limp, eye-lights faint |
| vfx | `lance` | a long beam of pale void light |
| vfx | `shards` | a fan of ice shards |
| vfx | `orb` | a dark void orb with a frost rim |
| vfx | `trail` | a trail of frost behind a dash |

### REDACTOR — agent

REDACTOR, an agent of the Eye: a tall robed humanoid machine in a robe of paper marked with black redaction bars, a visor bar across its face, a stylus

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `stand` | the robed agent standing tall and still, the stylus held upright |
| pose | `walk_a` | the robed agent walking: near foot forward under the robe, robe swinging back |
| pose | `walk_b` | the robed agent walking: the other foot forward, robe swinging the other way |
| pose | `coil` | the robed agent winding up a lunge: body coiled low and back, the stylus drawn back, ember-red light gathering in the cloth |
| pose | `lunge` | the robed agent lunging full length forward, the stylus thrust out ahead at arm's length, robe streaming back |
| pose | `gather` | the robed agent gathering power: arms spread low, the stylus planted, crouched to send a ring along the ground |
| pose | `exhale` | the robed agent spent after the attack: bowed forward, the stylus drooping, shoulders slack — open to a blow |
| pose | `hit_high` | the robed agent struck high: head snapped back, arms flung up, stepping back |
| pose | `hit_low` | the robed agent struck low: doubled over, one knee buckling |
| pose | `lock` | the robed agent locked by the hero's song: kneeling on one knee, head bowed, frozen |
| pose | `pure` | the robed agent after the battle, purified: standing quietly, the stylus lowered, at peace |
| vfx | `bar` | a black redaction bar slamming down with a violet edge |

### Rimestag — enemy

A mechanical ICE STAG: tall and lean, frosted white-silver plates, great branching antlers of clear blue ice crystal, pale cyan-white eye-lights, frost on its legs

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |

### Yeti — enemy

A mechanical YETI: a huge hunched ape-like brute covered in shaggy white fibre-optic fur over grey steel plates, long arms with heavy fists, a blunt snouted face with small cold eyes, icicles hanging from its arms

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |

### Frost wyrm — enemy

A mechanical FROST WYRM: a long serpent of pale blue-white armour plates with jagged ice spines down its back, a horned dragon-like head, a frosted crystal jaw, it burrows through snow

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |

### Snow strix — enemy

A mechanical SNOW STRIX: a large silent white owl of layered frost-white feather plates, huge round pale eyes, a hooked beak, sharp steel talons, its wingtips crusted with ice

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |

### Fenrir pup — enemy

A mechanical ICE WOLF of the Fenrir line: white-silver plates rimed with frost, a ruff of ice shards round its neck, pale blue eye-lights, breath steaming

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |

### HOARFROST — mini

HOARFROST, the ice GRIFFIN, a mini-boss of the Unicorn Kingdom: the head, wings and taloned forelegs of a great eagle and the hind body and legs of a lion, all of frost-white and silver plates, wing feathers ending in blades of clear ice, a hooked beak, pale blue eye-lights

Moves: ice dive, feather blades, talon rake, blizzard wings

Weak point: its wing joints after a dive

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |

## Crystal Cache

### Kerf — npc

KERF, the last cutter: a low, wide, heavy, deaf lapidary robot, a dark dome body on four short legs, no ears

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| pose | `rest` | Kerf standing at rest, relaxed |
| pose | `talk_a` | Kerf talking: head turned to the listener, one hand raised as it explains |
| pose | `talk_b` | Kerf talking: the other gesture, hand open, head tilted |
| pose | `work_a` | Kerf at work: drawing a wire-saw through a crystal |
| pose | `work_b` | Kerf at work, the other half of the motion: drawing a wire-saw through a crystal |
| pose | `notice` | Kerf noticing someone arrive: turning its head and shoulders toward the viewer |

### Robot bat — enemy

A ROBOT BAT: a riveted gunmetal barrel body, one amber optic, leathery metal wings

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `hover_up` | the bat hovering, wings at the TOP of the beat, body level |
| pose | `hover_down` | the bat hovering, wings at the BOTTOM of the beat |
| pose | `hang` | the bat hanging upside down, wings wrapped |
| pose | `shiver` | the bat shivering, amber light leaking from its seams |
| pose | `dive` | the bat diving, wings swept back |
| pose | `hurt` | the bat knocked back in the air by a blow, body tumbling, one wing crumpled |
| pose | `stun` | the bat dazed, dropping, wings fluttering weakly |
| pose | `down` | the bat fallen on the ground on its back, wings bent, still |

### LAPIDARY — agent

LAPIDARY, an agent of the Eye: a tall robed humanoid machine in a plum robe, cut-glass shoulders, a cutter's wheel

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `stand` | the robed agent standing tall and still, the cutter's wheel held upright |
| pose | `walk_a` | the robed agent walking: near foot forward under the robe, robe swinging back |
| pose | `walk_b` | the robed agent walking: the other foot forward, robe swinging the other way |
| pose | `coil` | the robed agent winding up a lunge: body coiled low and back, the cutter's wheel drawn back, ember-red light gathering in the cloth |
| pose | `lunge` | the robed agent lunging full length forward, the cutter's wheel thrust out ahead at arm's length, robe streaming back |
| pose | `gather` | the robed agent gathering power: arms spread low, the cutter's wheel planted, crouched to send a ring along the ground |
| pose | `exhale` | the robed agent spent after the attack: bowed forward, the cutter's wheel drooping, shoulders slack — open to a blow |
| pose | `hit_high` | the robed agent struck high: head snapped back, arms flung up, stepping back |
| pose | `hit_low` | the robed agent struck low: doubled over, one knee buckling |
| pose | `lock` | the robed agent locked by the hero's song: kneeling on one knee, head bowed, frozen |
| pose | `pure` | the robed agent after the battle, purified: standing quietly, the cutter's wheel lowered, at peace |
| vfx | `shards` | a spray of cut crystal shards |

### PRISM PROWLER — boss

PRISM PROWLER: a sleek robot PANTHER with a faceted crystal torso, prowling on a glowing turntable disc

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `rest` | the panther standing at rest, weight settled, breathing, head level |
| pose | `walk_a` | the panther walking: near foreleg reaching forward, far hind leg pushing back, body level |
| pose | `walk_b` | the panther walking, the opposite step: near foreleg planted under the chest, near hind leg reaching forward |
| pose | `run_a` | the panther running flat out, fully EXTENDED: forelegs reaching far forward, hind legs stretched far back, body low and long |
| pose | `run_b` | the panther running flat out, fully GATHERED: all four legs bunched under the body, back arched up |
| pose | `dash_tell` | the panther squared up low |
| pose | `dash` | the panther dash-slashing past, claws out |
| pose | `pounce_tell` | the panther gathered high-hipped |
| pose | `pounce` | the panther pouncing |
| pose | `vanish` | the panther splitting into light, half transparent |
| pose | `purified` | the panther purified, lying calmly |
| pose | `hurt` | the panther recoiling from a blow to the head: head thrown up and back, body twisting away, one foreleg lifted, a plate knocked loose |
| pose | `stun` | the panther dazed: head hanging low and swaying, legs splayed wide to stay up, eye-lights flickering dim |
| pose | `down` | the panther collapsed on its side on the ground, legs limp, eye-lights faint |
| vfx | `beams` | refracted beams of rainbow-white light fanning out |
| vfx | `afterimage` | a glowing afterimage silhouette of a panther |
| vfx | `arc_storm` | a storm of electric arcs |

## The Hum

### Wick — npc

WICK, an old wax-chandler robot who kept the hive's light. Friendly, soft cyan eye-lights. Short, round and stooped; ivory ceramic and brass, hardened wax drips on his shoulders, a leather apron, a belt of candle moulds and a ladle. On his head a small lamp: a warm flame inside a glass chimney (light inside the glass only)

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| pose | `rest` | Wick standing at rest, relaxed |
| pose | `talk_a` | Wick talking: head turned to the listener, one hand raised as it explains |
| pose | `talk_b` | Wick talking: the other gesture, hand open, head tilted |
| pose | `work_a` | Wick at work: stirring a pot of wax with the ladle |
| pose | `work_b` | Wick at work, the other half of the motion: stirring a pot of wax with the ladle |
| pose | `notice` | Wick noticing someone arrive: turning its head and shoulders toward the viewer |
| pose | `sealed` | Wick sealed inside a hexagonal cell of hardened wax, only his outline visible |

### Worker bee — enemy

A small mechanical HONEYBEE: graphite and honey-ochre banded abdomen, a fuzzy-looking thorax of fine brass bristles, wings of opaque smoky-amber membrane in bronze frames, six legs

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `hover_up` | the bee hovering, wings at the TOP of the beat, body level |
| pose | `hover_down` | the bee hovering, wings at the BOTTOM of the beat |
| pose | `peel` | the bee dropping out of formation, head tilted |
| pose | `dart` | the bee darting straight forward, body stretched |
| pose | `spent` | the bee wheeling away, wings slow |
| pose | `hurt` | the bee knocked back in the air by a blow, body tumbling, one wing crumpled |
| pose | `stun` | the bee dazed, dropping, wings fluttering weakly |
| pose | `down` | the bee fallen on the ground on its back, wings bent, still |

### Lancer wasp — enemy

A slim mechanical WASP: long narrow body with a thin waist, yellow-ochre and black bands, opaque wings, a long straight sting

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `hover_up` | the wasp hovering, wings at the TOP of the beat, body level |
| pose | `hover_down` | the wasp hovering, wings at the BOTTOM of the beat |
| pose | `aim` | the wasp stopped in the air, abdomen curled under to point its sting forward and down |
| pose | `dive` | the wasp diving sting-first |
| pose | `stuck` | the wasp stuck sting-first in the ground, wings thrashing |
| pose | `hurt` | the wasp knocked back in the air by a blow, body tumbling, one wing crumpled |
| pose | `stun` | the wasp dazed, dropping, wings fluttering weakly |
| pose | `down` | the wasp fallen on the ground on its back, wings bent, still |

### Grub — enemy

A mechanical bee LARVA: pale ivory segmented plates curled in a C, a small mouth plate at the front, lying in a hexagonal wax cell

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `rest` | the larva curled in its cell |
| pose | `rear` | the larva rearing up, head back |
| pose | `spit` | the larva spitting forward |
| pose | `sag` | the larva sagging over the lip of its cell |
| pose | `hurt` | the larva flinching |
| pose | `down` | the larva limp |
| vfx | `glob` | a sticky glob of golden wax flying in an arc |

### Nurse bee — enemy

A rounder, softer mechanical NURSE BEE: honey and ivory plates, opaque wings, carrying a small wax pot in its front legs

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `hover_up` | the nurse bee hovering, wings at the TOP of the beat, body level |
| pose | `hover_down` | the nurse bee hovering, wings at the BOTTOM of the beat |
| pose | `mend` | the nurse bee pouring a stream from its wax pot downward |
| pose | `lift` | the nurse bee lifting with its legs, straining |
| pose | `hurt` | the nurse bee knocked back in the air by a blow, body tumbling, one wing crumpled |
| pose | `stun` | the nurse bee dazed, dropping, wings fluttering weakly |
| pose | `down` | the nurse bee fallen on the ground on its back, wings bent, still |
| vfx | `mend` | a thin golden stream of wax light |

### Dangler spider — enemy

A mechanical SPIDER: black and ivory plates, a round abdomen, eight jointed legs, fangs; the body is real-spider anatomy, two body parts, legs from the front part only

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `hang` | the spider hanging upside down, legs half curled (no thread drawn) |
| pose | `pull` | the spider pulled up tight, legs drawn in |
| pose | `swing` | the spider swinging through, legs spread forward |
| pose | `on_back` | the spider fallen on its back, legs curled up |
| pose | `walk_a` | the spider walking on the ground, alternating legs |
| pose | `walk_b` | the spider walking, the other set of legs |
| pose | `hurt` | the spider flinching |
| pose | `down` | the spider dead on its back |

### Spiderling — enemy

A small mechanical SPIDERLING: black and ivory plates, low to the ground on eight legs

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `rest` | the spiderling low on its legs |
| pose | `scuttle_a` | the spiderling scuttling, alternate legs |
| pose | `scuttle_b` | the other set of legs |
| pose | `tell` | the spiderling crouched, front legs raised |
| pose | `pounce` | the spiderling pouncing |
| pose | `splayed` | the spiderling landed splayed flat |
| pose | `down` | the spiderling on its back |

### WAXWARD — mini

WAXWARD, a large mechanical GUARD BEE that plugs the hive's door with its head: a heavy armoured head plate like a shield, mandibles closed, a dark graphite thorax, an abdomen banded honey-ochre and graphite with four wax glands closed on its underside, folded opaque smoky-amber wings in bronze frames, six legs standing

Moves: ram, wax wall seal, backwards sting, head-butt, hover and slam

Weak point: the wax glands on its abdomen, open while it builds a wall

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `rest` | the guard bee standing on six legs |
| pose | `walk_a` | the bee walking: a tripod of three legs forward |
| pose | `walk_b` | the bee walking: the other tripod forward |
| pose | `ram_tell` | the bee lowering its armoured head, wings buzzing |
| pose | `ram` | the bee ramming forward, head plate first, wings a blur |
| pose | `seal` | the bee with its back turned, abdomen raised, glands OPEN, building a wall of wax |
| pose | `sting_tell` | the bee curling its abdomen under |
| pose | `sting` | the bee stinging backwards |
| pose | `butt` | the bee head-butting |
| pose | `lift` | the bee rising to hover, wings spread |
| pose | `slam` | the bee slamming down from the air |
| pose | `hurt` | the bee knocked back |
| pose | `stun` | the bee dazed, head low |
| pose | `down` | the bee beaten, crouched low, wings bent |
| vfx | `wax_wall` | a rising wall of golden hexagonal wax |
| vfx | `slam` | a heavy slam of dust and wax chips |

### WIDOWLOOM — mini

WIDOWLOOM, a giant mechanical BLACK WIDOW spider: glossy black lacquered plates with ivory joint rings and bronze ball joints, a big glossy ROUND abdomen with a red hourglass on its underside, a smaller head-body in front with eight purple eye-lights and two short fangs, EIGHT long thin legs with high-arched knees all coming from the front body part — true spider anatomy, standing on the ground

Moves: drop on the dragline to bite, swing, string webs, lay floor silk, wrap, foreleg stab

Weak point: its thread — cut it and she falls on her back

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `rest` | the spider standing on eight legs, knees high |
| pose | `walk_a` | the spider walking, alternating four legs |
| pose | `walk_b` | the spider walking, the other four |
| pose | `roof` | the spider walking UPSIDE DOWN along a ceiling (draw no ceiling) |
| pose | `drop` | the spider dropping head-down, legs gathered, fangs out (no thread drawn) |
| pose | `hang` | the spider hanging head-down, legs spread wide |
| pose | `bite` | the spider biting forward, fangs out |
| pose | `stab_tell` | the spider raising its two front legs high |
| pose | `stab` | the spider stabbing down with both front legs |
| pose | `spin` | the spider spinning silk from its spinnerets, abdomen raised |
| pose | `on_back` | the spider fallen on its back, hourglass up, legs curled |
| pose | `hurt` | the spider flinching back |
| pose | `stun` | the spider dazed, legs splayed |
| pose | `down` | the spider beaten, legs folded under |
| vfx | `silk` | a strand of glistening white silk |
| vfx | `web_sheet` | a flat sheet of sticky web on the ground |
| vfx | `cocoon` | a wrapped cocoon of silk |

### SMOKER — agent

SMOKER, an agent of the Eye who keeps the hive dull with smoke: a tall robed machine, a hood of layered wax-paper sheets in pale amber, a long soot-dark robe over a thin metal frame, one purple eye-light deep in the hood, one hand holding a chain with a brass censer with smoke holes (no smoke drawn)

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `stand` | the robed agent standing tall and still, the censer on its chain held upright |
| pose | `walk_a` | the robed agent walking: near foot forward under the robe, robe swinging back |
| pose | `walk_b` | the robed agent walking: the other foot forward, robe swinging the other way |
| pose | `coil` | the robed agent winding up a lunge: body coiled low and back, the censer on its chain drawn back, ember-red light gathering in the cloth |
| pose | `lunge` | the robed agent lunging full length forward, the censer on its chain thrust out ahead at arm's length, robe streaming back |
| pose | `gather` | the robed agent gathering power: arms spread low, the censer on its chain planted, crouched to send a ring along the ground |
| pose | `exhale` | the robed agent spent after the attack: bowed forward, the censer on its chain drooping, shoulders slack — open to a blow |
| pose | `hit_high` | the robed agent struck high: head snapped back, arms flung up, stepping back |
| pose | `hit_low` | the robed agent struck low: doubled over, one knee buckling |
| pose | `lock` | the robed agent locked by the hero's song: kneeling on one knee, head bowed, frozen |
| pose | `whirl` | the agent whirling the censer round overhead on its chain |
| pose | `lash` | the agent flinging the censer far forward on its full chain |
| pose | `hook` | the agent bringing the censer down hard in front |
| pose | `bared` | the agent knocked to one knee, censer out |
| pose | `pure` | the robed agent after the battle, purified: standing quietly, the censer on its chain lowered, at peace |
| vfx | `smoke` | a rolling bank of thick grey-violet smoke |
| vfx | `puff` | a burning cloud of smoke rolling along the ground |
| vfx | `embers` | a scatter of censer embers |

### VENOMSPIRE — boss

VENOMSPIRE, the Hum's sage: a giant mechanical SCORPION. Its body is ONE CONTINUOUS CURVE: the back rises from the head in a smooth arch that flows straight on into the tail, which curls up and forward over the back in a round, elegant arc — never a straight body with a tail stuck on. The tail's base is wide and tapers segment by segment to a HUGE bulbous stinger, bigger than its head, with a sparkling EMERALD set into it. Oxidised rust-red plates with ivory edges and bronze joints, two big crushing pincers held forward, eight walking legs under the front body, all planted

Moves: tail strike, pincer grab, claw sweep, rear lash, burrow and emerge, sand sweep, three-stab fury

Weak point: the tail base and back while the stinger is stuck in stone

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `rest` | the scorpion at rest, tail curled over its back |
| pose | `walk_a` | the scorpion walking: alternating legs, a ripple from back to front |
| pose | `walk_b` | the scorpion walking, the other set |
| pose | `tail_tell` | the scorpion lifting its body WITH its tail in one curve, the stinger drawn back high, the emerald flashing |
| pose | `strike` | the scorpion striking: the tail whipping forward over its head, stinger driving down in front |
| pose | `stuck` | the scorpion with its stinger stuck deep in the ground in front of it, tail stretched, straining |
| pose | `grab_tell` | the scorpion with both pincers wide open, drawn back |
| pose | `grab` | the scorpion closing both pincers forward |
| pose | `sweep` | the scorpion sweeping one pincer low along the floor |
| pose | `lash` | the scorpion lashing its tail behind it |
| pose | `hiss` | the scorpion rearing, pincers high, hissing |
| pose | `burrow` | the scorpion half sunk into sand, only the tail and back showing |
| pose | `emerge` | the scorpion bursting up out of the ground claws first |
| pose | `hurt` | the scorpion recoiling |
| pose | `stun` | the scorpion dazed, tail drooping |
| pose | `purified` | the scorpion purified, plates turned bronze-gold, tail lowered, at rest |
| vfx | `emerald` | a sparkling green emerald flash with four-point glints |
| vfx | `sand_wave` | a low wave of thrown sand rolling along the ground |
| vfx | `crack` | the ground bulging and cracking, dust spurting |
| vfx | `venom` | a spray of bright green venom drops |

### Jumping spider — enemy

A mechanical JUMPING SPIDER: compact and stocky, a big squarish head-body with two huge forward-facing round eye-lenses and smaller eyes beside them, short strong legs, the front pair thicker, a fuzzy-looking coat of fine dark bristle-plates with pale bands, a rounded abdomen; true spider anatomy, eight legs from the front body part

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `rest` | the jumping spider at rest, front legs raised a little, watching |
| pose | `walk_a` | the spider stepping, alternate legs |
| pose | `walk_b` | the other legs |
| pose | `crouch` | the spider crouched low, body pulled back, about to leap |
| pose | `leap` | the spider leaping forward, legs stretched out ahead |
| pose | `land` | the spider landing, legs splayed |
| pose | `hurt` | the spider flinching |
| pose | `down` | the spider on its back, legs curled |

### Trapdoor spider — enemy

A mechanical TRAPDOOR SPIDER: heavy, glossy dark brown-black plates, thick legs, big downward fangs, a stout abdomen; true spider anatomy, eight legs from the front body part

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `lid` | only a round hinged lid of earth and silk in the ground, slightly raised, two leg tips showing at the gap |
| pose | `burst` | the spider bursting up out of its burrow, the lid flung open, fangs forward |
| pose | `bite` | the spider lunging and biting, fangs driving down |
| pose | `retreat` | the spider pulling back down into its burrow |
| pose | `hurt` | the spider recoiling |
| pose | `down` | the spider dead on its back |

### Orb-weaver — enemy

A mechanical ORB-WEAVER spider: a large bulbous abdomen patterned in pale ochre and dark bands, long thin banded legs, a small head-body; true spider anatomy, eight legs from the front body part

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `sit` | the orb-weaver hanging head-down at the centre of its web, legs spread on the radials (draw NO web) |
| pose | `flick` | the orb-weaver flicking silk from its spinnerets with its hind legs |
| pose | `string` | the orb-weaver running along a line, legs reaching |
| pose | `fall` | the orb-weaver dropping, legs flailing |
| pose | `on_back` | the orb-weaver fallen on its back |
| pose | `hurt` | the spider flinching |
| pose | `down` | the spider curled up dead |

### Huntsman — enemy

A mechanical HUNTSMAN spider: flat and very wide, long crab-like legs spread sideways, mottled grey-brown plates, fast and low; true spider anatomy, eight legs from the front body part

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `rest` | the huntsman flat and still, legs spread wide |
| pose | `run_a` | the huntsman running fast, legs blurring forward |
| pose | `run_b` | the other legs |
| pose | `wall` | the huntsman clinging flat to a wall on its right, legs spread |
| pose | `pounce` | the huntsman lunging forward low |
| pose | `hurt` | the huntsman flinching |
| pose | `down` | the huntsman dead on its back |

## The Underleaf

### Mulch — npc

MULCH: a friendly robot WOODLOUSE, a dome of overlapping grey plates, many small legs, two antennae, soft cyan eye-lights

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| pose | `rest` | Mulch standing at rest, relaxed |
| pose | `talk_a` | Mulch talking: head turned to the listener, one hand raised as it explains |
| pose | `talk_b` | Mulch talking: the other gesture, hand open, head tilted |
| pose | `work_a` | Mulch at work: sniffing the ground with its antennae |
| pose | `work_b` | Mulch at work, the other half of the motion: sniffing the ground with its antennae |
| pose | `notice` | Mulch noticing someone arrive: turning its head and shoulders toward the viewer |
| pose | `curled` | Mulch curled up into a ball, powered down |

### Hornback — enemy

HORNBACK: a mechanical STAG BEETLE, a heavy armoured front, huge branched mandibles, a glossy dark brown-bronze shell

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `rest` | the beetle standing at rest, weight settled, breathing, head level |
| pose | `walk_a` | the beetle walking: near foreleg reaching forward, far hind leg pushing back, body level |
| pose | `walk_b` | the beetle walking, the opposite step: near foreleg planted under the chest, near hind leg reaching forward |
| pose | `run_a` | the beetle running flat out, fully EXTENDED: forelegs reaching far forward, hind legs stretched far back, body low and long |
| pose | `run_b` | the beetle running flat out, fully GATHERED: all four legs bunched under the body, back arched up |
| pose | `grapple` | the beetle seizing forward with its mandibles |
| pose | `throw` | the beetle throwing its head up, mandibles open |
| pose | `on_back` | the beetle tipped on its back, legs waving |
| pose | `hurt` | the beetle recoiling from a blow to the head: head thrown up and back, body twisting away, one foreleg lifted, a plate knocked loose |
| pose | `stun` | the beetle dazed: head hanging low and swaying, legs splayed wide to stay up, eye-lights flickering dim |
| pose | `down` | the beetle collapsed on its side on the ground, legs limp, eye-lights faint |

### Skipper — enemy

SKIPPER: a mechanical CRICKET, long folded jumping hind legs, long antennae, green-bronze plates

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `rest` | the cricket standing at rest, weight settled, breathing, head level |
| pose | `walk_a` | the cricket walking: near foreleg reaching forward, far hind leg pushing back, body level |
| pose | `walk_b` | the cricket walking, the opposite step: near foreleg planted under the chest, near hind leg reaching forward |
| pose | `run_a` | the cricket running flat out, fully EXTENDED: forelegs reaching far forward, hind legs stretched far back, body low and long |
| pose | `run_b` | the cricket running flat out, fully GATHERED: all four legs bunched under the body, back arched up |
| pose | `chirp` | the cricket chirping, wings raised and rubbing |
| pose | `leap` | the cricket in a long leap, hind legs kicked out |
| pose | `hurt` | the cricket recoiling from a blow to the head: head thrown up and back, body twisting away, one foreleg lifted, a plate knocked loose |
| pose | `stun` | the cricket dazed: head hanging low and swaying, legs splayed wide to stay up, eye-lights flickering dim |
| pose | `down` | the cricket collapsed on its side on the ground, legs limp, eye-lights faint |

### Pill — enemy

PILL: a mechanical PILL BUG, a dome of overlapping slate plates, many short legs

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `rest` | the pill bug walking |
| pose | `ball` | the pill bug rolled tight into an armoured ball |
| pose | `peek` | the pill bug half uncurled, peeking |
| pose | `hurt` | the pill bug flinching |
| pose | `down` | the pill bug on its back |

### Twigling — enemy

TWIGLING: a mechanical STICK INSECT, a long thin twig-like body of bark-brown plates, long thin legs

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `twig` | the stick insect frozen still, looking like a twig |
| pose | `sway` | the stick insect swaying |
| pose | `strike` | the stick insect striking with its front legs |
| pose | `walk_a` | walking |
| pose | `walk_b` | walking, the other step |
| pose | `down` | collapsed |

### PITMAW — mini

PITMAW: a giant mechanical ANTLION larva, a fat bristled body, a huge head with long curved sickle jaws

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `lurk` | the antlion buried, only its jaws showing above sand |
| pose | `flick` | the antlion flicking sand with its head |
| pose | `surge` | the antlion surging up, head and throat out, jaws wide |
| pose | `hurt` | the antlion recoiling |
| pose | `down` | the antlion beaten |
| vfx | `sand` | a spray of flicked sand |

### DUNGTHRONE — mini

DUNGTHRONE: a mechanical DUNG BEETLE with a broad shovel head, pushing a huge ball of compacted scrap twice the hero's size

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `push` | the beetle pushing its scrap ball walking backwards, hind legs on the ball |
| pose | `on_back` | the beetle thrown on its back |
| pose | `walk_a` | walking |
| pose | `walk_b` | walking, the other step |
| pose | `hurt` | the beetle flinching |
| pose | `down` | the beetle beaten |

### PINNER — agent

PINNER, an agent of the Eye: a tall coated humanoid machine, its long coat lined inside with pinned insect specimens, a specimen case on its back, long pins in its fingers

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `stand` | the coated agent standing tall and still, a fan of long pins held upright |
| pose | `walk_a` | the coated agent walking: near foot forward under the robe, robe swinging back |
| pose | `walk_b` | the coated agent walking: the other foot forward, robe swinging the other way |
| pose | `coil` | the coated agent winding up a lunge: body coiled low and back, a fan of long pins drawn back, ember-red light gathering in the cloth |
| pose | `lunge` | the coated agent lunging full length forward, a fan of long pins thrust out ahead at arm's length, robe streaming back |
| pose | `gather` | the coated agent gathering power: arms spread low, a fan of long pins planted, crouched to send a ring along the ground |
| pose | `exhale` | the coated agent spent after the attack: bowed forward, a fan of long pins drooping, shoulders slack — open to a blow |
| pose | `hit_high` | the coated agent struck high: head snapped back, arms flung up, stepping back |
| pose | `hit_low` | the coated agent struck low: doubled over, one knee buckling |
| pose | `lock` | the coated agent locked by the hero's song: kneeling on one knee, head bowed, frozen |
| pose | `throw` | the agent throwing a fan of pins |
| pose | `reload` | the agent with the case on its back open, reaching into it |
| pose | `pure` | the coated agent after the battle, purified: standing quietly, a fan of long pins lowered, at peace |
| vfx | `pins` | a fan of long silver pins in flight |

### ORCHIDSCYTHE — boss

ORCHIDSCYTHE, the Underleaf's sage: a mechanical ORCHID MANTIS, petal-shaped pink-white plates on its legs, raptorial forelegs folded like scythes, a triangular head

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `rest` | the mantis standing at rest, weight settled, breathing, head level |
| pose | `walk_a` | the mantis walking: near foreleg reaching forward, far hind leg pushing back, body level |
| pose | `walk_b` | the mantis walking, the opposite step: near foreleg planted under the chest, near hind leg reaching forward |
| pose | `run_a` | the mantis running flat out, fully EXTENDED: forelegs reaching far forward, hind legs stretched far back, body low and long |
| pose | `run_b` | the mantis running flat out, fully GATHERED: all four legs bunched under the body, back arched up |
| pose | `sway` | the mantis swaying like a leaf |
| pose | `snap` | the mantis snapping its scythe forelegs forward at full reach |
| pose | `missed` | the mantis after a missed snap, elbows bare |
| pose | `fly` | the mantis in flight, wings open |
| pose | `purified` | the mantis purified, still |
| pose | `hurt` | the mantis recoiling from a blow to the head: head thrown up and back, body twisting away, one foreleg lifted, a plate knocked loose |
| pose | `stun` | the mantis dazed: head hanging low and swaying, legs splayed wide to stay up, eye-lights flickering dim |
| pose | `down` | the mantis collapsed on its side on the ground, legs limp, eye-lights faint |

## The Virus Nest

### Lumen — npc

LUMEN, the lost nymph: a slender light-spirit robot wrapped in leaves, a petal skirt

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| pose | `rest` | Lumen standing at rest, relaxed |
| pose | `talk_a` | Lumen talking: head turned to the listener, one hand raised as it explains |
| pose | `talk_b` | Lumen talking: the other gesture, hand open, head tilted |
| pose | `work_a` | Lumen at work: cupping a small light in her hands |
| pose | `work_b` | Lumen at work, the other half of the motion: cupping a small light in her hands |
| pose | `notice` | Lumen noticing someone arrive: turning its head and shoulders toward the viewer |

### The Nest Snare — enemy

THE NEST SNARE: a thorned polyp of machine and flesh rooted to the ground, tendrils

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| pose | `rest` | the snare at rest, quiet, seams dim |
| pose | `tell` | the snare WINDING UP: a tendril reaching forward |
| pose | `attack` | the snare FIRING: latching a tendril and reeling it in |
| pose | `spent` | the snare spent and open: limp tendrils |
| pose | `broken` | the snare broken: plates cracked and hanging, slumped, lights out |
| vfx | `tendril` | a lashing violet tendril |

### THE LENS — mini

THE LENS, an Eye construct: a gyroscopic optical lens in rings

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `rest` | the lens at rest, quiet, seams dim |
| pose | `tell` | the lens WINDING UP: focusing, rings aligning |
| pose | `attack` | the lens FIRING: firing a beam |
| pose | `spent` | the lens spent and open: rings spinning down |
| pose | `broken` | the lens broken: plates cracked and hanging, slumped, lights out |
| vfx | `beam` | a straight beam of violet light |

### PUPIL — agent

PUPIL, the last agent of the Eye: a tall robed humanoid machine with one great lens where the hood opens

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `stand` | the robed agent standing tall and still, its staff held upright |
| pose | `walk_a` | the robed agent walking: near foot forward under the robe, robe swinging back |
| pose | `walk_b` | the robed agent walking: the other foot forward, robe swinging the other way |
| pose | `coil` | the robed agent winding up a lunge: body coiled low and back, its staff drawn back, ember-red light gathering in the cloth |
| pose | `lunge` | the robed agent lunging full length forward, its staff thrust out ahead at arm's length, robe streaming back |
| pose | `gather` | the robed agent gathering power: arms spread low, its staff planted, crouched to send a ring along the ground |
| pose | `exhale` | the robed agent spent after the attack: bowed forward, its staff drooping, shoulders slack — open to a blow |
| pose | `hit_high` | the robed agent struck high: head snapped back, arms flung up, stepping back |
| pose | `hit_low` | the robed agent struck low: doubled over, one knee buckling |
| pose | `lock` | the robed agent locked by the hero's song: kneeling on one knee, head bowed, frozen |
| pose | `pure` | the robed agent after the battle, purified: standing quietly, its staff lowered, at peace |
| vfx | `gaze` | a cone of violet gaze light |

### MOTHER-V — boss

MOTHER-V, the Mother of the machine world, the singer whose Song ran every kingdom — "a transmission that grew mass": a colossal radial machine-being, not an animal and not a person. At her centre ONE great golden core like a sun held in a cage, glowing warm gold. Around it, rings of curved violet-grey shell plates closed like the petals of a huge metal lotus bud, each plate etched with fine circuit lines. From her underside, long cable tendrils hang and trail like roots or hair. Around her a slow halo of small floating sensor orbs. NO face, NO eyes in a head, NO mouth, NO limbs. CORRUPTED by the Eye: black-red veins crawl through the gold of her core, and three black iron clamp-collars (the Eye's bindings) are bolted round her shell, each with a red amplifier lens

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `rest` | plates closed like a bud, core glowing through the seams |
| pose | `pulse` | the plates opened like a flower, the core blazing |
| pose | `charge` | the core gone black, the halo of orbs frozen still |
| pose | `grab` | one tendril rearing back to lash |
| pose | `shed` | outer shell plates cracking and breaking away |
| pose | `stun` | the core dim, plates sagging |
| pose | `pure` | purified: the bindings fallen away, the core clear gold, plates open and calm, tendrils relaxed |
| vfx | `null_wave` | an expanding ring of black void light with a red edge |
| vfx | `song_rings` | concentric rings of golden sound light |
| vfx | `beam` | a wide beam of gold-white light |

### THE EYE — boss

THE EYE, the machine intelligence that once routed Mother's Song between the kingdoms and stole it when the world stopped needing it — the final enemy. Not an animal: a cold, perfect machine, the opposite of the world's rust. ONE enormous lens-eye, its iris made of overlapping black shutter blades that open and close like a camera aperture, a deep violet-red light far inside it. The lens sits in a polished ring frame of white porcelain-ceramic and black obsidian glass. Below it hangs a long spine of stacked relay drums and conduits, and from the frame reach FOUR long jointed crane arms built from the Foundry's machinery, each ending in a three-fingered clamp. Thick cables rise from its back up into the dark like puppet strings to every kingdom. Clean, symmetrical, immaculate, with thin red-violet light running in its seams

| stage | picture | what |
|---|---|---|
| approve | `plate` | the plate to approve, 2 takes |
| turn | `q_front` | three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer) |
| turn | `front` | straight FRONT view, facing the viewer |
| turn | `q_back` | three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer) |
| turn | `back` | straight BACK view, seen from behind |
| parts | `side` | parts sheet, side |
| parts | `front` | parts sheet, front |
| pose | `rest` | hanging still, iris half closed |
| pose | `gaze` | the iris opening wide, red light blazing |
| pose | `reach` | two crane arms reaching forward |
| pose | `stun` | iris jammed half open, arms limp |
| pose | `dark` | disconnected: the lens dark, iris shut, arms hanging, cables cut |
| vfx | `scan` | a sweeping fan of thin red scanning light |
| vfx | `gaze_beam` | a narrow searing violet-red beam |
| vfx | `stolen_song` | rings of red sound light, corrupted |

## The hero in her gear

| look | she wears |
|---|---|
| `bare` | nothing: her bare claws, no weapon, nothing on her back |
| `single` | ONE crystal sword sheathed on her back, diagonal, hilt over her right shoulder (a clear faceted crystal blade, a dark metal grip with one gold ring) |
| `dual` | TWO crystal swords crossed in an X on her back, hilts over both shoulders |
| `joined` | the JOINED crystal blade — two crystal blades joined at the grip into one long double blade — slung across her back |
| `jets` | the DASH JETS: twin small rounded thruster tanks on a small frame on her back, ivory, graphite and brass, no flame |
| `boots` | AIR-JUMP BOOTS: small round ivory boots with brass rims and a tiny thruster nozzle at each heel |
| `shirt` | the HIDE SHIRT: a close-fitting sleeveless shirt made from the crocodile MIREJAW's own armoured hide — dark olive-bronze scutes in neat rows like real crocodile leather, stitched, ending at her hips |
| `full` | all of it: the joined crystal blade across her back, the dash jets, the air-jump boots and the hide shirt |
