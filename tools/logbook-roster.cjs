// The logbook's roster: every character, what it looks like, what it does, what it needs drawn.
// Written from the census of the built game (all 94 rooms' spawn lists, every move in js/) taken
// 2026-11-29. CLAWBYTE only: NOSTOS is a retired legacy game (owner, 2026-11-29).
//   node tools/logbook-roster.cjs   → docs/logbook/roster.json   (then node tools/logbook.cjs)
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const R = (k, d, o) => Object.assign({ k, d }, o || {});
const AIR = { air: true };

// ---- pose sets: KEY poses only; the rig plays between them (skill rig-animation) ----
const beast = (who, extra) => [
  R('rest', `${who} standing at rest, weight settled, breathing, head level`),
  R('walk_a', `${who} walking: near foreleg reaching forward, far hind leg pushing back, body level`),
  R('walk_b', `${who} walking, the opposite step: near foreleg planted under the chest, near hind leg reaching forward`),
  R('run_a', `${who} running flat out, fully EXTENDED: forelegs reaching far forward, hind legs stretched far back, body low and long`, AIR),
  R('run_b', `${who} running flat out, fully GATHERED: all four legs bunched under the body, back arched up`, AIR),
  ...extra,
  R('hurt', `${who} recoiling from a blow to the head: head thrown up and back, body twisting away, one foreleg lifted, a plate knocked loose`),
  R('stun', `${who} dazed: head hanging low and swaying, legs splayed wide to stay up, eye-lights flickering dim`),
  R('down', `${who} collapsed on its side on the ground, legs limp, eye-lights faint`),
];
const flyer = (who, extra) => [
  R('hover_up', `${who} hovering, wings at the TOP of the beat, body level`, AIR),
  R('hover_down', `${who} hovering, wings at the BOTTOM of the beat`, AIR),
  ...extra,
  R('hurt', `${who} knocked back in the air by a blow, body tumbling, one wing crumpled`, AIR),
  R('stun', `${who} dazed, dropping, wings fluttering weakly`, AIR),
  R('down', `${who} fallen on the ground on its back, wings bent, still`),
];
const machine = (who, tell, attack, spent) => [
  R('rest', `${who} at rest, quiet, seams dim`), R('tell', `${who} WINDING UP: ${tell}`),
  R('attack', `${who} FIRING: ${attack}`), R('spent', `${who} spent and open: ${spent}`),
  R('broken', `${who} broken: plates cracked and hanging, slumped, lights out`),
];
const agent = (who, tool, extra) => [
  R('stand', `${who} standing tall and still, ${tool} held upright`),
  R('walk_a', `${who} walking: near foot forward under the robe, robe swinging back`),
  R('walk_b', `${who} walking: the other foot forward, robe swinging the other way`),
  R('coil', `${who} winding up a lunge: body coiled low and back, ${tool} drawn back, ember-red light gathering in the cloth`),
  R('lunge', `${who} lunging full length forward, ${tool} thrust out ahead at arm's length, robe streaming back`),
  R('gather', `${who} gathering power: arms spread low, ${tool} planted, crouched to send a ring along the ground`),
  R('exhale', `${who} spent after the attack: bowed forward, ${tool} drooping, shoulders slack — open to a blow`),
  R('hit_high', `${who} struck high: head snapped back, arms flung up, stepping back`),
  R('hit_low', `${who} struck low: doubled over, one knee buckling`),
  R('lock', `${who} locked by the hero's song: kneeling on one knee, head bowed, frozen`),
  ...extra,
  R('pure', `${who} after the battle, purified: standing quietly, ${tool} lowered, at peace`, { pure: true }),
];
const npc = (who, work, extra) => [
  R('rest', `${who} standing at rest, relaxed`),
  R('talk_a', `${who} talking: head turned to the listener, one hand raised as it explains`),
  R('talk_b', `${who} talking: the other gesture, hand open, head tilted`),
  R('work_a', `${who} at work: ${work}`), R('work_b', `${who} at work, the other half of the motion: ${work}`),
  R('notice', `${who} noticing someone arrive: turning its head and shoulders toward the viewer`),
  ...(extra || []),
];
const fx = (k, d) => R(k, d);

const K = { hero: ['The hero and her allies', 0], A: ['Scrap Meadows', 1], B: ['Data Conduits', 2], C: ['The Foundry', 3], D: ['Frozen Archives', 4], X: ['Crystal Cache', 5], F: ['The Hum', 6], G: ['The Underleaf', 7], E: ['The Virus Nest', 8], all: ['Found in several kingdoms', 9] };
const C = [];
const add = (k, o) => C.push(Object.assign({ kingdom: K[k][0], korder: K[k][1] }, o));
const REF = (p) => p;   // a path in the repo; imported into Higgsfield by tools/logbook-refs.cjs

// ============================== THE HERO AND HER ALLIES ==============================
add('hero', { id: 'hero', name: 'HZD-99', role: 'hero', hero: true, kind: 'robot cat', plan: 'biped', bg: 'magenta', approved: 'assets/source/ref/hzd99_canon.jpg', turn: false,
  look: 'HZD-99, a small robot cat standing on two legs, exactly as her element',
  parts: ['HEAD with ears and visor (eyes dark: the game paints them)', 'TORSO with NO arms and NO legs, sockets closed', 'UPPER ARM', 'FOREARM with mitten paw', 'THIGH', 'SHIN with foot', 'SCARF and CAPE as one piece', 'EAR alone'],
  poses: [
    R('idle', 'standing at rest, paws relaxed at her sides, empty-handed'),
    R('walk_a', 'walking: near foot forward, far arm swinging forward'), R('walk_b', 'walking: the other step'),
    R('run_a', 'running, extended stride, leaning forward', AIR), R('run_b', 'running, gathered stride, both feet under her', AIR),
    R('takeoff', 'crouched and springing up into a jump, arms swinging up'), R('apex', 'at the top of a jump, tucked, looking down', AIR),
    R('fall', 'falling, legs reaching down for the ground, arms up for balance', AIR), R('land', 'landing, knees deeply bent absorbing the fall'),
    R('wall', 'clinging to a wall on her right, paws and feet pressed flat to it', AIR), R('dash', 'dashing forward low and horizontal, body stretched, cape streaming back', AIR),
    R('claw_1', 'claw swipe: right paw raking forward and down across her body, claws out'), R('claw_2', 'second claw swipe: left paw raking up and forward'),
    R('claw_up', 'uppercut with her claws straight overhead'), R('plunge', 'diving straight down, both paws together below her, claws first', AIR),
    R('guard', 'guarding: forearms crossed in front of her face, braced, feet apart'), R('parry', 'parrying: one paw flicked out to knock a blow aside'),
    R('hurt', 'hit and knocked back: head thrown back, arms out, one foot off the ground'), R('death', 'collapsed on her back on the ground, limp'),
    R('heal', 'kneeling, paws on her chest, head bowed, repairing herself'), R('song', 'singing the Song: head raised, paws open at her sides, still'),
    R('call', 'calling her wolf: paw raised to her mouth, leaning forward'), R('purify', 'raising her crystal blade high overhead in both paws, ready to purify'),
  ],
  vfx: [fx('claw_arc', 'three bright cyan claw-rake arcs side by side, curved'), fx('purify_flakes', 'a soft shower of white light flakes swirling upward in a column'), fx('heal', 'a gentle ring of cyan repair light rising'), fx('dash_trail', 'a long cyan speed streak with soft ribbons')] });
add('hero', { id: 'pack_wolf', name: 'Her pack wolf', role: 'pet', kind: 'robot wolf', plan: 'quadruped', corrupt: false, ref: REF('assets/source/beasts/wolf2/green_plate.jpg'),
  look: 'A small ROBOT WOLF of the graphite-and-ivory pack breed, friendly to the hero: lean, alert, ears up, tail level. Clear cyan eye-lights (not corrupted)',
  poses: beast('the friendly wolf', [R('bay', 'the wolf at bay: head low, hackles up, snarling at an enemy in front'), R('lunge', 'the wolf lunging and biting forward, jaws wide, body stretched', AIR), R('sit', 'the wolf sitting beside her, tail curled, head up')]), vfx: [fx('bite', 'a short bright bite flash, two curved fang arcs closing')] });

// ============================== SCRAP MEADOWS (A) ==============================
add('A', { id: 'ratchet', name: 'Ratchet', role: 'npc', kind: 'robot', plan: 'biped', corrupt: false, ref: REF('assets/characters/npc/ratchet_resting.webp'), turn: false,
  look: 'RATCHET the tinker: an old, heavy, rusty humanoid robot smith twice the hero\'s size, broad shoulders, thick hands, a marble-stone necklace',
  poses: npc('Ratchet', 'hammering a glowing piece on his anvil, hammer raised', [R('powered_down', 'Ratchet powered down: slumped forward, battery hatch open, lights out')]) });
