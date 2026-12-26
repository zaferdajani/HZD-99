// Staged exact-source contract. No browser input, media, or save traversal.
const { strict: assert } = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function probe(file, globals, source) {
  const context = vm.createContext(globals);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', file), 'utf8'), context, { filename: file });
  return JSON.parse(vm.runInContext(`JSON.stringify((() => { ${source} })())`, context));
}

const eyes = probe('infection-eyes.js', {
  QUAL: { name: 'ultra' }, G: { save: { opts: {} } }, document: {},
  matchMedia: () => ({ matches: false }),
}, `
  const e = { kind: 'sage', x: 10, y: 0, _eyeDraw: 0, _eyeN: 1, _eyeW: [10, 0], _eyeS: 1 };
  infEyeReduced(); // initialize the production media-query cache before toggling it
  G.boss = e; INF_OWNERS.add(e);
  INF_SPR = { purple: { core: 'purple-core', wisp: 'purple-wisp', glow: 'purple-glow' } };
  const layer = [];
  const c = { save() {}, restore() {}, drawImage(sprite) { layer.push(sprite); } };
  for (let i = 0; i < 320; i++) infEyeSpawn(e, i, 0, true, i < 230 ? 0.9 : 0);
  const ultra = infEyeStats().live;
  QUAL.name = 'low';
  infEyeDraw(c); // a settings change can be drawn before the next live step
  const low = infEyeStats().live;
  const oldestKept = Math.min(...infEyeParticles(e).map(p => p.x));
  infEyeUpdate(1 / 60);
  e._eyeP.acc[0] = .05; e._eyeBX = 12; e._eyeMv = 0.1;
  G.save.opts.reduceMotion = true;
  layer.length = 0;
  infEyeDraw(c);
  const drawn = () => ({ calls: layer.length, last: layer.slice(-2) });
  const option = { live: infEyeStats().live, ...drawn(), reset: e._eyeP === null && !e._eyeMv };
  G.save.opts.reduceMotion = false;
  infEyeSpawn(e, 10, 0, true, 0);
  INF_RM.matches = true;
  layer.length = 0;
  infEyeDraw(c);
  const os = { live: infEyeStats().live, ...drawn() };
  INF_RM.matches = false;
  layer.length = 0;
  infEyeDraw(c);
  const resumed = { live: infEyeStats().live, ...drawn() };
  QUAL.name = 'ultra';
  for (let i = 0; i < 320; i++) infEyeSpawn(e, i, 0, true, 0);
  QUAL.name = 'low';
  infEyeUpdate(1 / 60);
  const updateOnly = infEyeStats().live;
  return { ultra, low, oldestKept, option, os, resumed, updateOnly };
`);

console.log('eye settings:', JSON.stringify(eyes));
const glow = ['purple-glow', 'purple-core'];
const checks = [
  ['strict quality cap both before render and on simulation step', () => {
    assert.deepEqual([eyes.ultra, eyes.low, eyes.oldestKept, eyes.updateOnly], [320, 90, 230, 90]);
  }],
  ['options and OS preference clear smoke/debt, keep glow, and do not replay old wisps', () => {
    const steady = { live: 0, calls: 2, last: glow };
    assert.deepEqual(eyes.option, { ...steady, reset: true });
    assert.deepEqual(eyes.os, steady);
    assert.deepEqual(eyes.resumed, steady);
  }],
];
for (const [name, check] of checks) {
  try { check(); console.log('PASS', name); }
  catch (err) { console.error('FAIL', name, err.message); process.exitCode = 1; }
}
