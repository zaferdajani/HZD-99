// THE WORLD, KINGDOM BY KINGDOM — concepts and every picture each one needs (owner, 2026-11-30:
// "Create kingdom concepts, cave concepts. Each kingdom has chapters, caves, tunnels that is appropriate
// to the general theme ... you might use cracks instead of doors in some places ... you have to create
// not just the characters, you have to create the terrain, the effects, visual effects, terrain effects,
// backgrounds, all of that through the unlimited Higgsfield ... Do not spare anything.")
//
// One table (K below) is the design. This writes, from it:
//   docs/WORLD_CONCEPTS.md                    the concepts: chapters, caves, tunnels, passages, set pieces
//   docs/logbook/web/world_<key>.md           one page per kingdom for the browser agent (GPT Image 2.6,
//                                             Unlimited pack, 2K), in the order: concepts first (for his
//                                             approval), then backdrops, ground, passages, props, effects
//   docs/logbook/web/intro_sages.md           the opening film's new sage shot (the scorpion)
// Where a picture lands in the game: assets/world/<zone>/... (the names in each block's "lands" line).
//
//   node tools/world-web.cjs
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const RAW = 'https://raw.githubusercontent.com/zaferdajani/HZD-99/main/';
const REF_PAINT = 'assets/backgrounds/swamp_wallow.jpg';   // the game's painted backdrop finish
const REF_GROUND = 'assets/backgrounds/rock_a.jpg';        // the game's painted ground material
const REF_FX = 'assets/source/logbook/refs/slash_style.jpg'; // the game's painted light effects

const WORLD = 'Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE — plates, pipes, cables, rivets, gears — overgrown by its kingdom\'s own nature.';
const COLOUR = 'Rich saturated colour and real contrast with deep true blacks in the shadows — NOT washed grey, NOT flat fog, NOT desaturated.';
const L = {
  concept: 'IMAGE 1 shows ONLY this game\'s painting style (hand-painted 2D game art, painterly texture, atmospheric depth): copy its finish and level of detail, take NOTHING of its subject or layout. ',
  ground: 'IMAGE 1 shows ONLY this game\'s painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. ',
  fx: 'IMAGE 1 is this game\'s own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). ',
};
const T = {
  concept: ' A wide establishing CONCEPT PAINTING of the place, seen side-on as a side-scrolling level would show it, with a readable walkable ground line across the lower third, depth and scale beyond it. No characters, no creatures, no text, no UI, no frame. ' + COLOUR,
  far: ' The FAR BACKDROP layer of a side-scrolling level: distance and sky (or the far cave interior) only, a wide panorama with the horizon near the middle, softer detail and atmospheric depth, NO ground in the foreground, no characters, no creatures, no text. Tileable left to right if possible. ' + COLOUR,
  mid: ' The MIDDLE PARALLAX layer of a side-scrolling level: large silhouetted structures and forms standing between the distance and the playfield, with open gaps between them so the far layer shows through. Background TRANSPARENT (or one flat pure green #00FF00), edge to edge. Their bases run off the bottom edge. No characters, no text. ' + COLOUR,
  body: ' A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. ' + COLOUR,
  wall: ' A SEAMLESS TILEABLE square texture of the cave WALL and ROOF mass of this place, seen flat-on, filling the frame edge to edge and tiling perfectly on all four edges; darker than the ground; no straight lines, no bricks unless named, no text. ' + COLOUR,
  fringe: ' A long horizontal STRIP that crowns the top edge of the ground, about 8 times as wide as tall: its lower TWO THIRDS are roots, soil and the material itself, dense and opaque, which the game sinks below the ground line; its upper third breaks up into the growth named. It tiles seamlessly left to right. Seen side-on. Background TRANSPARENT (or one flat pure green #00FF00). No straight edges anywhere, no text. ' + COLOUR,
  // the first ledges came back as floating islands with roots and rocks hanging under them (2026-12-01): a ledge
  // stands on a stem the game grows, so its body ends in a clean cut and nothing hangs from it
  ledge: ' THREE separate walkable LEDGE OBJECTS stacked one above the other with wide gaps - SMALL about 4 times as wide as tall, MEDIUM about 6 times as wide as tall, LARGE about 10 times as wide as tall - seen side-on, each a SOLID object whose walkable top runs along its top edge in a gentle natural curve, a solid body under the top about a third as deep as it is wide, ending at the bottom in a clean flat cut (the game draws the stem it stands on). NOT a floating island: NO hanging roots, tendrils, vines, drips, stalactites or loose rocks under it, no pointed or tapering underside, no straight edges, no square corners. Background ONE flat pure green #00FF00. No text. ' + COLOUR,
  passage: ' A PASSAGE OBJECT a small robot cat walks into, seen side-on, standing on the ground (its base runs off the bottom edge), the opening dark and deep so it reads as leading somewhere new. Background TRANSPARENT (or one flat pure green #00FF00). No door frame of light, no neon, no glow round its outline, no text. ' + COLOUR,
  props: ' A SHEET of SIX separate set-dressing PROPS of this place, side-on, laid out 3 across and 2 down with wide gaps, each standing on its own base. Background TRANSPARENT (or one flat pure green #00FF00). No characters, no text. ' + COLOUR,
  fx: ' ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous LOOPING effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX: soft, luminous where named, natural motion. No characters, no ground, no text, no numbers, no grid lines, no borders.',
};
const RATIO = { concept: '16:9', far: '21:9', mid: '21:9', body: '1:1', wall: '1:1', fringe: '21:9', ledge: '9:16', passage: '1:1', props: '16:9', fx: '16:9' };
const REF = { concept: REF_PAINT, far: REF_PAINT, mid: REF_PAINT, body: REF_GROUND, wall: REF_GROUND, fringe: REF_GROUND, ledge: REF_GROUND, passage: REF_PAINT, props: REF_PAINT, fx: REF_FX };
const LEADK = { concept: 'concept', far: 'concept', mid: 'concept', body: 'ground', wall: 'ground', fringe: 'ground', ledge: 'ground', passage: 'concept', props: 'concept', fx: 'fx' };

