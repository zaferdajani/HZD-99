// ===========================================================================
// THE JUICE — EVERY BLOW, FALL AND STEP SAYS WHAT IT MET (owner, 2026-11-30: "I need juice to be in
// the game for all kingdoms and enemies").
//
// Every body is made of something, and the fight says so: a struck body flashes in its own tint
// inside its own silhouette (js/foeread.js reads juiceFlashCol), shudders where it is bolted down,
// throws debris of its own stuff (metalBurst's pieces take the material: js/engine.js), rings with its
// OWN recorded hit (no two kinds share a set of takes, and no take plays twice running) and falls —
// dies, breaks, or is BOUND, which is how a story body falls — with its own recorded break and a burst
// of its own material, never a white flash. Her feet do the same on every dry surface: her step, her
// landing and her dash scuff are recordings of THAT ground, and they kick it up.
//
// THE LEDGER: an enemy is HEARD over the score, on a phone, as a real animal or material — recorded,
// never oscillators, never the same hit twice: every take is a CC0 recording (tools/juice-fetch.py,
// tools/juice-audio.py; assets/source/audio/juice/SOURCES.json), played at the level its measured
// loudness asks for (JUICE_RMS, from the cutting tool), never a level typed. No light, rim, halo or
// ring round a body: the flash is the body's own fill, the debris flies off it. The small debris here
// is code (as addPart and metalBurst always were); the big impact and break pictures and the ground's
// dust are generated (docs/logbook/web/juicefx.md, cut by tools/fxsheets.py, played by juicePic).
// Water is not here: it has its own file and its own owner.
//
// Names: `juice`/`JUICE_`. tests/juice.cjs prints the table of gaps and holds it at none.
// ===========================================================================

// THE TAKES' LOUDNESS: each take's loudest tenth of a second, measured by tools/juice-audio.py
// (assets/source/audio/juice/cuts.json) — the Kenney impacts and the fight's yelp and hisses too
const JUICE_RMS = {jg_hit0: 0.194, jg_hit1: 0.192, jg_shat0: 0.242, jg_shat1: 0.243, ji_ice0: 0.173, ji_ice1: 0.161, ji_ice2: 0.166, ji_ice3: 0.174, ji_crk0: 0.163, ji_crk1: 0.168, ji_shat0: 0.18, ji_shat1: 0.185, jc_nut0: 0.179, jc_nut1: 0.281, jc_nut2: 0.28, jc_nut3: 0.222, jc_nut4: 0.281, jc_nut5: 0.3, jc_egg0: 0.164, jc_egg1: 0.163, jc_egg2: 0.161, jc_brk0: 0.171, jc_brk1: 0.167, jc_brk2: 0.197, jo_slug: 0.16, jo_mud: 0.165, jo_sq0: 0.171, jo_sq1: 0.179, jo_slime0: 0.198, jo_slime1: 0.172, jo_burst0: 0.197, jo_burst1: 0.208, js_sizz0: 0.181, js_sizz1: 0.161, js_rock0: 0.172, js_rock1: 0.176, js_rock2: 0.165, js_brk0: 0.215, js_brk1: 0.194, js_brk2: 0.214, jm_scrap0: 0.305, jm_scrap1: 0.218, jm_scrap2: 0.184, jm_scrap3: 0.195, jm_scrap4: 0.223, jm_scrap5: 0.179, jm_scrap6: 0.217, jm_scrap7: 0.196, jm_weld0: 0.172, jm_weld1: 0.175, jm_weld2: 0.18, jm_short0: 0.171, jm_short1: 0.218, jb_bell: 0.249, jb_bellbrk: 0.268, jx_robe0: 0.192, jx_robe1: 0.195, jx_cloth: 0.211, al_yelp2: 0.444, al_fall: 0.163, fz_tlion: 0.205, fz_thawk: 0.221, fz_tbell: 0.24, fz_tice: 0.543, fz_tglass: 0.505, fz_tslime: 0.169, jf_grass_land: 0.205, jf_grass_dash: 0.166, jf_metal_land: 0.2, jf_metal_dash: 0.175, jf_rock_land: 0.169, jf_rock_dash: 0.172, jf_slag_step1: 0.163, jf_slag_step2: 0.18, jf_slag_land: 0.2, jf_slag_dash: 0.176, jf_ice_land: 0.192, jf_ice_dash: 0.195, jf_org_land: 0.163, jf_org_dash: 0.164, jf_silk_step1: 0.167, jf_silk_step2: 0.21, jf_silk_land: 0.183, jf_silk_dash: 0.193, jf_sand_step1: 0.162, jf_sand_step2: 0.173, jf_sand_land: 0.204, jf_sand_dash: 0.126, hk_bell_heavy_0: 0.211, hk_bell_heavy_1: 0.263, hk_bell_heavy_2: 0.226, hk_generic_light_0: 0.158, hk_generic_light_1: 0.141, hk_generic_light_2: 0.147, hk_glass_heavy_0: 0.152, hk_glass_heavy_1: 0.146, hk_glass_heavy_2: 0.142, hk_glass_light_0: 0.175, hk_glass_light_1: 0.175, hk_glass_light_2: 0.204, hk_glass_medium_0: 0.165, hk_glass_medium_1: 0.168, hk_glass_medium_2: 0.159, hk_metal_heavy_0: 0.157, hk_metal_heavy_1: 0.159, hk_metal_heavy_2: 0.161, hk_metal_light_0: 0.24, hk_metal_light_1: 0.222, hk_metal_light_2: 0.202, hk_metal_medium_0: 0.192, hk_metal_medium_1: 0.175, hk_metal_medium_2: 0.132, hk_plate_heavy_0: 0.219, hk_plate_heavy_1: 0.303, hk_plate_heavy_2: 0.232, hk_plate_light_0: 0.173, hk_plate_light_1: 0.152, hk_plate_light_2: 0.169, hk_plate_medium_0: 0.178, hk_plate_medium_1: 0.201, hk_plate_medium_2: 0.188, hk_punch_heavy_0: 0.418, hk_punch_heavy_1: 0.415, hk_punch_heavy_2: 0.429, hk_punch_medium_0: 0.361, hk_punch_medium_1: 0.369, hk_punch_medium_2: 0.35, hk_soft_medium_0: 0.287, hk_soft_medium_1: 0.333, hk_soft_medium_2: 0.309, hk_tin_medium_0: 0.151, hk_tin_medium_1: 0.131, hk_tin_medium_2: 0.128, al_yelp: 0.378, ct_hiss1: 0.313, ct_hiss2: 0.2, hz_land: 0.125, hz_dash: 0.117};
// HOW LOUD A THING IS HEARD, as the loudest tenth of a second of the take at the level it is played:
// a blow on a body sits over her own hit on it (0.082, tests/voice-heard.cjs) so it is heard over the
// score on a phone; a fall over that; a guardian's wind-up where the sweep asks (tests/voice-heard.cjs C);
// her feet under the fight
const JUICE_LV = { hit: 0.12, die: 0.14, tell: 0.13, step: 0.05, land: 0.06, dash: 0.05 };
// THE JUICE HAS ITS OWN DICE. Everything here is cosmetic — a piece of debris, a puff of dust, which take
// of a fall is heard — and none of it may move the fight: the gauntlet's bots replay a fight on SEEDED dice
// (tests/gauntlet/lib.cjs), and a puff of dust drawing from Math.random would change every seeded fight
// after it. So the juice draws from its own generator, and a sound it asks for itself is asked under it.
let JUICE_SEED = 0x6a09e667;
function juiceRand() { JUICE_SEED = (Math.imul(JUICE_SEED ^ (JUICE_SEED >>> 15), 2246822519) + 0x9e3779b9) >>> 0; return (JUICE_SEED % 1000003) / 1000003; }
function juiceRnd(a, b) { return a + juiceRand() * (b - a); }
function juiceDice(fn) { const r = Math.random; Math.random = juiceRand; try { return fn(); } finally { Math.random = r; } }
// its pieces go to their own list (js/engine.js partsFx), never the shared budget
function juiceFx(fn) { const was = PARTS_FX; PARTS_FX = true; try { return fn(); } finally { PARTS_FX = was; } }
// ...and where the juice REPLACES a sound the game already made (a blow's ring, a machine's fall), the
// replaced one still throws its dice, unheard: it picked its take and its pitch from Math.random, and a
// seeded fight (tests/hum-foes.cjs plays SMOKER with the sound on) must see the same rolls it always saw
function juiceDry(fn) {
  if (typeof AC === 'undefined' || !AC || MUTED || (typeof FOE_READ !== 'undefined' && FOE_READ.sil)) return;
  const pb = playBuf; playBuf = function () { return true; };
  try { fn(); } catch (e) {} finally { playBuf = pb; }
}
function juiceDryCue(n) { if (n) juiceDry(() => { if (HIT_BANK[n]) hitBankPlay(n); else fightVoice(n); }); }
const JUICE_HITBASE = {};
function juiceTake(k, lv, rate, end) {
  const t = [k, Math.min(1.05, lv / (JUICE_RMS[k] || 0.18)), rate || 1];
  if (end) t.push(end);
  return t;
}

