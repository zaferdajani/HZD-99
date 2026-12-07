const fs = require('fs');
const vm = require('vm');
const path = require('path');
const source = fs.readFileSync(path.join(__dirname, '..', 'js', 'infection-eyes.js'), 'utf8');
const eyeMap = Object.assign(
  JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'assets', 'eyes.json'), 'utf8')),
  JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'assets', 'eyes-extra.json'), 'utf8')),
);
const classify = source.match(/function infEyeClass\(e\) \{[\s\S]*?\n\}/);
if (!classify) throw new Error('infection authority source is missing');

class Boss { constructor(kind) { this.kind = kind; } }
let alphaIsFree = false;
const ctx = { Boss, alphaFreed: () => alphaIsFree, isWolf: () => false, isCheetah: () => false, packTamed: () => false };
vm.createContext(ctx);
vm.runInContext(classify[0], ctx);

if (ctx.infEyeClass(new Boss('alpha')) !== 'purple') throw new Error('infected Alpha is not purple');
alphaIsFree = true;
if (ctx.infEyeClass(new Boss('alpha')) !== null) throw new Error('purified Alpha still emits');
alphaIsFree = false;
if (ctx.infEyeClass(new Boss('chime')) !== 'purple') throw new Error('hostile boss instrument is not purple');
if (ctx.infEyeClass(new Boss('glitch')) !== 'purple') throw new Error('infected guardian is not purple');
if (ctx.infEyeClass({ kind: 'crawler' }) !== 'red') throw new Error('infected ordinary machine is not red');
if (ctx.infEyeClass({ kind: 'crawler', purified: true }) !== null) throw new Error('purified machine still emits');
const rear = eyeMap.beastStudioRear;
if (!rear || rear.c !== 30 || rear.r !== 1 || rear.e.length !== 30 || rear.e.some(p => !Array.isArray(p) || p.length < 2)) {
  throw new Error('NULLFANG signature rear is missing per-cell infection-eye anchors');
}
const turnFront = eyeMap.beastStudioTurnFront, turnBack = eyeMap.beastStudioTurnBack;
if (!turnFront || turnFront.c !== 16 || turnFront.e.length !== 16 || turnFront.e.some(p => !Array.isArray(p) || p.length < 2)) {
  throw new Error('NULLFANG front turn is missing per-cell infection-eye anchors');
}
if (!turnBack || turnBack.c !== 16 || turnBack.e.length !== 16 || turnBack.e.some(p => !Array.isArray(p))) {
  throw new Error('NULLFANG back turn is missing its visible/occluded infection-eye policy');
}
console.log('PASS infected ordinary bodies are red, bosses are purple, and cured bodies stop emitting');

