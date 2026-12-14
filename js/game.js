// CLAWBYTE — main loop, states, HUD, menus, save
const cv = document.getElementById('cv');
let c = cv.getContext('2d');
const mainCtx = c;
const SAVE_KEY = 'clawbyte_save', META_KEY = 'clawbyte_meta';
const GAME_VERSION = 'CLAWBYTE v4.5';
// THE STUDIO (owner, 2026-09-10): "VibeSolutions ... the name using to become
// my creating company name. I will add all the projects all the released and
// published projects to be from this name."
//
// ONE CONSTANT, EVERY SURFACE. The name goes on the screens the player can
// stop and read — the title and the pause card — and on the pages themselves
// (build.cjs puts it in the author meta and the structured data). It is a
// proper noun, so it is NOT an i18n key: the company is called the same thing
// in Arabic as it is in English, and routing it through t() would invite a
// translation of a trademark.
const STUDIO = 'VibeSolutions';
// ---- update checker ----
// The page re-fetches its own source bypassing the cache and compares the
// build stamp, so a stale home-screen copy is told a newer one exists.
function checkForUpdate() {
  if (G.updateReady) return;
  try {
    fetch(location.href.split('?')[0], { cache: 'reload' })
      .then(r => r.ok ? r.text() : null)
      .then(txt => {
        if (!txt) return;
        // the build id is injected by build.cjs on every build; dev.html has
        // none, so the dev page never self-refreshes
        const m = txt.match(/BUILD_ID\s*=\s*["']([^"']+)["']/);
        const mine = (typeof window !== 'undefined' && window.BUILD_ID) || null;
        if (m && mine && m[1] !== mine) {
          G.updateReady = (txt.match(/GAME_VERSION\s*=\s*'([^']+)'/) || [0, 'update'])[1];
          G.updateStamp = Date.now();
        }
      })
      .catch(() => {});
  } catch (e) {}
}
// The home-screen copy updates itself: re-check when the app is resumed from the
// home screen and every ten minutes while open; when an update exists and you
// are on the title screen — nothing to lose — it applies on its own.
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) checkForUpdate();
  });
  setInterval(checkForUpdate, 10 * 60 * 1000);
  setTimeout(checkForUpdate, 4000);
}
function applyUpdate() {
  try {
    const base = location.href.split('#')[0].replace(/[?&]_v=\d+/, '');
    location.replace(base + (base.indexOf('?') >= 0 ? '&' : '?') + '_v=' + (G.updateStamp || 1));
  } catch (e) { location.reload(); }
}