// ---- WHAT EACH THING IS MADE OF -----------------------------------------------------------------
// flash: the tint a struck body is filled with for its flash (the body's own silhouette, never a rim)
// bits:  the colours its debris flies off in; shape: how a piece is drawn (js/engine.js drawParts)
// spark: the hot streaks off the contact; acc: a few pieces of something else that rides along
// grav:  how its debris falls (embers float, drops splat, glass falls hard)
const JUICE_MAT = {
  metal:   { flash: '#ffffff', bits: ['#aeb9c8', '#e6edf4'], shape: ['shard', 'screw'], spark: '#ffd9a0', grav: 680 },
  plate:   { flash: '#f4f8ff', bits: ['#8d97a6', '#c9d2de', '#5f6874'], shape: ['shard', 'shard', 'screw'], spark: '#ffd9a0', grav: 720 },
  spark:   { flash: '#eefcff', bits: ['#aeb9c8', '#dfe8f2'], shape: ['shard', 'screw'], spark: '#9ff3ff', acc: 'volt', grav: 680 },
  crystal: { flash: '#fff0fb', bits: ['#ffd0f4', '#c8f6ff', '#f4fbff'], shape: ['glass'], spark: '#ffe6fb', grav: 760 },
  ice:     { flash: '#e6faff', bits: ['#dff6ff', '#a9dcf2', '#eefaff'], shape: ['chip', 'glass'], spark: '#e0faff', acc: 'mist', grav: 700 },
  slag:    { flash: '#fff0dc', bits: ['#3a2a22', '#5a4030', '#2a1e18'], shape: ['clod'], spark: '#ffb060', acc: 'ember', grav: 760 },
  ichor:   { flash: '#f2ffe8', bits: ['#9fff6a', '#5fbf3a', '#c8ff9a'], shape: ['drop'], spark: '#d8ffb0', grav: 820 },
  chitin:  { flash: '#fff6e0', bits: ['#c98a2b', '#4a2f12', '#e8c98a'], shape: ['flake', 'flake', 'shard'], spark: '#ffe2a0', grav: 700 },
  wax:     { flash: '#fff8e2', bits: ['#f2c46a', '#e8dcc0', '#c99a3a'], shape: ['flake', 'drop'], spark: '#fff0b0', grav: 740 },
  cloth:   { flash: '#fff4ea', bits: ['#e8e0d4', '#8a7a68', '#b8a890'], shape: ['fibre'], spark: '#ffd7a0', acc: 'ember', grav: 260 },
};
// the extra pieces a material throws beside its debris (never counted as debris: drawn as streaks)
const JUICE_ACC = {
  volt: ['#9ff3ff', '#e6ffff'], mist: ['#eafaff', '#cdeefa'], ember: ['#ff9430', '#ffd27a'],
};
// a machine of no material of its own takes something of the kingdom it stands in: the foundry's
// embers, the archive's frost, the nest's ichor, the crystal caves' glass
const JUICE_ZONE_ACC = { C: 'ember', D: 'mist', E: 'ember', X: 'mist' };

