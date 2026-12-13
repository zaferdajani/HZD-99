# BUILD THIS GAME: CLAWBYTE — a robot cat in a world of machine kingdoms

You are building a complete, shippable 2D side-scrolling action metroidvania called **CLAWBYTE**, published by
**VibeSolutions**. A working version already exists, and it is attached: the zip `CLAWBYTE_REBUILD_PACK` holds
the playable game, its full source, every image, sound and film it uses, its approved character designs, its story
and design documents, and its test suite. **Your job is to rebuild this exact game — the same story, world, cast,
fights, controls, numbers, look and sound — on your platform.** The latest owner correction and
`references/docs/STORY_CANON.md` are authoritative for story, order and character identity; the attached game is
evidence of what is currently implemented, including known legacy defects. When they disagree, preserve the owner
correction, record the implementation gap and port only mechanics that do not reverse canon. If the named rebuild
pack is not attached, stop and request that exact pack instead of inventing the `game/` or `references/` paths.

Reference qualities for feel: *Hollow Knight / Silksong* and *Prince of Persia: The Lost Crown* — atmosphere, depth,
musical continuity, smooth responsive movement. Never copy their characters, melodies or art.

---

## 0. WHAT IS IN THE ZIP (read this first)

| path | what it is | use it for |
|---|---|---|
| `game/index.html` | the built, playable game (one page; all code inlined) | play it; it is the specification |
| `game/js/*.js` | the full source, vanilla ES6, ~130 files, concatenated in the order of `game/source-files.json` by `game/build.cjs` | exact numbers, state machines, timings |
| `game/assets/` | every shipped asset — **reuse these files directly** | see the table in §11 |
| `game/assets/CREDITS.md` | the licence and source of every asset | keep it with the game; credit as it says |
| `game/tests/*.cjs` | ~370 browser harnesses (Playwright) that measure the rules below | port the important ones as your acceptance tests |
| `references/characters/*.jpg` | 83 approved design plates, one per character | the look of each character, at its own proportions |
| `references/rooms_by_fight/NN_NAME.jpg` | each of the 26 fights' rooms, in story order, as they look in the game | the look of each arena |
| `references/docs/` | STORY_CANON (story authority), STORY_SCRIPT (scene by scene), WORLD_CONCEPTS, FINAL_BOSS, SWORD_STORY, WAKE_ROOM, ART_BIBLE, SOUND_BIBLE, GAME_DESIGN, BESTIARY, `combat/` (one bible per boss and enemy) | detail beyond this prompt |

Base resolution: **960 × 540** logical canvas, scaled to the screen; landscape; tiles are **32 px**; most rooms
are **17 tiles high**. Fixed simulation step (1/30 s, several steps per frame when needed) so all motion is
time-scaled. Runs on desktop web, phone web (touch), as an Android/iOS app and as a desktop app — **one build for
all of them**.

---

## 1. THE STORY

A world of robots divided into **kingdoms**, each with its own atmosphere, people, places and music, each protected
by a **sage** — the kingdom's great animal guardian. **Mother**, a robot singer, sings a Song that runs through the
whole world. An evil machine, **THE UNSUNG** (it carried every song and had none of its own), seized Mother and
pinned her on THE STAVE like a note; through **THE EYE** — its face — it bent her Song into a virus that commands
every robot who hears it. The sages fell with the Song. **Mother is not infected; she is held.** The shell the Unsung
grew around her, MOTHER-V, sings in her voice.

**The hero** is a small, older-model **robot cat**, designation **HZD-99**. She was asleep in a maintenance chair
in the **Sleep Storage** ("LEGACY UNITS — SLEEP STORAGE") when the Song turned — sleep, not immunity, is why she
was spared. Her name is **Haya** (the H in HZD-99), but she does not know it; nothing reveals it until late in the
story. She is the only active, uninfected robot at the start. Infected robots are not dead: **her blade
PURIFIES them**. The verb is always *purify*, never *free* or *kill*.

**The opening.** A film of the fall: the Song, the sages going down one by one (the lion, the dragon, the scorpion),
the city of red eyes. Then darkness. A light bulb by her chair breaks; the surge runs down the wires into her chair;
its gauge goes green; she wakes **by accident**. The player gets her up and **unplugs her** (interact twice — the
cable comes out of the back of her head), and she climbs down from the chair (in the current build: slides down its
long leg-rest) and walks out of the storage. The chair is **THE CRADLE**: every save point in the game is a Cradle,
and resting is sitting back in the chair she woke in.

**Ratchet**, the first friend. An old tinker robot. When the Song came, a **marble stone in his necklace** —
an ancient gift to his ancestor — kept him sane; frightened and alone, he **took out his own battery** and powered
down, hoping someone would come. She finds him in his workshop (A0B) beside a letter and a toolbox, finds a
battery, rewires it (a small wire-repair puzzle) and he wakes (a film). He explains the stone and sends her to the
**quarry cave** for raw marble. She brings back **raw, rounded marble — never a found blade** — and Ratchet
**forges the first cleansing sword, THE PURIFIER** (a film). The marble cave and the forge come **before** the first
sage, never as its reward. He also runs the first **shop**: the first thing she buys is the **Volt Pack**, which
unlocks both **healing** and the **Volt Burst** (until then her charge ring fills but cannot be spent).