// ---------------------------------------------------------------------------------------------------
// THE DESIGN. Per kingdom: theme, chapters (in play order, each with its fight and its traversal),
// caves and tunnels, how one place leads to the next (cracks, burrows, curtains — not doors), its
// materials, its weather and life, and the pictures. `pics` rows: [kind, key, subject, lands].
// ---------------------------------------------------------------------------------------------------
const K = [
{ key: 'meadows', zone: 'A', name: 'Scrap Meadows', sage: 'NULLFANG, the lion',
  theme: 'A machine JUNGLE grown over the yards where the dead machines were laid out in rows: metal palms and banana clumps of sheet steel, moss over chassis, cable roots, warm teal light through the canopy.',
  journey: 'She wakes in the city\'s edge, learns to fight in the junk jungle, earns the crystal sword in the quarry cave, faces the rhino, the wolves and their king, and frees the lion.',
  chapters: [
    ['The Junk Jungle', 'metal palms and banana clumps over rows of dead machines; the first wolves; vines to climb', 'GRAVEHORN\'s first sighting; the agent TALLYMAN'],
    ['The Quarry', 'open-cut pits of crushed chassis, terraces and a hatch in the floor; the marble cave below', 'GRAVEHORN, the rhino'],
    ['The Wolf Grounds', 'tall-grass plains and fallen pylons; the pack roams and hunts in the open', 'THE ALPHA, the wolf king'],
    ['The Sage\'s Clearing', 'a clearing walled by giant steel banana leaves; the lion hides in the leaves', 'NULLFANG, the Meadow Sage'],
  ],
  caves: [
    ['The Root Hollows', 'under the jungle, where cable roots hang through the roof and the floor is soft soil over scrap; glow-moss, dripping roots, cheetahs that hunt in the dark', 'a fallen trunk\'s hollow, or a split between two roots'],
    ['The Marble Cave', 'the quarry\'s cave of the crystal stone, cold blue veins in grey rock; where the sword\'s stone is cut', 'the quarry hatch, broken through'],
    ['The Den', 'the pack\'s burrow under the wolf grounds: bones of machines, torn cables for bedding, the pups\' hiding place', 'a burrow under a fallen pylon'],
  ],
  passages: ['a split between two great cable roots', 'a fallen hollow trunk of rusted steel', 'a curtain of hanging vines over a dark gap', 'a crack in the quarry wall'],
  traversal: 'vines to swing on, palms to stand on, bending grass she runs through, the hatch she breaks with a down-strike',
  weather: 'falling leaves, pollen and fireflies in the light shafts, warm rain showers, low mist in the hollows',
  pics: [
    ['concept', 'concept_jungle', 'THE JUNK JUNGLE of Scrap Meadows: metal palms and banana clumps of riveted sheet steel over rows of dead machines, moss over chassis, cable roots, warm teal light shafts through the canopy', 'docs (approval)'],
    ['concept', 'concept_quarry', 'THE QUARRY of Scrap Meadows: an open-cut pit of crushed machine chassis in terraces, rusted conveyor arms, a round steel hatch in the floor, grass and moss creeping over the edges', 'docs (approval)'],
    ['concept', 'concept_plains', 'THE WOLF GROUNDS of Scrap Meadows: wide plains of tall bending grass of fine steel wire, fallen power pylons, distant metal palms, a dusk sky', 'docs (approval)'],
    ['concept', 'concept_clearing', 'THE SAGE\'S CLEARING of Scrap Meadows: a clearing walled by giant banana leaves of sheet steel, a round arena of soft ground, purple-black shadows in the leaves', 'docs (approval)'],
    ['concept', 'concept_roots', 'THE ROOT HOLLOWS, a cave under the machine jungle: thick cable roots hanging through the roof, soft soil over scrap on the floor, glowing moss, dripping roots, deep darkness', 'docs (approval)'],
    ['far', 'far_jungle', 'the machine jungle in the distance: layers of metal palm crowns and pylons fading into teal haze, a warm sky', 'assets/world/A/far_jungle.webp'],
    ['far', 'far_plains', 'the wolf grounds in the distance: rolling grass plains, fallen pylons, a dusk sky with long clouds', 'assets/world/A/far_plains.webp'],
    ['far', 'far_roots', 'the far interior of a cave under the jungle: hanging cable roots in deep darkness, a faint teal glow of moss far away', 'assets/world/cave_A/far.webp'],
    ['mid', 'mid_jungle', 'silhouetted metal palm trunks, banana clumps of sheet steel and the hulks of dead machines', 'assets/world/A/mid_jungle.webp'],
    ['mid', 'mid_roots', 'great hanging cable roots and root pillars of a cave under the jungle', 'assets/world/cave_A/mid.webp'],
    ['body', 'ground_body', 'dark rich soil packed over crushed scrap, small bolts and plate fragments in it, roots and moss threads', 'assets/world/A/ground_body.webp'],
    ['fringe', 'ground_fringe', 'thick tufts of grass made of fine steel wire, moss and small leaves of sheet metal', 'assets/world/A/fringe.webp'],
    ['wall', 'wall_body', 'packed earth and stone shot through with cable roots and old pipes', 'assets/world/cave_A/wall_body.webp'],
    ['fringe', 'cave_fringe', 'glowing teal moss, small mushrooms of riveted tin and hanging root tips, along a cave floor', 'assets/world/cave_A/fringe.webp'],
    ['passage', 'pass_roots', 'a narrow split between two enormous cable roots, the gap dark and deep, moss on the roots', 'assets/world/A/pass_roots.webp'],
    ['passage', 'pass_trunk', 'a fallen hollow trunk of rusted steel lying on the ground, its open end a dark tunnel', 'assets/world/A/pass_trunk.webp'],
    ['passage', 'pass_vines', 'a curtain of hanging vines of fine cable over a dark gap in a rock face', 'assets/world/A/pass_vines.webp'],
    ['passage', 'pass_crack', 'a tall jagged CRACK in a quarry wall of crushed machine rock, wide enough to slip through, darkness inside', 'assets/world/A/pass_crack.webp'],
    ['props', 'props', 'a moss-covered dead robot head, a rusted barrel with a fern, a fallen pylon segment, a nest of cables, a cracked screen, a bent street lamp', 'assets/world/A/props.webp'],
    ['fx', 'fx_leaves', 'a few broad leaves of thin sheet steel drifting down and tumbling, catching teal light', 'assets/world/A/fx_leaves.webp'],
    ['fx', 'fx_fireflies', 'soft warm firefly motes drifting and blinking, gold-green', 'assets/world/A/fx_fireflies.webp'],
    ['fx', 'fx_lightshaft', 'a soft beam of warm teal light falling diagonally through leaves, slowly brightening and dimming with drifting dust in it', 'assets/world/A/fx_lightshaft.webp'],
  ] },
{ key: 'conduits', zone: 'B', name: 'Data Conduits', sage: 'TALONHOST, the iron eagle',
  theme: 'The kingdom of WATER and cable: the conduits carried the Song as water carries current. Cable canyons above, sewers and cisterns below, a drowned swamp where the city\'s drains came out, and under it all the Underfalls, waterfalls that pour into the dark.',
  journey: 'She crosses the cable canyons, goes down into the sewers, rides the ferry through the swamp past the piranhas and the crocodile, finds the agent behind the waterfalls, and climbs to the eagle\'s eyrie.',
  chapters: [
    ['The Cable Canyons', 'deep canyons strung with cables, hanging mounts and eagle fliers; wind', 'CARRIER, the courier drone'],
    ['The Sewers', 'brick galleries, cisterns, grates and pipes; RIVET the pipe-smith; currents in channels', 'the sewer\'s turns'],
    ['The Drowned Swamp', 'the outfall: mangrove pipes, reeds, a ferry, the drowned canal with its piranhas', 'MIREJAW, the crocodile'],
    ['The Underfalls', 'underground waterfalls pouring from the cistern into a great cavern; climb behind the falls', 'UNDERTOW, the agent'],
    ['The Eyrie', 'the canyon\'s top, a nest of bent pylons and cable', 'TALONHOST, the iron eagle'],
  ],
  caves: [
    ['The Cistern', 'a vaulted brick cistern half flooded, columns standing in black water, drips, light through drains far above', 'a broken sewer grate'],
    ['The Culverts', 'low concrete pipes running with current, mossy, rust-stained, planks and debris floating', 'a cracked culvert wall'],
    ['The Underfalls', 'a cavern where many waterfalls pour from pipes and cracks into a deep pool; mist, rainbows of cyan light, the way up behind the falling water', 'walking THROUGH a waterfall curtain'],
    ['The Drain Shaft', 'a vertical shaft of wet rungs and pipes, water sheeting down the walls', 'an outflow pipe large enough to walk into'],
  ],
  passages: ['a broken sewer grate', 'an outflow pipe she walks into', 'a waterfall curtain she passes through', 'a crack in a cistern wall'],
  traversal: 'the ferry, currents that carry her, floats that bob and sink, swinging pipes, climbing behind waterfalls',
  weather: 'drips from every roof, mist off the water, rain in the canyons, fireflies over the swamp, data sparks running along cables',
  pics: [
    ['concept', 'concept_canyons', 'THE CABLE CANYONS of the Data Conduits: deep canyons of stacked concrete conduits strung with thick cables and hanging maintenance mounts, wind, cold blue light', 'docs (approval)'],
    ['concept', 'concept_sewers', 'THE SEWERS of the Data Conduits: vaulted brick galleries with pipes and grates, a channel of green water with current, moss and rust stains, lamps', 'docs (approval)'],
    ['concept', 'concept_swamp', 'THE DROWNED SWAMP of the Data Conduits: mangroves whose roots are rusted pipes, reeds, a wide still channel, a ferry landing, fog and fireflies', 'docs (approval)'],
    ['concept', 'concept_underfalls', 'THE UNDERFALLS, a vast underground cavern of the Data Conduits where many waterfalls pour from broken pipes and cracks into a deep pool, mist and cyan light, a path behind the falling water', 'docs (approval)'],
    ['concept', 'concept_cistern', 'THE CISTERN, a vaulted brick cistern half flooded with black water, columns standing in it, light falling from drains far above', 'docs (approval)'],
    ['far', 'far_canyons', 'the cable canyons in the distance: deep stacked concrete conduits strung with cables fading into blue haze', 'assets/world/B/far_canyons.webp'],
    ['far', 'far_underfalls', 'the far interior of a great cavern with many waterfalls pouring into darkness, mist, faint cyan light', 'assets/world/cave_B/far_underfalls.webp'],
    ['far', 'far_cistern', 'the far interior of a flooded brick cistern, rows of columns into darkness, shafts of light from drains', 'assets/world/cave_B/far_cistern.webp'],
    ['mid', 'mid_sewer', 'brick sewer arches, big rusted pipes and grates, hanging moss', 'assets/world/B/mid_sewer.webp'],
    ['mid', 'mid_swamp', 'mangrove trees whose roots and trunks are rusted pipes, reeds, a broken pylon', 'assets/world/B_swamp/mid.webp'],
    ['body', 'ground_body', 'wet dark stone and concrete worn smooth by water, moss in the hollows, rust stains, puddles', 'assets/world/B/ground_body.webp'],
    ['body', 'swamp_body', 'dark wet swamp mud over sunken scrap, roots, reed stems', 'assets/world/B_swamp/ground_body.webp'],
    ['fringe', 'ground_fringe', 'wet green moss, algae and small ferns with water beads, along stone', 'assets/world/B/fringe.webp'],
    ['fringe', 'swamp_fringe', 'reeds, cattails and drooping swamp grass with roots of thin cable', 'assets/world/B_swamp/fringe.webp'],
    ['wall', 'wall_body', 'old wet brick and concrete of a sewer vault, moss and rust streaks, water stains', 'assets/world/cave_B/wall_body.webp'],
    ['ledge', 'ledges', 'mossy stone outcrops, a rusted pipe stub with a valve, a root of a mangrove pipe', 'assets/world/B/ledge_*.webp'],
    ['passage', 'pass_grate', 'a broken round sewer grate in a mossy brick wall, bars bent apart, darkness and dripping water behind', 'assets/world/B/pass_grate.webp'],
    ['passage', 'pass_pipe', 'the mouth of a huge outflow pipe a robot can walk into, a trickle of water from it, moss on its lip', 'assets/world/B/pass_pipe.webp'],
    ['passage', 'pass_crack', 'a jagged CRACK in a wet brick cistern wall, water seeping down its edges, darkness inside', 'assets/world/B/pass_crack.webp'],
    ['props', 'props', 'a valve wheel on a pipe, a sunken boat hull, a lamp on a post, a stack of crates, a drain grate, a frog-shaped water pump', 'assets/world/B/props.webp'],
    ['fx', 'fx_waterfall', 'a column of falling water seen side-on, white and teal, foaming at the bottom with mist rising, looping', 'assets/world/B/fx_waterfall.webp'],
    ['fx', 'fx_drips', 'water drops falling from a roof and splashing small, catching cyan light', 'assets/world/B/fx_drips.webp'],
    ['fx', 'fx_mist', 'a soft bank of pale mist drifting slowly over water', 'assets/world/B/fx_mist.webp'],
    ['fx', 'fx_datasparks', 'small cyan data sparks running along a cable and jumping, flickering', 'assets/world/B/fx_datasparks.webp'],
  ] },
{ key: 'dragon', zone: 'C', name: 'The Foundry — the Dragon Kingdom', sage: 'FURNACE CHOIR, the dragon',
  theme: 'The most ferocious kingdom: a volcano of forges where the dragon sleeps on molten iron. Slag roads, forge shafts, casting pits, lava tubes. Everything glows from inside its seams.',
  journey: 'She walks the slag roads among hounds, climbs the forge shafts under the wyverns, crosses the casting pits past the basilisk, beats the manticore and the moth, and wakes the dragon in its throne of molten metal.',
  chapters: [
    ['The Slag Roads', 'black slag highways with ember seams, rails, two-headed hounds hunting in pairs', 'the orthrus pair'],
    ['The Forge Shafts', 'vertical shafts of chimneys and bellows; salamanders on the walls, wyrmlings diving', 'KILN-MOTH'],
    ['The Casting Pits', 'pits of molten iron poured from huge ladles; the basilisk in the deep pits; forge golems at the gates', 'the basilisk\'s gaze'],
    ['The Manticore\'s Kiln', 'a round kiln arena, the walls glowing', 'MANTICORE'],
    ['The Furnace Throne', 'the dragon\'s hall of rivers of molten metal and bells', 'SLAGFATHER, then FURNACE CHOIR'],
  ],
  caves: [
    ['The Lava Tubes', 'round tunnels melted through basalt, a glowing river at the bottom, crusted ceilings', 'a lava tube mouth'],
    ['The Magma Chamber', 'a great chamber over a lake of magma, chains and broken cranes, heat shimmer', 'a crack glowing with heat'],
    ['The Cold Slag Caverns', 'caverns of cooled black slag, glassy and sharp, dim embers deep in the walls', 'a collapsed chimney'],
  ],
  passages: ['a crack in basalt glowing with heat', 'a lava tube mouth', 'a collapsed chimney base', 'a crucible tipped on its side'],
  traversal: 'heat vents that launch her, rising molten tides to outrun, ladles that tip, chains to climb',
  weather: 'embers rising, ash falling, heat shimmer, spark showers from the forges, smoke plumes',
  pics: [
    ['concept', 'concept_slagroads', 'THE SLAG ROADS of the Dragon Kingdom: highways of black slag with glowing ember seams, rails, smokestacks and forges on the horizon, a red-black sky', 'docs (approval)'],
    ['concept', 'concept_shafts', 'THE FORGE SHAFTS of the Dragon Kingdom: tall vertical shafts of chimneys, bellows and chains, sparks falling, orange light from below', 'docs (approval)'],
    ['concept', 'concept_pits', 'THE CASTING PITS of the Dragon Kingdom: deep pits of molten iron poured from huge tipping ladles, glowing rivers, heat haze', 'docs (approval)'],
    ['concept', 'concept_throne', 'THE FURNACE THRONE of the Dragon Kingdom: a cathedral-sized foundry hall with rivers of molten metal pouring down the walls and great bells hanging, a throne of slag in the middle', 'docs (approval)'],
    ['concept', 'concept_lavatubes', 'THE LAVA TUBES, round tunnels melted through black basalt, a glowing river of lava at the bottom, crusted ceiling, heat shimmer', 'docs (approval)'],
    ['far', 'far_volcano', 'the dragon kingdom in the distance: a volcano of forges and smokestacks, rivers of fire, a red-black sky with ash', 'assets/world/C/far_volcano.webp'],
    ['far', 'far_lavatubes', 'the far interior of a lava tube cave: a glowing river deep in darkness, basalt walls', 'assets/world/cave_C/far.webp'],
    ['mid', 'mid_forge', 'silhouetted chimneys, bellows, tipping ladles and cranes with glowing seams', 'assets/world/C/mid_forge.webp'],
    ['mid', 'mid_lavatubes', 'basalt columns and crusted rock arches of a lava cave, glowing cracks', 'assets/world/cave_C/mid.webp'],
    ['body', 'ground_body', 'black basalt and cooled slag crust, glassy in places, with thin glowing orange ember seams', 'assets/world/C/ground_body.webp'],
    ['fringe', 'ground_fringe', 'a crust of black slag lumps, grey cinders and small glowing orange embers along the top of dark rock, bare rock and slag only: NO plants, NO moss, NO grass, NO ferns, NO leaves, NO green anywhere in the rock; NO smoke drawn; the background is flat pure GREEN #00FF00, never black', 'assets/world/C/fringe.webp'],
    ['wall', 'wall_body', 'heat-blackened basalt and forge brick with glowing veins', 'assets/world/cave_C/wall_body.webp'],
    ['ledge', 'ledges', 'three outcrops of black basalt and cooled slag with thin glowing orange ember seams - black rock and slag only: NO moss, NO green, NO plants, NO wood, NO painted metal', 'assets/world/C/ledge_*.webp'],
    ['passage', 'pass_crack', 'a tall jagged CRACK in black basalt glowing orange with heat from inside, wide enough to slip through', 'assets/world/C/pass_crack.webp'],
    ['passage', 'pass_tube', 'the round mouth of a lava tube in basalt, the inside dark with a dim orange glow deep within', 'assets/world/C/pass_tube.webp'],
    ['props', 'props', 'an anvil, a tipped crucible, a bell on a chain, a pile of ingots, a broken bellows, a hammer stuck in rock', 'assets/world/C/props.webp'],
    ['fx', 'fx_embers', 'glowing orange embers rising and swirling, dimming as they rise', 'assets/world/C/fx_embers.webp'],
    ['fx', 'fx_moltenfall', 'a pouring stream of molten metal seen side-on, bright yellow-white core, orange edges, splashing sparks at the bottom, looping', 'assets/world/C/fx_moltenfall.webp'],
    ['fx', 'fx_sparks', 'a shower of forge sparks bursting and falling in arcs', 'assets/world/C/fx_sparks.webp'],
    ['fx', 'fx_smoke', 'a column of dark grey smoke rising and curling slowly', 'assets/world/C/fx_smoke.webp'],
  ] },
{ key: 'unicorn', zone: 'D', name: 'Frozen Archives — the Unicorn Kingdom', sage: 'GLACIERE, the unicorn',
  theme: 'A kingdom of snow and ice where the world\'s memories were filed and froze: snowfields, archive stacks buried in ice, white peaks, blue glacier caves.',
  journey: 'She crosses the snowfields among stags and ice wolves, searches the frozen stacks, climbs the peaks past the yeti and the owl, beats the griffin and the growing lattice, and frees the unicorn on her glacier.',
  chapters: [
    ['The Snowfields', 'deep drifts over buried machines, wind, stags and ice wolves', 'the ice wolf pack'],
    ['The Frozen Stacks', 'archive halls of filing racks under ice falls; shield-walkers', 'REDACTOR, the agent'],
    ['The Peaks', 'white peaks and ledges, the yeti throwing ice, the owl swooping', 'HOARFROST, the griffin'],
    ['The Lattice Vault', 'a vault where frost grows into a great snowflake', 'LATTICE'],
    ['The Glacier', 'a glacier of blue ice and frozen light', 'GLACIERE, the unicorn'],
  ],
  caves: [
    ['The Blue Caves', 'glacier caves of glowing blue ice, frozen bubbles, icicles, light through the ice', 'an ice crack'],
    ['The Crevasses', 'deep cracks in the glacier, narrow ledges, snow bridges that break', 'a crevasse drop'],
    ['The Frozen Falls', 'a cave where a waterfall froze solid; break it to pass', 'a frozen waterfall curtain broken through'],
  ],
  passages: ['a crack in blue glacier ice', 'a snow tunnel mouth', 'a frozen waterfall curtain', 'a buried archive door half under snow'],
  traversal: 'ice that slides, snow bridges that break, icicles that fall, wind that pushes',
  weather: 'snowfall, blizzard gusts, aurora, drifting snow off ledges, frost breath, ice glints',
  pics: [
    ['concept', 'concept_snowfields', 'THE SNOWFIELDS of the Unicorn Kingdom: deep drifts over buried machines, wind-blown snow, a pale sky, distant white peaks', 'docs (approval)'],
    ['concept', 'concept_stacks', 'THE FROZEN STACKS of the Unicorn Kingdom: towering archive racks of filing drawers buried under frozen waterfalls, icicles, pale blue light', 'docs (approval)'],
    ['concept', 'concept_peaks', 'THE PEAKS of the Unicorn Kingdom: white ledges and cliffs of ice-crusted steel under an aurora', 'docs (approval)'],
    ['concept', 'concept_glacier', 'THE GLACIER of the Unicorn Kingdom: a glacier of glowing blue ice with frozen light inside, a calm frozen pool, aurora above', 'docs (approval)'],
    ['concept', 'concept_bluecaves', 'THE BLUE CAVES, glacier caves of glowing blue ice, frozen bubbles, icicles, light shining through the ice walls', 'docs (approval)'],
    ['far', 'far_peaks', 'white mountain peaks and an aurora sky over a snowfield, distant buried machines', 'assets/world/D/far_peaks.webp'],
    ['far', 'far_bluecaves', 'the far interior of a glacier cave glowing blue, icicles, deep shadow', 'assets/world/cave_D/far.webp'],
    ['mid', 'mid_stacks', 'silhouetted archive racks and filing towers coated in ice and icicles', 'assets/world/D/mid_stacks.webp'],
    ['mid', 'mid_bluecaves', 'ice pillars, frozen arches and hanging icicles of a blue glacier cave', 'assets/world/cave_D/mid.webp'],
    ['body', 'ground_body', 'packed snow over frozen steel, blue shadows, crusted ice', 'assets/world/D/ground_body.webp'],
    ['fringe', 'ground_fringe', 'a crust of soft snow drifts with small icicles hanging from its front edge, frost crystals', 'assets/world/D/fringe.webp'],
    ['wall', 'wall_body', 'blue glacier ice with frozen bubbles and dark rock inside it', 'assets/world/cave_D/wall_body.webp'],
    ['ledge', 'ledges', 'a snow-capped rock with icicles, a frozen filing cabinet on its side, an ice shelf', 'assets/world/D/ledge_*.webp'],
    ['passage', 'pass_crack', 'a tall jagged CRACK in blue glacier ice, light glowing through its edges, wide enough to slip through', 'assets/world/D/pass_crack.webp'],
    ['passage', 'pass_snowtunnel', 'the round mouth of a tunnel dug into a deep snow drift, dark inside, icicles at its lip', 'assets/world/D/pass_snowtunnel.webp'],
    ['props', 'props', 'a frozen filing cabinet, an ice-crusted lamp post, a buried robot head with a snow cap, a frozen book, an ice spike cluster, a snow-covered crate', 'assets/world/D/props.webp'],
    ['fx', 'fx_snow', 'soft snowflakes drifting down and swirling', 'assets/world/D/fx_snow.webp'],
    ['fx', 'fx_gust', 'a gust of blowing snow streaming sideways and dissolving', 'assets/world/D/fx_gust.webp'],
    ['fx', 'fx_aurora', 'a ribbon of green and violet aurora light rippling slowly', 'assets/world/D/fx_aurora.webp'],
  ] },
{ key: 'crystal', zone: 'X', name: 'Crystal Cache', sage: 'the PRISM PROWLER',
  theme: 'A hidden seam of crystal at the far end of the conduits: geodes, mine shafts and the cutters\' halls, rose and violet crystal growing through grey rock.',
  journey: 'She follows the seam into the mines, finds the last cutter, outwits the cut-glass agent, and meets the crystal panther in the great geode.',
  chapters: [
    ['The Seam', 'veins of rose crystal through rock, bats in the roof', 'the bat swarm'],
    ['The Cutting Halls', 'abandoned lapidary halls with cutting wheels; KERF the last cutter', 'LAPIDARY, the agent'],
    ['The Great Geode', 'a hollow of giant crystals turning the light', 'the PRISM PROWLER'],
  ],
  caves: [
    ['The Mine Shafts', 'timbered mine tunnels, rails, carts and lamps', 'a mine tunnel mouth'],
    ['The Geode', 'a hollow lined with giant crystals, light refracting into beams', 'a crack in a crystal wall'],
  ],
  passages: ['a crack through crystal', 'a timbered mine mouth', 'a collapsed cart tunnel'],
  traversal: 'mine carts on rails, light beams refracted through crystals to open the way, crystal shards to grapple',
  weather: 'crystal glints, refracted light caustics, dust motes, falling crystal shards',
  pics: [
    ['concept', 'concept_seam', 'THE SEAM of the Crystal Cache: veins of glowing rose and violet crystal through dark grey rock, a mine rail, lamps', 'docs (approval)'],
    ['concept', 'concept_geode', 'THE GREAT GEODE: a vast hollow lined with giant rose and violet crystals bending light into beams, a round floor', 'docs (approval)'],
    ['far', 'far_geode', 'the far interior of a crystal geode, giant crystals glowing rose and violet in the dark', 'assets/world/X/far_geode.webp'],
    ['mid', 'mid_crystals', 'clusters of giant crystals and timber mine props', 'assets/world/X/mid_crystals.webp'],
    ['body', 'ground_body', 'dark grey rock with small rose crystal grains and veins', 'assets/world/X/ground_body.webp'],
    ['fringe', 'ground_fringe', 'small rose-pink and violet CRYSTAL clusters (faceted mineral crystals, hard and glassy) growing along the top of grey rock - crystals only: NO flowers, NO roses, NO petals, NO plants, NO leaves', 'assets/world/X/fringe.webp'],
    ['wall', 'wall_body', 'dark rock with glowing crystal veins', 'assets/world/X/wall_body.webp'],
    ['ledge', 'ledges', 'a slab of crystal-veined rock, a timber mine shelf on a rock, a cluster of flat-topped crystals', 'assets/world/X/ledge_*.webp'],
    ['passage', 'pass_crack', 'a tall jagged CRACK through a crystal-veined rock wall, rose light glowing from deep inside', 'assets/world/X/pass_crack.webp'],
    ['props', 'props', 'a mine cart, a lamp on a timber post, a crystal cluster, a cutting wheel, a pickaxe in rock, a crate of cut gems', 'assets/world/X/props.webp'],
    ['fx', 'fx_glints', 'small sharp rose and violet glints flashing on and off', 'assets/world/X/fx_glints.webp'],
    ['fx', 'fx_caustics', 'soft refracted light patterns shimmering, rose and violet', 'assets/world/X/fx_caustics.webp'],
  ] },
{ key: 'hum', zone: 'F', name: 'THE HUM — the Insect Kingdom', sage: 'VENOMSPIRE, the scorpion',
  theme: 'One kingdom of every kind of insect, made in plate and hinge: the hive whose bees carried Mother\'s song, the forest floor of giant metal leaves where the beetles live, the mantis\'s glasshouse of machine orchids, the wasps\' paper catacomb, the spiders\' cave of silk, and at its heart the scorpion\'s spire in a desert of scrap sand.',
  journey: 'She is let into the hive, goes down to the forest floor among the beetles, faces the mantis in the glasshouse, descends into the wasp catacomb to the hornet queen, crosses the spider cave to the black widow, meets the smoke-keeper agent, and frees the scorpion sage. The scorpion was one of the sages who went down with the Song.',
  chapters: [
    ['The Hive', 'honeycomb galleries of wax and brass, nectar channels, bees in threes', 'WAXWARD, the guard bee'],
    ['The Underleaf', 'the forest floor under giant fallen leaves of sheet metal: beetles, crickets, stick insects; the antlion\'s sand pit', 'PITMAW, the antlion'],
    ['The Orchid Glasshouse', 'a broken glasshouse of machine orchids, humid, light through cracked panes', 'ORCHIDSCYTHE, the mantis (mini-boss)'],
    ['The Wasp Catacomb', 'catacombs of grey paper-nest combs, cells with sleeping larvae, a swarm moving in the walls', 'HUSHQUEEN, the hornet queen (mini-boss)'],
    ['The Spider Cave', 'silk everywhere, every kind of spider, the faded spiders behind', 'WIDOWLOOM, the black widow (the cave\'s final boss)'],
    ['The Scorpion\'s Spire', 'a desert of scrap sand under a red sun, a spire of chitin and venom crystal', 'SMOKER, the agent, then VENOMSPIRE, the sage'],
  ],
  caves: [
    ['The Wasp Catacomb', 'a maze of grey paper-nest tunnels and comb walls, larval cells that pulse with dim light, papery ash drifting, a hum in the walls; swarms pass as silhouettes behind the paper; the queen\'s chamber at the bottom', 'a hole chewed through a paper wall'],
    ['The Spider Cave', 'the gloomy cave of silk that is already built: threads, webs, faded spiders sliding on threads', 'a web curtain she cuts'],
    ['The Ant Tunnels', 'narrow tunnels of packed earth and scrap under the Underleaf, chambers of stored food, roots', 'a burrow hole in the ground'],
    ['The Antlion\'s Pit', 'a funnel of sliding sand into the dark, the jaws at the bottom', 'the sand slope itself'],
  ],
  passages: ['a hole chewed through a paper-nest wall', 'a burrow in the earth', 'a web curtain to cut', 'a crack in a wax comb wall', 'a gap under a fallen metal leaf'],
  traversal: 'sticky wax and honey that slow her, leaves that bend under her and spring, webs to cut, sand that slides, swarms that pass',
  weather: 'pollen motes, wax drips, paper ash drifting, spores in the glasshouse, blowing sand at the spire, swarm silhouettes',
  pics: [
    ['concept', 'concept_hive', 'THE HIVE of the insect kingdom: honeycomb galleries of golden wax and brass hexagon cells, nectar channels, warm amber light', 'docs (approval)'],
    ['concept', 'concept_underleaf', 'THE UNDERLEAF of the insect kingdom: the forest floor seen at insect scale under giant fallen leaves of rusted sheet metal, stems like pillars, moss, pebbles like boulders, green filtered light', 'docs (approval)'],
    ['concept', 'concept_glasshouse', 'THE ORCHID GLASSHOUSE of the insect kingdom: a huge broken glasshouse of iron frames and cracked panes, full of machine orchids in pink and white, humid mist, sun through broken glass', 'docs (approval)'],
    ['concept', 'concept_catacomb', 'THE WASP CATACOMB of the insect kingdom: dark catacombs of grey papery wasp-nest combs, curving tunnels, hexagon cells holding sleeping larvae glowing dim amber, papery ash in the air, silhouettes of a swarm behind thin paper walls, menacing', 'docs (approval)'],
    ['concept', 'concept_queen', 'THE HORNET QUEEN\'S CHAMBER at the bottom of the wasp catacomb: a round cathedral of paper comb, a throne of cells, venom-yellow glow, silhouettes of hornets in the walls', 'docs (approval)'],
    ['concept', 'concept_spire', 'THE SCORPION\'S SPIRE of the insect kingdom: a desert of rusty scrap sand under a red sun, dunes, half-buried machines, a tall spire of dark chitin plates and glowing amber venom crystals', 'docs (approval)'],
    ['concept', 'concept_anttunnels', 'THE ANT TUNNELS under the forest floor: narrow tunnels of packed earth and scrap, roots, chambers of stored seeds, warm dim light', 'docs (approval)'],
    ['far', 'far_hive', 'the far interior of a giant hive of golden wax comb in warm amber light', 'assets/world/F/far_hive.webp'],
    ['far', 'far_underleaf', 'the far distance of an insect-scale forest floor: giant stems, fallen metal leaves, green filtered light', 'assets/world/F/far_underleaf.webp'],
    ['far', 'far_glasshouse', 'the far interior of a broken glasshouse full of machine orchids, misty light', 'assets/world/F/far_glasshouse.webp'],
    ['far', 'far_catacomb', 'the far interior of a wasp catacomb of grey paper comb in darkness, dim amber cells, ash drifting', 'assets/world/F/far_catacomb.webp'],
    ['far', 'far_spire', 'a scrap-sand desert under a red sun, dunes, a distant spire of chitin', 'assets/world/F/far_spire.webp'],
    ['mid', 'mid_hive', 'silhouetted comb columns and brass hive supports', 'assets/world/F/mid_hive.webp'],
    ['mid', 'mid_underleaf', 'giant stems, curling fallen metal leaves and pebble boulders at insect scale', 'assets/world/F/mid_underleaf.webp'],
    ['mid', 'mid_glasshouse', 'iron glasshouse frames, broken panes and tall machine orchids', 'assets/world/F/mid_glasshouse.webp'],
    ['mid', 'mid_catacomb', 'curving grey paper comb walls and hanging nest lobes of a wasp catacomb', 'assets/world/F/mid_catacomb.webp'],
    ['body', 'hive_body', 'golden wax comb with small hexagon cells and brass seams, honey shine', 'assets/world/F/hive_body.webp'],
    ['body', 'leaf_body', 'forest-floor soil with leaf litter of tiny metal leaves, pebbles and roots', 'assets/world/F/leaf_body.webp'],
    ['body', 'catacomb_body', 'grey papery wasp-nest material in curving layered bands, dry and fragile', 'assets/world/F/catacomb_body.webp'],
    ['body', 'sand_body', 'rusty scrap sand with small gears and chitin shards', 'assets/world/F/sand_body.webp'],
    ['fringe', 'hive_fringe', 'drips of wax and honey and small comb lumps along the top of comb', 'assets/world/F/hive_fringe.webp'],
    ['fringe', 'leaf_fringe', 'moss, clover and tiny curled metal leaves at insect scale', 'assets/world/F/leaf_fringe.webp'],
    ['fringe', 'catacomb_fringe', 'torn grey paper edges and small papery cells', 'assets/world/F/catacomb_fringe.webp'],
    ['fringe', 'sand_fringe', 'wind-rippled scrap sand with a few half-buried gears', 'assets/world/F/sand_fringe.webp'],
    ['ledge', 'ledges', 'a curled fallen metal leaf, a slab of wax comb, a mushroom of riveted tin', 'assets/world/F/ledge_*.webp'],
    ['passage', 'pass_paper', 'a ragged HOLE chewed through a grey paper-nest wall, darkness and dim amber beyond', 'assets/world/F/pass_paper.webp'],
    ['passage', 'pass_burrow', 'a round burrow hole in the earth at insect scale, roots around its rim', 'assets/world/F/pass_burrow.webp'],
    ['passage', 'pass_comb', 'a CRACK in a wall of golden wax comb, honey oozing at its edges', 'assets/world/F/pass_comb.webp'],
    ['props', 'props', 'a honey pot of brass, a fallen acorn of steel, a broken glasshouse pane, a dried paper cell cluster, a chitin shard, a seed pod', 'assets/world/F/props.webp'],
    ['fx', 'fx_pollen', 'soft golden pollen motes drifting and glinting', 'assets/world/F/fx_pollen.webp'],
    ['fx', 'fx_ash', 'grey papery ash flakes drifting and turning slowly', 'assets/world/F/fx_ash.webp'],
    ['fx', 'fx_swarm', 'a dark swarm of tiny wasp silhouettes flowing past as one cloud, changing shape', 'assets/world/F/fx_swarm.webp'],
    ['fx', 'fx_cellpulse', 'a hexagon larval cell glowing dim amber, pulsing slowly like a heartbeat', 'assets/world/F/fx_cellpulse.webp'],
    ['fx', 'fx_sand', 'blowing sand streaming sideways in gusts', 'assets/world/F/fx_sand.webp'],
    ['fx', 'fx_spores', 'soft pink spores drifting up from orchids', 'assets/world/F/fx_spores.webp'],
  ] },
{ key: 'nest', zone: 'E', name: 'The Virus Nest', sage: 'MOTHER-V and THE EYE',
  theme: 'Where the signal comes from: violet flesh grown over machinery, nerve-cables, membranes, pulsing light. The end of the journey.',
  journey: 'She pushes through the overgrowth, climbs the signal tower past the lens, faces the last agent in the choir chamber, and reaches Mother\'s heart and the Eye.',
  chapters: [
    ['The Overgrowth', 'violet growth over the city\'s machines, snares rooted in it', 'the snares'],
    ['The Signal Tower', 'a tower of antennas wrapped in flesh-cable', 'THE LENS'],
    ['The Choir Chamber', 'the chamber where the Song was turned', 'PUPIL, the last agent'],
    ['Mother\'s Heart', 'the heart of the nest, Mother bound by the Eye\'s cables', 'MOTHER-V, then THE EYE'],
  ],
  caves: [
    ['The Nerve Tunnels', 'tunnels of bundled flesh-cable that pulse with light', 'a membrane that peels open'],
    ['The Throat', 'a descending gullet of ribs and cables toward the heart', 'a crack of pulsing light'],
  ],
  passages: ['a membrane that peels open', 'a crack of pulsing violet light', 'a ring of cables that unwinds'],
  traversal: 'membranes that open to the pulse, growth that grabs, light that pulses with the signal',
  weather: 'spores, pulsing veins, signal static, drifting violet motes, a heartbeat of light',
  pics: [
    ['concept', 'concept_overgrowth', 'THE OVERGROWTH of the Virus Nest: the city\'s machines swallowed by violet flesh-like growth and glowing veins, tendrils, a sick violet sky', 'docs (approval)'],
    ['concept', 'concept_heart', 'MOTHER\'S HEART at the centre of the Virus Nest: a vast chamber of ribbed machinery and pulsing violet growth, cables converging on a light in the middle', 'docs (approval)'],
    ['far', 'far_nest', 'the far distance of the virus nest: towers wrapped in violet growth, a pulsing sky', 'assets/world/E/far_nest.webp'],
    ['mid', 'mid_nest', 'silhouetted machine ruins wrapped in violet growth and hanging tendrils', 'assets/world/E/mid_nest.webp'],
    ['body', 'ground_body', 'violet flesh-like growth over metal plating, veins, small polyps', 'assets/world/E/ground_body.webp'],
    ['fringe', 'ground_fringe', 'small violet tendrils, polyps and glowing nodules along the top', 'assets/world/E/fringe.webp'],
    ['wall', 'wall_body', 'ribbed machinery under violet growth and veins', 'assets/world/E/wall_body.webp'],
    ['ledge', 'ledges', 'a shelf of violet growth over a machine plate, a fungal bracket of flesh-machine, a ribbed bone-like ledge', 'assets/world/E/ledge_*.webp'],
    ['passage', 'pass_membrane', 'a round MEMBRANE of violet growth stretched over an opening, veined, about to peel open, darkness behind', 'assets/world/E/pass_membrane.webp'],
    ['fx', 'fx_spores', 'violet spores drifting and glowing faintly', 'assets/world/E/fx_spores.webp'],
    ['fx', 'fx_pulse', 'a vein of violet light pulsing with a heartbeat rhythm', 'assets/world/E/fx_pulse.webp'],
  ] },
];