// ---- EVERY BODY: its material, its own hit and its own fall --------------------------------------
// hit: [take, rate] x2+; die: the same. No two kinds hold the same set (tests/juice.cjs).
const JUICE_KINDS = {
  // the machines
  crawler: { mat: 'metal', hit: [['hk_metal_light_0'], ['hk_metal_light_1'], ['hk_tin_medium_0']], die: [['jm_scrap0'], ['jm_scrap1']] },
  hopper:  { mat: 'metal', hit: [['hk_metal_light_1', 1.06], ['hk_metal_light_2', 1.06], ['hk_tin_medium_1']], die: [['jm_scrap2'], ['jm_scrap3']] },
  guard:   { mat: 'plate', hit: [['hk_plate_heavy_0', 0.92], ['hk_plate_heavy_2', 0.92], ['hk_metal_heavy_1', 0.9]], die: [['jm_scrap4', 0.9], ['jm_scrap6', 0.9]] },
  flier:   { mat: 'metal', hit: [['hk_generic_light_0'], ['hk_generic_light_1'], ['hk_metal_light_2', 1.12]], die: [['jm_scrap5', 1.1], ['jm_scrap7', 1.1]] },
  bat:     { mat: 'metal', hit: [['hk_generic_light_1', 1.1], ['hk_generic_light_2', 1.1], ['hk_tin_medium_2', 1.1]], die: [['jm_scrap1', 1.15], ['jm_scrap5', 1.15]] },
  turret:  { mat: 'plate', hit: [['hk_plate_medium_0'], ['hk_plate_medium_1'], ['hk_metal_medium_0']], die: [['jm_scrap0', 0.95], ['jm_scrap4']] },
  winch:   { mat: 'plate', hit: [['hk_plate_medium_1', 0.92], ['hk_plate_medium_2', 0.92], ['hk_metal_heavy_0']], die: [['jm_scrap2', 0.9], ['jm_scrap6']] },
  surge:   { mat: 'spark', hit: [['jm_weld0'], ['jm_weld1'], ['hk_metal_medium_1']], die: [['jm_short0'], ['jm_short1']] },
  blob:    { mat: 'slag',  hit: [['js_sizz0'], ['js_rock0'], ['js_rock2']], die: [['js_brk1'], ['js_rock2', 0.85]] },
  kiln:    { mat: 'slag',  hit: [['js_sizz1'], ['js_rock1'], ['hk_plate_medium_2', 0.9]], die: [['js_brk0'], ['js_brk2']] },
  rime:    { mat: 'ice',   hit: [['ji_crk0'], ['ji_ice0'], ['ji_ice2']], die: [['ji_shat0'], ['ji_shat1']] },
  snare:   { mat: 'ichor', hit: [['jo_slug'], ['jo_sq0'], ['jo_sq1']], die: [['jo_burst0'], ['jo_burst1']] },
  sage:    { mat: 'cloth', hit: [['hk_punch_medium_0'], ['hk_punch_medium_1'], ['jx_cloth']], die: [['jx_robe0'], ['jx_robe1']] },
  // the animals the crawler and hopper are in the wolves' and the cats' kingdoms: their blows stay the
  // fight's (audio.js HIT_BANK hit_wolf / hit_cat, the yelp or hiss over the plate); their fall is theirs
  wolf:    { mat: 'plate', die: [['al_yelp', 0.94], ['al_yelp2']] },
  cat:     { mat: 'plate', die: [['ct_hiss2', 0.9], ['ct_hiss1', 0.86]] },
  // the hive and the spider cave: shells
  worker:     { mat: 'chitin', hit: [['jc_nut0', 1.1], ['jc_nut1', 1.1], ['jc_egg0', 1.1]], die: [['jc_brk0', 1.1], ['jc_nut1']] },
  lancer:     { mat: 'chitin', hit: [['jc_nut2'], ['jc_nut3'], ['jc_egg0']], die: [['jc_brk0'], ['jc_nut2']] },
  grub:       { mat: 'wax',    hit: [['jo_mud'], ['jc_egg1'], ['jo_sq0']], die: [['jo_burst0'], ['jc_egg1', 0.9]] },
  nurse:      { mat: 'chitin', hit: [['jc_nut1', 0.96], ['jc_nut4'], ['jc_egg2']], die: [['jc_brk1'], ['jc_nut4']] },
  dangler:    { mat: 'chitin', hit: [['jc_nut0'], ['jc_nut5'], ['jc_egg1']], die: [['jc_brk1', 0.95], ['jc_nut0', 0.9]] },
  spiderling: { mat: 'chitin', hit: [['jc_nut3', 1.15], ['jc_nut5', 1.15], ['jc_egg2', 1.15]], die: [['jc_brk2', 1.15], ['jc_nut5', 1.1]] },
  jumper:     { mat: 'chitin', hit: [['jc_nut2', 1.05], ['jc_nut4', 1.05], ['jc_egg1', 1.05]], die: [['jc_brk2'], ['jc_nut3']] },
  trapdoor:   { mat: 'chitin', hit: [['jc_nut0', 0.9], ['jc_nut2', 0.9], ['hk_plate_light_0']], die: [['jc_brk0', 0.9], ['jc_brk2', 0.9]] },
  orbweaver:  { mat: 'chitin', hit: [['jc_nut4', 0.95], ['jc_nut5', 0.95], ['jc_egg0', 0.95]], die: [['jc_brk1'], ['jc_brk2']] },
  huntsman:   { mat: 'chitin', hit: [['jc_nut1'], ['jc_nut3'], ['jc_egg2', 0.95]], die: [['jc_brk0'], ['jc_brk1', 1.05]] },
};
// the guardians: their blows ring through 'bosshit_<kind>' (HIT_BANK keeps the ones that were already
// their own; these replace the ones that were shared), and each breaks in its own material
const JUICE_BOSS = {
  glitch:     { mat: 'metal',   die: [['jm_scrap6', 0.85], ['jm_scrap7', 0.85]] },
  brood:      { mat: 'metal',   hit: [['hk_metal_medium_0'], ['hk_metal_medium_1'], ['hk_generic_light_0', 0.9]], die: [['jm_scrap3', 1.05], ['jm_scrap5', 1.05]] },
  atlas:      { mat: 'slag',    hit: [['hk_bell_heavy_0'], ['hk_bell_heavy_1'], ['js_sizz0']], die: [['jb_bell', 0.9], ['js_brk0']] },
  zero:       { mat: 'ice',     die: [['ji_shat0', 0.9], ['ji_shat1', 0.9], ['ji_ice1', 0.85]] },
  prism:      { mat: 'crystal', die: [['jg_shat0'], ['jg_shat1']] },
  mother:     { mat: 'ichor',   hit: [['jo_slime0'], ['jo_slime1'], ['jo_sq1', 0.9]], die: [['jo_burst1', 0.85], ['jo_slime0', 0.85]] },
  alpha:      { mat: 'plate',   die: [['al_yelp', 0.88], ['al_fall']] },
  horn:       { mat: 'plate',   hit: [['hk_plate_heavy_0', 0.86], ['hk_plate_heavy_1', 0.86], ['js_rock1', 0.9]], die: [['js_rock0', 0.85], ['al_fall', 0.85]] },
  hoarfrost:  { mat: 'ice',     hit: [['ji_ice0', 0.8], ['ji_ice2', 0.8], ['jg_hit1', 0.7]], die: [['ji_shat0', 0.9], ['al_fall', 0.8]] },
  mirejaw:    { mat: 'plate',   hit: [['hk_plate_heavy_2', 0.85], ['jo_mud', 0.8], ['hk_punch_heavy_1', 0.9]], die: [['al_fall', 0.8], ['jo_mud', 0.8]] },
  waxward:    { mat: 'wax',     hit: [['jc_egg2', 0.9], ['jo_sq1'], ['jc_nut5', 0.9]], die: [['jo_burst0', 0.9], ['jc_brk1', 0.9]] },
  widowloom:  { mat: 'chitin',  hit: [['jc_nut3', 0.9], ['jc_egg1', 0.9], ['hk_punch_heavy_2']], die: [['jc_brk0', 0.85], ['jc_brk1', 0.85], ['jc_brk2', 0.85]] },
  venomspire: { mat: 'chitin',  hit: [['jc_nut4', 0.86], ['jc_egg0', 0.86], ['hk_plate_heavy_2', 0.9]], die: [['jc_brk2', 0.8], ['jc_egg0', 0.8]] },
  chime:      { mat: 'metal',   die: [['jb_bellbrk'], ['jb_bell', 1.1]] },
  carrier:    { mat: 'metal',   hit: [['hk_metal_medium_1', 1.05], ['hk_metal_medium_2', 1.05], ['hk_plate_light_0']], die: [['jm_scrap0', 1.05], ['jm_scrap7', 1.05]] },
  moth:       { mat: 'slag',    hit: [['js_sizz1'], ['hk_plate_medium_0', 1.05], ['hk_generic_light_2']], die: [['js_brk2', 1.05], ['js_brk1', 1.05]] },
  lattice:    { mat: 'crystal', hit: [['hk_glass_light_1'], ['hk_glass_light_2'], ['ji_crk1']], die: [['jg_shat1', 1.05], ['ji_shat0', 1.05]] },
  lens:       { mat: 'crystal', hit: [['hk_glass_medium_0', 1.05], ['jg_hit0'], ['jg_hit1']], die: [['jg_shat0', 1.1], ['jg_hit1', 0.9]] },
};
// THE GUARDIANS' WIND-UPS, RECORDED (owner, 2026-11-27, the fights are heard as real things): each was
// an oscillator line (audio.js CUE tell_<kind>); now its own material, still climbing — the rise is what
// says how long is left (tests/cuefamily.cjs, the rise law) — [take, rate it starts at, rate it ends on]
const JUICE_TELLS = {
  tell_glitch: ['fz_tlion', 0.92, 1.18], tell_brood: ['fz_thawk', 0.94, 1.22], tell_atlas: ['fz_tbell', 0.8, 1.6],
  tell_zero: ['fz_tice', 0.8, 1.8], tell_prism: ['fz_tglass', 0.96, 1.32], tell_mother: ['fz_tslime', 0.72, 1.6],
};
// HER FEET (step: a pair of takes, or null where the shipped pair already says that ground)
const JUICE_SURF = {
  grass: { step: null, land: [['jf_grass_land']], dash: [['jf_grass_dash']], dust: ['#6f9a4a', '#9bc26a', '#6b5a44'], shape: 'blade', grav: 520 },
  metal: { step: null, land: [['jf_metal_land']], dash: [['jf_metal_dash']], dust: ['#8a96a4', '#c7d0da', '#ffd9a0'], shape: 'grit', grav: 620, spark: '#ffd9a0' },
  rock:  { step: null, land: [['jf_rock_land']], dash: [['jf_rock_dash']], dust: ['#8a8278', '#a89f92', '#5e5850'], shape: 'grit', grav: 640 },
  slag:  { step: ['jf_slag_step1', 'jf_slag_step2'], land: [['jf_slag_land']], dash: [['jf_slag_dash']], dust: ['#2e2622', '#4a3a30', '#3a2e28'], shape: 'grit', grav: 660, spark: '#ff9430' },
  ice:   { step: null, land: [['jf_ice_land']], dash: [['jf_ice_dash']], dust: ['#eaf8ff', '#bfe6f7', '#d6f1fb'], shape: 'puff', grav: 180 },
  org:   { step: null, land: [['jf_org_land']], dash: [['jf_org_dash']], dust: ['#8a4a7a', '#c07ab0', '#5a2a50'], shape: 'drop', grav: 700 },
  silk:  { step: ['jf_silk_step1', 'jf_silk_step2'], land: [['jf_silk_land']], dash: [['jf_silk_dash']], dust: ['#e8e4f0', '#c8c4d8', '#f2f0f8'], shape: 'fibre', grav: 60 },
  sand:  { step: ['jf_sand_step1', 'jf_sand_step2'], land: [['jf_sand_land']], dash: [['jf_sand_dash']], dust: ['#d8c08a', '#b89a62', '#efdcae'], shape: 'puff', grav: 260 },
};
// the shipped step pairs, per surface (audio.js FEET KNOW THE FLOOR)
const JUICE_STEP0 = { ice: ['hz_stepice1', 'hz_stepice2'], rock: ['hz_steprock1', 'hz_steprock2'], grass: ['hz_stepgrass1', 'hz_stepgrass2'],
  org: ['hz_steporg1', 'hz_steporg2'], metal: ['hz_step1', 'hz_step2'] };