add('A', { id: 'servo', name: 'Old Servo', role: 'npc', kind: 'robot', plan: 'construct', corrupt: false, ref: REF('assets/source/logbook/refs/servo_bust.jpg'), turn: false,
  look: 'OLD SERVO: a squat domed old robot on treads, amber rectangular eyes, a bent antenna, its lower half sunk into a big cable-winding drum',
  poses: npc('Old Servo', 'turning the crank of the cable drum', [R('powered_down', 'Old Servo switched off: eyes dark, antenna drooping')]) });
add('A', { id: 'pack_wolf_foe', name: 'Pack wolf', role: 'enemy', kind: 'robot wolf', plan: 'quadruped', ref: REF('assets/source/beasts/wolf2/green_plate.jpg'),
  look: 'A ROBOT WOLF of the graphite-and-ivory pack breed: lean, long-legged, armour plates over the shoulders and back, a crest of plates down the neck',
  poses: beast('the wolf', [R('snarl', 'the wolf snarling: head low, lips back off steel fangs, hackles up'), R('coil', 'the wolf coiled to lunge: weight back on its haunches, head low and forward'), R('lunge', 'the wolf lunging, jaws wide, body stretched forward off the ground', AIR), R('crouch', 'the wolf crouched flat to pounce'), R('leap', 'the wolf in a high pounce, forelegs reaching, nose first', AIR), R('pure', 'the wolf purified, sitting calmly', { pure: true })]),
  vfx: [fx('bite', 'a short bright bite flash, two curved fang arcs closing'), fx('dust', 'a low puff of dust kicked from the ground')] });
add('A', { id: 'gravehorn', name: 'GRAVEHORN', role: 'mini', kind: 'war-machine rhino', plan: 'quadruped', ref: REF('assets/source/gravehorn/design.webp'), aspect: '16:9',
  look: 'GRAVEHORN, First Soldier of the Eye: a huge armoured war-machine RHINO of riveted gunmetal and blackened bronze, a hump twice the hero\'s height, a massive front horn and a smaller one behind it, thick pillar legs with hooves',
  weak: 'the hump, bare when his horn is away', moves: 'charge, horn toss, horn missile, rear kick, buck, falling rocks',
  poses: beast('the rhino', [
    R('charge_tell', 'the rhino about to charge: head down to the floor, a forefoot scraping back'), R('charge', 'the rhino charging full speed, head down, horn forward'),
    R('toss_tell', 'the rhino lowest, weight back on its haunches, horn under, ready to toss'), R('toss', 'the rhino tossing its horn up and over, head flung high'),
    R('missile_tell', 'the rhino shaking its head, the horn\'s base glowing hot'), R('hornless', 'the rhino WITHOUT its big front horn: an empty socket on the nose, the second horn still on'),
    R('kick', 'the rhino kicking backwards with both hind legs, head down'), R('buck', 'the rhino bucking: front legs planted, back arched high, hind legs off the ground', AIR),
    R('rage', 'the rhino in rage: rearing its head up, bellowing'), R('kneel', 'the rhino beaten: kneeling on its forelegs, head low'),
  ]),
  vfx: [fx('horn_trail', 'a hot orange spiralling trail behind a thrown horn'), fx('floor_shock', 'a low wide shockwave of dust and sparks along the ground, both ways'), fx('rocks', 'a few falling rocks with dust trails')] });
add('A', { id: 'chime', name: 'CHIME', role: 'mini', kind: 'machine construct', plan: 'construct', ref: REF('assets/source/eye/chime.jpg'),
  look: 'CHIME, an Eye construct: a riveted iron bracket hanging from a chain, with a row of glass tuning tubes hanging under it like a wind chime',
  poses: flyer('the chime construct', [R('ring_tell', 'the chime\'s tubes swinging wide apart, ringing'), R('toll_tell', 'the chime shivering, tubes pressed together, ready to drop'), R('toll', 'the chime slammed down onto the ground, tubes splayed'), R('rest', 'the chime sitting on the ground, tubes slack, open')]),
  vfx: [fx('note', 'a ring of sound: a pale violet ripple ring with a bright shard at its centre'), fx('burst', 'a burst of glass-like violet shards')] });
add('A', { id: 'alpha', name: 'THE ALPHA', role: 'mini', kind: 'robot wolf', plan: 'quadruped', ref: REF('assets/source/beasts/alpha2/green_plate.jpg'),
  look: 'THE ALPHA, the wolf king: a big robot wolf of the pack breed, deeper chest, a fuller crest of plates down the neck, scarred armour',
  weak: 'its flank after a missed leap', moves: 'howl, roar, corkscrew leap, claw rake, bite, clinch, rend, fury quake',
  poses: beast('the Alpha', [
    R('howl', 'the Alpha howling, head thrown straight up, forelegs braced'), R('roar', 'the Alpha roaring at the viewer\'s left, jaws wide, body leaning forward'),
    R('leap', 'the Alpha in a corkscrew leap, body twisting in the air, claws out', AIR), R('claw', 'the Alpha raking with one forepaw, claws spread wide'),
    R('bite', 'the Alpha biting forward, jaws snapping'), R('clinch', 'the Alpha shaking its head hard as if worrying something held in its jaws'),
    R('yield', 'the Alpha yielding: bowing low, head to the ground, tail down', { pure: true }), R('ride', 'the Alpha galloping with a small robot cat rider on its back — draw the wolf ONLY, a saddle-flat back', AIR),
  ]),
  vfx: [fx('bite', 'two big curved fang arcs snapping closed, bright'), fx('land', 'a heavy landing burst of dust and sparks'), fx('roar', 'a round shockwave ring of sound pressure')] });
add('A', { id: 'nullfang', name: 'NULLFANG', role: 'boss', kind: 'robot lion', plan: 'quadruped', ref: REF('assets/source/guardians/nullfang_walk.jpg'),
  look: 'NULLFANG, the Meadow Sage: a great lion-like robot beast of dark gunmetal plates, a crest of tall purple-black blade spikes running from its neck down its back, red eye-lights, bared steel fangs, powerful clawed legs, a long segmented tail ending in a spiked mace',
  weak: 'his flank after a missed pounce', moves: 'swipe, rake, pounce, rear, swat, bite, null bolts, floor shocks, roar, ambush from the leaves',
  poses: beast('the lion', [
    R('swipe_tell', 'the lion raising one forepaw high, claws out, ready to swipe'), R('swipe', 'the lion swiping its forepaw down across, claws raking'),
    R('crouch', 'the lion crouched flat, haunches up, about to pounce'), R('pounce', 'the lion pouncing, forelegs reaching, claws spread', AIR),
    R('rear', 'the lion rearing up on its hind legs, forepaws high'), R('bite', 'the lion biting forward, jaws wide'),
    R('spit', 'the lion spitting a bolt: head thrust forward, jaws open, chest heaving'), R('roar', 'the lion roaring, mane flared, head forward and up'),
    R('lurk', 'the lion lurking low in cover, only head and shoulders raised, eyes fixed'), R('purified', 'the lion purified, lying down calmly, head up', { pure: true }),
  ]),
  vfx: [fx('null_bolt', 'a crackling violet energy bolt, spherical with a trailing tail'), fx('shock', 'a ground shockwave of violet light running along the floor'), fx('claw', 'three huge violet claw-rake arcs'), fx('burst', 'a violet burst of energy and leaves')] });
add('A', { id: 'tallyman', name: 'TALLYMAN', role: 'agent', kind: 'robed machine', plan: 'robed', ref: REF('assets/characters/agents/tally/stand.webp'),
  look: 'TALLYMAN, an agent of the Eye: a tall robed humanoid machine in a bone-grey robe, an abacus of counting beads across the chest, a long surveyor\'s staff',
  poses: agent('the robed agent', 'the surveyor\'s staff', [R('vault', 'the agent vaulting high over the room on its staff, robe flying', AIR), R('plumb', 'the agent sweeping its staff overhead in a wide arc')]),
  vfx: [fx('bolt', 'a hot ember bolt of red-orange light'), fx('ring', 'a low expanding ring of ember fire along the ground'), fx('pillar', 'a column of red-orange fire erupting from the floor'), fx('slash', 'a wide curved red-orange slash arc')] });
add('A', { id: 'leash', name: 'LEASH', role: 'agent', kind: 'robed machine', plan: 'robed', ref: REF('assets/characters/agents/leash/stand.webp'),
  look: 'LEASH, an agent of the Eye: a tall robed humanoid machine in a dark red robe, heavy chains gathered in one hand, a collar ring hanging at its hip',
  poses: agent('the robed agent', 'the chains', []), vfx: [fx('chain', 'a whip-crack arc of red light following a chain')] });

// ============================== DATA CONDUITS (B) ==============================
add('B', { id: 'mono', name: 'Mono, the Oracle', role: 'npc', kind: 'robot', plan: 'construct', corrupt: false, ref: REF('assets/characters/npc/mono/resting.webp'), turn: false,
  look: 'MONO the Oracle: an old robot whose head is a CRT monitor, standing on a shroud of dead cables in place of legs, a merchant\'s stature',
  poses: npc('Mono', 'reading a spool of tape held up to its screen', [R('powered_down', 'Mono powered down: screen dead and grey, one tiny standby lamp')]) });
