// THE CHARACTER LOGBOOK — every character's pictures, from one roster, in the order the game needs them.
//
// The owner, 2026-11-29: "generate an image first for the enemies, the bosses, for me to approve, and
// then use it as a reference in Higgsfield to generate their parts separately from different angles...
// and then you do all the moves." So every character goes through five stages, and a stage only opens
// once the one before it is approved on the logbook page (docs/logbook/approve.html):
//
//   approve  one finished plate, two takes, side view facing left — HE picks one or asks for a redo
//   turn     the approved plate seen from the other angles (3/4 front, front, 3/4 back, back)
//   parts    the approved plate taken apart into the rig's pieces (side; front too for bosses)
//   pose     the key poses of every move it has: rest, walk, each attack's tell and strike, defence,
//            hit, stun, death or defeat, its specials — the rig plays BETWEEN these (skill rig-animation)
//   vfx      each attack's effect alone on black, drawn as light by the game (ART_BIBLE §6)
//
//   node tools/logbook.cjs            writes docs/logbook/jobs.json + docs/CHARACTER_LOGBOOK.md
//   node tools/logbook.cjs --count    prints how many pictures each stage asks for
//
// The roster is docs/logbook/roster.json. The prompts obey the ledger in CLAUDE.md: no rim, outline,
// halo or glow round a body; standing on nothing (keyed out); robot animals built of plates; the verb is
// purify; agents are robed and are not sages; the hero only ever from her canon element.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const R = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/logbook/roster.json'), 'utf8'));

const HERO_EL = '<<<467c8e08-8161-483f-a4cf-439875ff04e2>>>';
const STYLE_REF = 'assets/source/beasts/alpha2/green_plate.jpg';

// ---- the house brief, said in every prompt (a reference pulls style; the words pin it) ----
const HOUSE = 'Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals. Painted, 3D-shaded, smooth and finished — not pixel art, not flat vector, not a cartoon, not a photo. Every creature is a ROBOT built of armoured plates: thin seams between plates, ball joints with visible rings at every joint. One soft key light from the upper left; light inside the body only (eye-lights, seams).';
const PLATE_RULES = (bg) => `Background: ONE flat pure ${bg === 'magenta' ? 'magenta #FF00FF' : 'green #00FF00'}, edge to edge — no gradient, no floor, no ground line, no cast shadow, no vignette. NO outline, NO rim light, NO glow, halo or light ring around the body, no motion lines, no smoke, sparks or particles. The whole subject in frame with a clear margin all round, nothing cropped. No text, letters, numbers, labels, watermark or signature.`;
const CORRUPT = 'It is corrupted by the Eye: purple eye-lights and thin purple light running in its seams.';
const PURE = 'It is purified: its eye-lights and seam lights are clear cyan, no purple anywhere.';