// rooms whose floor is sand (VENOMSPIRE's floor: "broad sand-and-stone", js/hum-world.js)
const JUICE_SAND_ROOMS = { F7: 1 };

// ---- the registration: files, cues ---------------------------------------------------------------
(function juiceInstall() {
  if (typeof MEDIA_SRC !== 'undefined' && MEDIA_SRC.audio)
    // (the pack's yelp and the guardians' wind-ups carry the prefixes of the voices they join — al_ the
    // wolves', fz_ the foes' foley — so whatever loads a fight's voices loads these with them)
    for (const k in JUICE_RMS) if (/^(j[a-z]_|al_yelp2$|al_fall$|fz_t)/.test(k) && !MEDIA_SRC.audio[k]) MEDIA_SRC.audio[k] = 'assets/sfx/juice/' + k + '.ogg';
  if (typeof FIGHT_VOICE === 'undefined') return;
  const takes = (L, lv) => L.map(r => juiceTake(r[0], lv, r[1] || 1));
  for (const k in JUICE_KINDS) {
    const J = JUICE_KINDS[k];
    if (J.hit) FIGHT_VOICE['hit_k_' + k] = takes(J.hit, JUICE_LV.hit);
    if (J.die) FIGHT_VOICE['edie_' + k] = takes(J.die, JUICE_LV.die);
  }
  for (const k in JUICE_BOSS) {
    const J = JUICE_BOSS[k];
    if (J.hit) FIGHT_VOICE['bosshit_' + k] = takes(J.hit, JUICE_LV.hit);
    if (J.die) FIGHT_VOICE['edie_' + k] = takes(J.die, JUICE_LV.die);
  }
  for (const n in JUICE_TELLS) { const T = JUICE_TELLS[n]; FIGHT_VOICE[n] = [juiceTake(T[0], JUICE_LV.tell, T[1], T[2])]; }
  for (const s in JUICE_SURF) {
    const S = JUICE_SURF[s];
    FIGHT_VOICE['jland_' + s] = takes(S.land, JUICE_LV.land);
    FIGHT_VOICE['jdash_' + s] = takes(S.dash, JUICE_LV.dash);
    if (S.step) FIGHT_VOICE['jstep_' + s] = S.step.map(k => juiceTake(k, JUICE_LV.step));
  }
})();

