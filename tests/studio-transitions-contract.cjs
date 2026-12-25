// Exact-source staged contracts: no keyboard, visuals, media clock or save traversal.
const { strict: assert } = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const cases = [];

function run(name, files, probe) {
  const ctx = vm.createContext({ G: { save: { flags: {} } }, cam: { shake: 5 },
    isHero: () => true, QUAL: { name: 'low' } });
  for (const file of files) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', file), 'utf8'), ctx, { filename: file });
  }
  const got = vm.runInContext(probe, ctx);
  console.log(name + ': ' + got);
  cases.push([name, got]);
}

run('guardian restore', ['infection-eyes.js', 'purification.js'], `
  const b = { kind: 'sage', x: 30, y: 20, _eyeN: 1, _eyeP: {}, impactUntil: 30 };
  G.boss = b; INF_OWNERS.add(b);
  infEyeSpawn(b, 30, 20, true, 0);
  const before = infEyeParticles(b).length;
  b.purified = true;
  purificationRestoreStage();
  const immediate = infEyeParticles(b).length;
  const tracked = INF_OWNERS.has(b), emissionOff = b._eyeN === 0 && b._eyeP === null && infEyeClass(b) === null;
  const settled = b.impactUntil === 0 && G.impact === null && G.hitStop === 0 && cam.shake === 0;
  for (let i = 0; i < 15; i++) infEyeUpdate(1 / 60);
  const mid = infEyeParticles(b).length, born = b._eyeBorn;
  for (let i = 15; i < 113; i++) infEyeUpdate(1 / 60);
  const end = infEyeParticles(b).length;
  // An already-born wisp must still obey real owner removal during the fade.
  b.purified = false; INF_OWNERS.add(b); infEyeSpawn(b, 30, 20, true, 0);
  b.purified = true; purificationRestoreStage();
  const preRemoval = infEyeParticles(b).length;
  G.boss = null; infEyeUpdate(1 / 60);
  [before, immediate, mid, end, born, tracked, emissionOff, settled,
    preRemoval, infEyeParticles(b).length, INF_OWNERS.has(b)].join(',');
`);

run('TALLYMAN panel order', ['panels.js'], `
  const seq = panelsSeq('sage');
  G.save.flags = { crystal: 1, sageTame_GA1D: 1, bossChime: 1 };
  const current = panelsList(seq).map(p => p.cap).join(',');
  delete G.save.flags.bossChime;
  const legacy = panelsList(seq).map(p => p.cap).join(',');
  current + ' | ' + legacy;
`);

assert.deepEqual(cases, [
  ['guardian restore', '1,1,1,0,1,true,true,true,1,0,false'],
  ['TALLYMAN panel order', 'pc_knelt,pc_cuts,pc_letgo,pc_cell | pc_knelt,pc_cuts,pc_letgo,pc_cell,pc_s_point,pc_s_bell'],
]);
console.log('PASS studio transitions: bounded guardian fade and no obsolete post-CHIME direction');
