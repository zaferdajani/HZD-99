// The loading veil may report a failed art request, but it must never time out
// into the code-drawn stand-in the owner rejected.
const fs = require('fs');
let bad = 0;
const check = (name, ok) => { console.log('  ' + (ok ? 'ok  ' : 'FAIL') + ' ' + name); if (!ok) bad++; };
const src = fs.readFileSync('js/artveil.js', 'utf8');
const i18n = fs.readFileSync('js/i18n.js', 'utf8');

check('timeout records a failed load', /else if \(VEIL\.t >= VEIL\.cap\) VEIL\.failed = true/.test(src));
check('timeout cannot lower the veil', !/VEIL\.t\s*>=\s*VEIL\.cap[^\n;]*VEIL\.on\s*=\s*false/.test(src));
check('a new room clears the prior failure', /artVeilStart[\s\S]*?VEIL\.failed = false/.test(src));
check('failed veil remains opaque and gives a reload instruction', /VEIL\.failed[\s\S]*?wr_art_failed/.test(src));
check('the failure instruction exists in every shipped language', (i18n.match(/wr_art_failed:/g) || []).length === 5);

console.log(bad ? '\n' + bad + ' failed' : '\nall good');
process.exit(bad ? 1 : 0);