// ---- who is what ---------------------------------------------------------------------------------
function juiceKey(e) {
  if (!e) return null;
  if (typeof Boss !== 'undefined' && e instanceof Boss) return e.kind;
  if (typeof YardWinch !== 'undefined' && e instanceof YardWinch) return 'winch';
  if (typeof isWolf === 'function' && isWolf(e)) return 'wolf';
  if (typeof isCheetah === 'function' && isCheetah(e)) return typeof kbVoice === 'function' ? kbVoice(e, 'cat', 'wolf') : 'cat';
  return e.kind;
}
function juiceRow(e) {
  const k = juiceKey(e);
  if (!k) return null;
  return (typeof Boss !== 'undefined' && e instanceof Boss) ? JUICE_BOSS[k] || null : JUICE_KINDS[k] || null;
}
function juiceMatOf(e) {
  if (typeof isHero === 'function' && isHero()) return null;
  const J = juiceRow(e);
  return J ? J.mat : null;
}
function juiceFlashCol(e) {
  const m = juiceMatOf(e);
  return (m && JUICE_MAT[m]) ? JUICE_MAT[m].flash : '#ffffff';
}
// the cue a blow on it plays (entities.js foeHitSound asks this first); null keeps the fight's own
function juiceHitCue(e, big) {
  if (typeof isHero === 'function' && isHero()) return null;
  const k = juiceKey(e);
  if (big) return null;                                   // a guardian: 'bosshit_<kind>' (overridden above where it was shared)
  return (JUICE_KINDS[k] && JUICE_KINDS[k].hit) ? 'hit_k_' + k : null;
}
function juiceDieCue(e) {
  const k = juiceKey(e);
  return (k && FIGHT_VOICE['edie_' + k]) ? 'edie_' + k : null;
}