**The order of the first kingdom (Scrap Meadows)**: GRAVEHORN the rhino (the first of the Eye's constructs; beaten,
he warns her the Eye's hand rules this kingdom and has counted her) → CHIME the bell (its last note names the agent
and wakes its ring) → **TALLYMAN, the kingdom's AGENT** (purifying him gives the first fragment, **THE MAP**; the
map screen opens only now) → **NULLFANG, the Meadow Sage**, the lion. Every mini-boss before the agent speaks of
him: the suspense builds toward the agent, and the agent comes right before the sage. THE ALPHA (wolf king) and
LEASH (the agent who worked his pack) are optional side fights.
Canonical spine: **GRAVEHORN → CHIME → TALLYMAN → NULLFANG → optional post-NULLFANG Alpha**.

**Agents** are robed machines of the Eye — one per kingdom, each with a **dark name**, its own look (never a copy of
the last), one and a half to two times her height, each holding a **fragment** the quest needs. They too are
purified, not killed. **Sages** are the kingdoms' protectors and nothing else is ever called a sage.

**Purification of a guardian**: the final blow does not kill. With the earned blade, a **hold-to-purify** prompt
appears (hold INTERACT ~1.6 s): she raises the blade, gathers pure white flakes, slashes in a brief cinematic
impact, cut through black into the purification; black-red virus energy flows from the guardian into the sword and
is neutralised; back on the stage, the guardian stands alive, friendly and golden. An interrupted charge can be
retried; no reward before completion. Without the blade a guardian is held at 4% health and cannot be finished.
Each purified guardian then **lives on in its own arena** as her friend.

