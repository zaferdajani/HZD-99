// Once TALLYMAN is purified, the generic peaceful branch must own the frame
// before the chapter-one duel override can enqueue another hostile action.
const fs = require('fs');
let bad = 0;
const check = (name, ok) => { console.log('  ' + (ok ? 'ok  ' : 'FAIL') + ' ' + name); if (!ok) bad++; };
const src = fs.readFileSync('js/entities.js', 'utf8');
const sage = src.match(/case 'sage': \{([\s\S]*?)\n\s*if \(this\.locked\)/);
check('sage update branch found', !!sage);
if (sage) {
  const tame = sage[1].indexOf('if (this.tame)');
  const duel = sage[1].indexOf("if(typeof sageDuelActive==='function'&&sageDuelActive(this))");
  check('purified branch runs before duel AI', tame >= 0 && duel > tame);
  check('purified branch returns before hostile state machine', /if \(this\.tame\)[\s\S]*?return;[\s\S]*?sageDuelStep/.test(sage[1]));
}
console.log(bad ? '\n' + bad + ' failed' : '\nall good');
process.exit(bad ? 1 : 0);