// ---- the debris ----------------------------------------------------------------------------------
// the piece-colours of a body: a hive body's are its own paint (HUM_PAL), the rest its material's
function juiceBits(e, mat) {
  const M = JUICE_MAT[mat];
  if (mat === 'chitin' && e && typeof HUM_PAL !== 'undefined' && HUM_PAL[e.kind]) { const P = HUM_PAL[e.kind]; return [P.plate, P.dark, P.hi]; }
  return M.bits;
}
// a few streaks of what rides along (embers, frost, volts): NOT debris (no `metal`), never white
function juiceAcc(x, y, n, acc, away, spd) {
  const C = JUICE_ACC[acc]; if (!C || typeof addPart !== 'function') return;
  for (let i = 0; i < n; i++) {
    const a = away ? (away > 0 ? juiceRnd(-1.1, 0.5) : Math.PI + juiceRnd(-0.5, 1.1)) : juiceRnd(0, Math.PI * 2), s = juiceRnd(0.3, 1) * (spd || 220);
    const p = addPart(x + juiceRnd(-4, 4), y + juiceRnd(-4, 4), Math.cos(a) * s, Math.sin(a) * s - (acc === 'ember' ? 60 : 0), juiceRnd(0.25, 0.6),
      C[i % C.length], juiceRnd(1.4, 2.6), acc === 'ember' ? -40 : acc === 'mist' ? 30 : 200, true);
    if (p) p.mat = acc;
  }
}
// A STRUCK BODY ANSWERS IN ITS OWN STUFF: called after the shared impact (combatImpact) — the shudder
// of a body that cannot be thrown, the accent of its kingdom or its material
function juiceStruck(e, x, y, move) {
  if (!e || e.rescued || e.tame || e.st === 'purified') return;
  if (typeof isHero === 'function' && isHero()) return;
  const mat = juiceMatOf(e); if (!mat) return;
  const now = performance.now(), big = typeof Boss !== 'undefined' && e instanceof Boss;
  const from = typeof player !== 'undefined' && player ? player.x + (player.w || 0) / 2 : x;
  const away = Math.sign((e.x + (e.w || 0) / 2) - from) || 1;
  // A SHUDDER: every body gives under a blow — the thrown ones are thrown as well; a bolted one, a
  // guardian too heavy to throw, shakes where it stands (drawn only: it moves nothing in the fight)
  e.juiceJolt = now + (big ? 120 : 150); e.juiceJoltAt = now; e.juiceJoltDir = away;
  if (typeof infEyeReduced === 'function' && infEyeReduced()) return;
  // its own impact, generated (juicefx '<mat>.impact'): thrown the way the blow went
  juicePic(mat + '_impact', x, y, { h: big ? 150 : 100, flip: away < 0 });
  const M = JUICE_MAT[mat];
  const acc = M.acc || (mat === 'metal' || mat === 'plate' ? JUICE_ZONE_ACC[G.roomDef && G.roomDef.zone] : null);
  if (acc) juiceFx(() => juiceAcc(x, y, big ? 6 : 4, acc, away, 240));
}
// A BODY FALLS IN ITS OWN STUFF: dies, breaks or is bound — debris of what it is made of, thrown the
// way the blow went, and (when nothing has said it yet) its own recorded fall
function juiceFall(e, kx, say) {
  if (!e || (typeof isHero === 'function' && isHero())) return;
  const mat = juiceMatOf(e); if (!mat) return;
  const now = performance.now();
  if (e._juiceFellAt && now - e._juiceFellAt < 2500) return;
  e._juiceFellAt = now;
  if (say) { const c = juiceDieCue(e); if (c && typeof sfx === 'function') juiceDice(() => sfx(c)); }
  const hb = typeof hurtBoxOf === 'function' ? hurtBoxOf(e) : e;
  const cx = hb.x + hb.w / 2, cy = hb.y + hb.h / 2, big = typeof Boss !== 'undefined' && e instanceof Boss;
  const away = Math.sign(kx || 0) || 0;
  if (G.artProbe || (typeof infEyeReduced === 'function' && infEyeReduced())) return;
  // the debris itself: as many pieces as a body this size breaks into, under the shared cap
  const n = big ? 26 : Math.round(clamp(8 + (hb.w * hb.h) / 260, 10, 20));
  juiceFx(() => juiceDice(() => { for (let i = 0; i < 2; i++) metalBurst(cx + juiceRnd(-hb.w * 0.25, hb.w * 0.25), cy + juiceRnd(-hb.h * 0.2, hb.h * 0.2), Math.ceil(n / 2), true, away, mat, e); }));
  const M = JUICE_MAT[mat];
  if (M.acc) juiceFx(() => juiceAcc(cx, cy, big ? 14 : 8, M.acc, away, 300));
  // its own break, generated (juicefx '<mat>.break'), the size of the body that breaks
  juicePic(mat + '_break', cx, cy, { h: big ? 240 : clamp(hb.h * 1.6, 110, 180), flip: away < 0 });
  if (big && typeof cam !== 'undefined') cam.shake = Math.max(cam.shake || 0, 6);
}
// THE BIG PICTURES (docs/logbook/web/juicefx.md, cut by tools/fxsheets.py into js/bossvfx.js's table as
// jfx_*): played as light over the code-drawn debris, never round a body. Says whether it was asked for.
function juicePic(name, x, y, o) {
  if (typeof bossVfx !== 'function' || typeof BOSS_VFX === 'undefined' || !BOSS_VFX['jfx_' + name]) return false;
  if (typeof G !== 'undefined' && G.artProbe) return false;
  return !!bossVfx('jfx_' + name, x, y, o);
}
// the colour a guardian's own break burst takes (entities.js Boss.die: it was white)
function juiceBreakCol(e) {
  const m = juiceMatOf(e);
  return m ? JUICE_MAT[m].bits[0] : (typeof PAL !== 'undefined' && G.roomDef ? PAL[G.roomDef.zone].glow : '#9fb8c8');
}