**The rest of the journey**: through the Data Conduits (TALONHOST), the Crystal Cache (the PRISM PROWLER, who gives
the second sword), the Foundry (FURNACE CHOIR, where Patch-7 casts the **connector** that joins both swords),
back to the Conduits' eyrie for TALONHOST, the Frozen Archives (GLACIERE), the Hum (VENOMSPIRE) and finally the
Virus Nest (MOTHER-V). The ending films answer the opening: with Mother free, the sages rise. (The Unsung / Eye fight
itself is designed in `FINAL_BOSS.md` but **not in the current build** — the build ends after MOTHER-V with "What
remains is the Eye…". Build what the game has; leave that fight as the planned sequel beat.)

Full scene-by-scene script: `references/docs/STORY_SCRIPT.md`. Story authority: `references/docs/STORY_CANON.md`.

---

## 2. THE HERO — HZD-99

**Look**: a small bipedal robot cat (never on all fours), toy-scaled knight proportions — head about as large as the
torso; smooth bone-white ceramic armour (`#faead7` lit, `#d7b9a7` shadow); tall pointed ears with pale ice-blue
interiors; a wide near-black visor band (`#040304`) with two bright cyan rounded-rectangle eye-lights (`#8cfafd`);
four thin whiskers; a deep crimson cape and red scarf (`#c42b32` / `#8c1c2d`); one brass-gold shoulder disc
(`#eca433`); three dark vent slots on the belly; ball-jointed segmented limbs. Plates:
`references/characters/hero.jpg`, her sprite sheets in `game/assets/characters/hero/` (moves, swings, gear she
wears). **She wears only what she owns**: no sword in any picture before it is forged; her look changes with her
gear.

**Body** 24 × 36 px collider. **Movement** (exact numbers):
- Run 340 px/s (×1.15 with the Sprinter crest); acceleration 3000, friction 2900 (on ice 1000 / 260).
- Jump: launch speed 920 → apex ≈ 201 px (6.3 tiles); a float band near the apex (|vy| < 150 at 0.55 gravity);
  releasing jump cuts rising speed to 280; gravity 2150 rising / 3050 falling; max fall 1020.
- Coyote time 0.10 s, jump buffer 0.12 s; steps up 24 px and down 34 px without jumping.
- Double jump (Twin Thrusters, earned from TALONHOST): vy −680 with a back-jet; Triple Thruster skill adds a third.
- Glide: hold JUMP after the air jumps are spent.
- Wall cling and wall jump (Grip Magnets, found in the Foundry's C1 shaft): slide capped at 150, jump vy −700 vx 430.
- Dash (FireDash, from NULLFANG): 8 directions, 940 px/s (880 diagonal) for 0.16 s, 0.45 s cooldown; no
  invulnerability unless the Phantom Coil crest is worn. The Grapple Claw comes with the dash; grapple + EMP = Soar.

**Attack**: a 3-hit combo (cooldowns 0.26 / 0.23 / 0.33 s, combo window 0.9 s, the third hit ×1.35). Every attack
takes the held direction — up, up-left, up-right, down, in the air too. Down-strike in the air is a plunge/pogo (on
bosses its damage fades 1 / 0.5 / 0 on repeated bounces, so an endless pogo cannot win). Base damage 12 × weapon:
**claws 1.6, single sword 2.25, dual swords 2.7, joined blade 3.2**. Feral Claws (Q): 7 s of faster ×1.45 claws.
**Guard and parry** exist once the first sword is owned: parry window 0.14 s, the counter does a flat 36.

**Health and charge**: **cores** (hearts) — 7 on Kitten, 5 on Standard and Nine Lives. **Volts** — the charge ring,
max 99 (110 with the Lost Collar), +11 per melee hit, start at 33. **Heal**: hold 0.85 s, costs 33 volts, +1 core.
**Volt Burst**: hold ATTACK 0.6 s and release, 25 volts, ×3.2. Both locked until the Volt Pack is bought.
**Lives are hard to get**: each guardian purified gives "A LIFE, EARNED" (+1 max core); one dear spare core is sold
at Ratchet's. On Nine Lives the ninth death is game over.

**The held-attack special changes with the weapon**: claws → Volt Burst (radial blast); single sword THE PURIFIER →
a crescent wave (reach 380 px); dual swords → the hurricane swirl (0.64 s, 4 passes); joined blade → **the returning
throw** — both blades thrown far on a real boomerang path (out ~390 px, climbing ~110 px where it turns, curving home
to her paw), which also splits FURNACE CHOIR's breath. Weapons: **claws only at the start** → the single crystal
sword (Ratchet, from the marble) → the second sword (the PRISM PROWLER) giving two separate swords (dual mode is
kept forever) → the **connector** cast by Patch-7 in the Foundry joins them (joined mode). Switching weapons, saving,
dying and changing rooms never duplicates or loses a thrown blade.

**Arms** (suits, cast with CAST, switched with ARM): shard (the horn-star volley, from GRAVEHORN's horn), jet, slag,
frost, arc, pack (call a wolf). **The Song** (the Rustsong Keytar): 26 volts, charms enemies for 3 s.

---

## 3. CONTROLS (all three paths reach every action; a feature reachable by only one is a bug)

**Keyboard** — she walks on the **arrow keys only**; the left hand holds every verb:
Z / Space jump · X / J attack · C / Shift dash · V / K cast · F / H heal · E interact · A / L guard (held) ·
Q feral claws · D / U / 3 grapple · S / G / 1 change arm · B / N song · R / 2 star · Tab / M map · Y the Braid ·
W / I character menu · T skills · O skill trees · Esc / P pause. Down + attack in the air = plunge; down + X on
rotten planks breaks them.

**Gamepad**: ✕/A jump · □/X attack · ○/B interact · △/Y heal · R1 dash · R2 cast · L1 arm · L2 song · R3 star ·
L3 run · Share claws · Options pause. Guard and grapple ship unbound and remappable. PlayStation glyphs on a
PlayStation pad, Xbox glyphs on anything else (`game/assets/ui/prompts/`, Kenney and Xelu, CC0).

**Touch** (phone, landscape; on a phone held upright the game asks to be turned and comes up when it is): a stick
in the left gutter; on the right, an outer column Jump (largest) · Attack · Heal · the Power Wheel, and an inner
column Dash · Interact · Guard — each button appears only once she has the ability. The Power Wheel seats cast,
star, dash, claws, song, arm, grapple. The layout is editable and remembered. Every ✕ closes; every tap answers.

**Tutorial contract**: teach **one control at a time**, in order — move, then jump, then interact at a real object,
then attack before any required fight. Show the real binding for the device in use. Say what to do and where
(the exit, the NPC, the battery, the cave). Advance on success, never on a timer. Skipping a film never skips a
lesson or an objective. Few words on screen.

---

## 4. THE WORLD — seven kingdoms, 101 rooms

Rooms are tile grids with exits on their edges (a side crossing keeps her height; arriving inside higher ground
lifts her onto it). The full room table with every tile is `game/js/world.js` (+ `hum-world.js`, `sewer.js`).
**How one place leads to the next is never a generic door**: each kingdom has its own passages (a split between
roots, a vine curtain, a broken grate, a waterfall she walks through, a crack glowing with heat, a crack in blue ice,
a web she cuts, a membrane that peels open…). **Machine ring gates** appear only where a sage or agent opens the way,
standing level on their own pads. Grotto topology is kingdom-specific, never a universal guardian-then-agent rule.
In Scrap Meadows the agent TALLYMAN comes immediately before guardian NULLFANG. Elsewhere, where the room data says
so, a defeated guardian may open a 3-room grotto: a scrap/Cradle room, a terminal tunnel and a deep chamber.

Play order and what binds it:

1. **A — SCRAP MEADOWS** (29 rooms). A machine jungle over yards of dead machines: metal palms and sheet-steel
   banana clumps, moss over chassis, cable roots, warm teal light. Chapters: the Sleep Storage and the city edge
   (W1, W2: the city gate, a one-way ring into A0) → Ratchet's workshop (A0B) → the Junk Jungle (A1–A3; Old Servo
   in A1) → the Quarry and the **Marble Cave** (CV1–CV3: a loose floor breaks into it; GRAVEHORN; the raw marble
   freed by a Volt Burst) → the bell (A9: CHIME) → the agent's grotto (GA1D: TALLYMAN) → **the Sage's Clearing
   (A4)**: a clearing walled by giant steel banana leaves where the lion
   hides and bursts out of the leaves. NULLFANG, purified, walks to a door grown over with metal vines in his arena
   and **roars the vines off**; it leads to the frontier road (A14, two pits that need the dash) and on to the
   Conduits. Only after NULLFANG is purified does the optional Wolf King side quest open: the Wolf Grounds
   (A10: THE ALPHA) and LEASH (GA2D). Caves under the jungle: root hollows with hunting cheetahs, the marble cave,
   the wolves' den.
2. **B — DATA CONDUITS** (20 rooms). The kingdom of water and cable: cable canyons above, sewers and cisterns below,
   the **Drowned Swamp** where the city's drains come out (SW1–SW8), waterfalls into the dark. CARRIER the courier
   drone (B8); the ferryman **Bilge** (a frog robot on a raft in SW1: 600 scrap or his errand); piranhas in the
   drowned canal; **MIREJAW** the crocodile (SW3); **Rivet** the pipe-smith in the sewer (GB1) who makes the Hide
   Shirt from MIREJAW's skin; **UNDERTOW**, the agent (GB1D); **Mono the Oracle** in his CRT den (B3B, Cognition
   Trials). Three Vault Sigils (CARRIER, MIREJAW, UNDERTOW) open the vault in B5. **TALONHOST**'s eyrie is B4 (the
   way in opens after UNDERTOW; the falcon itself comes home only after the connector).
