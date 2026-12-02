#!/usr/bin/env node
// EVERY UNIT, ONE BY ONE (owner, 2026-12-02: "Every unit, its movements, its artwork, its effects and after
// effects, attacks, defenses, stun, defeat, etc. For every single unit, whether it's an NPC, enemy, or a boss").
// For each unit of the roster this works out what it needs, what is already archived (docs/logbook/takes.json),
// what is already written for the browser agent in another file, and what nobody has asked for yet. The last
// kind becomes exact blocks in docs/logbook/web/units.md; the whole table is docs/logbook/units.json, which the
// Cast cards of the approval page show ("Art in / queued / to make").
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), W = path.join(ROOT, 'docs/logbook/web');
const RAW = 'https://raw.githubusercontent.com/zaferdajani/HZD-99/main/';
const STYLE = 'assets/source/beasts/alpha2/green_plate.jpg', FXREF = 'assets/source/logbook/refs/slash_style.jpg';
const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/logbook/roster.json'), 'utf8')).characters;
const takes = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/logbook/takes.json'), 'utf8'));
// every block id already written in another file for the browser agent
const queued = new Set();
for (const f of fs.readdirSync(W)) if (f.endsWith('.md') && f !== 'units.md')
  for (const m of fs.readFileSync(path.join(W, f), 'utf8').matchAll(/^## (?:\d+ — )?(\S+)/gm)) queued.add(m[1]);

const HOUSE = 'Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint.';
const RULES = 'Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.';
const FL = 'IMAGE 1 is this game\'s own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below).';
const FXT = 'ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.';

// how each body plan moves, strikes and guards
const MOVE = {
  quadruped: ['WALK cycle', ['near foreleg reaching', 'near foreleg planting, far hind leg pushing', 'body passing over', 'far foreleg lifting', 'far foreleg reaching', 'far foreleg planting, near hind leg pushing', 'body passing over', 'near foreleg lifting again']],
  biped: ['WALK cycle', ['near foot reaching', 'near foot planting', 'weight passing over it', 'far foot lifting', 'far foot reaching', 'far foot planting', 'weight passing over it', 'near foot lifting again']],
  bird: ['FLIGHT cycle', ['wings high', 'wings sweeping down', 'wings level', 'wings low, body lifted', 'wings folding at the bottom', 'wings rising', 'wings half up', 'wings high again']],
  insect: ['SCUTTLE on six legs', ['three legs reaching', 'body sliding forward', 'the other three legs reaching', 'body sliding forward', 'three legs reaching', 'body sliding forward', 'the other three reaching', 'body sliding forward']],
  arachnid: ['SCUTTLE on eight legs', ['front pairs reaching', 'body gliding forward', 'rear pairs gathering', 'body gliding', 'front pairs reaching', 'body gliding', 'rear pairs gathering', 'body gliding']],
  serpent: ['CRAWL, its body in waves', ['body in an S', 'the wave travelling back', 'head sliding forward', 'the S reversed', 'the wave travelling back', 'head sliding forward', 'body in an S', 'the wave travelling back']],
  construct: ['WORKING CYCLE, the machine running', ['at rest, parts still', 'its parts beginning to turn', 'turning', 'at full run', 'a pulse of its lights', 'turning', 'slowing', 'at rest again']],
};
MOVE.flyer = MOVE.bird;
const ATK = {
  quadruped: ['the lunging bite', 'crouches, weight back, jaws opening - the warning', 'lunges forward and bites', 'lands, shakes its head'],
  biped: ['the heavy strike', 'draws its arm back high - the warning', 'steps in and strikes down', 'pulls back to its stance'],
  bird: ['the dive', 'rises and folds its wings - the warning', 'dives with talons forward', 'pulls up, wings beating'],
  insect: ['the charge and sting', 'rears back, abdomen curling - the warning', 'darts forward and stabs', 'backs off, wings or legs settling'],
  arachnid: ['the pounce and bite', 'lowers its body, front legs raised - the warning', 'pounces, fangs forward', 'lands and resets its legs'],
  serpent: ['the strike', 'coils back, head raised - the warning', 'shoots its head forward', 'recoils into its S'],
  construct: ['its attack', 'its lights brightening, parts winding up - the warning', 'fires or slams at full power', 'vents and winds down'],
};
ATK.flyer = ATK.bird;
const GUARD = { quadruped: 'crouched low, head tucked behind its shoulder plates', biped: 'braced behind its raised arm plates', bird: 'wings folded forward like a shield', flyer: 'wings wrapped round its body', insect: 'tucked tight under its shell, legs pulled in', arachnid: 'legs drawn in over its body like a cage', serpent: 'coiled tight, head hidden in the coil', construct: 'shutters closed, parts locked' };
// the attack's own light for the units the roster gave none
const NEWFX = {
  cheetah: ['claw_swipe', 'a fast triple claw swipe: three thin bright amber arcs'], salamander: ['fire_spit', 'a spat glob of orange fire that bursts into small flames'],
  wyrmling: ['cinder_breath', 'a short cone of cinder breath with orange sparks'], orthrus: ['double_bite', 'a double bite: two pairs of fang arcs snapping shut with ember sparks'],
  basilisk: ['stone_gaze', 'a petrifying gaze ray of pale green light with stone-grey flecks'], golem: ['slag_slam', 'a ground slam: a burst of slag chunks and an orange shock along the floor'],
  manticore: ['tail_spikes', 'a volley of three glowing tail spikes with ember trails'], rimestag: ['antler_charge', 'an antler charge: a crescent of ice shards and frost'],
  yeti: ['ice_boulder', 'a thrown boulder of ice shattering into shards'], frostwyrm: ['frost_breath', 'a freezing breath stream with ice crystals'],
  strix: ['silent_dive', 'a pale blue wind crescent with drifting feathers of frost'], icewolf: ['frost_bite', 'a frost bite: two fang arcs of ice-blue light and a puff of frost'],
  griffin: ['hail_gust', 'a wing gust of hail: a fan of ice needles on a cold wind'], bat: ['screech', 'a sonic screech: rings of pale violet sound'],
  worker: ['sting_jab', 'a sting jab: a short amber needle flash with a honey drop'], lancer: ['lance_dive', 'a diving sting: a long amber lance streak'],
  dangler: ['silk_drop', 'a silk drop strike: a vertical line of pale silk and a fang flash'], spiderling: ['swarm_bite', 'several tiny fang sparks snapping in a cluster'],
  jumper: ['pounce', 'a curved leap trail of pale light ending in a fang flash'], trapdoor: ['ambush', 'an ambush burst: dirt flung up in a fan with a fang flash'],
  weaver: ['web_throw', 'a thrown net of pale glowing silk opening wide'], huntsman: ['leg_rake', 'a rushing rake: four long thin claw streaks'],
  hornback: ['mandible_snap', 'two curved horn arcs clashing shut with sparks'], skipper: ['leap_kick', 'a curved green streak ending in a sharp impact flash'],
  pill: ['roll_charge', 'a spinning ring of dust and plate sparks rolling forward'], twigling: ['whip_lash', 'two thin brown-green whip streaks cracking'],
  dungthrone: ['boulder_roll', 'a tumbling ball of scrap with a dust trail'], orchidscythe: ['scythe_cross', 'two crossing pink-white crescents with a few drifting petals'],
};
const SHARED = [['shared.fx.stun', 'STUN', 'a small ring of pale yellow sparks and dizzy motes circling slowly round an empty centre, flickering, looping'],
  ['shared.fx.guard', 'GUARD BLOCK', 'a blow turned aside: a sharp fan of white-blue sparks thrown off one point with a brief hard-edged flare'],
  ['shared.fx.release', 'THE INFECTION LEAVING', 'dark black-red virus smoke pouring out and upward from an empty centre in thin ribbons, thinning, then gone, leaving a few warm golden motes']];

const B = [], U = [];
const st = id => takes[id] ? 'in' : queued.has(id) ? 'queued' : 'new';
const sheet = (c, k, title, frames, pass) => { const id = `${c.id}.sheet.${k}`, s = st(id);
  if (s === 'new') B.push({ id, pass, aspect: '16:9', refs: [`assets/source/logbook/${c.id}/approve_plate_0.webp`, STYLE], lands: `assets/source/logbook/${c.id}/sheet_${k}_0.webp`,
    prompt: `IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. ${HOUSE} The character: ${c.look.replace(/\s+/g, ' ')}. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ${title}. Frame by frame: ${frames.map((f, i) => `${i + 1}) ${f}`).join('; ')}. ${RULES}` });
  return [title.split(' - ')[0].split(',')[0], s]; };
const fx = (c, k, d, pass) => { const id = `${c.id}.fx.${k}`, s = st(id);
  if (s === 'new') B.push({ id, pass, aspect: '16:9', refs: [FXREF], lands: `assets/fx/unit/${c.id}_${k}.webp`, prompt: `${FL} ${c.name}'s effect - ${d}. ${FXT}` });
  return [k.replace(/_/g, ' '), s]; };
for (const c of C) {
  const u = { id: c.id, name: c.name, role: c.role, sheets: [], fx: [], note: '' };
  const plate = fs.existsSync(path.join(ROOT, `assets/source/logbook/${c.id}/approve_plate_0.webp`));
  u.plate = plate ? 'in' : queued.has(`${c.id}.approve.plate`) ? 'queued' : c.hero ? 'in' : 'new';
  if (c.role === 'hero') { u.note = 'Her nine skills, hits and dust are in the game. Her opening, Cradle, rider and missing moves: hero_moves.md and wake_room.md (36 + 2 sheets).'; U.push(u); continue; }
  if (c.role === 'pet') { u.note = 'In the game with its own art (the pack ladder). The rider sheets are in hero_moves.md.'; U.push(u); continue; }
  const plan = MOVE[c.plan] ? c.plan : c.plan === 'robed' ? 'biped' : c.plan === 'scorpion' ? 'arachnid' : c.plan === 'croc' || c.plan === 'amphibian' ? 'quadruped' : 'construct';
  if (c.role === 'npc') {
    if (plate) { u.sheets.push(sheet(c, 'idle', 'IDLE - at rest, breathing, looking about', ['at rest', 'a slow breath', 'looking one way', 'looking back', 'shifting its weight', 'a small fidget of its hands', 'settling', 'at rest'], 4));
      u.sheets.push(sheet(c, 'talk', 'TALKING - speaking to her with its hands', ['at rest, facing her', 'leaning in to speak', 'a hand lifting to gesture', 'gesturing wide', 'pointing the way', 'nodding', 'the hand lowering', 'at rest'], 4)); }
    U.push(u); continue; }
  // a fighter: its sheets ...
  const known = [...new Set([...Object.keys(takes), ...queued].filter(k => k.startsWith(c.id + '.sheet.')).map(k => k.split('.')[2]))];
  if (c.role !== 'enemy' || known.length > 4) {      // bosses, mini-bosses, agents and the mythic beasts: their own full sets
    for (const k of known.sort()) u.sheets.push([k, st(`${c.id}.sheet.${k}`)]);
    if (plate && !known.includes('hide')) u.sheets.push(sheet(c, 'hide', `GUARDING - ${GUARD[plan]}`, ['in its ready stance', 'pulling back', 'closing up', GUARD[plan], 'holding, watching', 'holding', 'opening up again', 'ready'], 2));
  } else if (plate) {
    const a = ATK[plan];
    u.sheets.push(sheet(c, 'walk', MOVE[plan][0], MOVE[plan][1], 3));
    u.sheets.push(sheet(c, 'atk1', `ATTACK - ${a[0]}`, ['in its ready stance', `starting: ${a[1]}`, `the wind-up held: ${a[1]}`, `launching: ${a[2]}`, `the strike at full reach: ${a[2]}`, `follow-through: ${a[3]}`, 'recovering', 'ready again'], 3));
    u.sheets.push(sheet(c, 'hurt', 'HURT and STUNNED', ['hit, recoiling', 'knocked back', 'a plate jarred loose', 'stunned, swaying, lights flickering', 'swaying the other way', 'drooping', 'shaking it off', 'ready, angry'], 3));
    u.sheets.push(sheet(c, 'end', 'DEFEATED - it breaks and falls', ['hit hard', 'staggering', 'buckling', 'falling', 'plates cracking', 'a last twitch', 'its lights fading', 'still, broken'], 3));
    u.sheets.push(sheet(c, 'hide', `GUARDING - ${GUARD[plan]}`, ['in its ready stance', 'pulling back', 'closing up', GUARD[plan], 'holding, watching', 'holding', 'opening up again', 'ready'], 3));
    u.sheets.push(sheet(c, 'idle', 'IDLE - at rest, breathing, looking about', ['at rest', 'a slow breath', 'looking one way', 'looking back', 'shifting its weight', 'a small twitch', 'settling', 'at rest'], 3));
  }
  // ... and its own light
  for (const v of c.vfx || []) u.fx.push(fx(c, v.k, v.d, 1));
  if (!(c.vfx || []).length && NEWFX[c.id]) u.fx.push(fx(c, NEWFX[c.id][0], NEWFX[c.id][1], 1));
  u.note = 'Also uses the shared stun, guard and infection-leaving effects, and its material\'s hit and break (in the game).';
  U.push(u);
}
for (const [id, t, d] of SHARED) if (st(id) === 'new') B.push({ id, pass: 0, aspect: '16:9', refs: [FXREF], lands: `assets/fx/unit/${id.split('.')[2]}.webp`, prompt: `${FL} ${t}: ${d}. ${FXT}` });

B.sort((a, b) => a.pass - b.pass);
const ASCII = t => t.replace(/[—–]/g, '-').replace(/[‘’]/g, "'").replace(/[“”]/g, '"');
const PASS = ['the three shared effects', 'every unit\'s own effect', 'the guard sheets the bosses and beasts lack', 'the enemies\' move sheets', 'the NPCs'];
let md = `# CLAWBYTE - every unit, what nobody had asked for yet: ${B.length} blocks\n\nHiggsfield, GPT Image 2.6, quality High if it is free (else Medium), 2K, **1 image** each. For each block: attach the references in order (open each link, save the picture, upload it), paste the WHOLE prompt as one paragraph, and check the box shows its last words before Generate. In this order: ${PASS.map((p, i) => `${i + 1}) ${p} (${B.filter(b => b.pass === i).length})`).join(', ')}. The table of every unit: \`docs/logbook/units.json\`.\n`;
B.forEach((b, i) => { const p = ASCII(b.prompt);
  md += `\n## ${String(i + 1).padStart(3, '0')} — ${b.id}\n\n- Lands in \`${b.lands}\`\n- Aspect ratio **${b.aspect}** - **1 image**\n- References, in this order:\n${b.refs.map((r, k) => `  ${k + 1}. ${RAW + r}`).join('\n')}\n- The prompt ends with: *${p.split(' ').slice(-6).join(' ')}*\n\n\`\`\`text\n${p}\n\`\`\`\n`; });
for (const b of B) for (const r of b.refs) if (!fs.existsSync(path.join(ROOT, r))) { console.error('missing reference', b.id, r); process.exitCode = 1; }
fs.writeFileSync(path.join(W, 'units.md'), md);
fs.writeFileSync(path.join(ROOT, 'docs/logbook/units.json'), JSON.stringify(U, null, 1));
const n = k => U.reduce((a, u) => a + [...u.sheets, ...u.fx].filter(x => x[1] === k).length, 0);
console.log('units.md:', B.length, 'blocks;', PASS.map((p, i) => B.filter(b => b.pass === i).length).join('/'), '| units', U.length, '| in', n('in'), 'queued', n('queued'), 'new', n('new'));