add('B', { id: 'rivet', name: 'Rivet', role: 'npc', kind: 'robot', plan: 'biped', corrupt: false, ref: REF('assets/characters/sewer/smith.webp'), turn: false,
  look: 'RIVET the pipe-smith: a squat rusty robot plumber in a diving helmet with a welding visor, a valve wheel on its chest, a big wrench, a gas tank on its back',
  poses: npc('Rivet', 'hammering a pipe joint with the wrench') });
add('B', { id: 'bilge', name: 'Bilge', role: 'npc', kind: 'robot frog', plan: 'amphibian', corrupt: false, ref: REF('assets/characters/swamp/bilge.webp'), turn: false,
  look: 'BILGE the ferryman: an old robot FROG standing upright, a wide-brimmed hat, holding a long ferry pole',
  poses: npc('Bilge', 'pushing the ferry pole down into the water') });
add('B', { id: 'flier', name: 'Iron eagle (flock)', role: 'enemy', kind: 'robot eagle', plan: 'bird', ref: REF('assets/source/logbook/refs/talon_perch.jpg'),
  look: 'A small ROBOT EAGLE of TALONHOST\'s flock: steel feather-plates, hooked beak, strong talons',
  poses: flyer('the small eagle', [R('glide', 'the eagle gliding, wings spread flat', AIR), R('tell', 'the eagle holding in the air, wings thrown wide, talons forward', AIR), R('dive', 'the eagle diving steeply, wings folded back, talons first', AIR), R('perch', 'the eagle perched on a ledge, wings folded')]),
  vfx: [fx('feather', 'a fan of sharp steel feathers flying, each with a short light streak')] });
add('B', { id: 'turret', name: 'Turret', role: 'enemy', kind: 'machine', plan: 'construct', ref: REF('assets/source/roster/style_d/turret_0.jpg'),
  look: 'A bolted cannon TURRET emplacement: a squat armoured base, a rotating head with one barrel, purple coils around the breech',
  poses: machine('the turret', 'barrel locked on the target, coils charging', 'recoiling from a shot, barrel kicked back', 'barrel drooping, vents open steaming'),
  vfx: [fx('lock', 'a thin red targeting beam'), fx('shot', 'a bright violet energy shell with a short trail'), fx('muzzle', 'a muzzle flash burst')] });
add('B', { id: 'breaker', name: 'The Breaker', role: 'enemy', kind: 'machine', plan: 'construct', ref: REF('assets/characters/breaker/rest.webp'),
  look: 'THE BREAKER: a squat electrical breaker drum bolted to a conduit rail, cooling fins on top',
  poses: machine('the breaker drum', 'fins rising, a charge window lighting up', 'releasing a charge, fins fully raised, sparks at the base', 'vented, fins flat, cooling'),
  vfx: [fx('wave', 'a crawling wave of electric charge running along the ground')] });
add('B', { id: 'carrier', name: 'CARRIER', role: 'mini', kind: 'machine construct', plan: 'construct', ref: REF('assets/source/eye/carrier.jpg'),
  look: 'CARRIER, an Eye construct: a courier helicopter drone with twin rotors carrying a strapped parcel underneath',
  poses: flyer('the courier drone', [R('toss_tell', 'the drone swinging its parcel back to throw', AIR), R('toss', 'the drone throwing the parcel forward', AIR), R('lunge', 'the drone tilted steeply forward, rushing', AIR), R('rest', 'the drone landed on the ground, rotors slowing')]),
  vfx: [fx('parcel_burst', 'a burst of violet light and paper scraps')] });
add('B', { id: 'mirejaw', name: 'MIREJAW', role: 'mini', kind: 'robot crocodile', plan: 'croc', ref: REF('assets/source/swamp/2026-11-21/croc_asfired.jpg'), aspect: '21:9',
  look: 'MIREJAW: a long armoured robot CROCODILE, about four times longer than tall, ridged back plates, a long heavy tail, powerful jaws',
  weak: 'the open jaws in its threat gape', moves: 'leap-bite out of the water, death roll, tail slam, bellow',
  poses: [R('rest', 'the crocodile lying low, belly on the ground'), R('walk_a', 'the crocodile walking high on its legs, near foreleg forward'), R('walk_b', 'the crocodile walking, the other step'),
    R('notice', 'the crocodile raising its head, hissing'), R('gape', 'the crocodile gaping its jaws wide open in threat'), R('leap', 'the crocodile leaping up out of the water, jaws wide', AIR),
    R('roll', 'the crocodile in a death roll, turned on its back mid-roll'), R('tail_tell', 'the crocodile curling its tail round, ready to slam'), R('tail', 'the crocodile slamming its tail sideways'),
    R('bellow', 'the crocodile bellowing, head up, body raised'), R('hurt', 'the crocodile recoiling, head thrown aside'), R('stun', 'the crocodile dazed, jaws slack, head down'), R('down', 'the crocodile turned on its side, still')],
  vfx: [fx('splash', 'a big splash of murky water thrown up and outward')] });
add('B', { id: 'undertow', name: 'UNDERTOW', role: 'agent', kind: 'robed machine', plan: 'robed', ref: REF('assets/characters/agents/undertow/stand.webp'),
  look: 'UNDERTOW, an agent of the Eye: a tall robed humanoid machine in a drowned, dripping green robe hung with cable-weed', poses: agent('the robed agent', 'its staff', []), vfx: [fx('wave', 'a rolling wave of dark green water')] });
add('B', { id: 'talonhost', name: 'TALONHOST', role: 'boss', kind: 'robot eagle', plan: 'bird', ref: REF('assets/source/guardians/talonhost_glide.jpg'),
  look: 'TALONHOST, the Iron Eagle: a great ROBOT EAGLE, steel feather-plates, a huge wingspan, a strobing core in its chest, cruel talons',
  poses: flyer('the great eagle', [R('perch', 'the eagle hanging from its cable mount, wings folded'), R('volley', 'the eagle flinging a fan of feathers forward with its wings', AIR), R('swoop_tell', 'the eagle with talons splayed wide, ready to swoop', AIR), R('swoop', 'the eagle swooping low, talons first', AIR), R('call', 'the eagle with head thrown back, core strobing, calling', AIR), R('purified', 'the eagle purified, perched calmly, watching', { pure: true })]),
  vfx: [fx('feathers', 'a fan of steel feather projectiles with light streaks'), fx('wind', 'a gust of wind streaks')] });

// ============================== THE FOUNDRY (C) ==============================
add('C', { id: 'patch', name: 'Patch-7', role: 'npc', kind: 'robot', plan: 'biped', corrupt: false, ref: REF('assets/source/logbook/refs/patch_bust.jpg'), turn: false,
  look: 'PATCH-7: a robot in a copper diving helmet with green goggles, a leather apron, one arm ending in a welding torch', poses: npc('Patch-7', 'welding with the torch arm, sparks at the tip') });
add('C', { id: 'cheetah', name: 'Cave cat', role: 'enemy', kind: 'robot cheetah', plan: 'quadruped', ref: REF('assets/source/beasts/cheetah.jpg'),
  look: 'A ROBOT CHEETAH: lean, long-legged, brushed gold and tan plates with a dark spine, a long balancing tail',
  poses: beast('the cheetah', [R('stalk', 'the cheetah creeping low and slow, head down, frozen mid-step'), R('warn', 'the cheetah crouched to pounce, haunches up'), R('pounce', 'the cheetah pouncing, body stretched, claws out', AIR), R('skid', 'the cheetah skidding to a stop, legs braced, dust kicked up'), R('winded', 'the cheetah winded, panting, head low')]) });
add('C', { id: 'kiln', name: 'The Kiln Vent', role: 'enemy', kind: 'machine', plan: 'construct', ref: REF('assets/characters/kiln/rest.webp'),
  look: 'THE KILN VENT: a squat iron casting pot plumbed into the floor, a heavy lid', poses: machine('the kiln vent', 'lid rattling, glowing orange from within', 'blasting a column of furnace heat straight up, lid thrown open', 'cooling, lid ajar, smoke curling'),
  vfx: [fx('column', 'a tall column of furnace heat and flame going straight up')] });
add('C', { id: 'blob', name: 'Slag crawler', role: 'enemy', kind: 'slag creature', plan: 'construct', ref: REF('assets/source/roster/style_d/blob_0.jpg'),
  look: 'A SLAG CRAWLER: a mound of cooling molten slag with a red-hot core, walking on many stubby stone legs like a crab',
  poses: [R('rest', 'the slag crawler at rest'), R('crawl_a', 'the slag crawler crawling, legs rippling'), R('crawl_b', 'the slag crawler crawling, the other ripple'), R('drip', 'the slag crawler dripping a pool of molten slag'), R('hurt', 'the slag crawler cracked by a blow'), R('down', 'the slag crawler cooled and broken, core dark')],
  vfx: [fx('pool', 'a flat pool of glowing molten slag on the ground')] });
