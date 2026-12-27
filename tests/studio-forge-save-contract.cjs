// Staged exact-source storage fault fixture. It does not drive a browser.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = n => fs.readFileSync(path.join(__dirname, '../js', n + '.js'), 'utf8');
const select = (src, name) => {
  const start = src.indexOf('function ' + name + '(');
  assert.ok(start >= 0, name);
  return src.slice(start, src.indexOf('\n}', start) + 2);
};
const game = read('game'), story = read('story-opening');
const ctx = vm.createContext({ console: { warn() {} } });
vm.runInContext([
  select(game, 'persist'), select(game, 'forgeCrystal'),
  select(story, 'revisedStory'), select(story, 'migrateStory'),
  read('weapons'), read('quests'), `
  const STORY_VERSION=3, G={save:null,toast(){}}, player={x:0,y:0,w:5,h:5}, cam={shake:0};
  const isHero=()=>false, t=x=>x, sfx=()=>{}, burst=()=>{}, saveKeyFor=()=> 'slot';
  const PURIFY_VID={}, showItem=()=>{cards++; return {};};
  let cards=0, persistPending=false, stored, deny=false, writes=[];
  const localStorage={setItem(k,v){if(deny)throw Error('QuotaExceededError'); stored=v;writes.push(JSON.parse(v));}};
  const fixture=()=>({theme:'robo',storyVersion:3,weaponVersion:1,weaponMode:'claws',
    flags:{tut:1,pl_cshard:1,bossHorn:1,ghWon:1}, iq:20, bag:{cshard:1}, quests:{ratchet_forge:'active'}});
  const resultOf=s=>({blade:!!s.flags.crystal,camp:!!s.flags.ratchetCamp,iq:s.iq,bag:!!s.bag.cshard,quest:s.quests.ratchet_forge});
  const q=questById('ratchet_forge'), memory=fixture();
  G.save=memory; const flags=memory.flags; stored=JSON.stringify(memory);
  deny=true; questPay(q);
  const failed={memory:resultOf(G.save),stored:resultOf(JSON.parse(stored)),cards,writes:writes.length,identity:memory===G.save&&flags===G.save.flags};
  deny=false; questPay(q); questPay(q); // stale callbacks must not pay again
  const normal={memory:resultOf(G.save),stored:resultOf(JSON.parse(stored)),cards,writes:writes.map(resultOf),identity:memory===G.save&&flags===G.save.flags};
  const old=fixture();old.quests.ratchet_forge='done';delete old.bag.cshard;old.iq=30;
  const migrate=s=>resultOf(migrateStory(s));
  const legacy=migrate(JSON.parse(JSON.stringify(old)));
  const retry=migrate(migrateStory(JSON.parse(JSON.stringify(old))));
  const noRhino=JSON.parse(JSON.stringify(old));delete noRhino.flags.ghWon;
  const noMarble=JSON.parse(JSON.stringify(old));delete noMarble.flags.pl_cshard;
  const otherWorld=JSON.parse(JSON.stringify(old));otherWorld.theme='hero';
  const future=JSON.parse(JSON.stringify(old));future.storyVersion=97;
  globalThis.out={failed,normal,legacy,retry,negatives:[migrate(noRhino),migrate(noMarble),migrate(otherWorld),migrate(future),migrate(fixture())]};
`].join('\n'),ctx);
const got=JSON.parse(JSON.stringify(ctx.out));
console.log(JSON.stringify(got));
const before={blade:false,camp:false,iq:20,bag:true,quest:'active'};
const after={blade:true,camp:true,iq:30,bag:false,quest:'done'};
assert.deepEqual(got.failed,{memory:before,stored:before,cards:0,writes:0,identity:true});
assert.deepEqual(got.normal,{memory:after,stored:after,cards:1,writes:[after],identity:true});
assert.deepEqual(got.legacy,after);
assert.deepEqual(got.retry,after);
assert.ok(got.negatives.every(s=>!s.blade && !s.camp));
console.log('PASS atomic forge, full failed-write rollback, one payout, conservative v3 reload recovery');