// ---- HER FEET ------------------------------------------------------------------------------------
// the ground she stands on: the tile under her feet first (a deck is metal), a floor web, then the
// room (its silk, its sand, its ice, its indoors, its kingdom)
function juiceSurface(p) {
  p = p || (typeof player !== 'undefined' ? player : null);
  const rd = (typeof G !== 'undefined' && G.roomDef) || {};
  if (p && typeof tileAt === 'function') {
    const tx = Math.floor((p.x + p.w / 2) / TILE), ty = Math.floor((p.y + p.h + 2) / TILE);
    if (tileAt(tx, ty) === '=') return 'metal';
  }
  if (p && G.webs) for (const w of G.webs) if (w.kind === 'floor' && !w.gone && p.x + p.w > w.x && p.x < w.x + w.w && Math.abs(p.y + p.h - w.y) < TILE) return 'silk';
  if (JUICE_SAND_ROOMS[G.roomId]) return 'sand';
  if (rd.silk) {
    if (rd.silkFrom == null || !p) { if (rd.silk >= 0.5) return 'silk'; }
    else { const tx = (p.x + p.w / 2) / TILE; if (tx >= rd.silkFrom) return 'silk'; }
  }
  if (rd.ice || (G.iceT || 0) > 0 || rd.zone === 'D') return 'ice';
  if (rd.indoor) return 'metal';
  if (rd.zone === 'C') return 'slag';
  if (rd.zone === 'E' || rd.zone === 'F') return 'org';
  if (rd.cave || rd.grotto || rd.zone === 'X') return 'rock';
  if (rd.zone === 'A') return 'grass';
  return 'metal';
}
// the step pair she plays on this surface (audio.js asks it)
function juiceStepPair(s) {
  const S = JUICE_SURF[s];
  return (S && S.step) ? S.step : JUICE_STEP0[s] || JUICE_STEP0.metal;
}
// the colour of the ground she lands on (her landing's own burst takes it)
function juiceDustCol() { const S = JUICE_SURF[juiceSurface()]; return S ? S.dust[0] : '#9fb8c8'; }
// what she kicks up: a step a puff, a landing a spray, a dash a wake thrown behind her
function juiceDust(kind, x, y, dir, power) { return juiceFx(() => juiceDust0(kind, x, y, dir, power)); }
function juiceDust0(kind, x, y, dir, power) {
  if (typeof isHero === 'function' && isHero()) return false;
  if (typeof addPart !== 'function' || G.artProbe) return false;
  const s = juiceSurface(), S = JUICE_SURF[s]; if (!S) return false;
  const n = kind === 'land' ? Math.round(6 + 8 * (power || 0.5)) : kind === 'dash' ? 9 : 3;
  const spd = kind === 'land' ? 70 + 90 * (power || 0.5) : kind === 'dash' ? 160 : 45;
  for (let i = 0; i < n; i++) {
    let vx, vy;
    if (kind === 'dash') { vx = -(dir || 1) * juiceRnd(0.4, 1) * spd; vy = -juiceRnd(30, 110); }
    else if (kind === 'land') { const side = i % 2 ? 1 : -1; vx = side * juiceRnd(0.3, 1) * spd; vy = -juiceRnd(25, 90) * (S.shape === 'puff' ? 0.7 : 1); }
    else { vx = -(dir || 1) * juiceRnd(0.2, 1) * spd * 0.6 + juiceRnd(-15, 15); vy = -juiceRnd(15, 55); }
    const p = addPart(x + juiceRnd(-6, 6), y - juiceRnd(0, 3), vx, vy, juiceRnd(0.25, kind === 'step' ? 0.4 : 0.6), S.dust[i % S.dust.length],
      S.shape === 'puff' ? juiceRnd(2.5, 4.5) : juiceRnd(1.6, 3), S.grav, false);
    if (p) { p.surf = s; p.fx = S.shape; p.angle = juiceRnd(0, 3); p.spin = juiceRnd(-8, 8); }
  }
  // the ground's own dust, generated (juicefx 'dust.<surface>'), standing on the ground at her feet
  if (kind !== 'step') juicePic('dust_' + s, x, y, { h: kind === 'land' ? 40 + 34 * (power || 0.5) : 42, flip: kind === 'dash' && (dir || 1) > 0 });
  // a dash or a hard landing on metal or slag strikes a few sparks
  if (S.spark && kind !== 'step') for (let i = 0; i < 3; i++) {
    const p = addPart(x + juiceRnd(-6, 6), y - 1, -(dir || 1) * juiceRnd(80, 260) * (kind === 'land' ? juiceRnd(-1, 1) : 1), -juiceRnd(40, 160), juiceRnd(0.15, 0.3), S.spark, juiceRnd(1.2, 2), 500, true);
    if (p) p.surf = s;
  }
  return true;
}
// her landing and dash, layered OVER the boot and the whoosh (audio.js 'land' / 'dash'): the ground's own
function juiceFeet(kind) {
  if (typeof isHero === 'function' && isHero()) return false;
  const s = juiceSurface();
  return juiceDice(() => fightVoice('j' + kind + '_' + s));
}