add('C', { id: 'kilnmoth', name: 'KILN-MOTH', role: 'mini', kind: 'machine construct', plan: 'flyer', ref: REF('assets/source/eye/moth.jpg'),
  look: 'KILN-MOTH, an Eye construct: a big moth of hammered sheet copper, wide scalloped wings, a furnace glow in its body',
  poses: flyer('the copper moth', [R('cinder_tell', 'the moth beating its wings hard, shaking cinders loose', AIR), R('drop_tell', 'the moth folding its wings tight above the target', AIR), R('drop', 'the moth dropping straight down', AIR), R('rest', 'the moth resting on the ground, wings flat')]),
  vfx: [fx('cinder', 'glowing cinders falling with short trails')] });
add('C', { id: 'furnacechoir', name: 'FURNACE CHOIR', role: 'boss', kind: 'mecha dragon', plan: 'quadruped', ref: REF('assets/source/guardians/atlas_ingame.jpg'),
  look: 'FURNACE CHOIR: a corrupted mecha DRAGON whose furnace core glows in its chest, bells hung round the core, broad wings, a long tail',
  poses: beast('the dragon', [R('lob_tell', 'the dragon with mouth glowing hot, head drawn back'), R('lob', 'the dragon lobbing a fireball, head thrust forward'), R('tail_tell', 'the dragon with its tail coiled high overhead'), R('tail', 'the dragon slamming its tail down'), R('fly', 'the dragon flying, wings spread wide', AIR), R('drop', 'the dragon diving nose-down to slam the ground', AIR), R('breath', 'the dragon breathing a blast through bellows in its chest'), R('purified', 'the dragon purified, curled at rest', { pure: true })]),
  vfx: [fx('fireball', 'a molten fireball with a trail of embers'), fx('heat_ring', 'an expanding ring of heat shimmer and fire'), fx('pour', 'a white-hot pouring stream of molten metal')] });
add('C', { id: 'slagfather', name: 'SLAGFATHER', role: 'agent', kind: 'robed machine', plan: 'robed', ref: REF('assets/characters/agents/slag/stand.webp'),
  look: 'SLAGFATHER, an agent of the Eye: a tall robed humanoid machine wearing a crusted iron apron, holding a big foundry ladle', poses: agent('the robed agent', 'the ladle', []), vfx: [fx('splash', 'a splash of molten slag')] });

// ---- THE DRAGON KINGDOM (the Foundry, ending in FURNACE CHOIR) — the most ferocious beasts (owner, 2026-11-30) ----
add('C', { id: 'salamander', name: 'Salamander', role: 'enemy', kind: 'robot fire salamander', plan: 'quadruped', anat: 'four short splayed legs, one long tail, one head',
  look: 'A mechanical fire SALAMANDER: a long low lizard body of blackened iron scales with glowing orange-hot seams, a flat wedge head, a long whipping tail, short splayed clawed legs that cling to walls', poses: [] });
add('C', { id: 'wyrmling', name: 'Cinder wyrmling', role: 'enemy', kind: 'robot wyvern', plan: 'bird', anat: 'two legs, two wings, one tail, one head',
  look: 'A young mechanical WYVERN (two legs, two bat-like wings, no forelegs): soot-black plates with ember-red wing membranes of thin plate, a horned head with a furnace throat glowing through its neck seams, a barbed tail', poses: [] });
add('C', { id: 'orthrus', name: 'Orthrus', role: 'enemy', kind: 'robot two-headed hound', plan: 'quadruped', anat: 'TWO heads on two necks, four legs, one tail',
  look: 'ORTHRUS, a ferocious mechanical TWO-HEADED HOUND: one heavy muscular body of scorched iron plates, two snarling heads on two necks side by side, molten-orange eyes, steel fangs, a spiked collar on each neck, a whip tail', poses: [] });
add('C', { id: 'basilisk', name: 'Basilisk', role: 'enemy', kind: 'robot basilisk serpent', plan: 'serpent', anat: 'no legs, one long serpent body, one head with a crest',
  look: 'A mechanical BASILISK: a great serpent of heavy bronze and black scale-plates, a crowned crest on its head, a single huge lens-eye that glows when it gazes, a long coiling body thick as a barrel', poses: [] });
add('C', { id: 'golem', name: 'Forge golem', role: 'enemy', kind: 'robot forge golem', plan: 'biped', anat: 'two legs, two huge arms, one head',
  look: 'A FORGE GOLEM: a hulking two-legged giant of riveted cast-iron blocks and furnace grilles, a molten core glowing through its chest grate, huge anvil fists, a small head sunk between massive shoulders', poses: [] });
add('C', { id: 'manticore', name: 'MANTICORE', role: 'mini', kind: 'robot manticore', plan: 'quadruped', anat: 'four lion legs, two bat wings, one scorpion tail with a spiked bulb, one head',
  look: 'MANTICORE, a mini-boss of the Dragon Kingdom: a huge mechanical beast with a lion\'s body of burnished brass and black iron plates, a snarling lion-like head with a mane of iron spikes and rows of steel teeth, two bat wings of riveted plate, and a raised scorpion tail ending in a bulb bristling with launchable spikes',
  weak: 'its tail base after it fires its spikes', moves: 'spike volley, pounce, tail sting, wing buffet, roar', poses: [] });


// ============================== FROZEN ARCHIVES (D) ==============================
add('D', { id: 'archivist', name: 'The Nine-Lives Sage', role: 'npc', kind: 'robot', plan: 'construct', corrupt: false, ref: REF('assets/source/logbook/refs/sage_bust.jpg'), turn: false,
  look: 'THE NINE-LIVES SAGE, the Archivist: a porcelain orb inside slowly turning rings, on a segmented metal stalk', poses: npc('the Archivist', 'its rings turning as it reads') });
add('D', { id: 'guard', name: 'Shield-walker', role: 'enemy', kind: 'riot mech', plan: 'biped', ref: REF('assets/source/logbook/refs/guard_turn_fit.jpg'),
  look: 'A SHIELD-WALKER: a squat two-legged riot mech behind a tall riveted steel door-shield with hazard stripes and a red sensor slit',
  poses: [R('rest', 'the shield-walker standing behind its shield'), R('walk_a', 'the shield-walker stepping forward heavily'), R('walk_b', 'the other heavy step'), R('coil', 'the shield-walker drawing the shield back to bash'), R('bash', 'the shield-walker bashing forward with the shield'), R('winded', 'the shield-walker winded, shield lowered'), R('hurt', 'the shield-walker knocked back'), R('down', 'the shield-walker slumped behind its fallen shield')],
  vfx: [fx('spark', 'a bright clink spark of a blow turned on steel')] });
add('D', { id: 'rime', name: 'The Rime Coil', role: 'enemy', kind: 'machine', plan: 'construct', ref: REF('assets/characters/rime/rest.webp'),
  look: 'THE RIME COIL: a waisted condenser bobbin bolted to the floor, frosted', poses: machine('the rime coil', 'frost creeping up its coils, humming', 'snapping out a frost ring', 'dark, frost melting off'),
  vfx: [fx('frost_ring', 'a ring of frost crystals growing outward on the ground')] });
add('D', { id: 'lattice', name: 'LATTICE', role: 'mini', kind: 'machine construct', plan: 'construct', ref: REF('assets/source/eye/lattice.jpg'),
  look: 'LATTICE, an Eye construct: a growing frost crystal shaped like a great snowflake lattice', poses: machine('the frost lattice', 'arms growing longer, ice cracking', 'firing ice spikes', 'arms snapped short, dull'),
  vfx: [fx('ice_column', 'a jagged column of ice bursting up from the ground'), fx('spike', 'a flying ice spike with a frost trail')] });
add('D', { id: 'glaciere', name: 'GLACIERE', role: 'boss', kind: 'void unicorn', plan: 'quadruped', ref: REF('assets/source/guardians/glaciere_travel.jpg'),
  look: 'GLACIERE, the Frozen Purifier: a long, elegant corrupted void UNICORN of frosted plates, a long spiral horn, crystal spines along its back, floating hooves',
  poses: beast('the unicorn', [R('lance_tell', 'the unicorn lowering its horn, light drawn into it'), R('lance', 'the unicorn thrusting its horn forward'), R('shard_tell', 'the unicorn with the crystals on its spine rising'), R('dash', 'the unicorn dashing in a long flat bound', AIR), R('nova', 'the unicorn rearing, crystals bursting outward'), R('purified', 'the unicorn purified, standing at peace', { pure: true })]),
  vfx: [fx('lance', 'a long beam of pale void light'), fx('shards', 'a fan of ice shards'), fx('orb', 'a dark void orb with a frost rim'), fx('trail', 'a trail of frost behind a dash')] });
add('D', { id: 'redactor', name: 'REDACTOR', role: 'agent', kind: 'robed machine', plan: 'robed', ref: REF('assets/characters/agents/redact/stand.webp'),
  look: 'REDACTOR, an agent of the Eye: a tall robed humanoid machine in a robe of paper marked with black redaction bars, a visor bar across its face, a stylus', poses: agent('the robed agent', 'the stylus', []), vfx: [fx('bar', 'a black redaction bar slamming down with a violet edge')] });