3. **X — CRYSTAL CACHE** (7 rooms), through the B5 vault: a seam of rose and violet crystal, cutters' halls (**Kerf**,
   the last cutter, V1B), **LAPIDARY** the agent (GX1D), the great geode where the **PRISM PROWLER** waits (X1).
4. **C — THE FOUNDRY** (11 rooms), the dragon kingdom, reached by dropping from B3: slag roads, forge shafts, casting
   pits, lava tubes; **Patch-7 the tinker** in his forge (C5B) casts the connector; KILN-MOTH (C7); **SLAGFATHER** the
   agent (GC1D); **FURNACE CHOIR** the dragon on its throne of molten metal (C3, after the Prowler). Then back to the
   Conduits for **TALONHOST** (B4).
5. **D — FROZEN ARCHIVES** (11 rooms), the unicorn kingdom, through C2's floor once TALONHOST is purified: snowfields,
   archive stacks buried in ice, the peaks, glacier caves. **The Nine-Lives Sage** (an old cat NPC, D1B); **REDACTOR**
   the agent (GD1D); LATTICE (D6); **HOARFROST** the ice griffin (D7); **GLACIERE** the unicorn on her ice perches (D3).
6. **F — THE HUM** (13 rooms), the insect kingdom, through a ring in GLACIERE's grotto: the hive of wax and brass
   (**Wick** the wax-chandler, F2), the forest floor under giant fallen metal leaves, the orchid glasshouse, the wasp
   catacomb of grey paper combs, **the spider cave** of silk with faded spiders moving behind, and the scorpion's
   spire in a desert of scrap sand under a red sun. WAXWARD (F3), WIDOWLOOM (F5), **SMOKER** the agent (GF1D),
   **VENOMSPIRE** the scorpion sage (F7).
7. **E — THE VIRUS NEST** (10 rooms), through D3's floor once GLACIERE and VENOMSPIRE are purified: violet flesh grown
   over machinery, nerve-cables, membranes, pulsing light. **Lumen** (E1B); **MOTHER-V** in Mother's heart (E3); then
   post-game THE LENS (E6) and **PUPIL**, the last agent (GE1D).

Each kingdom has its own palette, weather and small life (falling leaves and fireflies; drips and mist; embers and
ash; snow and aurora; crystal glints; pollen and paper ash; violet spores) and its own enemies (crawlers, hoppers,
fliers, turrets, guards, blobs, wolves, cheetahs, piranhas, spiders of every kind… — `BESTIARY.md`,
`game/assets/characters/`). **An enemy is big enough to read, visibly alive or down, and comes for her once it sees
her — never through rock.** The free web build may end at the first kingdom's exit with a short card ("the first
kingdom is purified, the quest goes on") — but only on a store build that is not the full game; the web build plays
through.

---

## 5. THE FIGHTS — 26, in story order

**The doctrine every fight obeys** (non-negotiable — `references/docs/combat/COMBAT_BIBLE.md`):
- Beaten **by fighting it**: built on its **signature move** and its **weak point**; no single move repeated; no
  place in the arena to hide; never easy, never long. Every boss after GRAVEHORN is harder than him.
- **Every move has a tell** (≥ 400 ms in kingdom 1, ≥ 450 ms in the Hum; the wind-up visibly raises a warm amber in
  the body) and **every move ends in an opening** (≥ 250 ms) the player can reach. Openings get tighter in later
  kingdoms, never vanish.
- A **hit-group break**: a group of hits landed close together staggers (dazes) a guardian — a bigger window.
- **What looks sharp cuts**: a horn, talon, feather or lance hurts along its whole drawn shape, coming and going.
- Bots must lose: a button-masher, an endless pogo and a heal-trader never win; a player who reads the signature
  move wins in about a minute. (Measure it — see `game/tests/gauntlet/`.)
