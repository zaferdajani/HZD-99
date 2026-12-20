const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const canvas = {
  attrs: {},
  setAttribute(name, value) { this.attrs[name] = String(value); },
};
const context = {
  console,
  document: {
    documentElement: { lang: '', dir: '' },
    getElementById(id) { return id === 'cv' ? canvas : null; },
  },
};
context.window = context;
vm.createContext(context);
vm.runInContext(fs.readFileSync('js/i18n.js', 'utf8'), context, { filename: 'js/i18n.js' });

assert.equal(context.document.documentElement.lang, 'en');
assert.equal(context.document.documentElement.dir, 'ltr');
assert.equal(canvas.attrs['aria-label'], 'CLAWBYTE game canvas');

context.setLanguage('ar');
assert.equal(context.LANG, 'ar');
assert.equal(context.document.documentElement.lang, 'ar');
assert.equal(context.document.documentElement.dir, 'rtl');
assert.equal(canvas.attrs['aria-label'], 'لوحة لعبة CLAWBYTE');

for (const [id, label] of [
  ['tr', 'CLAWBYTE oyun alanı'],
  ['zh', 'CLAWBYTE 游戏画布'],
  ['ru', 'Игровое поле CLAWBYTE'],
]) {
  context.setLanguage(id);
  assert.equal(context.document.documentElement.lang, id);
  assert.equal(context.document.documentElement.dir, 'ltr');
  assert.equal(canvas.attrs['aria-label'], label);
}

context.setLanguage('unsupported');
assert.equal(context.LANG, 'en');
assert.equal(context.document.documentElement.lang, 'en');
assert.equal(context.document.documentElement.dir, 'ltr');

const shell = fs.readFileSync('dev.html', 'utf8');
assert.match(shell, /<canvas id="cv"[^>]*role="application"[^>]*tabindex="0"[^>]*aria-label="CLAWBYTE game canvas"/);
assert.match(shell, /canvas#cv:focus-visible\{[^}]*outline:3px solid #9feeff/,
  'keyboard focus on the game canvas must remain visible');
for (const file of ['js/game.js', 'js/touch.js']) {
  const source = fs.readFileSync(file, 'utf8');
  assert.doesNotMatch(source, /\bLANG\s*=\s*(?:m\.lang|LANGS\[)/,
    `${file} must route interactive language changes through setLanguage()`);
}

console.log('PASS language root contract: lang/dir and localized canvas semantics follow every supported language');