// ---------------------------------------------------------------------------------------------------
function block(n, k, p) {
  const [kind, key, subject] = p;
  const prompt = L[LEADK[kind]] + WORLD + ' ' + subject.charAt(0).toUpperCase() + subject.slice(1) + '.' + T[kind];
  return '\n## ' + String(n).padStart(3, '0') + ' — world.' + k.key + '.' + key + '\n\n' +
    '*' + kind + ' — lands in `' + p[3] + '`*\n\n' +
    '- Model: **GPT Image 2.6** · aspect ratio **' + RATIO[kind] + '** · quality High · 2K · **2 images**\n' +
    '- References, in this order:\n  1. ' + RAW + REF[kind] + '\n\nPrompt:\n\n```text\n' + prompt + '\n```\n';
}
const HEAD = (title, n) => '# CLAWBYTE — ' + title + ' (' + n + ' blocks)\n\n' +
  '**For the browser agent working the Higgsfield website on the owner\'s account.** Model **GPT Image 2.6**, the **Unlimited** pack only (never spend credits; stop and tell the owner if one would), quality High and 2K, the aspect ratio given, **2 images** each. Attach the reference, paste the prompt exactly. If an aspect ratio is not offered, take the nearest one. Report at the end how many finished and which failed, with the reason.\n\n---\n';