// ---- body plans: what its parts are, in the order the rig cuts them ----
const PLANS = {
  quadruped: ['HEAD with jaw closed, cut flat at the neck', 'JAW alone', 'NECK', 'TORSO with no legs and no tail, sockets closed', 'FRONT UPPER LEG', 'FRONT LOWER LEG with paw', 'HIND UPPER LEG (thigh)', 'HIND LOWER LEG with paw', 'TAIL as one piece', 'TAIL TIP'],
  biped: ['HEAD', 'TORSO with no arms and no legs, sockets closed', 'PELVIS', 'UPPER ARM', 'FOREARM with hand', 'THIGH', 'SHIN with foot', 'any cape, robe or tail as its own piece'],
  robed: ['HEAD and hood', 'TORSO and robe chest, no arms', 'ROBE SKIRT as one piece', 'UPPER ARM in its sleeve', 'FOREARM and hand', 'the weapon or tool it holds, alone', 'any back piece (mantle, pack, halo-free crest)'],
  insect: ['HEAD with antennae and mandibles', 'THORAX with no legs and no wings, sockets closed', 'ABDOMEN', 'FRONT LEG straight', 'MIDDLE LEG straight', 'HIND LEG straight', 'WING folded (if it has wings)', 'WING spread (if it has wings)'],
  // the rig's part names (js/hum-spiders.js: assets/characters/hum/<kind>/<part>.webp)
  arachnid: ['CEPHALOTHORAX: the front body with its eyes and mouthparts, NO legs, NO fangs, the eight leg sockets closed with plate', 'ABDOMEN: the rear body alone, its waist end cut flat', 'FEMUR: one leg\'s upper segment from hip to knee, straight', 'TIBIA: the same leg\'s middle segment from knee to ankle, straight', 'TARSUS: the same leg\'s foot segment with its claw tip, straight', 'FANG: one fang (chelicera) alone'],
  scorpion: ['HEAD (front carapace) with eyes and mouth parts, cut flat at the back', 'BACK: the plated body bands, NO legs, NO pincers, NO tail, sockets closed', 'TAIL SEGMENT drawn once', 'TELSON: the stinger bulb with its curved stinger', 'PINCER open, with its arm', 'PINCER closed', 'WALKING LEG straight'],
  serpent: ['HEAD with jaw closed', 'JAW alone', 'BODY SEGMENT drawn once', 'BODY SEGMENT thinner (toward the tail)', 'TAIL TIP', 'any fin, frill or spine row as its own piece'],
  bird: ['HEAD with beak', 'BODY with no wings and no legs, sockets closed', 'WING folded', 'WING spread, flight feathers fanned', 'UPPER LEG', 'LOWER LEG with talons', 'TAIL FAN'],
  croc: ['HEAD with jaws closed', 'LOWER JAW alone', 'BODY with no legs and no tail, sockets closed', 'FRONT LEG', 'HIND LEG', 'TAIL front half', 'TAIL back half'],
  amphibian: ['HEAD with mouth closed', 'BODY with no legs', 'FRONT LEG', 'HIND LEG folded', 'HIND LEG stretched', 'TONGUE out, alone'],
  construct: ['CORE body', 'each moving plate or limb drawn once', 'its weapon or emitter alone'],
  flyer: ['HEAD', 'BODY', 'WING up stroke', 'WING down stroke', 'LEGS tucked'],
};
const VIEWS = [['q_front', 'three-quarter view from the FRONT-LEFT (turned about 45° toward the viewer)'], ['front', 'straight FRONT view, facing the viewer'], ['q_back', 'three-quarter view from BEHIND-LEFT (turned about 45° away from the viewer)'], ['back', 'straight BACK view, seen from behind']];

const big = (c) => /boss|mini|agent/.test(c.role);
const bgOf = (c) => c.bg || 'green';
const look = (c) => c.look.trim().replace(/\.$/, '') + '.';
const tint = (c) => c.role === 'npc' || c.role === 'pet' || c.role === 'hero' ? '' : (c.corrupt === false ? '' : ' ' + CORRUPT);
const refs = (c, extra) => [...(c.hero ? ['assets/source/ref/hzd99_canon.jpg'] : [STYLE_REF]), ...(c.ref ? [c.ref] : []), ...(extra || [])];
const heroLead = (c) => c.hero ? `${HERO_EL} The hero, exactly as this element: same head, ears, eyes, body, scarf and colours. ` : '';

const jobs = [];
const add = (c, stage, name, prompt, o) => jobs.push(Object.assign({
  id: `${c.id}.${stage}.${name}`, char: c.id, name: c.name, kingdom: c.kingdom, stage, label: name,
  model: 'gpt_image_2_6', aspect: c.aspect || '16:9', takes: stage === 'approve' ? 2 : 1,
  after: stage === 'approve' ? null : `${c.id}.approve`, refs: stage === 'approve' ? refs(c) : (c.hero ? [] : [STYLE_REF]), prompt,
}, o || {}));