- **The camera** frames the whole arena, then zooms 15% in, aims halfway between her and the boss, and slides
  **sideways only** — it never moves up or down in a boss fight.
- **Never a light, rim, halo or outline round any body**; no comic devices over the fight (no white-outs, no
  speed/action lines). Effects are generated art drawn as light.

| # | fight | what it is · role · room | signature, weak point | gives |
|---|---|---|---|---|
| 1 | **GRAVEHORN** | armoured robot rhino, the Eye's soldier · construct boss · CV3 (quarry cave) | horn missile that homes then LOCKS — his head is bare while the horn is away; charge (wall impact stuns him); horn toss up close (2 cores, parried by striking); phase 2 both horns fly, double kick behind him. Fought with claws and the Burst only | driven off, not purified; the horn-star "Shard Volley" arm; warns her of the agent |
| 2 | **CHIME** | tuning-fork construct · mini-boss · A9 | note close, ring far; plated while acting, open in a 0.6 s rest; 3 hits in 1.1 s = the PEAL | a cell; names TALLYMAN |
| 3 | **TALLYMAN** | agent (counts everything; beads) · GA1D | the agent duel (below) | **Fragment 1: THE MAP** |
| 4 | **NULLFANG** | the robot lion, **Meadow Sage** · guardian · A4 | ambush from the leaves; lunge-swipe from 215 px; greed bite at 950 px/s; rake behind; rears when she is above; null bolts; floor shocks; 3 phases; 300–400 ms openings; dazed at 7 grouped blows | a life; FireDash; Glitch Fang; the vine door; unlocks the optional Alpha quest |
| 5 | **THE ALPHA** | wolf king · optional post-NULLFANG mini-boss (tamed) · A10 | howl (calls betas), stunning roar, corkscrew leap (its spin on a miss is the opening), claw rake, bite | THE PACK arm; every wolf friendly |
| 6 | **LEASH** | optional post-NULLFANG agent who turned the pack · GA2D | the agent duel | repair kit, scrap |
| 7 | **CARRIER** | courier drone construct · B8 | parcel toss, route lunge | Vault Sigil I |
| 8 | **MIREJAW** | robot crocodile · mini-boss · SW3 (swamp) | submerged ambush (boil + eyes lock 0.8 s); death-roll drag (2 cores); phase-2 tail slam; inside the jaws when beached, belly in the air | Sigil II; his skin |
| 9 | **UNDERTOW** | agent · GB1D | the agent duel | Sigil III, IQ |
| 10 | **PRISM PROWLER** | crystal rival cat, never infected · guardian · X1 | pounce, dash-slash, light-speed vanish, arc spin/storm, beam; rests after each move | a life; **the second sword**; ARCLIGHT arm |
| 11 | **FURNACE CHOIR** | mecha dragon · guardian · C3 | lob, tail slam with waves, forge-bell weapons, hymn heat rings, phase-2 dive, meltdown; **THE BELLOWS**: the 3rd hit in an opening triggers a parryable backdraft | a life; EMP Pulse; FORGE arm |
| 12 | **LAPIDARY** | agent (cut glass) · GX1D | the agent duel | scrap, IQ |
| 13 | **SLAGFATHER** | agent · GC1D | the agent duel | scrap |
| 14 | **TALONHOST** | robot peregrine falcon, the iron falcon · guardian · B4, THE AERIE | **THE STOOP**: climbs, rolls over, folds into a teardrop and dives at 1450 px/s on the spot she stood; if it hits it grabs her, carries her up and throws her (cannot be parried); if it misses, its talons stick in the deck ~1 s — **the opening**; feather volley, swoop that rakes the floor, brood call (small fliers), coolant crash. Turns most blows in the air (hide), whole on the ground; tears itself up after losing 15% in one opening; phase 2 always stoops twice | a life; **Twin Thrusters (double jump)**; COOLANT arm |
| 15 | **KILN-MOTH** | construct · C7 | cinders, climb and drop | a cell |
| 16 | **GLACIERE** | unicorn · guardian · D3 | jumps between ice perches — never floats; lance, shard fan, frost dash, nova, orbs, cage, absolute zero; phase 2 thunderbolt (850 ms marked strike) and snowstorm; after each power she comes down to her ice and holds there, spent | a life; Kernel Key; HALT arm |
| 17 | **LATTICE** | frost construct · D6 | grows solid spikes | a cell |
| 18 | **HOARFROST** | ice griffin · mini-boss · D7 (the peaks) | ice dive (signature), feather fling, rake, beak; phase 2 screech and gust; bare wing joints after the dive | Hoarfrost's Quill |
| 19 | **WAXWARD** | guard bee · mini-boss · F3 | rams, then builds wax walls; phase 2 lift and slam; abdomen glands while it builds; a back-sting punishes greed | Hive Seal I |
| 20 | **REDACTOR** | agent (strikes out names) · GD1D | the agent duel | scrap, IQ |
| 21 | **WIDOWLOOM** | black widow · the spider cave's boss · F5 | drops on a thread and bites; strings thread walls; silk floor and wrap; cut the thread and she falls open; phase 2 floor stab | Hive Seal II |
| 22 | **SMOKER** | agent, the smoke-keeper · GF1D | a smoke bank that fills half the room; censer lash, swing, puff, hook; strike the censer and he is bare 1.9 s | Carrier Note |
| 23 | **VENOMSPIRE** | robot scorpion, **the Hum's sage** · F7 | tail strike (stinger stuck = tail-base joint open), pincer grab, claw sweep, rear lash; burrows in stage 2; stage 3 fury triple-stab and sand sweep | a life; The Stinger (venom on the blade, via Wick) |
| 24 | **MOTHER-V** | the shell around Mother, final boss · E3 | NULL WAVE; MOTHER'S SONG (mirrored inputs); DATA CORRUPTION (the HUD lies); TOTAL NULL (dark; the Song buys 3 s of sight); plates shatter per phase band | the ending |
| 25 | **THE LENS** | construct · E6 (post-game) | focus beam, lunge | a cell |
| 26 | **PUPIL** | the last agent · GE1D (post-game) | the agent duel | a cell |