// ---- THE UNICORN KINGDOM (the Frozen Archives, ending in GLACIERE) — cold beasts of snow and ice (owner, 2026-11-30) ----
add('D', { id: 'rimestag', name: 'Rimestag', role: 'enemy', kind: 'robot ice stag', plan: 'quadruped', anat: 'four long legs, one head with two great antlers',
  look: 'A mechanical ICE STAG: tall and lean, frosted white-silver plates, great branching antlers of clear blue ice crystal, pale cyan-white eye-lights, frost on its legs', poses: [] });
add('D', { id: 'yeti', name: 'Yeti', role: 'enemy', kind: 'robot yeti', plan: 'biped', anat: 'two legs, two long arms, one head',
  look: 'A mechanical YETI: a huge hunched ape-like brute covered in shaggy white fibre-optic fur over grey steel plates, long arms with heavy fists, a blunt snouted face with small cold eyes, icicles hanging from its arms', poses: [] });
add('D', { id: 'frostwyrm', name: 'Frost wyrm', role: 'enemy', kind: 'robot ice serpent', plan: 'serpent', anat: 'no legs, one long serpent body, one horned head',
  look: 'A mechanical FROST WYRM: a long serpent of pale blue-white armour plates with jagged ice spines down its back, a horned dragon-like head, a frosted crystal jaw, it burrows through snow', poses: [] });
add('D', { id: 'strix', name: 'Snow strix', role: 'enemy', kind: 'robot snow owl', plan: 'bird', anat: 'two legs with talons, two wings, one head',
  look: 'A mechanical SNOW STRIX: a large silent white owl of layered frost-white feather plates, huge round pale eyes, a hooked beak, sharp steel talons, its wingtips crusted with ice', poses: [] });
add('D', { id: 'icewolf', name: 'Fenrir pup', role: 'enemy', kind: 'robot ice wolf', plan: 'quadruped', anat: 'four legs, one tail, one head',
  look: 'A mechanical ICE WOLF of the Fenrir line: white-silver plates rimed with frost, a ruff of ice shards round its neck, pale blue eye-lights, breath steaming', poses: [] });
add('D', { id: 'griffin', name: 'HOARFROST', role: 'mini', kind: 'robot ice griffin', plan: 'quadruped', anat: 'eagle head, two eagle forelegs with talons, two lion hind legs, two great wings, one tail',
  look: 'HOARFROST, the ice GRIFFIN, a mini-boss of the Unicorn Kingdom: the head, wings and taloned forelegs of a great eagle and the hind body and legs of a lion, all of frost-white and silver plates, wing feathers ending in blades of clear ice, a hooked beak, pale blue eye-lights',
  weak: 'its wing joints after a dive', moves: 'ice dive, feather blades, talon rake, blizzard wings', poses: [] });


// ============================== CRYSTAL CACHE (X) ==============================
add('X', { id: 'kerf', name: 'Kerf', role: 'npc', kind: 'robot', plan: 'construct', corrupt: false, ref: REF('assets/source/logbook/refs/kerf_bust.jpg'), turn: false,
  look: 'KERF, the last cutter: a low, wide, heavy, deaf lapidary robot, a dark dome body on four short legs, no ears', poses: npc('Kerf', 'drawing a wire-saw through a crystal') });
add('X', { id: 'bat', name: 'Robot bat', role: 'enemy', kind: 'robot bat', plan: 'flyer', ref: REF('assets/source/bat/flap_up.jpg'),
  look: 'A ROBOT BAT: a riveted gunmetal barrel body, one amber optic, leathery metal wings',
  poses: flyer('the bat', [R('hang', 'the bat hanging upside down, wings wrapped'), R('shiver', 'the bat shivering, amber light leaking from its seams'), R('dive', 'the bat diving, wings swept back', AIR)]) });
add('X', { id: 'lapidary', name: 'LAPIDARY', role: 'agent', kind: 'robed machine', plan: 'robed', ref: REF('assets/characters/agents/lapid/stand.webp'),
  look: 'LAPIDARY, an agent of the Eye: a tall robed humanoid machine in a plum robe, cut-glass shoulders, a cutter\'s wheel', poses: agent('the robed agent', 'the cutter\'s wheel', []), vfx: [fx('shards', 'a spray of cut crystal shards')] });
add('X', { id: 'prism', name: 'PRISM PROWLER', role: 'boss', kind: 'robot panther', plan: 'quadruped', ref: REF('assets/source/guardians/prism_stalk.jpg'),
  look: 'PRISM PROWLER: a sleek robot PANTHER with a faceted crystal torso, prowling on a glowing turntable disc',
  poses: beast('the panther', [R('dash_tell', 'the panther squared up low'), R('dash', 'the panther dash-slashing past, claws out', AIR), R('pounce_tell', 'the panther gathered high-hipped'), R('pounce', 'the panther pouncing', AIR), R('vanish', 'the panther splitting into light, half transparent'), R('purified', 'the panther purified, lying calmly', { pure: true })]),
  vfx: [fx('beams', 'refracted beams of rainbow-white light fanning out'), fx('afterimage', 'a glowing afterimage silhouette of a panther'), fx('arc_storm', 'a storm of electric arcs')] });

// ============================== THE HUM (F) ==============================
add('F', { id: 'wick', name: 'Wick', role: 'npc', kind: 'robot', plan: 'biped', corrupt: false, turn: false,
  look: 'WICK, an old wax-chandler robot who kept the hive\'s light. Friendly, soft cyan eye-lights. Short, round and stooped; ivory ceramic and brass, hardened wax drips on his shoulders, a leather apron, a belt of candle moulds and a ladle. On his head a small lamp: a warm flame inside a glass chimney (light inside the glass only)',
  poses: npc('Wick', 'stirring a pot of wax with the ladle', [R('sealed', 'Wick sealed inside a hexagonal cell of hardened wax, only his outline visible')]) });
add('F', { id: 'worker', name: 'Worker bee', role: 'enemy', kind: 'robot honeybee', plan: 'insect',
  look: 'A small mechanical HONEYBEE: graphite and honey-ochre banded abdomen, a fuzzy-looking thorax of fine brass bristles, wings of opaque smoky-amber membrane in bronze frames, six legs',
  poses: flyer('the bee', [R('peel', 'the bee dropping out of formation, head tilted', AIR), R('dart', 'the bee darting straight forward, body stretched', AIR), R('spent', 'the bee wheeling away, wings slow', AIR)]) });
add('F', { id: 'lancer', name: 'Lancer wasp', role: 'enemy', kind: 'robot wasp', plan: 'insect',
  look: 'A slim mechanical WASP: long narrow body with a thin waist, yellow-ochre and black bands, opaque wings, a long straight sting',
  poses: flyer('the wasp', [R('aim', 'the wasp stopped in the air, abdomen curled under to point its sting forward and down', AIR), R('dive', 'the wasp diving sting-first', AIR), R('stuck', 'the wasp stuck sting-first in the ground, wings thrashing')]) });
add('F', { id: 'grub', name: 'Grub', role: 'enemy', kind: 'robot bee larva', plan: 'serpent',
  look: 'A mechanical bee LARVA: pale ivory segmented plates curled in a C, a small mouth plate at the front, lying in a hexagonal wax cell',
  poses: [R('rest', 'the larva curled in its cell'), R('rear', 'the larva rearing up, head back'), R('spit', 'the larva spitting forward'), R('sag', 'the larva sagging over the lip of its cell'), R('hurt', 'the larva flinching'), R('down', 'the larva limp')],
  vfx: [fx('glob', 'a sticky glob of golden wax flying in an arc')] });
add('F', { id: 'nurse', name: 'Nurse bee', role: 'enemy', kind: 'robot bee', plan: 'insect',
  look: 'A rounder, softer mechanical NURSE BEE: honey and ivory plates, opaque wings, carrying a small wax pot in its front legs',
  poses: flyer('the nurse bee', [R('mend', 'the nurse bee pouring a stream from its wax pot downward', AIR), R('lift', 'the nurse bee lifting with its legs, straining', AIR)]), vfx: [fx('mend', 'a thin golden stream of wax light')] });
add('F', { id: 'dangler', name: 'Dangler spider', role: 'enemy', kind: 'robot spider', plan: 'arachnid',
  look: 'A mechanical SPIDER: black and ivory plates, a round abdomen, eight jointed legs, fangs; the body is real-spider anatomy, two body parts, legs from the front part only',
  poses: [R('hang', 'the spider hanging upside down, legs half curled (no thread drawn)', AIR), R('pull', 'the spider pulled up tight, legs drawn in', AIR), R('swing', 'the spider swinging through, legs spread forward', AIR), R('on_back', 'the spider fallen on its back, legs curled up'), R('walk_a', 'the spider walking on the ground, alternating legs'), R('walk_b', 'the spider walking, the other set of legs'), R('hurt', 'the spider flinching'), R('down', 'the spider dead on its back')] });