const CRESTS = { claws: 2, over: 2, plate: 2, magnet: 1, siphon: 1, phantom: 2, sprint: 1, ground: 2, nine: 3 };
// ===========================================================================
// CRESTS THAT CHANGE HOW SHE FIGHTS (handoff Part 2 C1; owner, 2026-10-12:
// "expensive crests should change how she fights, give her something tangible
// that helps in the game... applicable for all weapons, whether it's claw,
// sword, double sword, etc.").
//
// A seal is a dead unit's certified rating (docs/CRESTS.md), and a rating is a
// way of moving. Every seal that takes TWO OR MORE units of port width carries
// an ATTACK BLOCK as well as its passive: a set of multipliers laid over her
// swing at ONE place, so the same block shapes the bare claws, the single
// sword, the twin blades and the joined blade identically, and NOSTOS's hero
// through the same Player code. The one-socket seals (magnet, siphon, sprint)
// stay passives: a courier's sprint was rated to run, not to fight.
//
//   t       the swing's ACTIVE window (0.15 s) and its drawn clock (0.24 s)
//   cd      her RECOVERY after each beat (0.26 / 0.23 / 0.33 s). Overclock's
//           own passive x0.7 still applies on top: the passive is kept
//   R       REACH: how far in front of her the cut's FAR EDGE lands (Player.hitbox)
//   half    WIDTH: the cut's half-height across the aim (Player.hitbox)
//   kb      knockback of the swing rows (ATTACKS.slash / .finisher, crest: 1)
//   freeze  hit-stop of the swing rows
//   step    how far each grounded beat carries her in (96 / 230 px/s)
//   recoil  how hard her own blow pushes her back (62 / 130 px/s)
//   chain   3: jab, jab, finisher. 2: every second beat is the finisher
//   down    'diag': the air down-strike goes down-forward at 45 degrees and
//           its pogo carries her on over what it struck
//   shape   which authored hit shape (js/hitshape.js) each beat uses
//   tint    the colour of the cut she draws on the slash layer. Measured
//           against every reserved hue in docs/combat/GLOBAL_REGISTRY.md §2
//           (ΔE > 30) by tests/crestfight.cjs
//
// Every block is a TRADE, never a pure upgrade: whatever it gives (reach,
// width, push, speed, ground) it pays for in recovery, reach or push. A fixed
// blow (ATTACKS rows with `flat`: the parry counter, Volt Soar) and the charged
// moves (burst, swirl, the thrown blade) are their own moves and stay fixed.
//
// ONE STYLE AT A TIME. If she wears several, the seal taking the most port
// width sets it; between equals, the one she seated first (crestStyle). Gear
// marks that row "sets your fighting style". tests/crestfight.cjs swings every
// block with every weapon form through real input and measures all of it.
// ===========================================================================
const CREST_ATTACK = {
  // the cutter's rating: the edge goes further and pays in width and recovery
  claws:   { t: 1,   cd: 1.15, R: 1.25, half: 0.9,  kb: 1,    freeze: 1,   step: 1,   recoil: 1, chain: 3, down: 'straight',
             shape: { slash: 'reach', finisher: 'reach' }, tint: '#2dff1e' },
  // the wall-walker's rating: a slower, wider, heavier slam and a diagonal pogo
  plate:   { t: 1.2, cd: 1.25, R: 1,    half: 1.35, kb: 1.4,  freeze: 1.3, step: 1,   recoil: 1, chain: 3, down: 'diag',
             shape: { slash: 'slam', finisher: 'slam' }, tint: '#5c7aa8' },
  // the actuator's rating: quicker, shorter, lighter swipes
  over:    { t: 0.8, cd: 1,    R: 0.85, half: 1,    kb: 0.75, freeze: 0.6, step: 1,   recoil: 1, chain: 3, down: 'straight',
             shape: null, tint: '#ff9be0' },
  // the phase-dasher's rating: every cut lunges, a little shorter
  phantom: { t: 1,   cd: 1.1,  R: 0.9,  half: 1,    kb: 1,    freeze: 1,   step: 2.5, recoil: 1, chain: 3, down: 'straight',
             shape: null, tint: '#b8a0ff' },
  // the insulated unit's rating: planted feet, no step and no recoil, a
  // heavier shove from a stance that recovers slower
  ground:  { t: 1,   cd: 1.1,  R: 1,    half: 1.15, kb: 1.3,  freeze: 1,   step: 0,   recoil: 0, chain: 3, down: 'straight',
             shape: null, tint: '#16a596' },
  // the prototype's rating: a two-beat string — every second cut is the finisher
  nine:    { t: 1,   cd: 1,    R: 1,    half: 1,    kb: 1,    freeze: 1,   step: 1,   recoil: 1, chain: 2, down: 'straight',
             shape: null, tint: '#69872d' },
};
// Which worn seal sets her fighting style: the one taking the most port
// width; between equals, the one seated first. null: her own, uncertified.
function crestStyle(save) {
  const eq = (save || (typeof G !== 'undefined' && G.save) || {}).equip || [];
  let best = null;
  for (const id of eq) if (CREST_ATTACK[id] && (!best || CRESTS[id] > CRESTS[best])) best = id;
  return best;
}
function crestAttackOf(id) { return (id && CREST_ATTACK[id]) || null; }
// the plain-words line a crest's card adds about her attacks ('' for a seal
// that does not change them)
function crestFightText(id) { return CREST_ATTACK[id] ? t('cf_' + id) : ''; }
// a seal's whole card: what it does to her body, then what it does to her attacks
function crestCardText(id) { const f = crestFightText(id); return t('c_' + id + 'd') + (f ? ' ' + f : ''); }
// the seal's name as the screen she is on calls it (Gear names the coil)
function crestNameKey(id) { return id === 'phantom' && !isHero() ? 'gear_phase' : 'c_' + id; }
// For a WORN seal with an attack block: does it set her style, or which seal
// does? '' for anything else. The one-style rule, said where it applies.
function crestStyleNote(id, save) {
  const s = save || G.save;
  if (!CREST_ATTACK[id] || !s || (s.equip || []).indexOf(id) < 0) return '';
  const on = crestStyle(s);
  return on === id ? t('cf_active') : t('cf_held').replace('%s', t(crestNameKey(on)));
}
// wrapText breaks at spaces, and Chinese has none: a line that is still too
// wide is broken between characters, so a panel never runs out of its frame
function wrapCrest(str, maxW, size) {
  const out = [];
  for (const ln of wrapText(str, maxW, size)) {
    if (c.measureText(ln).width <= maxW) { out.push(ln); continue; }
    let cur = '';
    for (const ch of Array.from(ln)) {
      if (cur && c.measureText(cur + ch).width > maxW) { out.push(cur); cur = ch; } else cur += ch;
    }
    if (cur) out.push(cur);
  }
  return out;
}
const SHOP = [
  // SOMETHING SHE CAN ACTUALLY AFFORD. Every other line on this list costs more
  // than a whole kingdom's scrap, which meant a new player met the shop, read
  // seven prices they could not pay, and learned that money is a number that
  // goes up. The cell is deliberately cheap, deliberately repeatable, and
  // deliberately the thing HEALING runs on — so one purchase teaches the whole
  // economy: scratch a machine, take its scrap, turn it into volts, spend the
  // volts on a core.
  { id: 'cell', type: 'cell', cost: 12 },
  // PRICED TO BE CHOSEN BETWEEN (owner, 2026-11-16, with 632 scrap in the first
  // kingdom: "most of the things he has is affordable for now... I purchased
  // everything"). A shelf she can clear is not a shop, it is a pickup. Every
  // permanent line costs about half again what it did: one kingdom's scrap now
  // buys one or two of these, and which one is a decision.
  // ...AND DEARER AGAIN (owner, 2026-11-20: "things need to be more expensive
  // because it is easy to get shards in the game"): chapter one pays about 700,
  // and every line is about 1.6x what it was — one crest a kingdom, if that.
  { id: 'claws', type: 'crest', cost: 540 }, { id: 'over', type: 'crest', cost: 580 },
  { id: 'plate', type: 'crest', cost: 740 }, { id: 'siphon', type: 'crest', cost: 520 },
  { id: 'sprint', type: 'crest', cost: 450 },
  { id: 'slot', type: 'slot', cost: 990 }, { id: 'core', type: 'core', cost: 1600 },
  // ONE MORE HORN-STAR (owner, 2026-11-20: "shooting one ... can be upgraded at
  // the shop into becoming shooting 2 and 3 and 4. Until it reaches the
  // maximum"). GRAVEHORN's suit fires one; each upgrade adds one, up to four.
  { id: 'volley', type: 'volley', get cost() { return SHOP_VOLLEY[Math.min(SHOP_VOLLEY.length - 1, shardLevel() - 1)]; } },
  // THE PACK LADDER (owner, 2026-11-25: "Improving this skill by spending shards at certain NPCs";
  // 2026-11-26: the stronger wolf, then the Alpha himself). ONE row: always the next rung Ratchet
  // sells — A STRONGER WOLF, CALL THE ALPHA, THE ALPHA'S HOWL (js/packtree.js ptNextRatchet; prices
  // measured: docs/OWNER_ORDERS.md, tests/pack-prices.cjs). The ride is on the Tinker's shelf.
  { id: 'packup', type: 'packup', get cost() { return typeof ptShelfCost === 'function' ? ptShelfCost() : 700; } },
];
const BENCH_ROOMS = ['A3', 'B3', 'D2', 'E2'];   // (D2: the archive's pod is at ZERO's door now — world.js, SAVE POINTS ARE FOR CRITICAL PLACES)