for (const c of R.characters) {
  const who = `${heroLead(c)}${look(c)}${tint(c)}`;
  const size = c.size ? ` Scale: ${c.size}.` : '';
  // 1 APPROVE — the plate he says yes to; everything after is drawn FROM it (the hero's is her canon)
  if (!c.approved) add(c, 'approve', 'plate', `${HOUSE} ${who}${size} Pose: ${c.rest || 'standing at rest, every foot planted, weight settled, alert'}. True side view, profile, facing LEFT. ${PLATE_RULES(bgOf(c))}`);
  if (c.role === 'gear') continue;
  const SAME = `the SAME ${c.kind || 'character'} as the reference image — identical design, plates, colours, markings, proportions and scale; redesign nothing, add or remove nothing.`;
  // 2 TURN — the angles a turn and a 3D read need
  if (c.turn !== false) for (const [v, vd] of VIEWS) add(c, 'turn', v, `${HOUSE} ${heroLead(c)}Draw ${SAME} ${vd}, standing at rest.${tint(c)} ${PLATE_RULES(bgOf(c))}`, { refsFromApproved: true });
  // 3 PARTS — the rig's pieces, side, and front for the ones that turn to face her
  const plan = c.parts || PLANS[c.plan] || PLANS.construct;
  const list = plan.map((p, i) => `${i + 1} ${p}`).join('; ');
  const partsRule = 'A PARTS SHEET: the pieces in ONE row left to right in this order, a wide gap of background between pieces, nothing touching or overlapping. Every limb STRAIGHT. Each piece ends in a clean flat cut where it joins its neighbour; any socket left open by a removed piece is closed with plate. Same scale for every piece.';
  if (c.role !== 'npc') {
    add(c, 'parts', 'side', `${HOUSE} ${heroLead(c)}Take apart ${SAME} Side view facing LEFT. ${partsRule} Pieces: ${list}. ${PLATE_RULES(bgOf(c))}`, { aspect: '21:9', refsFromApproved: true });
    if (big(c) || c.hero) add(c, 'parts', 'front', `${HOUSE} ${heroLead(c)}Take apart ${SAME} Straight FRONT view. ${partsRule} Pieces: ${list}. ${PLATE_RULES(bgOf(c))}`, { aspect: '21:9', refsFromApproved: true });
  }
  // 4 POSE — every move's key poses; the engine plays between them
  for (const p of c.poses || []) add(c, 'pose', p.k, `${HOUSE} ${heroLead(c)}Draw ${SAME} POSE: ${p.d}.${p.pure ? ' ' + PURE : tint(c)} True side view facing LEFT, the whole body in frame${p.air ? ', in the air' : ', standing on its feet at the bottom of the frame (no ground drawn)'}. ${PLATE_RULES(bgOf(c))}`, { refsFromApproved: true, aspect: p.aspect || c.aspect || '16:9' });
  // 5 VFX — the effect alone, on black: the game adds it as light
  for (const v of c.vfx || []) add(c, 'vfx', v.k, `Game visual effect for a 2D side-scrolling action game, the effect ALONE with no creature and no character: ${v.d}. Painted, luminous, soft-edged energy with a bright core fading out; drawn on ONE flat pure BLACK background #000000, edge to edge. Seen from the side. No text.`, { refs: [], aspect: v.aspect || '16:9', takes: 1 });
}

// the world art: the spider cave's backdrops, its silk, the spiders that live far behind
for (const e of R.envs || []) jobs.push({
  id: `cave.env.${e.k}`, char: 'cave', name: 'The spider cave', kingdom: 'The Hum', stage: 'env', label: e.k, model: 'gpt_image_2_6',
  aspect: e.aspect || '16:9', takes: 2, after: null, refs: e.bg === 'art' ? ['assets/backgrounds/swamp_far.jpg'] : e.style ? [STYLE_REF] : [], prompt: e.d,
});

// the hero in each look her gear gives her, and the gear's own pictures
for (const g of R.heroLooks || []) jobs.push({
  id: `hero.gear.${g.k}`, char: 'hero', name: 'HZD-99', kingdom: 'The hero', stage: 'gear', label: g.k, model: 'gpt_image_2_6',
  aspect: '3:4', takes: 2, after: null, refs: ['assets/source/ref/hzd99_canon.jpg', ...(g.refs || [])],
  prompt: `${HOUSE} ${HERO_EL} The hero, exactly as this element: same head, ears, eyes, body, scarf and colours. She WEARS: ${g.d}. Nothing else on her that is not listed. Standing at rest, true side view facing LEFT. ${PLATE_RULES('magenta')}`,
});

