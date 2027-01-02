const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
// Structural check only: the final bank step is the same result used by
// these adapters in the separate answer fold. Correctness/completeness of
// the mathematical result itself still requires an independent review.
function bank(subject,expression){
 const source=fs.readFileSync(path.join(root,subject,'bank.js'),'utf8');
 return vm.runInNewContext(source+'\n'+expression,Object.create(null),{timeout:1000});
}
test('matan: each practice solution ends with an explicit nonempty answer',()=>{
 const cards=bank('matan','P');assert.ok(cards.length);
 for(const card of cards){
  const answer=card.steps.at(-1);
  assert.equal(typeof answer,'string',card.id);
  assert.match(answer,/^Ответ(?:ы)?(?:\s+в общем виде)?\s*:\s*\S/,card.id);
 }
});
test('diffeq: each practice solution ends with an explicit nonempty answer',()=>{
 const cards=bank('diffeq','[...P,...S,...X]');assert.ok(cards.length);
 for(const card of cards){
  const answer=card.steps.at(-1);
  assert.equal(answer?.[0],'Ответ',card.id);
  assert.ok(typeof answer[1]==='string'&&answer[1].trim(),card.id);
 }
});