const G = {
  state: 'MENU', save: null, grid: null, roomId: '', roomDef: null,
  enemies: [], projs: [], pickups: [], statics: [], boss: null,
  trans: null, fade: 0, toasts: [], noticeQ: [], zoneToast: null, lastZone: '',
  menuIdx: 0, diffIdx: 1, pauseIdx: 0, crestIdx: 0, shopIdx: 0,
  dialog: null, deadT: 0, winT: 0, near: null, time: 0,
  hitStop: 0, flash: 0, rings: [], wrecks: [],
  recharge: null, coreFlash: null, coresFullT: 0, healToasted: false, bolt: null,
  updateReady: null, updateStamp: 0,
  // a0 is the birth alpha drawRings normalises against; col is an optional tint
  // for the halo (default: the room's own glow); seed salts the rim sparks so
  // two rings born in one frame do not spin in lockstep. Position-derived, so
  // it costs no randomness and a replayed frame draws the same ring.
  // NO RING ROUND ANY BODY (the ledger, 4x; owner 2026-11-21 on the purify scene, the
  // teal circle round NULLFANG). Sixteen callers fired an expanding ring of light centred
  // on a body — a blow, a parry, a roar, a death. The call stays so they need not change;
  // it draws nothing. The impact is carried by the ripple, the cracks, the shake and sound.
  addRing() {},
  // nothing speaks over the first meeting (manga-direction §6: the silence IS the beat)
  // A STORY LINE IS NOT A TOAST (js/overlay.js storyToast): the sentences the
  // story turns on become cards she acknowledges; the rest live long enough to
  // be read, and inside a menu they are said where the menu can show them.
  toast(text) {
    // AN EMPTY LINE IS NO TOAST (js/text-lite.js): a narration the screen
    // already shows was shortened to nothing, and a toast with a leftover
    // number ("  +10 IQ") is trimmed rather than drawn with its gap
    text = String(text == null ? '' : text).trim();
    if (!text) return;
    if (this.meet) return;
    if (typeof storyToast === 'function' && storyToast(text)) return;
    if (typeof menuMsgSet === 'function') menuMsgSet(text);
    // ...and it waits its turn behind a reward that is being said (G.notice): a line arriving while the
    // reward's lines are going by joins the end of them instead of stacking a second plate under one
    if ((this.noticeQ && this.noticeQ.length) || this.toasts.some(q => q.notice)) { this.noticeQ.push(text); return; }
    // ONE PLATE AT A TIME, every line (the lair's reward lines were the first; "Saved" stacked over "The
    // passage is open." was the same pile). A line already on screen or waiting is not said twice; a new one
    // waits for the plate to clear, and at most three wait — a fourth pushes out the stalest.
    if (this.toasts.some(q => q.text === text) || (this.toastWait || []).indexOf(text) >= 0) return;
    if (this.toasts.length) {
      const W = this.toastWait || (this.toastWait = []);
      W.push(text); if (W.length > 3) W.shift();
      return;
    }
    this.toasts.push({ text, t: typeof toastLife === 'function' ? toastLife(text) : 3 });
  },
  // A REWARD IS SAID ONE LINE AT A TIME (owner, 2026-12-06, of NULLFANG purified: a pile of reward lines
  // on the screen at once — "minimize all the text that we see"). What a guardian's purification pays out
  // in words is queued here and shown alone, each on its own plate for its reading time, after the cards
  // and the world's readout (noticePump): never two plates together, never over a card or a spoken line.
  // tests/k1-lair.cjs K measures every drawn frame of it.
  notice(text) {
    text = String(text == null ? '' : text).trim();
    if (!text) return;
    if (this.meet) return;
    (this.noticeQ || (this.noticeQ = [])).push(text);
  },
  breakTile(tx, ty) {
    // The hub's hatch (A2, 12-14) is not handled here any more. It used to be
    // refused at this point until the NULLFANG meeting — while the light, the
    // caption, the goal line and the strike prompt all told the player to dig.
    // The owner's ruling (2026-11-14): "if it's supposed to go inside and dig
    // after Nullfang, then why are you showing it before?" So before the meeting
    // it is not a hatch at all: tileAt reports it as rock (pgHubSealed), which
    // is what every system that draws it, knocks on it or prompts for it reads.
    this.save.broken[this.roomId + ':' + tx + ',' + ty] = 1;
    // THE GROUND CURVE IS RE-READ. The heightfield she stands on is built
    // from the grid once per room and cached by room id, so a floor she cut
    // out still held her up 19 px above the hole (measured, tests/secrets.cjs:
    // the camp's cellar hatch broke and she stood on the air where it was).
    if (typeof surfRoom !== 'undefined') surfRoom = null;
    looseCutSet = null;                      // a fracture world's '#' may be the cut
    // THE LESSON IS LEARNED THE FIRST TIME IT WORKS — and there are two of
    // them. A wall gives to an ordinary swing; a floor only to a strike from
    // above, which is the one players do not find on their own. One shared
    // flag let the 