for (const k of K) {
  let md = '', n = 0;
  for (const p of k.pics) md += block(++n, k, p);
  fs.writeFileSync(path.join(ROOT, 'docs/logbook/web/world_' + k.key + '.md'), HEAD('the world: ' + k.name, n) + md);
}

// THE TERRAIN TO RUN AGAIN (owner, 2026-12-02: "any terrain blocks that will produce ledges, straight lines that
// needs generating, do it now"): every kingdom's ledges and the two fringes that came back off-theme, exact
const ASCII = t => t.replace(/[\u2014\u2013]/g, '-').replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"');
const REDO = []; for (const k of K) for (const p of k.pics) if (p[0] === 'ledge' || (p[0] === 'fringe' && /^(C|X)\//.test(p[3].replace('assets/world/', '')))) REDO.push([k, p]);
let rd = '# CLAWBYTE - terrain to run again: ' + REDO.length + ' blocks\n\nHiggsfield, GPT Image 2.6, quality High if it is free (else Medium), 2K, **2 images** each. For each block: attach the reference (open the link, save the picture, upload it), paste the WHOLE prompt as one paragraph, and check the box shows its last words before Generate.\n';
for (const [k, p] of REDO) { const pr = ASCII(L[LEADK[p[0]]] + WORLD + ' ' + p[2].charAt(0).toUpperCase() + p[2].slice(1) + '.' + T[p[0]]);
  rd += '\n## world.' + k.key + '.' + p[1] + '\n\n- Lands in `' + p[3] + '`\n- Aspect ratio **' + RATIO[p[0]] + '** - **2 images**\n- References, in this order:\n  1. ' + RAW + REF[p[0]] + '\n- The prompt ends with: *' + pr.split(' ').slice(-6).join(' ') + '*\n\n```text\n' + pr + '\n```\n'; }
fs.writeFileSync(path.join(ROOT, 'docs/logbook/web/terrain_redo.md'), rd);

// THE TERRAIN KIT (owner, 2026-12-02: "if there's any art terrain, you should generate it in multiple angles and
// multiple textures to use it as freely as you need in any angle and space"). The textures already tile on every
// slope and the fringe bends along the curve; what each kingdom lacks is its OTHER FACES and its VARIANTS:
//   ceil   the edge that hangs from a roof or an overhang (drips, roots, icicles) — the top fringe turned over
//          would hang its grass upside down and light it from below, so it is painted as its own piece
//   side   the edge of a wall face where it meets the open air, painted lit from the side it faces
//   _2 _3  the same material arranged differently, so tiles alternate and the repeat is never seen
// Painted light stays from the upper left on every piece; a rotated picture would carry its light with it.
const HANG = { A: 'thin cable roots, beards of moss and a few water beads hanging down', B: 'dripping wet moss, strands of green algae and falling water drops', C: 'hardened drips of black slag, soot and a few glowing ember tips', D: 'icicles of many lengths and feathery frost', X: 'small hanging crystal points, rose-pink and violet', F: 'drips of wax and honey and a few strands of fine silk', E: 'violet tendrils and slick drooping membranes' };
const SIDE = { A: 'moss and creeping cable vines over packed earth', B: 'wet moss, algae and rust streaks over stone', C: 'a crust of slag with glowing ember cracks over basalt', D: 'rime frost and small ice crystals over rock', X: 'small crystal outcrops along the rock face', F: 'a broken edge of wax comb with cells', E: 'violet growth and veins creeping over machinery' };
T.ceil = ' A long horizontal STRIP that edges the UNDERSIDE of a roof or overhang, about 8 times as wide as tall, seen side-on: its upper TWO THIRDS are the dense roof material itself, opaque, which the game sinks into the roof; its lower third breaks up into what hangs from it, named above, hanging DOWNWARD. Lit from the upper left like the rest of the game. It tiles seamlessly left to right. Background ONE flat pure green #00FF00. No straight edges, no text. ' + COLOUR;
T.side = ' A long VERTICAL STRIP that edges the side of a wall face where it meets open air, about 4 times as tall as wide, seen side-on with the open air to the LEFT: its right TWO THIRDS are the dense wall material itself, opaque, which the game sinks into the wall; its left third breaks up into the growth named above. Lit from the upper left. It tiles seamlessly top to bottom. Background ONE flat pure green #00FF00. No straight edges, no text. ' + COLOUR;
RATIO.ceil = '21:9'; RATIO.side = '9:16'; REF.ceil = REF_GROUND; REF.side = REF_GROUND; LEADK.ceil = 'ground'; LEADK.side = 'ground';
const VAR = n => ' This is VARIANT ' + n + ' of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat.';
const KIT = [];
for (const k of K) {
  const zone = k.zone;
  KIT.push([k, ['ceil', 'ceil_fringe', HANG[zone] + ', along the underside of ' + (k.pics.find(p => p[0] === 'wall') || k.pics.find(p => p[0] === 'body'))[2], 'assets/world/' + zone + '/ceil_fringe.webp']]);
  KIT.push([k, ['side', 'wall_fringe', SIDE[zone], 'assets/world/' + zone + '/wall_fringe.webp']]);
  for (const p of k.pics.filter(p => p[0] === 'body' || p[0] === 'wall'))
    for (const n of (p[0] === 'body' ? [2, 3] : [2])) KIT.push([k, [p[0], p[1] + '_' + n, p[2] + '.' + VAR(n), p[3].replace('.webp', '_' + n + '.webp')]]);
}
let kt = '# CLAWBYTE - the terrain kit: ' + KIT.length + ' blocks\n\nEvery kingdom\'s other faces (the edge under a roof, the edge of a wall) and second and third textures of its ground and walls, so its terrain can be used at any angle and in any space. Higgsfield, GPT Image 2.6, quality High if it is free (else Medium), 2K, **2 images** each. For each block: attach the reference (open the link, save the picture, upload it), paste the WHOLE prompt as one paragraph, and check the box shows its last words before Generate. Run them in order: the edges first, then the variants.\n';
KIT.sort((a, b) => (a[1][0] === 'ceil' || a[1][0] === 'side' ? 0 : 1) - (b[1][0] === 'ceil' || b[1][0] === 'side' ? 0 : 1));
for (const [k, p] of KIT) { const pr = ASCII(L[LEADK[p[0]]] + WORLD + ' ' + p[2].charAt(0).toUpperCase() + p[2].slice(1) + (p[2].endsWith('.') ? '' : '.') + T[p[0]]);
  kt += '\n## world.' + k.key + '.' + p[1] + '\n\n- Lands in `' + p[3] + '`\n- Aspect ratio **' + RATIO[p[0]] + '** - **2 images**\n- References, in this order:\n  1. ' + RAW + REF[p[0]] + '\n- The prompt ends with: *' + pr.split(' ').slice(-6).join(' ') + '*\n\n```text\n' + pr + '\n```\n'; }
fs.writeFileSync(path.join(ROOT, 'docs/logbook/web/terrain_kit.md'), kt);

// the opening film: the scorpion goes down with the Song, beside the lion and the dragon
const SCORP = 'Story panel, no combat, no text anywhere. VENOMSPIRE, a giant mechanical scorpion whose body is one continuous curve of dark bronze and black chitin plates — the back rising into a long segmented tail that arches high over its head and ends in a heavy amber venom bulb and stinger, two great crushing pincers held forward, eight jointed legs — resting calm on a dune of rusty scrap sand at the foot of a spire of chitin under a low red sun. The red-violet corrupted light rolls across the dunes and reaches it. Violet veins ignite along every seam of its plates, the amber venom in its bulb turns a sick violet, its eyes flare burning red, its pincers snap open and its tail lifts rigid and trembling over its back into a hostile stance. It does not attack anything. Slow low-angle orbit around the tail. Rust and amber turning red-violet. Ancient, sorrowful, then deadly.';
let intro = HEAD('the opening film: the scorpion sage', 2);
intro += '\n## 001 — intro.scorpion.frame\n\n*the opening frame of the new shot (an image: Unlimited)*\n\n- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality High · 2K · **2 images**\n- References, in this order:\n  1. ' + RAW + 'assets/source/logbook/refs/venomspire_plate_safe.jpg\n  2. ' + RAW + REF_PAINT + '\n\nPrompt:\n\n```text\nIMAGE 1 is THIS character: keep its design exactly — every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game\'s painting style: take nothing of its subject. ' + SCORP.replace('Story panel, no combat, no text anywhere. ', 'A single cinematic still, no text anywhere: the first moment of this shot, before the light reaches it — ').split('The red-violet')[0] + 'Wide side view, the whole scorpion and the spire in frame. ' + COLOUR + '\n```\n';
intro += '\n## 002 — intro.scorpion.video\n\n*the shot itself (VIDEO — this costs credits; do NOT run it on Unlimited images; tell the owner the price first)*\n\n- Model: the same video model as the opening\'s other shots (Seedance), 8 s, 16:9, no audio\n- Start frame: the picture the owner picks from block 001\n\nPrompt:\n\n```text\n' + SCORP + '\n```\n';
fs.writeFileSync(path.join(ROOT, 'docs/logbook/web/intro_sages.md'), intro);

// the concepts, for him to read
let doc = '# THE WORLD — kingdoms, chapters, caves and passages (owner, 2026-11-30)\n\n' +
  '> *"Each kingdom has chapters, caves, tunnels that is appropriate to the general theme ... you might use cracks instead of doors in some places ... Do not spare anything."*\n\n' +
  'Generated by `tools/world-web.cjs` from one table; the pictures for each kingdom are on its page in `docs/logbook/web/world_<kingdom>.md` (concepts first, for approval, then everything the game draws). Every picture is Higgsfield GPT Image 2.6 on the Unlimited pack.\n\n' +
  '**How one place leads to the next.** Not doors: each kingdom has its own way through — a split between roots, a fallen hollow trunk, a vine curtain (the jungle); a broken grate, an outflow pipe, a waterfall you walk through (the water); a crack glowing with heat, a lava tube (the dragon); a crack in blue ice, a snow tunnel (the unicorn); a crack through crystal (the cache); a hole chewed through paper, a burrow, a web you cut (the insects); a membrane that peels open (the nest). The ring gates stay only where a sage or agent opens the way.\n\n' +
  '**What every kingdom gets.** A concept painting per chapter and per cave (for your approval); far and middle backdrop layers per place; its ground — a painted body texture, the growth along its top, solid ledges, cave walls; its passages; its props; its weather and life as animated effects. The water, the splashes and ripples, and every enemy\'s hit and death effects are on their own pages (`waterfx.md`, `juicefx.md`).\n\n';
for (const k of K) {
  doc += '---\n\n## ' + k.name + ' — sage: ' + k.sage + '\n\n' + k.theme + '\n\n**The journey.** ' + k.journey + '\n\n' +
    '| chapter | the place | its fight |\n|---|---|---|\n' + k.chapters.map(c => '| ' + c[0] + ' | ' + c[1] + ' | ' + c[2] + ' |').join('\n') + '\n\n' +
    '**Caves and tunnels.**\n\n' + k.caves.map(c => '- **' + c[0] + '** — ' + c[1] + '. *Entered by:* ' + c[2] + '.').join('\n') + '\n\n' +
    '**Passages:** ' + k.passages.join(' · ') + '.\n\n**Moving through it:** ' + k.traversal + '.\n\n**Weather and life:** ' + k.weather + '.\n\n' +
    '**Pictures:** ' + k.pics.length + ' blocks, `docs/logbook/web/world_' + k.key + '.md`.\n\n';
}
doc += '---\n\n## The opening film\n\nThe sages who went down with the Song are shown one by one (the lion, the dragon). **VENOMSPIRE, the scorpion, joins them** as the Hum\'s sage: a new shot between the dragon and the city of red eyes. Its opening frame is a picture (Unlimited); the shot itself is a video and costs credits — `docs/logbook/web/intro_sages.md`.\n';
fs.writeFileSync(path.join(ROOT, 'docs/WORLD_CONCEPTS.md'), doc);
console.log(K.map(k => k.key + ':' + k.pics.length).join(' '), ' total', K.reduce((a, k) => a + k.pics.length, 0));
