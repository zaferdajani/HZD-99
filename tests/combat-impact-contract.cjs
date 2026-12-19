const assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm'), path = require('node:path');
let time = 1000, debris = [], sounds = [];
const no = () => {};
const ctx = vm.createContext({console, performance:{now:()=>time}, TILE:32, PAL:{A:{glow:'#fff'}},
  inD:()=>false, inP:()=>false, clamp:(n,a,b)=>Math.max(a,Math.min(n,b)), lerp:(a,b,k)=>a+(b-a)*k,
  rnd:(a,b)=>(a+b)/2, chance:()=>false, isHero:()=>false, burst:no, addPart:no,
  sfx:n=>sounds.push(n), metalBurst:(...v)=>debris.push(v), cam:{shake:0},
  infEyeReduced:()=>false, player:{vx:0,face:1},
  G:{save:{diff:1,equip:[],abil:{},skills:[],relics:[],flags:{},broken:{},coresMax:5,weaponVersion:1,weaponMode:'claws',time:1},
    roomId:'A1',roomDef:{zone:'A',w:60,h:20},grid:Array.from({length:20},(_,i)=>(i===15?'#':'.').repeat(60)),
    enemies:[],projs:[],statics:[],plats:[],hitStop:0,addRing:no,toast:no}});
for(const name of ['types','weapons','entities','combat-stats']) vm.runInContext(fs.readFileSync(path.join(__dirname,'../js/'+name+'.js'),'utf8'),ctx);
const run=s=>vm.runInContext(s,ctx);
run('var pl = new Player(200,400); player = pl; var e = new Enemy("crawler",250,400); e.hp=100; e.hpMax0=100;');
assert.equal(run('e.defense'),0);
assert.equal(run('dealDmg(e,12,null,250,400,true,"slash")'),12);
assert.equal(run('e.hp'),88); assert.equal(run('e.impactUntil'),1110); assert.equal(debris.length,1);   // the double flash, 2026-11-13
assert.equal(debris[0][2],10); assert.ok(sounds.includes('clash'),'a landed blow rings');
run('e.defense=25');
assert.equal(run('dealDmg(e,12,null,250,400,true,"slash")'),9);
assert.equal(run('combatDamage(0,50)'),0); assert.equal(run('combatDamage(NaN,50)'),0);
assert.equal(run('combatDamage(10,1000)'),3,'defense bounded at 75%');
const before=run('e.hp'); const debrisBefore=debris.length;
for(const state of ['rescued','friendly','dead','disabled','tame','meet']){
  run(`e.${state}=true`); assert.equal(run('dealDmg(e,100,null,250,400,true,"burst")'),0); run(`e.${state}=false`);
}
assert.equal(run('e.hp'),before); assert.equal(debris.length,debrisBefore);
run('e.calm=true; e.mechanism="winch"');
assert.equal(run('combatProtected(e)'),false,'calm tutorial winch remains strikeable');
run('e.mechanism=null'); assert.equal(run('combatProtected(e)'),true);
run('e.calm=false');
run('player.burstImpactDone=false; player.vx=0; G.hitStop=0; combatImpact(e,250,400,"burst")');
assert.equal(run('G.hitStop'),.12); assert.equal(run('player.vx'),-90); assert.equal(run('e.impactUntil'),1170);
assert.equal(debris.at(-1)[2],22);
run('combatImpact(e,250,400,"burst")'); assert.equal(run('player.vx'),-90,'area burst recoils once, not once per victim');
run('player.swirlImpactDone=false; player.vx=0; combatImpact(e,250,400,"swirl"); combatImpact(e,250,400,"swirl")');
assert.equal(run('player.vx'),-90,'hurricane contact does not stack recoil');
ctx.infEyeReduced=()=>true;
run('G.hitStop=0; player.burstImpactDone=false; combatImpact(e,250,400,"burst")');
assert.equal(run('G.hitStop'),0); assert.equal(run('e.impactUntil'),time); assert.equal(debris.at(-1)[2],2);
ctx.infEyeReduced=()=>false;
run('e.guard=true; e.dir=1; e.defense=0'); const n=debris.length;
assert.equal(run('dealDmg(e,12,null,e.x+e.w, e.y+e.h/2,true,"slash")'),0);
assert.equal(debris.length,n,'blocked shield chip has no successful-hit debris');
for(const zone of ['A','B','C','D','E','X']) {
  ctx.G.roomDef.zone=zone;
  run('var z = new Enemy("guard",0,0)');
  assert.ok(run('Number.isFinite(z.hp)&&Number.isFinite(z.defense)&&Number.isFinite(z.attackPower)&&Number.isFinite(z.attackSpeed)'));
}
run('for(let i=0;i<250;i++) combatLog(e,12,9,"slash")'); assert.equal(run('COMBAT_LOG.length'),200);
assert.equal(run('combatLogData().version'),'2026-10-16.1');
ctx.G.save.flags={crystal:1,crystal2:1,connector:1};
const values=[];
for(const mode of ['claws','single','dual','joined']) { ctx.G.save.weaponMode=mode; values.push(run('player.dmg()')); }
// (owner, 2026-11-27: a stronger sword, shorter fights — js/weapons.js WEAPON_ATK; was [12,16,19,23])
assert.deepEqual(values,[19,27,32,38]);
ctx.G.save.weaponMode='claws'; assert.equal(run('player.attackDmg("burst")'),61);
assert.ok(run('player.attackDmg("burst") >= 2 * player.attackDmg("slash")'));

// A turned plate denies the one deflected blow, then must reopen Volt earning
// at every supported simulation rate. Exercise the real helper directly so a
// future refactor cannot hide a rate-dependent latch behind a browser harness.
for (const hz of [30, 60, 120]) {
  run('var tw={turnedT:.25}; player.volts=0');
  run('if (!((tw.turnedT||0)>.2)) player.gainVolts(11)');
  assert.equal(run('player.volts'), 0, hz + ' Hz: turned blow buys no Volt');
  for (let i=0; i<Math.ceil(.25*hz)+1; i++) run(`combatTurnWindowStep(tw,${1/hz})`);
  assert.equal(run('tw.turnedT'), 0, hz + ' Hz: turned window clamps closed');
  run('if (!((tw.turnedT||0)>.2)) player.gainVolts(11)');
  assert.equal(run('player.volts'), 11, hz + ' Hz: next clean blow buys exactly 11 Volt');
}

const entitiesSrc=fs.readFileSync(path.join(__dirname,'../js/entities.js'),'utf8');
const enemyUpdate=entitiesSrc.slice(entitiesSrc.indexOf('class Enemy'), entitiesSrc.indexOf('class Boss'));
const bossClass=entitiesSrc.slice(entitiesSrc.indexOf('class Boss'));
const bossUpdate=bossClass.slice(bossClass.indexOf('  update(dt) {'));
assert.ok(enemyUpdate.includes('combatTurnWindowStep(this, dt)'),
  'Enemy/Sage path must decay the turned window');
const bossDecay=bossUpdate.indexOf('combatTurnWindowStep(this, dt)');
assert.ok(bossDecay >= 0 && bossDecay < bossUpdate.indexOf("this.kind === 'mirejaw'")
  && bossDecay < bossUpdate.indexOf("this.kind === 'horn'"),
  'Boss decay must run before GRAVEHORN and MIREJAW early returns');
console.log('PASS production combat: damage/armor, protected targets, charged contact, bounded effects/log, weapon progression');