add('F', { id: 'spiderling', name: 'Spiderling', role: 'enemy', kind: 'robot spider', plan: 'arachnid',
  look: 'A small mechanical SPIDERLING: black and ivory plates, low to the ground on eight legs',
  poses: [R('rest', 'the spiderling low on its legs'), R('scuttle_a', 'the spiderling scuttling, alternate legs'), R('scuttle_b', 'the other set of legs'), R('tell', 'the spiderling crouched, front legs raised'), R('pounce', 'the spiderling pouncing', AIR), R('splayed', 'the spiderling landed splayed flat'), R('down', 'the spiderling on its back')] });
add('F', { id: 'waxward', name: 'WAXWARD', role: 'mini', kind: 'robot guard bee', plan: 'insect',
  look: 'WAXWARD, a large mechanical GUARD BEE that plugs the hive\'s door with its head: a heavy armoured head plate like a shield, mandibles closed, a dark graphite thorax, an abdomen banded honey-ochre and graphite with four wax glands closed on its underside, folded opaque smoky-amber wings in bronze frames, six legs standing',
  weak: 'the wax glands on its abdomen, open while it builds a wall', moves: 'ram, wax wall seal, backwards sting, head-butt, hover and slam',
  poses: [R('rest', 'the guard bee standing on six legs'), R('walk_a', 'the bee walking: a tripod of three legs forward'), R('walk_b', 'the bee walking: the other tripod forward'),
    R('ram_tell', 'the bee lowering its armoured head, wings buzzing'), R('ram', 'the bee ramming forward, head plate first, wings a blur'), R('seal', 'the bee with its back turned, abdomen raised, glands OPEN, building a wall of wax'),
    R('sting_tell', 'the bee curling its abdomen under'), R('sting', 'the bee stinging backwards'), R('butt', 'the bee head-butting'), R('lift', 'the bee rising to hover, wings spread', AIR), R('slam', 'the bee slamming down from the air', AIR),
    R('hurt', 'the bee knocked back'), R('stun', 'the bee dazed, head low'), R('down', 'the bee beaten, crouched low, wings bent')],
  vfx: [fx('wax_wall', 'a rising wall of golden hexagonal wax'), fx('slam', 'a heavy slam of dust and wax chips')] });
add('F', { id: 'widowloom', name: 'WIDOWLOOM', role: 'mini', kind: 'robot black widow', plan: 'arachnid', aspect: '16:9',
  look: 'WIDOWLOOM, a giant mechanical BLACK WIDOW spider: glossy black lacquered plates with ivory joint rings and bronze ball joints, a big glossy ROUND abdomen with a red hourglass on its underside, a smaller head-body in front with eight purple eye-lights and two short fangs, EIGHT long thin legs with high-arched knees all coming from the front body part — true spider anatomy, standing on the ground',
  weak: 'its thread — cut it and she falls on her back', moves: 'drop on the dragline to bite, swing, string webs, lay floor silk, wrap, foreleg stab',
  poses: [R('rest', 'the spider standing on eight legs, knees high'), R('walk_a', 'the spider walking, alternating four legs'), R('walk_b', 'the spider walking, the other four'),
    R('roof', 'the spider walking UPSIDE DOWN along a ceiling (draw no ceiling)', AIR), R('drop', 'the spider dropping head-down, legs gathered, fangs out (no thread drawn)', AIR), R('hang', 'the spider hanging head-down, legs spread wide', AIR),
    R('bite', 'the spider biting forward, fangs out'), R('stab_tell', 'the spider raising its two front legs high'), R('stab', 'the spider stabbing down with both front legs'),
    R('spin', 'the spider spinning silk from its spinnerets, abdomen raised'), R('on_back', 'the spider fallen on its back, hourglass up, legs curled'), R('hurt', 'the spider flinching back'), R('stun', 'the spider dazed, legs splayed'), R('down', 'the spider beaten, legs folded under')],
  vfx: [fx('silk', 'a strand of glistening white silk'), fx('web_sheet', 'a flat sheet of sticky web on the ground'), fx('cocoon', 'a wrapped cocoon of silk')] });
add('F', { id: 'smoker', name: 'SMOKER', role: 'agent', kind: 'robed machine', plan: 'robed', aspect: '3:4',
  look: 'SMOKER, an agent of the Eye who keeps the hive dull with smoke: a tall robed machine, a hood of layered wax-paper sheets in pale amber, a long soot-dark robe over a thin metal frame, one purple eye-light deep in the hood, one hand holding a chain with a brass censer with smoke holes (no smoke drawn)',
  poses: agent('the robed agent', 'the censer on its chain', [R('whirl', 'the agent whirling the censer round overhead on its chain'), R('lash', 'the agent flinging the censer far forward on its full chain'), R('hook', 'the agent bringing the censer down hard in front'), R('bared', 'the agent knocked to one knee, censer out')]),
  vfx: [fx('smoke', 'a rolling bank of thick grey-violet smoke'), fx('puff', 'a burning cloud of smoke rolling along the ground'), fx('embers', 'a scatter of censer embers')] });
add('F', { id: 'venomspire', name: 'VENOMSPIRE', role: 'boss', kind: 'robot scorpion', plan: 'scorpion', ref: REF('assets/source/logbook/refs/venomspire_plate.jpg'), bg: 'magenta', aspect: '16:9',
  look: 'VENOMSPIRE, the Hum\'s sage: a giant mechanical SCORPION. Its body is ONE CONTINUOUS CURVE: the back rises from the head in a smooth arch that flows straight on into the tail, which curls up and forward over the back in a round, elegant arc — never a straight body with a tail stuck on. The tail\'s base is wide and tapers segment by segment to a HUGE bulbous stinger, bigger than its head, with a sparkling EMERALD set into it. Oxidised rust-red plates with ivory edges and bronze joints, two big crushing pincers held forward, eight walking legs under the front body, all planted',
  weak: 'the tail base and back while the stinger is stuck in stone', moves: 'tail strike, pincer grab, claw sweep, rear lash, burrow and emerge, sand sweep, three-stab fury',
  poses: [R('rest', 'the scorpion at rest, tail curled over its back'), R('walk_a', 'the scorpion walking: alternating legs, a ripple from back to front'), R('walk_b', 'the scorpion walking, the other set'),
    R('tail_tell', 'the scorpion lifting its body WITH its tail in one curve, the stinger drawn back high, the emerald flashing'), R('strike', 'the scorpion striking: the tail whipping forward over its head, stinger driving down in front'),
    R('stuck', 'the scorpion with its stinger stuck deep in the ground in front of it, tail stretched, straining'), R('grab_tell', 'the scorpion with both pincers wide open, drawn back'), R('grab', 'the scorpion closing both pincers forward'),
    R('sweep', 'the scorpion sweeping one pincer low along the floor'), R('lash', 'the scorpion lashing its tail behind it'), R('hiss', 'the scorpion rearing, pincers high, hissing'),
    R('burrow', 'the scorpion half sunk into sand, only the tail and back showing'), R('emerge', 'the scorpion bursting up out of the ground claws first'), R('hurt', 'the scorpion recoiling'), R('stun', 'the scorpion dazed, tail drooping'),
    R('purified', 'the scorpion purified, plates turned bronze-gold, tail lowered, at rest', { pure: true })],
  vfx: [fx('emerald', 'a sparkling green emerald flash with four-point glints'), fx('sand_wave', 'a low wave of thrown sand rolling along the ground'), fx('crack', 'the ground bulging and cracking, dust spurting'), fx('venom', 'a spray of bright green venom drops')] });

// ---- THE SPIDER CAVE (owner, 2026-11-29: "Shelob's spider cave ... facing all types of spiders until I reach Black Widow") ----
add('F', { id: 'jumper', name: 'Jumping spider', role: 'enemy', kind: 'robot jumping spider', plan: 'arachnid',
  look: 'A mechanical JUMPING SPIDER: compact and stocky, a big squarish head-body with two huge forward-facing round eye-lenses and smaller eyes beside them, short strong legs, the front pair thicker, a fuzzy-looking coat of fine dark bristle-plates with pale bands, a rounded abdomen; true spider anatomy, eight legs from the front body part',
  poses: [R('rest', 'the jumping spider at rest, front legs raised a little, watching'), R('walk_a', 'the spider stepping, alternate legs'), R('walk_b', 'the other legs'), R('crouch', 'the spider crouched low, body pulled back, about to leap'), R('leap', 'the spider leaping forward, legs stretched out ahead', AIR), R('land', 'the spider landing, legs splayed'), R('hurt', 'the spider flinching'), R('down', 'the spider on its back, legs curled')] });