**The agent duel** (shared by every agent but SMOKER; each with its own body, name and look): coil-lunges in twos and
threes, an ember ring, "count" beads, a sighting eruption, a vault slam with ground waves, an overhead sweep. Plated
(1/12 damage) outside its exhale openings; greed triggers a riposte; phase 2 at 60%.

**Constructs** (CHIME, CARRIER, KILN-MOTH, LATTICE, THE LENS) share one rule: plated while acting, open only in a
0.6 s rest after each move (tell 0.45 s); three quick hits trigger a break.

**Rewards** (the economy): guardians give a life (+1 max core), an ability, a Power Cell, an arm and a trophy relic;
constructs and MIREJAW a cell and 40 scrap; agents their fragment or gift. The beaten guardian lives on in its arena,
golden and friendly.

Per-boss bibles with every timing: `references/docs/combat/BOSS_*.md`; the code: `game/js/entities.js` (Boss),
`gravehorn.js`, `nullfang-duel.js`, `mirejaw.js`, `furnace-fight.js`, `glaciere-perch.js`, `hoarfrost.js`,
`talon.js` + the brood case in `entities.js`, `hum-bosses.js`, `smoker.js`, `mother.js`, `agent-duel.js`.

---

## 6. PEOPLE (NPCs) — each has an identity and a place of their own