fs.writeFileSync(path.join(ROOT, 'docs/logbook/jobs.json'), JSON.stringify({ made: new Date().toISOString().slice(0, 10), jobs }, null, 1));

// ---- batch files for the session that fires them on the owner's pack (Claude Cowork / chat: Higgsfield
// gives its unlimited images only there, never to Claude Code). Twelve requests a file, the shape
// generate_image_batch takes; every reference is a Higgsfield media id from docs/logbook/media.json
// (imported from the repo with media_import_url). A job whose reference is not imported yet, or whose
// approval has not been given, is held back and said so.
//   node tools/logbook.cjs --batches approve [--only id,id]
const bi = process.argv.indexOf('--batches');
if (bi > 0) {
  const stage = process.argv[bi + 1];
  const MEDIA = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/logbook/media.json'), 'utf8'));
  const oi = process.argv.indexOf('--only'); const only = oi > 0 ? new Set(process.argv[oi + 1].split(',')) : null;
  const approved = fs.existsSync(path.join(ROOT, 'docs/logbook/approved.json')) ? JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/logbook/approved.json'), 'utf8')) : {};
  for (const c of R.characters) if (c.approved && !approved[c.id]) approved[c.id] = c.approved;
  const reqs = [], held = [];
  for (const j of jobs.filter(x => x.stage === stage && (!only || only.has(x.char)))) {
    let refs = j.refs.slice();
    if (j.refsFromApproved) { const a = approved[j.char]; if (!a) { held.push(j.id + ' (not approved yet)'); continue; } refs = [a, ...refs]; }
    refs = [...new Set(refs)];
    // say what each reference is FOR: a reference pulls style and subject alike unless told (skill art-prompts §1)
    const ch = R.characters.find(c => c.id === j.char) || {};
    const role = (r, n) => r === 'assets/backgrounds/swamp_far.jpg' ? `IMAGE ${n} shows ONLY how a background in this game is painted (finish, haze, depth): take nothing of its place or subject.`
      : r === STYLE_REF ? `IMAGE ${n} shows ONLY the game's art style (painted finish, plate materials, lighting): take nothing of its subject, pose or shape.`
      : r === 'assets/source/ref/hzd99_canon.jpg' ? `IMAGE ${n} is the hero herself.`
      : r === approved[j.char] ? `IMAGE ${n} is THIS character as approved: keep its design exactly.`
      : r === ch.ref ? `IMAGE ${n} is this character's current design: keep its shapes, plates, colours and markings, and paint it at the finish of the style image.`
      : `IMAGE ${n} is the real design of what she wears.`;
    const lead = refs.map((r, i) => role(r, i + 1)).join(' ');
    const ids = refs.map(r => MEDIA[r] || (/^[0-9a-f-]{36}$/.test(r) ? r : null));
    if (ids.includes(null)) { held.push(j.id + ' (reference not imported: ' + refs.filter(r => !MEDIA[r] && !/^[0-9a-f-]{36}$/.test(r)).join(', ') + ')'); continue; }
    for (let t = 0; t < j.takes; t++) reqs.push({ job: j.id, take: t, params: {
      model: j.model, prompt: (lead ? lead + ' ' : '') + j.prompt, aspect_ratio: j.aspect, quality: 'high', resolution: '2k', use_unlim: true,
      ...(ids.length ? { medias: ids.map(v => ({ role: 'image_references', value: v })) } : {}),
    } });
  }
  const di = process.argv.indexOf('--dir');
  const dir = path.join(ROOT, 'docs/logbook/batches', di > 0 ? process.argv[di + 1] : stage);
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const files = [];
  for (let i = 0; i < reqs.length; i += 12) {
    const part = reqs.slice(i, i + 12);
    const name = String(files.length + 1).padStart(2, '0') + '.json';
    fs.writeFileSync(path.join(dir, name), JSON.stringify({ requests: part.map((r, k) => ({ index: i + k, params: r.params })), jobs: part.map((r, k) => ({ index: i + k, job: r.job, take: r.take, sha: require('crypto').createHash('sha1').update(r.params.prompt).digest('hex').slice(0, 12) })) }, null, 1));
    files.push(name);
  }
  fs.writeFileSync(path.join(dir, 'index.json'), JSON.stringify({ stage, files, pictures: reqs.length, held }, null, 1));
  console.log(stage + ':', reqs.length, 'pictures in', files.length, 'batch files;', held.length, 'held'); held.slice(0, 20).forEach(h => console.log('  held', h));
  process.exit(0);
}
const by = {}; for (const j of jobs) by[j.stage] = (by[j.stage] || 0) + j.takes;
const total = Object.values(by).reduce((a, b) => a + b, 0);
if (process.argv.includes('--count')) { console.log(by, 'total', total, 'characters', R.characters.length); process.exit(0); }