add('F', { id: 'trapdoor', name: 'Trapdoor spider', role: 'enemy', kind: 'robot trapdoor spider', plan: 'arachnid',
  look: 'A mechanical TRAPDOOR SPIDER: heavy, glossy dark brown-black plates, thick legs, big downward fangs, a stout abdomen; true spider anatomy, eight legs from the front body part',
  poses: [R('lid', 'only a round hinged lid of earth and silk in the ground, slightly raised, two leg tips showing at the gap'), R('burst', 'the spider bursting up out of its burrow, the lid flung open, fangs forward'), R('bite', 'the spider lunging and biting, fangs driving down'), R('retreat', 'the spider pulling back down into its burrow'), R('hurt', 'the spider recoiling'), R('down', 'the spider dead on its back')] });
add('F', { id: 'weaver', name: 'Orb-weaver', role: 'enemy', kind: 'robot orb-weaver spider', plan: 'arachnid',
  look: 'A mechanical ORB-WEAVER spider: a large bulbous abdomen patterned in pale ochre and dark bands, long thin banded legs, a small head-body; true spider anatomy, eight legs from the front body part',
  poses: [R('sit', 'the orb-weaver hanging head-down at the centre of its web, legs spread on the radials (draw NO web)', AIR), R('flick', 'the orb-weaver flicking silk from its spinnerets with its hind legs', AIR), R('string', 'the orb-weaver running along a line, legs reaching', AIR), R('fall', 'the orb-weaver dropping, legs flailing', AIR), R('on_back', 'the orb-weaver fallen on its back'), R('hurt', 'the spider flinching', AIR), R('down', 'the spider curled up dead')] });
add('F', { id: 'huntsman', name: 'Huntsman', role: 'enemy', kind: 'robot huntsman spider', plan: 'arachnid',
  look: 'A mechanical HUNTSMAN spider: flat and very wide, long crab-like legs spread sideways, mottled grey-brown plates, fast and low; true spider anatomy, eight legs from the front body part',
  poses: [R('rest', 'the huntsman flat and still, legs spread wide'), R('run_a', 'the huntsman running fast, legs blurring forward'), R('run_b', 'the other legs'), R('wall', 'the huntsman clinging flat to a wall on its right, legs spread'), R('pounce', 'the huntsman lunging forward low', AIR), R('hurt', 'the huntsman flinching'), R('down', 'the huntsman dead on its back')] });

// ============================== THE UNDERLEAF (G) — designed, not yet in the game ==============================
add('G', { id: 'mulch', name: 'Mulch', role: 'npc', kind: 'robot woodlouse', plan: 'insect', corrupt: false, turn: false,
  look: 'MULCH: a friendly robot WOODLOUSE, a dome of overlapping grey plates, many small legs, two antennae, soft cyan eye-lights', poses: npc('Mulch', 'sniffing the ground with its antennae', [R('curled', 'Mulch curled up into a ball, powered down')]) });
add('G', { id: 'hornback', name: 'Hornback', role: 'enemy', kind: 'robot stag beetle', plan: 'insect',
  look: 'HORNBACK: a mechanical STAG BEETLE, a heavy armoured front, huge branched mandibles, a glossy dark brown-bronze shell',
  poses: beast('the beetle', [R('grapple', 'the beetle seizing forward with its mandibles'), R('throw', 'the beetle throwing its head up, mandibles open'), R('on_back', 'the beetle tipped on its back, legs waving')]) });
add('G', { id: 'skipper', name: 'Skipper', role: 'enemy', kind: 'robot cricket', plan: 'insect',
  look: 'SKIPPER: a mechanical CRICKET, long folded jumping hind legs, long antennae, green-bronze plates',
  poses: beast('the cricket', [R('chirp', 'the cricket chirping, wings raised and rubbing'), R('leap', 'the cricket in a long leap, hind legs kicked out', AIR)]) });
add('G', { id: 'pill', name: 'Pill', role: 'enemy', kind: 'robot pill bug', plan: 'insect',
  look: 'PILL: a mechanical PILL BUG, a dome of overlapping slate plates, many short legs',
  poses: [R('rest', 'the pill bug walking'), R('ball', 'the pill bug rolled tight into an armoured ball'), R('peek', 'the pill bug half uncurled, peeking'), R('hurt', 'the pill bug flinching'), R('down', 'the pill bug on its back')] });
add('G', { id: 'twigling', name: 'Twigling', role: 'enemy', kind: 'robot stick insect', plan: 'insect',
  look: 'TWIGLING: a mechanical STICK INSECT, a long thin twig-like body of bark-brown plates, long thin legs',
  poses: [R('twig', 'the stick insect frozen still, looking like a twig'), R('sway', 'the stick insect swaying'), R('strike', 'the stick insect striking with its front legs'), R('walk_a', 'walking'), R('walk_b', 'walking, the other step'), R('down', 'collapsed')] });
add('G', { id: 'pitmaw', name: 'PITMAW', role: 'mini', kind: 'robot antlion', plan: 'insect',
  look: 'PITMAW: a giant mechanical ANTLION larva, a fat bristled body, a huge head with long curved sickle jaws',
  poses: [R('lurk', 'the antlion buried, only its jaws showing above sand'), R('flick', 'the antlion flicking sand with its head'), R('surge', 'the antlion surging up, head and throat out, jaws wide'), R('hurt', 'the antlion recoiling'), R('down', 'the antlion beaten')],
  vfx: [fx('sand', 'a spray of flicked sand')] });
add('G', { id: 'dungthrone', name: 'DUNGTHRONE', role: 'mini', kind: 'robot dung beetle', plan: 'insect',
  look: 'DUNGTHRONE: a mechanical DUNG BEETLE with a broad shovel head, pushing a huge ball of compacted scrap twice the hero\'s size',
  poses: [R('push', 'the beetle pushing its scrap ball walking backwards, hind legs on the ball'), R('on_back', 'the beetle thrown on its back'), R('walk_a', 'walking'), R('walk_b', 'walking, the other step'), R('hurt', 'the beetle flinching'), R('down', 'the beetle beaten')] });
add('G', { id: 'pinner', name: 'PINNER', role: 'agent', kind: 'robed machine', plan: 'robed',
  look: 'PINNER, an agent of the Eye: a tall coated humanoid machine, its long coat lined inside with pinned insect specimens, a specimen case on its back, long pins in its fingers',
  poses: agent('the coated agent', 'a fan of long pins', [R('throw', 'the agent throwing a fan of pins'), R('reload', 'the agent with the case on its back open, reaching into it')]), vfx: [fx('pins', 'a fan of long silver pins in flight')] });
add('G', { id: 'orchidscythe', name: 'ORCHIDSCYTHE', role: 'boss', kind: 'robot orchid mantis', plan: 'insect',
  look: 'ORCHIDSCYTHE, the Underleaf\'s sage: a mechanical ORCHID MANTIS, petal-shaped pink-white plates on its legs, raptorial forelegs folded like scythes, a triangular head',
  poses: beast('the mantis', [R('sway', 'the mantis swaying like a leaf'), R('snap', 'the mantis snapping its scythe forelegs forward at full reach'), R('missed', 'the mantis after a missed snap, elbows bare'), R('fly', 'the mantis in flight, wings open', AIR), R('purified', 'the mantis purified, still', { pure: true })]) });

// ============================== THE VIRUS NEST (E) ==============================
add('E', { id: 'lumen', name: 'Lumen', role: 'npc', kind: 'robot', plan: 'biped', corrupt: false, ref: REF('assets/source/logbook/refs/lumen_bust.jpg'), turn: false,
  look: 'LUMEN, the lost nymph: a slender light-spirit robot wrapped in leaves, a petal skirt', poses: npc('Lumen', 'cupping a small light in her hands') });
add('E', { id: 'snare', name: 'The Nest Snare', role: 'enemy', kind: 'machine-flesh polyp', plan: 'construct', ref: REF('assets/characters/snare/rest.webp'),
  look: 'THE NEST SNARE: a thorned polyp of machine and flesh rooted to the ground, tendrils', poses: machine('the snare', 'a tendril reaching forward', 'latching a tendril and reeling it in', 'limp tendrils'),
  vfx: [fx('tendril', 'a lashing violet tendril')] });
add('E', { id: 'lens', name: 'THE LENS', role: 'mini', kind: 'machine construct', plan: 'construct', ref: REF('assets/source/eye/lens.jpg'),
  look: 'THE LENS, an Eye construct: a gyroscopic optical lens in rings', poses: machine('the lens', 'focusing, rings aligning', 'firing a beam', 'rings spinning down'),
  vfx: [fx('beam', 'a straight beam of violet light')] });
add('E', { id: 'pupil', name: 'PUPIL', role: 'agent', kind: 'robed machine', plan: 'robed', ref: REF('assets/characters/agents/pupil/stand.webp'),
  look: 'PUPIL, the last agent of the Eye: a tall robed humanoid machine with one great lens where the hood opens', poses: agent('the robed agent', 'its staff', []), vfx: [fx('gaze', 'a cone of violet gaze light')] });