// ---- the hooks -----------------------------------------------------------------------------------
(function juiceHooks() {
  if (typeof loadRoom === 'function') { const lr = loadRoom; loadRoom = function () { partsFx.length = 0; return lr.apply(this, arguments); }; }
  // A BLOW SOUNDS LIKE WHAT IT HIT: every body's own recorded set first (wrapped last, over the hive's
  // own answer, which gave a bee and a wasp the same wing and every spider the machines' metal)
  if (typeof foeHitSound === 'function') {
    const fh = foeHitSound;
    foeHitSound = function (e, big) {
      const base = fh.apply(this, arguments), jc = juiceHitCue(e, big);
      if (jc) JUICE_HITBASE[jc] = base;
      return jc || base;
    };
  }
  if (typeof combatImpact === 'function') {
    const ci = combatImpact;
    combatImpact = function (e, x, y, move) { const r = ci.apply(this, arguments); try { juiceStruck(e, x, y, move); } catch (er) {} return r; };
  }
  // THE SHUDDER, drawn: a few pixels along the blow and back, inside 150 ms of real time — the body
  // gives under the blade, then stands where it stood (nothing in the fight moves)
  if (typeof foeDraw === 'function') {
    const fd = foeDraw;
    foeDraw = function (c, e) {
      const until = e && e.juiceJolt || 0, now = performance.now();
      if (until > now && !e.dead && !G.artProbe) {
        const k = (until - now) / Math.max(1, until - e.juiceJoltAt);
        const dx = Math.sin((1 - k) * Math.PI * 3) * k * ((typeof Boss !== 'undefined' && e instanceof Boss) ? 3 : 4) * (e.juiceJoltDir || 1);
        c.save(); c.translate(dx, 0);
        try { return fd.apply(this, arguments); } finally { c.restore(); }
      }
      return fd.apply(this, arguments);
    };
  }
  // A FALL — death, break or binding: a story body is BOUND by her blow (Enemy.die), not killed,
  // and that is its fall; it was silent and threw nothing
  const wrapDie = (proto) => {
    const d = proto.die;
    proto.die = function (kx, ky) {
      const was = !!(this.dead || this.disabled);
      const r = d.apply(this, arguments);
      if (!was && (this.dead || this.disabled)) { try { juiceFall(this, kx, !this._juiceSaid); } catch (er) {} }
      return r;
    };
  };
  if (typeof Enemy !== 'undefined') wrapDie(Enemy.prototype);
  if (typeof YardWinch !== 'undefined' && Object.prototype.hasOwnProperty.call(YardWinch.prototype, 'die')) wrapDie(YardWinch.prototype);
  // ...and a guardian: whether it dies, kneels to the question, goes down on its knees or is purified,
  // the blow that ends it breaks it open in its own material and says so
  if (typeof Boss !== 'undefined') {
    const bd = Boss.prototype.die;
    Boss.prototype.die = function () {
      // (asked BEFORE the call: a guardian that kneels, goes down or is purified is given back hp there)
      const was = !!this.dead, ended = (this.hp || 0) <= 0 || this.forceKill,
        live = !this.meet && !this.purified && !(typeof isHero === 'function' && isHero());
      const r = bd.apply(this, arguments);
      if (live && !was && (ended || this.dead)) { try { juiceFall(this, 0, true); } catch (er) {} }
      return r;
    };
  }
  // A WIND-UP IS HEARD: a body whose wind-up began this step and said nothing gets the learned tell
  // (the shared rising family, audio.js 'tell' — recorded); a body that said its own keeps its own
  if (typeof Enemy !== 'undefined') {
    const up = Enemy.prototype.update;
    Enemy.prototype.update = function (dt) {
      const w0 = juiceWind(this), n0 = JUICE_TOLD.n;
      const r = up.apply(this, arguments);
      if (!this.dead && !this.disabled && !this.calm && w0 <= 0 && juiceWind(this) > 0 && JUICE_TOLD.n === n0
          && !(typeof isHero === 'function' && isHero()) && typeof sfx === 'function') juiceDice(() => sfx('tell'));
      return r;
    };
  }
  if (typeof sfx === 'function') {
    const sf = sfx;
    sfx = function (n) {
      if (JUICE_TELL_SET[n] || (n && n.indexOf('tell') === 0)) JUICE_TOLD.n++;
      if (n && JUICE_OWN_CUE.test(n)) {
        // the sound this one replaced rolls its dice first (a blow's: its bank; a guardian's: its HIT_BANK row)
        if (n.indexOf('hit_k_') === 0) juiceDryCue(JUICE_HITBASE[n]);
        else if (n.indexOf('bosshit_') === 0) juiceDryCue(HIT_BANK[n] ? n : 'bosshit');
        const a = arguments, me = this; return juiceDice(() => sf.apply(me, a));
      }
      return sf.apply(this, arguments);
    };
  }
})();
// the wind-ups a body shows on its timers (js/entities.js drawEnemyTell reads the same ones)
function juiceWind(e) {
  return Math.max(e.coilT || 0, e.holdT || 0, e.crouchT || 0, (e.lockT || 0) > 0.05 ? e.lockT : 0, e.gatherT || 0,
    (e.hs && /^(peel|aim|rear|coil|pluck|lift|poise|windprep|crouch)$/.test(e.hs)) ? 1 : 0,
    // the blob's drip: its body sags before the pool lets go (entities.js THE DRIP HAS A TELL) — heard
    // once it has seen her, so a room of blobs is not a room of warnings
    (e.kind === 'blob' && e.aware && (e.drip0 || 0) > 0) ? e.drip0 : 0);
}
const JUICE_TOLD = { n: 0 };
// the cues the juice owns (its takes are picked on its own dice)
const JUICE_OWN_CUE = new RegExp('^(hit_k_|edie_|jland_|jdash_|jstep_|bosshit_('
  + Object.keys(JUICE_BOSS).filter(k => JUICE_BOSS[k].hit).join('|') + ')$)');
const JUICE_TELL_SET = { wolf_snarl: 1, hum_peel: 1, hum_aim: 1, hum_rear: 1, hum_coil: 1, hum_pluck: 1, hum_lid: 1,
  lumen: 1, vent: 1, castice: 1, snarecast: 1, shard: 1, patch: 1, lob: 1, cat_leap: 1 };
