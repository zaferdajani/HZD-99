// ===========================================================================
// THE VENOM ON THE BLADE (owner, 2026-11-28)
//
// "Queen Hornet would be difficult to beat, would give me Stinger or Venom to
// apply to my sword. That will cause Venom effect on enemies. Whenever I hit
// them, their life will be decreased by the venom. The venom will do effect for
// a certain period of time." — and later the same day: "instead of getting the
// poison from wasp, we can make it from a scorpion."
//
// So: VENOMSPIRE, the Hum's scorpion sage, leaves her its STINGER; Wick
// distils it with three royal nectars into her blade (js/hum-road.js). From
// then, while she holds a SWORD (claws carry none) and the venom is on (a Gear
// row, js/gear.js), every blow that lands POISONS what it hits:
//
//   - a dose lasts VENOM.dur seconds and eats the body every VENOM.tick;
//   - each blow adds a dose, up to VENOM.maxStack, and refreshes the clock, so
//     pressing an attack is worth more than poking and leaving;
//   - what a dose eats is a share of the blow that laid it, so a stronger blade
//     poisons harder (the tier's damage curve carries on into the venom);
//   - a guardian takes VENOM.bossK of it and the venom never takes one below
//     VENOM.bossFloor of its life: a boss is still beaten by FIGHTING it
//     (ledger), the venom only helps; the Eye's agents (kind 'sage') and
//     anything that cannot be hurt (pets, the tamed pack, a purified guardian,
//     a story-protected body) are never poisoned;
//   - an ordinary machine the venom finishes goes down as a blow would put it
//     down (Enemy.die), so the purification after it is unchanged.
//
// It is SEEN on the body: green venom beading and dripping off it, a bubble now
// and then, never a glow, rim or outline round it (ledger). It is HEARD once,
// when the first dose bites: a recorded hiss, pitched up (audio.js FIGHT_VOICE).
// ===========================================================================
const VENOM = Object.freeze({
  dur: 4.0,          // s a dose lasts (refreshed by every blow)
  tick: 0.5,         // s between bites
  maxStack: 3,       // doses that can be on one body at once
  perStack: 0.06,    // of the laying blow, per dose, per tick (one dose ≈ half a blow over its 4 s)
  bossK: 0.4,        // what a guardian takes of that
  bossFloor: 0.05,   // of its life: the venom never takes a guardian below it
  green: '#8fe04a', deep: '#3f7f1f', violet: '#7a3fb0',
});
// her blade's moves (js/entities.js ATTACKS) — an arm's bolt or a wolf's bite is not her blade
const VENOM_MOVES = { slash: 1, finisher: 1, risecut: 1, plunge: 1, throw: 1, throwBack: 1, swirl: 1, burst: 1, counter: 1 };

function venomOwned(save) {
  save = save || G.save;
  return !!(save && save.flags && save.flags.venomMade) && !(typeof isHero === 'function' && isHero());
}
function venomActive() {
  return venomOwned() && !!G.save.flags.venomOn && typeof weaponMode === 'function' && weaponMode() !== 'claws';
}
function venomCanTake(e) {
  if (!e || e.dead || e.disabled || e.rescued || e.purified || e.tame) return false;
  if (e.kind === 'sage') return false;                                   // the Eye's agents: their own law
  if (typeof isPet === 'function' && isPet(e)) return false;
  if (typeof isWolf === 'function' && isWolf(e) && typeof packTamed === 'function' && packTamed()) return false;
  if (typeof combatProtected === 'function' && combatProtected(e)) return false;
  if (typeof storyProtected === 'function' && storyProtected(e)) return false;
  return true;
}
function venomIsBoss(e) { return typeof Boss !== 'undefined' && e instanceof Boss; }

// a blow that landed `out` on `e` lays a dose
function venomApply(e, out) {
  if (!venomCanTake(e) || !(out > 0)) return false;
  const V = e.venom || (e.venom = { n: 0, t: 0, acc: 0, per: 0, drip: 0 });
  const first = V.n === 0 || V.t <= 0;
  if (V.t <= 0) { V.n = 0; V.per = 0; V.acc = 0; }
  V.n = Math.min(VENOM.maxStack, V.n + 1);
  V.t = VENOM.dur;
  // each dose remembers the blow that laid it; the strongest blow sets the dose's bite
  V.per = Math.max(V.per, out * VENOM.perStack * (venomIsBoss(e) ? VENOM.bossK : 1));
  if (first && typeof fightVoice === 'function') fightVoice('venom');
  const hb = typeof hurtBoxOf === 'function' ? hurtBoxOf(e) : e;
  if (typeof burst === 'function') burst(hb.x + hb.w / 2, hb.y + hb.h * 0.45, 6, VENOM.green, 120, 0.45, 380, 2.2, false);
  return true;
}