// ---- the human logbook ----
const KO = new Map(); for (const c of R.characters) if (!KO.has(c.kingdom)) KO.set(c.kingdom, KO.size);
let md = `# The character logbook\n\nEvery character in CLAWBYTE / NOSTOS, and every picture it needs, made by \`node tools/logbook.cjs\` from \`docs/logbook/roster.json\`. The prompts are in \`docs/logbook/jobs.json\`; this page is the readable version.\n\n`;
md += `**How it runs.** Each character's APPROVAL plate is made first, two takes, and lands on the logbook page for the owner to approve or send back. Only an approved plate opens the rest: its angles, its parts sheet and its moves are all drawn FROM that picture (it is attached as the reference), so they are the same character. Effects are drawn alone on black and added as light.\n\n`;
md += `**The count.** ${R.characters.length} characters; ${by.approve || 0} approval pictures, ${by.turn || 0} angles, ${by.parts || 0} parts sheets, ${by.pose || 0} poses, ${by.vfx || 0} effects, ${by.gear || 0} hero-gear pictures — ${total} in all.\n\n`;
md += `**Smooth motion.** A pose here is a KEY pose. The game moves the parts between key poses every frame (skill \`rig-animation\`), which is what makes it smooth: a stack of separately generated frames never lines up and plays as a stutter (\`tools/intake.cjs\` exists because one did).\n\n`;
for (const [k] of KO) {
  md += `\n## ${k}\n`;
  for (const c of R.characters.filter(x => x.kingdom === k)) {
    const cj = jobs.filter(j => j.char === c.id);
    md += `\n### ${c.name} — ${c.role}${c.animal ? ', ' + c.animal : ''}\n\n${c.look}\n\n`;
    if (c.moves) md += `Moves: ${c.moves}\n\n`;
    if (c.weak) md += `Weak point: ${c.weak}\n\n`;
    md += `| stage | picture | what |\n|---|---|---|\n`;
    for (const j of cj) md += `| ${j.stage} | \`${j.label}\` | ${j.stage === 'pose' ? (c.poses.find(p => p.k === j.label) || {}).d : j.stage === 'vfx' ? (c.vfx.find(p => p.k === j.label) || {}).d : j.stage === 'approve' ? 'the plate to approve, 2 takes' : j.stage === 'turn' ? VIEWS.find(v => v[0] === j.label)[1] : 'parts sheet, ' + j.label} |\n`;
  }
}
if ((R.heroLooks || []).length) { md += `\n## The hero in her gear\n\n| look | she wears |\n|---|---|\n`; for (const g of R.heroLooks) md += `| \`${g.k}\` | ${g.d} |\n`; }
fs.writeFileSync(path.join(ROOT, 'docs/CHARACTER_LOGBOOK.md'), md);
console.log('logbook:', R.characters.length, 'characters,', jobs.length, 'jobs,', total, 'pictures', by);
