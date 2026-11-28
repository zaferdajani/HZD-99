// THE HUM'S ARENAS, STOOD IN FOR THE TESTS. The rooms F3 (WAXWARD's hall), F5 (WIDOWLOOM's hall) and
// F7 (VENOMSPIRE's chamber) are built by the WORLD builder (js/hum-world.js, docs/HUM_BUILD.md). Until
// they are in this tree a test plays each boss in a minimal arena of the contract's shape: one long
// floor, the frame's walls, and for the widow a roof to hang from. When the real rooms exist they are
// used as they are (nothing here replaces a room that is defined).
//   const { SETUP, HUM_ROOM, HUM_FLAGS } = require('./hum-arenas.cjs');
//   await page.evaluate(SETUP);
const SETUP = `(() => {
  if (typeof ROOMS === 'undefined') return 'no ROOMS';
  const Z = (typeof PAL !== 'undefined' && PAL.F) ? 'F' : 'X';
  const out = [];
  const mk = (id, w, h, boss, tx, extra) => {
    if (ROOMS[id]) { out.push(id + ':real'); return; }
    ROOMS[id] = { zone: Z, cave: 1, w, h, exits: {}, ents: [['boss', tx, h - 2, boss]], humStandIn: 1,
      build(g) { frame(g); if (extra) extra(g); } };
    out.push(id + ':stand-in');
  };
  mk('F3', 46, 17, 'waxward', 34);
  mk('F5', 42, 18, 'widowloom', 24, g => { hline(g, 1, 40, 1, '#'); });
  mk('F7', 54, 17, 'venomspire', 38);
  return out.join(' ');
})()`;
const HUM_ROOM = { waxward: 'F3', widowloom: 'F5', venomspire: 'F7' };
// where she is when she reaches them: the joined purifier, the dash, the double jump, every kingdom before
const HUM_FLAGS = { crystal: 1, crystal2: 1, connector: 1, bossGlitch: 1, bossBrood: 1, bossAtlas: 1, bossZero: 1, bossPrism: 1, alpha: 1, bossHorn: 1, ghWon: 1 };
const HUM_ABIL = { dash: 1, djump: 1, wall: 1 };
module.exports = { SETUP, HUM_ROOM, HUM_FLAGS, HUM_ABIL };