// one bite of the venom on one body
function venomBite(e, V) {
  let d = Math.max(1, Math.round(V.per * V.n));
  if (venomIsBoss(e)) {
    const floor = Math.max(1, Math.ceil((e.hpMax || e.hp || 1) * VENOM.bossFloor));
    d = Math.min(d, Math.max(0, e.hp - floor));
    if (d <= 0) return 0;
  }
  e.hp -= d;
  if (typeof combatLog === 'function') combatLog(e, d, d, 'venom', 'venom');
  const hb = typeof hurtBoxOf === 'function' ? hurtBoxOf(e) : e;
  if (typeof burst === 'function') {
    burst(hb.x + hb.w * (0.3 + Math.random() * 0.4), hb.y + hb.h * 0.35, 3, VENOM.green, 70, 0.55, 420, 2, false);
    if (Math.random() < 0.35) burst(hb.x + hb.w / 2, hb.y + hb.h * 0.3, 2, VENOM.violet, 50, 0.6, -60, 2.4, false);
  }
  if (e.hp <= 0 && !e.dead && !venomIsBoss(e) && typeof e.die === 'function') e.die(e.dir ? -e.dir : 1, -0.3);
  return d;
}

// the venom's clock, on the game's own step (js/hum-road.js humUpdate calls it)
function venomStep(dt) {
  const bodies = (G.enemies || []).concat(G.boss ? [G.boss] : []);
  for (const e of bodies) {
    const V = e && e.venom;
    if (!V || V.t <= 0) continue;
    if (!venomCanTake(e)) { V.t = 0; V.n = 0; continue; }
    V.t -= dt; V.acc += dt; V.drip += dt;
    while (V.acc >= VENOM.tick && V.t > -VENOM.tick * 0.5) { V.acc -= VENOM.tick; venomBite(e, V); if (e.dead) break; }
    if (V.t <= 0) { V.n = 0; V.per = 0; V.acc = 0; }
  }
}

// every blow of her blade that lands goes through dealDmg (js/types.js): the
// dose is laid there, after the blow has been decided whole — plate, hide,
// weak point and daze all said their piece first, and a blow they turned to
// nothing lays nothing
if (typeof dealDmg === 'function') {
  const _venomDealDmg = dealDmg;
  dealDmg = function (e, dm, atkEl, x, y, noPenalty, move) {
    const out = _venomDealDmg.apply(this, arguments);
    if (out > 0 && VENOM_MOVES[move] && venomActive()) venomApply(e, out);
    return out;
  };
}

// SEEN: green venom beading on the body and running off it — drawn over the
// body, in world space, never round it
function venomDrawOn(c, e) {
  const V = e && e.venom;
  if (!V || V.t <= 0 || e.dead) return;
  const hb = typeof hurtBoxOf === 'function' ? hurtBoxOf(e) : e;
  const now = performance.now() / 1000, fade = Math.min(1, V.t / 0.6);
  const seed = (e.x0 || e.x || 0) * 0.013;
  c.save();
  for (let i = 0; i < 2 + V.n * 2; i++) {
    const u = ((i * 0.618 + seed) % 1 + 1) % 1;
    const x = hb.x + hb.w * (0.12 + u * 0.76);
    // a bead swells on the plate, lets go, falls and is gone: one cycle per 1.1-1.6 s
    const per = 1.1 + ((i * 0.37) % 0.5), k = ((now / per + u * 3.1) % 1 + 1) % 1;
    const y0 = hb.y + hb.h * (0.35 + ((i * 0.29) % 0.4));
    const hang = Math.min(1, k / 0.45), fall = Math.max(0, (k - 0.45) / 0.55);
    const y = y0 + fall * fall * 46;
    const r = 1.4 + hang * 1.8 - fall * 0.8;
    c.globalAlpha = 0.85 * fade * (1 - fall * 0.7);
    c.fillStyle = VENOM.deep;
    c.beginPath(); c.ellipse(x, y + r * 0.5, r * 0.8, r * 1.25, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = VENOM.green;
    c.beginPath(); c.ellipse(x - r * 0.15, y + r * 0.25, r * 0.5, r * 0.85, 0, 0, Math.PI * 2); c.fill();
  }
  c.restore();
}
if (typeof foeDraw === 'function') {
  const _venomFoeDraw = foeDraw;
  foeDraw = function (c, e) { const r = _venomFoeDraw.apply(this, arguments); try { venomDrawOn(c, e); } catch (_) {} return r; };
}
// HEARD: the first dose's bite — the recorded hiss, pitched up and kept small
if (typeof FIGHT_VOICE !== 'undefined' && !FIGHT_VOICE.venom)
  FIGHT_VOICE.venom = [['ct_hiss1', 0.24, 1.9], ['ct_hiss2', 0.24, 1.8]];
