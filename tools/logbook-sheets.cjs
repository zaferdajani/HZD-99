// EVERY BOSS'S MOVES, AS ANIMATION SHEETS (owner, 2026-11-30): "give me a prompt for ... a character
// sheet for every boss we have with all of its moves in multiple frames. Describe the abilities and the
// situations the boss will be in, such as descending, ascending, running, hiding, stunned, dying,
// excited, ready to attack, attacking, different types of attacking, special ability attacking."
//
// One SHEET = one continuous motion in 8 frames (4 across, 2 down), drawn from the boss's own logbook
// picture (IMAGE 1) so every sheet is the same character at the same scale. A boss gets: idle, walk,
// run (or its flight/hover cycle), ascend+descend, awaken/excited/ready, one sheet per attack (wind-up,
// the held warning the player reads, the strike, the recovery), its specials, hide/defend, hurt+stun,
// and its ending. The engine plays its rig between these key frames (skill rig-animation): the sheets
// are the motion's truth and its cutting source, not a flip-book to play as-is.
//
//   node tools/logbook-sheets.cjs   → docs/logbook/web/bosssheets.md (for the browser agent) + .json
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const RAW = 'https://raw.githubusercontent.com/zaferdajani/HZD-99/main/';
const STYLE = 'assets/source/beasts/alpha2/green_plate.jpg';
const R = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/logbook/roster.json'), 'utf8'));
const APPROVED = (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/logbook/approved.json'), 'utf8')); } catch (e) { return {}; } })();

const A = (name, tell, hit, after) => ({ name, tell, hit, after });
// ---- every boss: how it moves (mob), what it does (atk), its specials (sp), how it hides or defends (hide), how it ends (end)
const B = {
  // ---- SAGES ----
  nullfang: { mob: 'quad', atk: [A('paw swipe', 'raises one forepaw high, claws spread, weight back', 'swipes the paw down and across', 'paw slams the ground, head low'),
      A('heavy rake', 'rears its shoulders, both forepaws drawn back', 'rakes both forepaws in a wide crossing arc', 'stumbles one step forward'),
      A('pounce', 'crouches flat, haunches high, tail lashing', 'leaps forward, forelegs reaching, claws spread', 'lands heavily, skids, turns its head back'),
      A('bite', 'lowers its head, jaws opening, lips back', 'lunges and snaps its jaws shut', 'jerks its head back'),
      A('rear-up slam', 'rises onto its hind legs, forepaws high', 'crashes both forepaws down onto the ground', 'stands braced, head shaking'),
      A('null bolts', 'drops its head, jaws open, chest swelling', 'spits a bolt forward, head thrust out', 'shakes its mane, jaws closing')],
    sp: [['the ROAR that freezes her', 'gathers itself, mane flaring, then roars with jaws at full gape, head thrust forward and up, the whole body braced, then the mane settles'],
      ['the AMBUSH from the leaves', 'sinks low into cover until only its back shows, waits, the cover shakes, then it bursts out in a leap, lands and turns']],
    hide: 'crouches low into tall cover, only its eyes and mane showing, creeping sideways, then freezing', end: 'purified' },
  talonhost: { mob: 'fly', atk: [A('feather volley', 'beats up to hang high, wings thrown wide', 'flings its wings forward, a fan of steel feathers leaving them', 'drops a little, wings recovering'),
      A('swoop', 'talons splayed wide, head down, wings half folded', 'dives low across, talons forward, wings swept back', 'pulls up, climbing, wings beating hard'),
      A('talon strike', 'hovers, talons drawn up under its chest', 'stabs both talons down', 'rises off')],
    sp: [['the BROODCALL', 'throws its head back, chest core strobing, screams with wings spread wide, then folds them']],
    hide: 'perches on its cable mount, wings wrapped, swinging slowly, watching', end: 'purified' },
  furnacechoir: { mob: 'quad', fly: true, atk: [A('fireball lob', 'draws its head back, mouth glowing', 'lobs a fireball, head thrust forward and up', 'smoke curls from its jaws'),
      A('tail slam', 'coils its tail high overhead', 'slams the tail down onto the ground', 'drags the tail back'),
      A('nose-dive drop', 'climbs high, wings beating, then folds', 'dives nose-down and slams into the ground', 'pushes itself up from the crater'),
      A('bellows blast', 'chest bellows swelling, throat bulging', 'blasts a breath straight ahead', 'chokes, coughing smoke')],
    sp: [['the FORGE BELL', 'rears up, rings the bells round its furnace core three times with its forelegs, body shaking with each strike'],
      ['the MELTDOWN', 'plates opening, core white-hot, pouring molten metal from its chest while it braces']],
    hide: 'curls round its furnace core, wings folded over its back like a shield', end: 'purified' },
  glaciere: { mob: 'quad', atk: [A('void lance', 'lowers its horn, light drawn into it', 'thrusts the horn forward at full stretch', 'raises its head, horn dimming'),
      A('shard fan', 'the crystals along its spine rise', 'arches its back, crystals flung outward', 'crystals regrow'),
      A('frost dash', 'paws the ground, head low', 'dashes in one long flat bound', 'skids to a stop, turning'),
      A('nova', 'rears, crystals gathering light', 'stamps down, crystals bursting outward all round', 'stands steaming cold')],
    sp: [['ABSOLUTE ZERO', 'stands still, head high, frost spreading over its body until it is half frozen, then shakes it off'],
      ['the INFORMATION PRISON', 'lowers its horn and draws a cage around its target, horn glowing, then lifts']],
    hide: 'turns half transparent, gliding sideways like a ghost, hooves not touching the ground', end: 'purified' },
  prism: { mob: 'quad', atk: [A('dash slash', 'squares up low on the turntable', 'dashes past, claws out', 'turns on the disc to face back'),
      A('pounce', 'gathers high-hipped', 'pounces', 'lands and crouches'),
      A('refracted spread', 'hops back, crystal torso brightening', 'faces forward, torso splitting light into beams', 'torso dims')],
    sp: [['the LIGHT-SPLIT VANISH', 'splits into three overlapping afterimages that fade, reappears whole elsewhere'], ['the ARC OVERLOAD', 'crouches on the disc as arcs crackle over its crystal body, then vanishes into them']],
    hide: 'circles slowly on its turntable, low, tail curling, never taking its eyes off her', end: 'purified' },
  venomspire: { mob: 'scorp', atk: [A('tail strike', 'lifts its body WITH its tail in one continuous curve, the stinger drawn back high, swaying, the emerald flashing', 'whips the tail forward over its head and drives the huge stinger down in front', 'the stinger stuck deep in the ground, tail stretched, straining'),
      A('pincer grab', 'both pincers open wide and drawn back', 'snaps both pincers closed forward', 'holds, shaking what it caught'),
      A('claw sweep', 'one pincer drops low and back', 'sweeps the pincer along the floor', 'pincer drags to a stop'),
      A('rear lash', 'tail swings round behind', 'lashes the tail backwards', 'turns its body back round'),
      A('three-stab fury', 'hisses, stinger burning bright', 'stabs three times in a row, the last stab sinking in', 'heaves the stinger free')],
    sp: [['the BURROW', 'rears, pincers high, hisses, then digs in head first and sinks until only the tail tip shows, then bursts up out of the ground claws first'], ['the SAND-SWEEP', 'drags both pincers through the ground and flings sand both ways']],
    hide: 'buried in sand, only the tail and the top of the back showing, the tail tip twitching', end: 'purified' },
  motherv: { mob: 'core', atk: [A('null wave', 'the halo of orbs freezes and the golden core goes black', 'her plates flare open and a black ring bursts outward', 'plates close slowly, the core relighting'),
      A('tendril lash', 'one cable tendril rears back high, curling', 'the tendril lashes out and wraps', 'drags back in'),
      A('amplifier beam', 'one of the Eye\'s red amplifier lenses on her binding brightens', 'a red beam fires from the amplifier', 'the amplifier dims, smoking'),
      A('song rings', 'her plates open like a flower, the core humming', 'rings of red sound burst outward from the core one after another', 'plates close')],
    sp: [['the HIJACKED SONG', 'every plate open, the core pulsing in rhythm, tendrils swaying in time, red rings pouring from her'], ['TOTAL NULL', 'every light in her dies, the core black, the orbs fallen still'], ['SHEDDING a band', 'cracks run through her outer ring of plates and they break away one by one, the core brighter beneath']],
    hide: 'closes every plate into a sealed sphere, tendrils drawn up, orbs huddled close', end: 'purifiedcore' },
  theeye: { mob: 'core', atk: [A('the gaze', 'the iris blades spiral open, red light gathering deep in the lens', 'a searing beam fires straight from the lens', 'the iris snaps half shut, the lens glowing hot — exposed'),
      A('scan', 'the lens turns slowly, a thin red line sweeping', 'the scan locks and a fan of red light floods the floor', 'the lens turns away'),
      A('crane clamp', 'one crane arm draws back, clamp opening', 'the arm drives down and the clamp snaps shut', 'the arm hauls back up'),
      A('arm sweep', 'two arms swing out wide to one side', 'they sweep across the floor together', 'they fold back to the frame')],
    sp: [['THE STOLEN SONG', 'its relay spine glows, cables pulsing, red sound rings pouring down from it as it tries to restart the corruption'], ['THE CONSTRUCTS', 'its iris opens and a small bell, a drone, a copper moth, a crystal and a lens drop from the dark round it on cables']],
    hide: 'draws up into the dark on its cables, arms folded around the lens like a closing hand', end: 'disconnect' },

  orchidscythe: { mob: 'insect6', fly: true, atk: [A('the SNAP', 'sways like a leaf, then goes perfectly still, scythes folded', 'snaps both scythe forelegs out at full reach in an instant', 'scythes extended, elbows bare, frozen in the miss')],
    sp: [['the FLIGHT', 'opens its petal wings, rises, flies, and lands elsewhere already in the snap pose']],
    hide: 'stands among petals swaying exactly like a flower, scythes folded', end: 'purified' },

  // ---- MINI-BOSSES ----
  gravehorn: { mob: 'quad', atk: [A('charge', 'head down to the floor, a forefoot scraping back', 'charges full speed, head down, horn forward', 'skids to a stop, dust, head up'),
      A('horn toss', 'lowest, weight back on its haunches, horn under', 'tosses its head up and over, horn sweeping high', 'stands with head high, snorting'),
      A('horn missile', 'shakes its head, the horn\'s base glowing hot', 'flings its head forward and the big horn leaves its nose like a missile', 'stands hornless, the empty socket smoking'),
      A('rear kick', 'shifts its weight forward, hind legs gathering', 'kicks backwards with both hind legs', 'hind legs land, body rocking'),
      A('the BUCK', 'front legs planted, back muscles bunching', 'bucks, back arched high, hind legs off the ground', 'lands hard on all four')],
    sp: [['the RAGE', 'rears its head up and bellows, stamping, plates rattling']],
    hide: 'backs against the rock wall, head low, horn forward, guarding', end: 'kneel' },
  chime: { mob: 'hover', atk: [A('ring of notes', 'its glass tubes swing wide apart', 'rings, every tube shivering outward', 'tubes swing back together'),
      A('aimed notes', 'two tubes draw back and point', 'strikes them, three notes flying out', 'tubes settle'),
      A('the TOLL', 'shivers, tubes pressed together, rising', 'drops straight down onto the ground', 'sits on the ground, tubes splayed, open')],
    sp: [['the PEAL', 'spins, every tube ringing in turn faster and faster']],
    hide: 'hangs high and still, tubes silent', end: 'broken' },
  alpha: { mob: 'quad', atk: [A('claw rake', 'rises a little, one forepaw high, claws wide', 'rakes the paw down in a wide arc', 'paw lands, head swinging'),
      A('bite', 'lowers its head, jaws opening', 'snaps forward', 'jerks back'),
      A('corkscrew leap', 'crouches, coils, ears flat', 'leaps in a twisting corkscrew, claws out', 'lands, spins on the spot'),
      A('clinch and shake', 'lunges, jaws wide', 'clamps its jaws and shakes its head hard from side to side', 'lets go, backing off'),
      A('rend', 'circles, hackles up', 'tears with jaws and both forepaws', 'stands panting')],
    sp: [['the HOWL that calls the pack', 'sits back, head thrown straight up, howling'], ['the ROAR that stuns', 'braces, jaws wide, roaring forward'], ['the FURY QUAKE', 'leaps high and lands with all four paws slamming the ground']],
    hide: 'backs away low, head down, circling, never turning away', end: 'yield' },
  carrier: { mob: 'hover', atk: [A('parcel toss', 'swings its parcel back on its straps', 'throws the parcel forward', 'rights itself, rotors steadying'),
      A('route lunge', 'tilts steeply forward, rotors screaming', 'rushes forward along its route', 'pulls up, hovering')],
    sp: [['the PEAL', 'spins in place, rotors flaring']], hide: 'climbs high out of reach, hovering, parcel swinging', end: 'broken' },
  mirejaw: { mob: 'croc', atk: [A('leap bite', 'rises at the surface, coils, only eyes and snout up', 'leaps up out of the water, jaws wide', 'slams down, jaws shut'),
      A('death roll', 'jaws clamped on something', 'rolls over and over along its length', 'rights itself'),
      A('tail slam', 'curls its tail round', 'slams the tail sideways', 'tail drags back')],
    sp: [['the BELLOW', 'raises its body, head up, bellowing, water shaking off it']],
    hide: 'sinks until only its eyes and back ridges show above the water, drifting', end: 'down' },
  kilnmoth: { mob: 'fly', atk: [A('cinder shower', 'beats its copper wings hard', 'shakes a shower of cinders loose', 'wings slow'),
      A('drop', 'folds its wings tight above the target', 'drops straight down', 'lands, wings spread on the ground')],
    sp: [['the PEAL', 'spins in the air, wings flaring']], hide: 'clings flat against the ceiling, wings closed', end: 'broken' },
  lattice: { mob: 'grow', atk: [A('ice columns', 'its arms grow longer, ice cracking', 'drives three ice columns up out of the floor in a march', 'arms snap shorter'),
      A('spike shots', 'arms draw in, points aligning', 'fires ice spikes', 'spins slowly')],
    sp: [['the PEAL', 'spins fast, arms extending and retracting']], hide: 'shrinks into a small dull crystal', end: 'broken' },
  lens: { mob: 'hover', atk: [A('focused beam', 'its rings align, the lens focusing', 'fires a straight beam', 'rings spin down'),
      A('lunge', 'tilts toward its target', 'rushes forward', 'stops, rings wobbling')],
    sp: [['the PEAL', 'all rings spin at once in different directions']], hide: 'turns edge-on, nearly invisible, rings still', end: 'broken' },
  waxward: { mob: 'insect6', fly: true, atk: [A('ram', 'lowers its armoured head plate, wings buzzing', 'rams forward the length of the floor, wings a blur', 'skids, head up'),
      A('backwards sting', 'curls its abdomen under its body', 'stings backwards', 'abdomen uncurls'),
      A('head-butt', 'draws its head back', 'butts forward', 'shakes its head'),
      A('slam', 'rises to hover above, legs drawn up', 'drops and slams down', 'crouches, winded')],
    sp: [['the WAX SEAL', 'turns its back, raises its abdomen, opens its four wax glands and builds a wall of wax, working its legs']],
    hide: 'braces behind its armoured head plate, legs planted', end: 'leave' },
  widowloom: { mob: 'spider', atk: [A('drop and bite', 'turns head-down on the ceiling, fangs warming', 'drops on her dragline and bites', 'hangs, legs spread'),
      A('swing', 'pulls back on her thread', 'swings through at bite height', 'swings back'),
      A('foreleg stab', 'raises her two front legs high', 'stabs both down', 'legs stuck, pulling free'),
      A('floor bite', 'lowers her front body', 'lunges and bites along the floor', 'backs off')],
    sp: [['STRINGING threads', 'runs along a line, legs working, silk trailing from her spinnerets'], ['the WRAP', 'spins round, legs turning, wrapping silk around something held']],
    hide: 'hangs high in the dark on her thread, legs drawn in, slowly turning', end: 'leave' },
  pitmaw: { mob: 'burrow', atk: [A('sand flick', 'shifts in the sand, head tilting', 'flicks sand up with its head', 'settles'),
      A('surge bite', 'the sand at the funnel\'s bottom trembles', 'surges up, head and throat out, jaws wide', 'sinks back')],
    sp: [['DIGGING the funnel', 'throws sand out of the pit with its head, spiralling']], hide: 'buried, only its jaws above the sand', end: 'down' },
  dungthrone: { mob: 'insect6', atk: [A('ball roll', 'braces its hind legs on its scrap ball', 'shoves the ball, walking backwards fast', 'ball rolls off, beetle stumbling'),
      A('rebound', 'ball strikes a wall', 'is thrown off, flipping', 'lands on its back, legs waving')],
    sp: [['growing the ball', 'packs scrap onto the ball with its forelegs, the ball growing']], hide: 'behind its ball, peeking over', end: 'down' },

  // ---- THE DRAGON KINGDOM (the Foundry) — the most ferocious beasts ----
  salamander: { mob: 'quad', atk: [A('ember spit', 'raises its head, throat glowing, jaws parting', 'spits a glob of molten ember forward', 'licks its jaws, seams dimming'),
      A('tail lash', 'curls its long tail round beside it', 'lashes the tail across', 'tail drags back'), A('lunge bite', 'flattens to the ground, legs bunched', 'darts forward and bites', 'skitters back')],
    sp: [['the WALL-RUN', 'scrambles straight up a wall and across a ceiling upside down, tail swinging, then drops']], hide: 'flattens into a crack, only its glowing seams showing', end: 'down' },
  wyrmling: { mob: 'fly', atk: [A('fire breath', 'hovers, rears its head back, throat seams blazing', 'breathes a stream of fire forward and down', 'shakes its head, smoke curling'),
      A('dive claw', 'climbs, then folds its wings', 'dives, both taloned legs thrust forward', 'flares its wings, climbing away'), A('tail barb', 'swings its barbed tail under its body', 'stabs the tail forward', 'tail recoils')],
    sp: [['the SCREECH', 'hovers, wings flared wide, head thrown back, screeching']], hide: 'perches on a ledge with its wings folded over itself like a cloak', end: 'down' },
  orthrus: { mob: 'quad', atk: [A('double bite', 'both heads drop low, jaws opening', 'both heads snap forward one after the other', 'heads jerk back, snarling'),
      A('charge', 'paws the ground, both heads down', 'charges, both heads forward', 'skids, turning'), A('maul', 'rears, forepaws lifting', 'slams down with both forepaws and both heads biting', 'shakes, scattering sparks')],
    sp: [['the TWIN HOWL', 'both heads thrown back howling, one high and one low']], hide: 'backs off low, both heads watching, growling', end: 'down' },
  basilisk: { mob: 'serpent', atk: [A('petrifying gaze', 'rears its head high, crest flaring, the great lens-eye brightening', 'stares, the eye blazing straight ahead', 'eye dims, head swaying'),
      A('strike', 'draws its head back in an S-coil', 'strikes forward, jaws wide', 'recoils into its coil'), A('constrict', 'loops its body round', 'tightens its coils hard', 'uncoils')],
    sp: [['the BURROW', 'sinks into the rubble in a spiral, then erupts out somewhere else']], hide: 'coiled tight in a heap, head tucked under, eye closed', end: 'down' },
  golem: { mob: 'biped', atk: [A('anvil smash', 'raises both anvil fists high over its head', 'smashes both fists down onto the ground', 'fists stuck in the ground, heaving'),
      A('backhand', 'swings one arm far back', 'sweeps it across in a backhand', 'staggers with the swing'), A('molten vent', 'chest grate opening, core blazing', 'vents a blast of heat from its chest', 'grate closing')],
    sp: [['the STOMP', 'lifts one huge foot high and stamps, its whole body shaking']], hide: 'crouches and hunches its iron shoulders over its head', end: 'broken' },
  manticore: { mob: 'quad', fly: true, atk: [A('spike volley', 'rears onto its haunches, scorpion tail arching high over its back, the spiked bulb swelling', 'whips the tail forward and fires a fan of spikes from the bulb', 'tail drooping, bulb empty and open'),
      A('pounce', 'crouches, wings half open, haunches high', 'pounces with a wing beat, claws spread', 'lands heavily, skidding'),
      A('tail sting', 'tail swaying above its head, tracking', 'stabs the tail down in front of it', 'pulls the stinger back'),
      A('wing buffet', 'spreads both wings wide', 'beats them forward in one great gust', 'folds them')],
    sp: [['the ROAR', 'mane of spikes flaring, roaring with jaws wide, wings spread'], ['the AIR DIVE', 'leaps, flies up on its wings, hovers, and dives down claws first']],
    hide: 'wraps its wings round its body, tail curled over, glaring out', end: 'kneel' },

  // ---- THE UNICORN KINGDOM (the Frozen Archives) — cold beasts of snow and ice ----
  rimestag: { mob: 'quad', atk: [A('antler charge', 'lowers its head, ice antlers forward, pawing the snow', 'charges, antlers first', 'skids, tossing its head'),
      A('rear and stamp', 'rears onto its hind legs, forelegs high', 'stamps both forelegs down, ice cracking', 'stands, breath steaming'), A('antler toss', 'dips its antlers low', 'tosses them up and over', 'shakes them')],
    sp: [['the FROST BELL', 'raises its head and bells, frost spreading from its antlers']], hide: 'stands perfectly still among the snow, white on white', end: 'down' },
  yeti: { mob: 'biped', atk: [A('ice boulder throw', 'tears up a block of ice and lifts it over its head', 'hurls it forward', 'follows through, arms swinging'),
      A('double-fist slam', 'raises both fists, roaring', 'slams them down', 'fists in the snow, panting'), A('swipe', 'draws one long arm back', 'swipes it across', 'stumbles')],
    sp: [['the CHEST-BEAT ROAR', 'beats its chest with both fists, roaring, snow shaking off its fur']], hide: 'curls into a ball in the snow like a snowdrift', end: 'down' },
  frostwyrm: { mob: 'serpent', atk: [A('burst from the snow', 'a ridge of ice spines moves under the snow toward its prey', 'bursts up out of the snow, jaws wide', 'arcs over and dives back in'),
      A('frost breath', 'rears its head high, frost gathering in its jaw', 'breathes a stream of frost forward', 'closes its jaw, rime on its lips'), A('tail sweep', 'coils its tail', 'sweeps the tail across', 'recoils')],
    sp: [['the WHITEOUT', 'thrashes in the snow, throwing up a curtain of snow around itself']], hide: 'buried, only its spines showing above the snow', end: 'down' },
  strix: { mob: 'fly', atk: [A('silent swoop', 'hovers silently, head turning, eyes locked', 'swoops low and silent, talons forward', 'climbs away'),
      A('talon grab', 'drops, talons opening', 'grabs with both talons', 'beats its wings, lifting'), A('frost shriek', 'puffs up, beak opening', 'shrieks, a wave of cold from its beak', 'settles its feathers')],
    sp: [['the HEAD TURN', 'perched, turns its head all the way round, eyes glowing']], hide: 'perches on a ledge, feathers fluffed white like snow, eyes half closed', end: 'down' },
  icewolf: { mob: 'quad', atk: [A('lunge bite', 'snarls, ice ruff bristling', 'lunges and bites', 'skids back'), A('frost breath', 'lowers its head, breath frosting', 'breathes a puff of frost', 'shakes its head'), A('pack howl rush', 'howls', 'rushes in low', 'circles off')],
    sp: [['the HOWL', 'sits back and howls at the sky, ice ruff bristling']], hide: 'lies low in the snow, only its eyes showing', end: 'down' },
  griffin: { mob: 'quad', fly: true, atk: [A('ice dive', 'climbs high and hangs, wings spread, then folds them', 'dives steeply, talons and beak first', 'pulls out of the dive, wings flaring'),
      A('feather blades', 'beats its wings back, the ice blades of its feathers glinting', 'flings its wings forward, a fan of ice feathers leaving them', 'wings recovering'),
      A('talon rake', 'rears, taloned forelegs high', 'rakes both talons down', 'lands on all fours'), A('beak strike', 'draws its head back', 'strikes with its hooked beak', 'jerks back')],
    sp: [['the BLIZZARD WINGS', 'hovers, beating its wings in great strokes, snow whirling round it'], ['the SCREECH', 'rears, wings wide, screeching']],
    hide: 'folds its wings over itself and crouches like a statue of ice', end: 'kneel' },

  // ---- THE EYE'S AGENTS (robed) ----
  tallyman: { mob: 'robed', tool: 'surveyor\'s staff', atk: [A('staff lunge', 'coils low and back, staff drawn back, ember-red light in the cloth', 'lunges full length, staff thrust out', 'bows forward, spent'),
      A('ember ring', 'plants the staff, arms spread low, crouching', 'sends a ring of fire along the ground from its feet', 'straightens slowly'),
      A('the COUNT', 'counts beads on its abacus, head tilting', 'lobs three ember beads in an arc', 'beads click back'),
      A('the SIGHTING', 'sights along the staff', 'the floor erupts where it aims, staff rigid', 'lowers the staff'),
      A('the PLUMB', 'raises the staff overhead', 'sweeps it in a wide overhead arc', 'staff swings down')],
    sp: [['the VAULT', 'plants the staff and vaults high over the room, robe flying, slams down'], ['the UNBINDING', 'arms spread, robe lifting, light pouring from its seams']],
    hide: 'stands behind its staff, robe drawn round, edging back', end: 'agent' },
  leash: { mob: 'robed', tool: 'chains', atk: [A('chain lash', 'gathers the chains, swinging them low', 'lashes them forward', 'drags them back'), A('collar throw', 'spins the collar ring on its chain', 'throws it, chain paying out', 'hauls it back'), A('ember ring', 'plants its feet, chains spread', 'sends a ring of fire along the ground', 'stands up')],
    sp: [['the LEASH CALL', 'raises the chains high and shakes them, calling']], hide: 'backs off, chains held before it like a barrier', end: 'agent' },
  undertow: { mob: 'robed', tool: 'staff', atk: [A('staff lunge', 'coils, water dripping from its robe', 'lunges, staff thrust out', 'bows, spent'), A('drowning wave', 'arms spread low, robe soaked', 'sweeps its arms, a wave rolling out', 'stands dripping')],
    sp: [['the UNDERTOW', 'sinks waist-deep into the floor as if into water, then rises behind']], hide: 'half sunk, only hood and shoulders above the floor', end: 'agent' },
  slagfather: { mob: 'robed', tool: 'foundry ladle', atk: [A('ladle swing', 'raises the ladle back over its shoulder', 'swings it down in an arc', 'ladle strikes the ground'), A('slag pour', 'tips the ladle, molten slag glowing', 'pours a stream along the ground', 'rights the ladle')],
    sp: [['the CASTING', 'stirs the ladle, then flings molten slag high in a wide spray']], hide: 'turns its crusted iron apron to the front like a shield', end: 'agent' },
  redactor: { mob: 'robed', tool: 'stylus', atk: [A('stylus thrust', 'draws the stylus back like a dagger', 'thrusts', 'withdraws'), A('redaction bar', 'raises the stylus high, visor glinting', 'slashes a line through the air and a black bar slams down', 'lowers the stylus')],
    sp: [['ERASURE', 'draws its robe of redacted paper around itself and fades']], hide: 'flattens against a wall like a page, still', end: 'agent' },
  lapidary: { mob: 'robed', tool: 'cutter\'s wheel', atk: [A('wheel cut', 'spins the cutter\'s wheel up to speed', 'swings it across', 'wheel slowing'), A('shard spray', 'holds the wheel to its cut-glass shoulder', 'grinds, spraying shards forward', 'stops')],
    sp: [['the FACET', 'its glass shoulders split light into copies of itself']], hide: 'turns its cut-glass shoulders toward her, glittering, still', end: 'agent' },
  pupil: { mob: 'robed', tool: 'staff', atk: [A('gaze', 'the great lens in its hood widens', 'a cone of gaze light pours from the lens', 'lens narrows'), A('staff lunge', 'coils back', 'lunges', 'bows, spent')],
    sp: [['the STARE', 'stands perfectly still, the lens slowly turning to follow']], hide: 'hood drawn down over the lens', end: 'agent' },
  smoker: { mob: 'robed', tool: 'brass censer on a chain', atk: [A('censer lash', 'circles the censer at its side, rattling', 'flings the censer far forward on its full chain', 'hauls it back hand over hand'),
      A('hip swing', 'draws the censer back low', 'swings it round at hip height', 'chain winds back'), A('the PUFF', 'lifts the censer to its hood and breathes in', 'blows a rolling cloud of burning smoke along the floor', 'coughs'),
      A('the HOOK', 'whirls the censer overhead', 'brings it down hard in front', 'drags it back')],
    sp: [['the SMOKE BANK', 'whirls the censer fast round and round, swaying, vanishing into its own smoke']], hide: 'stands deep in its smoke, only the eye-light showing', end: 'agent' },
  pinner: { mob: 'robed', tool: 'long pins', atk: [A('pin fan', 'draws a fan of pins from its coat', 'throws the fan', 'arm follows through'), A('aimed pin', 'sights along one pin', 'throws it straight', 'reaches for another')],
    sp: [['the RELOAD', 'turns its back, the specimen case on its back opening, reaching in over its shoulder']], hide: 'wraps its specimen-lined coat round itself', end: 'agent' },
};

// what every frame must hold, counted (a model adds a leg or drops a wing when this is not said)
const ANAT = { nullfang: 'four legs, one head, one long tail ending in a spiked mace', talonhost: 'two legs with talons, two wings, one head', furnacechoir: 'four legs, two wings, one tail, one head',
  glaciere: 'four legs, one head with ONE spiral horn, one tail', prism: 'four legs, one tail, one head', venomspire: 'eight walking legs under the front body, two pincers, one segmented tail ending in ONE huge stinger',
  motherv: 'one radial body, its shell plates, its tendrils; no face', orchidscythe: 'four walking legs, two folded scythe forelegs, four wings, one triangular head',
  gravehorn: 'four legs, one head with one big front horn and one small horn behind it, one tail', alpha: 'four legs, one tail, one head', mirejaw: 'four short legs, one long tail, one long-jawed head',
  waxward: 'six legs, four wings, one head, one abdomen', widowloom: 'eight legs all from the front body, a small front body joined to one big round abdomen', chime: 'one bracket, its chain, its hanging glass tubes',
  carrier: 'one drone body, two rotors, one parcel', kilnmoth: 'six legs, four wings, one head', lattice: 'one six-armed crystal', lens: 'one lens, its rings', pitmaw: 'six legs, one head with two sickle jaws',
  dungthrone: 'six legs, one head, the ball' };
const ANAT_PLAN = { robed: 'two legs under the robe, two arms, one head', quadruped: 'four legs, one head', biped: 'two legs, two arms, one head', bird: 'two legs, two wings, one head', arachnid: 'eight legs from the front body', insect: 'six legs, one head', serpent: 'no legs, one long body, one head' };

// ---- the eight frames of each kind of sheet ----
const F = (list) => list.map((d, i) => `${i + 1}) ${d}`).join('; ');
const LOCO = {
  quad: { idle: ['standing at rest', 'breathing in, chest rising', 'breathing out', 'turning its head to look one way', 'looking back the other way', 'shifting its weight', 'flicking its tail', 'back to rest'],
    walk: ['near foreleg reaching forward', 'near foreleg planting, far hind leg pushing', 'body passing over the near foreleg', 'far foreleg lifting', 'far foreleg reaching forward', 'far foreleg planting, near hind leg pushing', 'body passing over the far foreleg', 'near foreleg lifting again'],
    run: ['all four legs gathered under the body', 'hind legs pushing off', 'stretching out, forelegs reaching', 'fully extended in the air', 'forelegs landing', 'body compressing over the forelegs', 'hind legs swinging forward past the forelegs', 'gathered again'],
    air: ['crouching to jump', 'pushing off with the hind legs', 'rising, forelegs tucked', 'at the top of the leap', 'beginning to fall, forelegs reaching down', 'falling', 'forelegs touching the ground', 'landing, body absorbing the impact'] },
  fly: { idle: ['hovering, wings at the top of the beat', 'wings sweeping down', 'wings at the bottom', 'wings sweeping up', 'hovering, head turning', 'wings at the top again', 'wings down', 'wings up'],
    walk: ['gliding, wings spread flat', 'wings rising', 'wings beating down', 'wings at the bottom', 'wings rising', 'gliding', 'banking', 'level again'],
    run: ['flying fast, wings at the top', 'wings driving down', 'wings swept back', 'wings rising', 'wings at the top', 'driving down', 'swept back', 'rising'],
    air: ['standing or perched, wings closing', 'crouching, wings opening', 'leaping up, wings beating down', 'climbing steeply', 'at the top of the climb', 'folding its wings to dive', 'diving', 'flaring its wings to land'] },
  hover: { idle: ['floating at rest', 'drifting up', 'at the top of the drift', 'drifting down', 'turning slightly', 'turning back', 'drifting up', 'at rest'],
    walk: ['drifting forward', 'tilting', 'gliding', 'levelling', 'drifting forward', 'tilting', 'gliding', 'levelling'],
    run: ['rushing forward, tilted steeply', 'fast', 'fast', 'banking', 'rushing', 'fast', 'fast', 'banking'],
    air: ['resting on the ground', 'lifting off', 'rising', 'rising higher', 'at the top', 'starting to sink', 'sinking', 'settling on the ground'] },
  robed: { idle: ['standing tall and still', 'breathing in, shoulders rising', 'breathing out', 'head turning to look', 'head turning back', 'tool shifted in its grip', 'robe settling', 'still again'],
    walk: ['near foot stepping forward under the robe', 'weight onto the near foot', 'passing', 'far foot lifting', 'far foot stepping forward', 'weight onto the far foot', 'passing', 'near foot lifting'],
    run: ['leaning forward, near foot far forward', 'pushing off', 'airborne, robe streaming', 'far foot landing', 'far foot far forward', 'pushing off', 'airborne', 'near foot landing'],
    air: ['crouching', 'springing up', 'rising, robe trailing down', 'at the top', 'beginning to fall', 'falling, robe billowing up', 'feet reaching for the ground', 'landing, knees bent'] },
  croc: { idle: ['lying low', 'breathing', 'head lifting slightly', 'head lowering', 'tail swaying', 'tail swaying back', 'jaws opening slightly', 'jaws closing'],
    walk: ['high walk: near foreleg forward', 'near foreleg planting', 'body swaying', 'far foreleg lifting', 'far foreleg forward', 'far foreleg planting', 'body swaying the other way', 'near foreleg lifting'],
    run: ['swimming: tail sweeping left', 'tail centre', 'tail sweeping right', 'tail centre', 'head low in the water', 'tail left', 'tail centre', 'tail right'],
    air: ['coiled at the surface', 'bursting up', 'rising out of the water', 'at the top, jaws open', 'beginning to fall', 'falling', 'hitting the water or ground', 'settling'] },
  scorp: { idle: ['at rest, tail curled over its back', 'breathing', 'tail swaying', 'tail swaying back', 'pincers opening', 'pincers closing', 'legs shifting', 'still'],
    walk: ['legs 1 and 3 on one side and 2 and 4 on the other stepping', 'body moving forward', 'the other set stepping', 'body moving forward', 'a ripple running back to front', 'stepping', 'moving', 'stepping'],
    run: ['scuttling fast, legs a ripple', 'fast', 'fast', 'fast', 'fast', 'fast', 'fast', 'fast'],
    air: ['crouching', 'bunching its legs', 'lunging up', 'at the top', 'falling', 'falling, legs spreading', 'landing', 'settling'] },
  spider: { idle: ['standing on eight legs, knees high', 'breathing', 'front legs tapping', 'abdomen pulsing', 'turning slightly', 'turning back', 'legs adjusting', 'still'],
    walk: ['legs 1 and 3 on the near side with 2 and 4 on the far side stepping', 'body moving forward', 'the other four legs stepping', 'body moving forward', 'stepping', 'moving', 'stepping', 'moving'],
    run: ['running fast, legs blurring', 'fast', 'fast', 'fast', 'fast', 'fast', 'fast', 'fast'],
    air: ['hanging upside down from a ceiling', 'letting go', 'dropping head-down on her thread (thread not drawn)', 'dropping', 'slowing', 'hanging', 'climbing back up', 'climbing'] },
  insect6: { idle: ['standing on six legs', 'antennae moving', 'breathing', 'wings flicking', 'head turning', 'head turning back', 'legs adjusting', 'still'],
    walk: ['a tripod of three legs stepping forward', 'body moving', 'the other tripod stepping', 'body moving', 'stepping', 'moving', 'stepping', 'moving'],
    run: ['running fast, tripods alternating', 'fast', 'fast', 'fast', 'fast', 'fast', 'fast', 'fast'],
    air: ['crouching, wings opening', 'springing up, wings beating', 'rising', 'flying', 'at the top', 'descending', 'legs reaching down', 'landing'] },
  serpent: { idle: ['coiled, head raised', 'swaying left', 'centre', 'swaying right', 'tongue flicking', 'head lowering', 'head rising', 'coiled'],
    walk: ['slithering: body in an S, head forward', 'the S wave moving back along the body', 'wave further back', 'new wave from the head', 'S again', 'wave moving back', 'further back', 'new wave'],
    run: ['racing: deep S curves', 'curves moving back fast', 'fast', 'fast', 'fast', 'fast', 'fast', 'fast'],
    air: ['coiling to spring', 'springing up', 'body stretching up', 'at the top', 'arcing over', 'diving down', 'landing', 'coiling'] },
  biped: { idle: ['standing, heavy', 'breathing in, shoulders rising', 'breathing out', 'head turning', 'head turning back', 'arms shifting', 'weight shifting', 'still'],
    walk: ['near foot stepping forward heavily', 'weight onto it, ground taking it', 'passing', 'far foot lifting', 'far foot stepping forward', 'weight onto it', 'passing', 'near foot lifting'],
    run: ['lumbering run: near foot far forward', 'pushing off', 'both feet nearly off the ground', 'far foot landing', 'far foot forward', 'pushing off', 'airborne', 'near foot landing'],
    air: ['crouching', 'leaping up', 'rising', 'at the top', 'falling', 'falling, arms up', 'landing heavily, knees bent', 'rising from the landing'] },
  core: { idle: ['at rest, plates closed, sensors orbiting', 'core pulsing bright', 'core dim', 'pulsing bright', 'dim', 'sensors turning', 'tendrils swaying', 'still'],
    walk: ['floating', 'drifting', 'floating', 'drifting', 'floating', 'drifting', 'floating', 'drifting'],
    run: ['rising', 'rising', 'turning', 'turning', 'sinking', 'sinking', 'turning', 'turning'],
    air: ['low', 'rising', 'higher', 'highest', 'sinking', 'lower', 'low', 'settling'] },
  grow: { idle: ['the crystal at rest', 'arms flexing', 'turning', 'turning', 'arms flexing', 'still', 'shimmering', 'still'],
    walk: ['growing forward along the floor', 'arms reaching', 'pulling itself', 'growing', 'reaching', 'pulling', 'growing', 'reaching'],
    run: ['spinning along the floor', 'spinning', 'spinning', 'spinning', 'spinning', 'spinning', 'spinning', 'spinning'],
    air: ['low', 'lifting', 'spinning up', 'top', 'falling', 'falling', 'landing', 'settling'] },
  burrow: { idle: ['buried, jaws above the sand', 'jaws opening', 'closing', 'twitching', 'still', 'jaws opening', 'closing', 'still'],
    walk: ['moving under the sand, a ripple', 'ripple', 'ripple', 'ripple', 'ripple', 'ripple', 'ripple', 'ripple'],
    run: ['surfacing', 'half out', 'out', 'crawling', 'crawling', 'turning', 'digging back in', 'buried'],
    air: ['surging up', 'out', 'highest', 'falling back', 'into the sand', 'sinking', 'buried', 'still'] },
};
const ENDS = {
  purified: ['struck the final blow, recoiling', 'staggering, legs giving way', 'collapsing to the ground', 'lying still, the purple light in its seams flickering', 'the purple draining out of it', 'its eye-lights turning clear cyan', 'rising slowly, calm', 'standing at peace, purified, cyan eyes, no purple anywhere'],
  purifiedcore: ['struck, plates shuddering', 'plates sagging', 'core flickering', 'the purple draining', 'the core turning gold', 'plates closing gently', 'tendrils relaxing', 'at peace, gold and still'],
  agent: ['struck the final blow, staggering', 'dropping to one knee, head bowed', 'locked, kneeling, frozen', 'the purple fading from its seams', 'its eye-light turning clear cyan', 'rising', 'standing quietly, tool lowered', 'at peace, purified'],
  kneel: ['struck, staggering', 'forelegs buckling', 'kneeling on its forelegs, head low', 'breathing hard', 'rising slowly', 'turning away', 'walking into the rock', 'half gone into the rock, looking back'],
  yield: ['struck, staggering', 'backing off', 'ears flat, tail down', 'lowering its head', 'bowing low, head to the ground', 'holding the bow', 'raising its head, calm', 'sitting, tamed'],
  broken: ['struck, shuddering', 'cracks running through it', 'pieces breaking off', 'sagging', 'falling', 'hitting the ground', 'breaking apart', 'broken pieces lying still, lights out'],
  down: ['struck, recoiling', 'staggering', 'collapsing', 'rolling onto its side', 'legs twitching', 'still', 'eye-lights fading', 'dark'],
  disconnect: ['struck in the lens, the iris jamming', 'its arms jerking', 'cables snapping one by one', 'the red light in the lens flickering', 'the iris closing for the last time', 'the lens going dark', 'its arms hanging limp', 'hanging dark and still, disconnected'],
  leave: ['struck, recoiling', 'staggering', 'crouching low, beaten', 'getting up, broken', 'turning away', 'limping off', 'leaving', 'gone from the centre of the frame'],
};

const sheets = [];
for (const [id, b] of Object.entries(B)) {
  const c = R.characters.find(x => x.id === id); if (!c) { console.error('no roster', id); continue; }
  const L = LOCO[b.mob];
  const ref = APPROVED[id] || `assets/source/logbook/${id}/approve_plate_0.webp`;
  const add = (k, title, frames) => sheets.push({ id: `${id}.sheet.${k}`, char: id, name: c.name, title, frames, ref, aspect: c.aspect === '21:9' ? '21:9' : '16:9' });
  add('idle', 'IDLE — at rest, breathing, looking about', L.idle);
  add('walk', b.mob === 'fly' ? 'GLIDE — its travelling flight' : 'WALK cycle', L.walk);
  add('run', b.mob === 'croc' ? 'SWIM cycle' : b.mob === 'fly' ? 'FAST FLIGHT' : 'RUN cycle', L.run);
  add('air', 'ASCENDING and DESCENDING', b.fly && L !== LOCO.fly ? ['crouching, wings opening', 'springing up, wings beating down', 'rising', 'flying up', 'at the top', 'starting down', 'descending, legs reaching', 'landing heavily'] : L.air);
  add('awake', 'AWAKENING, EXCITED, READY TO ATTACK', ['dormant, still, lights dim', 'stirring, lights coming on', 'raising its head, noticing her', 'turning to face her', 'excited: rearing up / flaring, threatening', 'excited: a threat display at full height', 'settling into a low ready stance', 'ready to attack, poised']);
  b.atk.forEach((a, i) => add(`atk${i + 1}`, `ATTACK — ${a.name}`, ['in its ready stance', `starting the wind-up: ${a.tell}`, `the wind-up deepening: ${a.tell}`, `the wind-up fully held — the warning the player reads: ${a.tell}`, `launching: ${a.hit}`, `the strike at full extension: ${a.hit}`, `follow-through: ${a.after}`, 'recovering back to its ready stance']));
  (b.sp || []).forEach(([n, d], i) => add(`special${i + 1}`, `SPECIAL ABILITY — ${n}`, ['in its ready stance', 'beginning: ' + d, 'building', 'reaching its height', 'at full power', 'holding it', 'releasing', 'back to its ready stance'].map((s, k) => k > 0 && k < 7 ? `${s} (${n.toLowerCase()})` : s)));
  add('hide', 'HIDING and DEFENDING', ['in its ready stance', 'pulling back', 'taking cover: ' + b.hide, b.hide, 'waiting, still, watching', 'shifting slightly, watching', 'about to come out', 'coming back out to its ready stance']);
  add('hurt', 'HURT and STUNNED', ['hit: recoiling sharply, head snapped back', 'knocked back a step, a plate jarred loose', 'staggering', 'STUNNED: dazed, swaying, lights flickering dim', 'stunned: swaying the other way', 'stunned: drooping', 'shaking it off', 'back in its ready stance, angry']);
  add('end', b.end === 'purified' || b.end === 'purifiedcore' ? 'DYING and PURIFIED' : b.end === 'agent' ? 'DEFEATED and PURIFIED' : 'DEFEATED', ENDS[b.end]);
}

const HOUSE = 'Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished — not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint.';
const RULES = 'Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).';
let md = `# CLAWBYTE — every boss's moves as animation sheets: ${sheets.length} sheets

**For the browser agent working the Higgsfield website on the owner's account.** Same rules as before:
model **GPT Image 2.6**, the **Unlimited** pack only (never spend credits; stop and tell the owner if a
generation would cost credits), quality High and 2K if offered, the aspect ratio given, **1 image** per
block. Attach the references in the order listed (download each link and upload it), paste the prompt
exactly. If Higgsfield refuses a reference for its size, use an enlarged copy, as before. Work down the
list in order; at the end report how many finished and the numbers that failed, with the reason.

---
`;
sheets.forEach((s, i) => {
  const ch = R.characters.find(x => x.id === s.char);
  const look = (ch.look || '').replace(/\s+/g, ' ').slice(0, 520);
  const anat = ch.anat || ANAT[ch.id] || ANAT_PLAN[ch.plan] || 'its own body, exactly as IMAGE 1';
  const prompt = `IMAGE 1 is THIS character: keep its design exactly — every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. ${HOUSE} The character: ${look}. ANATOMY in EVERY frame, never more and never fewer: ${anat}. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion — ${s.title}. Frame by frame: ${F(s.frames)}. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. ${RULES}`;
  s.prompt = prompt;
  md += `\n## ${String(i + 1).padStart(3, '0')} — ${s.id}\n\n- Model: **GPT Image 2.6** · aspect ratio **${s.aspect}** · quality High · 2K · **1 image**\n- References, in this order:\n  1. ${RAW + s.ref}\n  2. ${RAW + STYLE}\n\nPrompt:\n\n\`\`\`text\n${prompt}\n\`\`\`\n`;
});
fs.mkdirSync(path.join(ROOT, 'docs/logbook/web'), { recursive: true });
// three files the agent can work through one at a time: the sages, the mini-bosses, the agents
const head = md.slice(0, md.indexOf('\n## 001'));
const blocks = md.slice(head.length).split(/\n(?=## \d{3} )/).filter(x => x.trim());
const roleOf = (b) => { const id = b.match(/## \d+ — ([a-z]+)\./)[1]; return (R.characters.find(c => c.id === id) || {}).role; };
for (const [f, roles] of [['bosssheets_1_sages', ['boss']], ['bosssheets_2_minibosses', ['mini']], ['bosssheets_3_agents', ['agent']]]) {
  const mine = blocks.filter(b => roles.includes(roleOf(b)) && !/## \d+ — (manticore|griffin|motherv|theeye)\./.test(b));   // the mythic kingdoms' own files carry those two
  fs.writeFileSync(path.join(ROOT, 'docs/logbook/web', f + '.md'), head.replace(/: \d+ sheets/, `: ${mine.length} sheets (${f.split('_').slice(2).join(' ')})`) + '\n' + mine.join('\n'));
}
fs.writeFileSync(path.join(ROOT, 'docs/logbook/web/bosssheets.json'), JSON.stringify(sheets.map(s => ({ id: s.id, char: s.char, title: s.title, sha: require('crypto').createHash('sha1').update(s.prompt).digest('hex').slice(0, 12) }))));
// THE TWO MYTHIC KINGDOMS: each creature's approval plate (2 takes), then its sheets drawn FROM the first take
const KING = { finale: { title: 'the finale: MOTHER-V and THE EYE', ids: ['motherv', 'theeye'] }, dragon: { title: 'the Dragon Kingdom (the Foundry, ending in FURNACE CHOIR)', ids: ['salamander', 'wyrmling', 'orthrus', 'basilisk', 'golem', 'manticore'] },
  ice: { title: 'the Unicorn Kingdom (the Frozen Archives, ending in GLACIERE)', ids: ['rimestag', 'yeti', 'frostwyrm', 'strix', 'icewolf', 'griffin'] } };
for (const [kf, K] of Object.entries(KING)) {
  let km = `# CLAWBYTE — ${K.title}: its beasts\n\n**For the browser agent working the Higgsfield website on the owner's account.** Model **GPT Image 2.6**, the **Unlimited** pack only (never spend credits; stop and tell the owner if one would), quality High and 2K if offered, the aspect ratio given, the number of images given. Paste each prompt exactly.\n\n**References:** a block marked **PLATE** has its references as links (download and upload them). A **SHEET** block's IMAGE 1 is **the first picture you made in that creature's PLATE block** (pick it from your Higgsfield history); its IMAGE 2 is the style link. Work down the list in order. Report at the end how many finished and which failed, with the reason.\n\n---\n`;
  let n = 0;
  for (const id of K.ids) {
    const ch = R.characters.find(x => x.id === id);
    const plate = `IMAGE 1 shows ONLY the game's art style (painted finish, plate materials, lighting): take nothing of its subject, pose or shape. ${HOUSE} ${ch.look}. ${ch.role === 'npc' || /motherv|theeye/.test(id) ? '' : 'It is corrupted by the Eye: purple eye-lights and thin purple light in its seams. '}ANATOMY, exactly: ${ch.anat}. ${/motherv|theeye/.test(id) ? 'Seen from the front, hanging in the air, the whole of it in frame.' : 'Pose: standing at rest, every foot planted, alert. True side view, profile, facing LEFT.'} The whole body in frame with a clear margin. Background transparent (or one flat pure green #00FF00), no ground, no shadow. NO outline, NO rim light, NO glow round the body, no effects, no text.`;
    const sref = /motherv|theeye/.test(id) ? 'assets/source/eye/lens.jpg' : STYLE;
    km += `\n## ${String(++n).padStart(3, '0')} — ${id}.approve.plate — PLATE\n\n- Model: **GPT Image 2.6** · aspect ratio **${ch.aspect || (ch.plan === 'serpent' || /manticore|griffin/.test(id) ? '21:9' : '16:9')}** · quality High · 2K · **2 images**\n- References, in this order:\n  1. ${RAW + sref}\n\nPrompt:\n\n\`\`\`text\n${plate}\n\`\`\`\n`;
    for (const s of sheets.filter(x => x.char === id))
      km += `\n## ${String(++n).padStart(3, '0')} — ${s.id} — SHEET\n\n- Model: **GPT Image 2.6** · aspect ratio **${s.aspect}** · quality High · 2K · **1 image**\n- References, in this order:\n  1. the FIRST picture of block ${id}.approve.plate (from your Higgsfield history)\n  2. ${RAW + (/motherv|theeye/.test(id) ? 'assets/source/eye/lens.jpg' : STYLE)}\n\nPrompt:\n\n\`\`\`text\n${s.prompt}\n\`\`\`\n`;
  }
  fs.writeFileSync(path.join(ROOT, 'docs/logbook/web', `kingdom_${kf}.md`), km);
  console.log(`kingdom_${kf}.md: ${n} blocks`);
}
const per = {}; for (const s of sheets) per[s.char] = (per[s.char] || 0) + 1;
console.log(sheets.length, 'sheets,', Object.keys(per).length, 'bosses,', (md.length / 1024).toFixed(0) + ' KB'); console.log(per);