| who | where | what |
|---|---|---|
| **Ratchet** | his workshop A0B, later the camp in A3 | wakes when she rewires his battery; the marble errand; forges the sword; the shop: **Volt Pack 12**, Volt Refill 12; crests (Sharpened Claws 540, Overclock 580, Thick Plating 740, Volt Siphon 520, Sprinter 450), Crest Socket 990, **Spare Core 1600**; horn-star upgrades 600 / 900 / 1300; the pack ladder (Stronger Wolf 700, Call the Alpha 1150, Alpha's Howl 400). Works at his bench; turns to talk when she comes close. Nothing opens or buys by surprise: every purchase is asked. |
| **Old Servo** | A1 | woken with Ratchet's spare cell; coil and crawler-cull quests |
| **Mono, the Oracle** | his CRT den B3B | the Cognition Trials; a dead-relay quest |
| **Bilge** | SW1, a frog robot on his ferry raft | the crossing: 600 scrap or his errand; talked to from the end of the dock |
| **Rivet** | the sewer GB1 | the pipe-smith: the Hide Shirt from MIREJAW's skin |
| **Kerf** | V1B | the last crystal cutter; lore |
| **Patch-7** | his forge C5B | casts the connector; turret and harness quests; sells Ride the Alpha 800 |
| **The Nine-Lives Sage** | D1B | an old cat; the frozen index quest |
| **Wick** | F2 | the wax-chandler: stinger + 3 royal nectars → venom on the blade |
| **Lumen** | E1B | the beacon-lens quest |

Power Cells wake powered-down robots along the way; each woken one gives a gift that makes her want to wake the rest.

---

## 7. SYSTEMS

- **Currencies**: **scrap** (from wrecks; spent in shops), **IQ** (from riddles, Mind Nodes and quests; spent in the
  Neural Tree), **volts** (the charge ring), **Power Cells** (items).
- **The character menu** (one screen, pages turned with the bumpers / Q-E): EQUIPMENT, INVENTORY, NEURAL TREE, SKILL
  TREES, RELICS. It tells the player what they have, how to use it, and how to switch swords.
- **Neural Tree** (IQ): Sharp Mind 10 → Claws (Long Rake 40, Quantum Claw 70), Body (Predictive Reflex 30, Overvolt
  Router 40, Triple Thruster 60), Crystal — needs the sword (Purity Edge 30, Rising Cut 45, Purifier Plunge 60,
  Returning Blade 90 with the connector), and the Pack ladder.
- **Crests** in sockets (3 to start): Sharpened Claws 2, Overclock 2, Thick Plating 2, Magnet 1, Volt Siphon 1,
  Phantom Coil 2, Sprinter 1, Grounding 2, Ninth Life 3.
- **Relics**: trophies (fang, silk, ember, shard, whisker, silent), rare drops (bell, lens, coolant, spring), the three
  sigils, the quill, the collar.
- **The wolf pack**: THE PACK arm calls one wolf for 10 s (45 volts, 16 s cooldown); the ladder grows it — a stronger
  wolf, then call the Alpha, then the Alpha's howl, then **ride the Alpha**. Her wolf follows her and bites for real.
- **The map**: locked until TALLYMAN; then drawn **as the terrain**, rooms joined the way the ground joins them,
  a you-are-here she cannot miss, and the current errand marked in gold. An arrow on screen points the way and never
  back the way she came.
- **Cradles** (29 save points): resting saves, refills volts, recharges cores, restocks, resets the Ninth Life.
- **Death**: she wakes at the last Cradle; her scrap and volts lie in a pouch where she fell, to be picked up.
- **Secrets**: breakable walls and floors with visible cracks, hidden chests, terminals, Mind Nodes (riddles), and
  trials (memory, cubes, balances).
- **Landing points** (tester's tool, not part of the story): start at any pod or **fight any of the 26 bosses**
  directly, loaded with what the player would have at that point.
- **Languages**: English, Arabic (right-to-left), Turkish, Chinese, Russian — every displayed word from one string
  table (`game/js/i18n.js`). Few words on screen.
- **Quality**: low resolution by default on phones; a quality dial (resolution, weather, glow) for weak devices;
  a quarter-scale copy of all art loads first so every room can draw at once, full art sharpens behind it.
- **NOSTOS** (`odyssey.html`) is a second themed world sharing the same engine (a Greek odyssey hero). It is
  **optional**; build CLAWBYTE first.

---

## 8. ART DIRECTION — rules the owner has had to repeat (treat as acceptance criteria)

1. **All art, video and structures are generated** (GPT Image / Higgsfield in the original) or come from credited
   CC0 libraries — **never drawn by code** as a stand-in (no bare `arc()` / `stroke()` circles, no procedural blobs).
   Reuse the attached art. Everything new gets the same painted, 3D-shaded, finished game-art finish — not pixel art,
   not flat vector, not a cartoon — in its own colour, never washed grey.
2. **Motion looks like the real animal or machine.** Never a slideshow, a two-frame tic, a mirror flip or a slide:
   a turn is drawn as a turn; a falcon flies with real wingbeats and stoops as a teardrop; a lion stalks; a rhino
   charges like a rhino. A new species gets art for every move before it enters the game. Motion plays as a clip.
3. **A character looks like itself at its own size**, assembled as its plate, holding and wearing only what it has.
   Never two sizes of the same character.
4. **Terrain is shaped ground she stands on** — no 90° walls or ledges, no straight ruler lines, no square tiles
   showing, no grass patches stuck together. Ground is a rolling heightfield the body really stands on; a deck exists
   only where it is the way up, and it is solid; grass is painted and bends underfoot.
5. **A body stands ON the ground** — never in it, never floating over it; its shadow follows the ground; no shadow in
   the sky.
6. **No light, rim, halo, outline or ring round any body.** No comic devices over gameplay.
7. **A door is an object that leads somewhere new**; in a floor, a hole in broken ground.
8. **Few words; a picture or a film only at the key moments** — no comic panel where a film already tells it.
9. Boss arenas are painted places (NULLFANG's lair under the banana leaves, TALONHOST's aerie on a broken relay mast
   above the clouds), the painting is her floor, and its ledges are perches she can stand on.
10. **Preserve the existing infection-eye system; do not regenerate completed character art.** Rank-and-file
    infected creatures have red optics; Alpha, sages, minibosses and bosses have purple optics. Every emitter uses
    its validated per-frame eye anchor and emits smoke only while its body travels. Trails live 1.125–1.875 seconds,
    never bridge turns or teleports, stop or clear on cure/removal/room change, and are capped at 90/170/260/320
    particles by quality tier. Reduced-motion keeps the eye glow but emits no smoke. Extend the existing eye maps
    and pixel-gated tests for missing poses instead of replacing approved art.

Plates: `references/characters/` (approved designs), the shipped strips in `game/assets/characters/`, the rooms in
`game/assets/backgrounds/` and `references/rooms_by_fight/`. Full rules: `references/docs/ART_BIBLE.md`.

---

## 9. SOUND AND MUSIC

- **Music** (22 tracks, `game/assets/music/*.m4a`, AI-generated for this game): title, the hero's theme, one per
  kingdom (meadows, conduits, sewer, swamp, foundry, archives, cache, nest) and one per big fight (boss, alpha, alpha
  tamed, nullfang, mirejaw, talonhost, furnace, glaciere, prism, mother, eye) and the ending. **Mother's theme unites
  the kingdom soundtracks** in corrupted and restored forms. Music is **streamed**, crossfades between rooms, resumes
  a kingdom's theme where it left off, ducks under dialogue and **never dies** — it keeps playing under a roar.
- **Sound effects**: real recordings (CC0, credited in `CREDITS.md` — Freesound and similar), cut and layered; never
  oscillator beeps. **Every enemy is HEARD over the score, on a phone**, as a real animal or a real material — the
  lion roars, the wolves howl, the hawk screams, metal rings as metal. **Never the same hit twice**: each enemy and
  material has its own hit voice and its own death. Every cue says what just happened; no two cues sound alike
  (`references/docs/SOUND_BIBLE.md` measures it). Her voice barks (`game/assets/vox/`) are short; the long charged cry
  plays only for a real charged attack.
- **Films** (`game/assets/video/`, AI-generated video): the 9-shot opening (intro1–8, 6b), Ratchet waking, the sword
  forge, the first meeting, reviewed guardian purification films, and the ending reel (end_*). Do **not** use
  `purify_brood.mp4`: it is a legacy eagle-only clip and does not show HZD-99 raising the sword, gathering white
  flakes, slashing, or drawing black-red virus energy into the blade. TALONHOST uses the shared in-engine sword
  ritual until a reviewed sword/aura/extraction film replaces it.

---

## 10. THE STORY BEATS, IN THE ORDER THE GAME PLAYS THEM

1. Opening film. 2. Wake in the Cradle (W1), unplug, climb down, walk out. 3. W2: a first small fight; the city gate.
4. A0: a glimpse of NULLFANG; Ratchet's workshop: the letter, the toolbox battery, the wire repair, Ratchet wakes
(film), gives a spare cell and the marble errand; the Cradle lesson. 5. A trap bites; buy the **Volt Pack**; learn to
heal; a Burst frees her. 6. Old Servo woken (A1). 7. The corridor: NULLFANG swipes and leaves (A2). 8. A loose floor
→ the quarry → the beacon → **GRAVEHORN** names the Eye → the marble freed by a Burst. 9. Ratchet forges **THE
PURIFIER** (film) and moves to the camp. 10. NULLFANG's break scene → **CHIME** → **TALLYMAN** (the map) →
**NULLFANG** purified (film; his oath; the dash) → optional post-NULLFANG side quest: **THE ALPHA** and LEASH →
the vine door to the Conduits.
11. Conduits: Mono → CARRIER → the ferry → Rivet → **MIREJAW** → the Hide Shirt → **UNDERTOW** → the vault → Kerf →
**PRISM PROWLER** (the second sword). 12. Foundry: **FURNACE CHOIR** → the connector (the joined blade).
13. Back to the aerie: **TALONHOST** (double jump) → Archives: **GLACIERE** (the Kernel Key). 14. The Hum: WAXWARD →
WIDOWLOOM → SMOKER → **VENOMSPIRE**. 15. The Nest: **MOTHER-V** → the ending films. ("What remains is the Eye…")

---

## 11. THE ASSETS YOU ARE GIVEN (reuse them; keep `CREDITS.md`)

| folder in `game/assets/` | contents |
|---|---|
| `characters/` | every character's sprite strips and parts sheets: the hero and her gear and swings, the guardians (beasts, glaciere, furnace, talonhost, croc…), agents, enemies, NPCs, the wolf pack |
| `backgrounds/` | room paintings, lairs (NULLFANG's lair, the aerie…), cave mouths, ring gates, interiors (Ratchet's den, the forge, the oracle's booth), sewer and swamp plates, ceilings, rock and strata |
| `tiles/`, `world/` | ground bodies, platforms as objects (metal palms, decks), grass, kingdom ground |
| `fx/` | generated effect strips: boss attacks, hit and death juice per material, water splashes and ripples |
| `music/` (+ `aac/`), `sfx/`, `vox/` | the score, the effects by family (hits, juice, water, swamp, hum, per-boss), her voice and NPC voices |
| `video/` (+ `light/` half-size copies) | every film, MP4 and WebM |
| `ui/` | button glyphs (keyboard, Xbox, PlayStation, touch), icons |
| `manhua/` | the illustrated comic of chapter one — the story's visual reference (not shown in place of films) |
| `fonts/`, `intro/`, `social/` | type, the opening reel's stills, store/social images |
| `lowres/` | the quarter-scale copy of the art (generated by `tools`-style downscaling; regenerate, do not hand-edit) |

The original generation prompts for most art are in the source repository's `docs/logbook/web/*.md` and
`docs/handoff/` (public: https://github.com/zaferdajani/HZD-99) — use them when you need a new sheet in the same style.
The live game to compare against: **https://zaferdajani.github.io/HZD-99/**

---

## 12. HOW YOU WILL KNOW IT IS DONE

1. Play `game/index.html` and your build side by side: the same rooms in the same order, the same cast, the same
   fights with the same moves and windows, the same controls on keyboard, pad and touch.
2. Port the key harnesses from `game/tests/` (they run the game in a real browser and measure it): story order
   (`story-order`, `story-progression`, with `story-sheet.json`), every fight lands and fights (`landing-fights`), boss difficulty bots (`gauntlet/`, `talonhost`,
   `guardians`, `boss-skill`), the camera (`boss-cam`, `arena-ground`), the ground (`kingdom-ground`,
   `ground-seamless`, `seam`, `stand-ground`), the art rules (`artbible`, `fight-art`, `no-body-light`,
   `vfx-primitives`), sound (`cuefamily`, `hit-voices`, `voice-heard`), the phone (`rotate`, `tap`, `fresh-phone`),
   one build everywhere (`platform`).
3. The rules in §5 and §8 hold everywhere — they are the ones the owner has corrected most often, and the first
   things he will check.