add('E', { id: 'motherv', name: 'MOTHER-V', role: 'boss', kind: 'radial machine being', plan: 'construct', aspect: '1:1',
  anat: 'ONE radial body with NO face, NO head, NO legs and NO animal shape: one golden core, rings of shell plates around it, cable tendrils hanging below, a halo of small floating sensor orbs',
  look: 'MOTHER-V, the Mother of the machine world, the singer whose Song ran every kingdom — "a transmission that grew mass": a colossal radial machine-being, not an animal and not a person. At her centre ONE great golden core like a sun held in a cage, glowing warm gold. Around it, rings of curved violet-grey shell plates closed like the petals of a huge metal lotus bud, each plate etched with fine circuit lines. From her underside, long cable tendrils hang and trail like roots or hair. Around her a slow halo of small floating sensor orbs. NO face, NO eyes in a head, NO mouth, NO limbs. CORRUPTED by the Eye: black-red veins crawl through the gold of her core, and three black iron clamp-collars (the Eye\'s bindings) are bolted round her shell, each with a red amplifier lens',
  poses: [R('rest', 'plates closed like a bud, core glowing through the seams'), R('pulse', 'the plates opened like a flower, the core blazing'), R('charge', 'the core gone black, the halo of orbs frozen still'), R('grab', 'one tendril rearing back to lash'), R('shed', 'outer shell plates cracking and breaking away'), R('stun', 'the core dim, plates sagging'), R('pure', 'purified: the bindings fallen away, the core clear gold, plates open and calm, tendrils relaxed', { pure: true })],
  vfx: [fx('null_wave', 'an expanding ring of black void light with a red edge'), fx('song_rings', 'concentric rings of golden sound light'), fx('beam', 'a wide beam of gold-white light')] });

// ---- THE EYE — the intelligence that stole Mother's Song (canon: story-draft2 foundation; never yet seen) ----
add('E', { id: 'theeye', name: 'THE EYE', role: 'boss', kind: 'machine intelligence', plan: 'construct', aspect: '3:4',
  anat: 'ONE great lens-eye with an iris of shutter blades, set in ONE ring frame, a spine of stacked relays below it, FOUR long jointed crane arms, cables trailing up out of frame; NO animal shape, NO face other than the one lens',
  look: 'THE EYE, the machine intelligence that once routed Mother\'s Song between the kingdoms and stole it when the world stopped needing it — the final enemy. Not an animal: a cold, perfect machine, the opposite of the world\'s rust. ONE enormous lens-eye, its iris made of overlapping black shutter blades that open and close like a camera aperture, a deep violet-red light far inside it. The lens sits in a polished ring frame of white porcelain-ceramic and black obsidian glass. Below it hangs a long spine of stacked relay drums and conduits, and from the frame reach FOUR long jointed crane arms built from the Foundry\'s machinery, each ending in a three-fingered clamp. Thick cables rise from its back up into the dark like puppet strings to every kingdom. Clean, symmetrical, immaculate, with thin red-violet light running in its seams',
  poses: [R('rest', 'hanging still, iris half closed'), R('gaze', 'the iris opening wide, red light blazing'), R('reach', 'two crane arms reaching forward'), R('stun', 'iris jammed half open, arms limp'), R('dark', 'disconnected: the lens dark, iris shut, arms hanging, cables cut')],
  vfx: [fx('scan', 'a sweeping fan of thin red scanning light'), fx('gaze_beam', 'a narrow searing violet-red beam'), fx('stolen_song', 'rings of red sound light, corrupted')] });

// ============================== IN SEVERAL KINGDOMS ==============================
// (the leaping wolf and cat are the wolf's and the cheetah's own crouch and leap poses above)

// ---- the spider cave's world art (not characters: backdrops, silk, the spiders that live far behind) ----
const BG = 'Background painting for a 2D side-scrolling game, painted, atmospheric, 3D-shaded, NOT cartoonish, in the style of IMAGE 1. No characters in front.';
const SILK = 'The silk is REAL spider silk: fine translucent fibres with a thin bright core, catching a faint cold light along their length, dew beads glinting, sagging naturally under their own weight; not cartoon lines, not neon, no glow halo. Drawn ALONE on ONE flat pure BLACK background #000000, edge to edge, nothing else. No text.';
const FAR = 'Seen far away and dim, in deep shadow, desaturated dark grey-brown, almost a silhouette, no eye-lights glowing, no light round it.';
const envs = [
  R('cave_far', `${BG} The deepest plane of a vast gloomy spider cave inside the mountain a machine hive hangs from: black cavern depths, pillars of rock draped from roof to floor in sheets of old grey spider silk, funnel webs in the cracks, the faint shapes of huge webs strung between pillars far away, a cold dim blue-grey light from somewhere high, dust in the air. Dread, like Shelob's lair. The bottom third fades into black (the game draws the ground over it).`, { aspect: '21:9', bg: 'art' }),
  R('cave_mid', `${BG} The middle plane of the same gloomy spider cave: closer rock walls and hanging stalactites thick with tangled silk, torn webs hanging in rags, old cocooned shapes bound in silk hanging from threads, cold dim light. The TOP third and the BOTTOM third fade into black; the middle third holds the detail.`, { aspect: '21:9', bg: 'art' }),
  R('web_orb', `ONE large ORB WEB of a real spider, seen straight on: radial threads from a hub, a sticky spiral wound round them, slightly torn on one side and sagging, a few anchor lines running out to the edges. ${SILK}`, { aspect: '1:1' }),
  R('web_sheet', `A SHEET and TANGLE web as a real spider spins it over the ground: a flat hammock of dense criss-crossed silk with a messy tangle of threads above it, seen from the side and a little above. ${SILK}`, { aspect: '21:9' }),
  R('web_drape', `Curtains of OLD SILK hanging from a cave roof: long drooping strands and torn rags of web hanging straight down in clusters, some twisted into cables, some broken. ${SILK}`, { aspect: '16:9' }),
  R('web_funnel', `A FUNNEL WEB in a crack of rock: a dense silk sheet narrowing into a dark funnel opening, with trip lines fanning out from its mouth. ${SILK}`, { aspect: '16:9' }),
  R('web_strand', `A set of single silk STRANDS laid side by side horizontally, each a different kind: a fine single fibre, a thick cable of three twisted fibres, a strand beaded with dew, a broken strand curling back, an attachment disc where a strand fans out to hold rock. ${SILK}`, { aspect: '21:9' }),
  R('bgspider_hang', `A large mechanical cave SPIDER hanging head-down on its own thread, legs drawn in, true spider anatomy, side view. ${FAR} Flat pure green #00FF00 background, no thread drawn, nothing else.`, { aspect: '3:4', style: true }),
  R('bgspider_climb', `A large mechanical cave SPIDER climbing UP a vertical thread, seen from behind and below, legs reaching up. ${FAR} Flat pure green #00FF00 background, no thread drawn, nothing else.`, { aspect: '3:4', style: true }),
  R('bgspider_crawl', `A large mechanical cave SPIDER crawling across a web, seen from the side, legs spread mid-step. ${FAR} Flat pure green #00FF00 background, no web drawn, nothing else.`, { aspect: '16:9', style: true }),
  R('bgspider_cluster', `A cluster of five small mechanical spiders scattered as if on a cave wall, each in a different pose, seen from the side and above. ${FAR} Flat pure green #00FF00 background, nothing else.`, { aspect: '16:9', style: true }),
];

// ---- the hero in her gear ----
const heroLooks = [
  R('bare', 'nothing: her bare claws, no weapon, nothing on her back'),
  R('single', 'ONE crystal sword sheathed on her back, diagonal, hilt over her right shoulder (a clear faceted crystal blade, a dark metal grip with one gold ring)', { refs: ['assets/source/logbook/refs/blade_single.jpg'] }),
  R('dual', 'TWO crystal swords crossed in an X on her back, hilts over both shoulders', { refs: ['assets/source/logbook/refs/blade_single.jpg'] }),
  R('joined', 'the JOINED crystal blade — two crystal blades joined at the grip into one long double blade — slung across her back', { refs: ['assets/source/logbook/refs/blade_joined.jpg'] }),
  R('jets', 'the DASH JETS: twin small rounded thruster tanks on a small frame on her back, ivory, graphite and brass, no flame', { refs: ['assets/characters/gear/jetpack.webp'] }),
  R('boots', 'AIR-JUMP BOOTS: small round ivory boots with brass rims and a tiny thruster nozzle at each heel', { refs: ['assets/characters/gear/boots.webp'] }),
  R('shirt', 'the HIDE SHIRT: a close-fitting sleeveless shirt made from the crocodile MIREJAW\'s own armoured hide — dark olive-bronze scutes in neat rows like real crocodile leather, stitched, ending at her hips', {}),
  R('full', 'all of it: the joined crystal blade across her back, the dash jets, the air-jump boots and the hide shirt', { refs: ['assets/source/logbook/refs/blade_joined.jpg', 'assets/characters/gear/jetpack.webp', 'assets/characters/gear/boots.webp'] }),
];

fs.writeFileSync(path.join(ROOT, 'docs/logbook/roster.json'), JSON.stringify({ made: '2026-11-29', characters: C, heroLooks, envs }, null, 1));
console.log('roster:', C.length, 'characters,', heroLooks.length, 'hero looks');
