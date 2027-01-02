const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),ctx={window:{},console};
for(const name of ['cards','trainer-live-data'])vm.runInNewContext(fs.readFileSync(path.join(root,'shared',name+'.js'),'utf8'),ctx);
const {StudyCards:cards,TrainerLiveData:live}=ctx.window;
const {verifyMigration,manifest}=require('../tools/check-bank-migration.cjs');
const title='Тест теории',html='<article class="q" id="qk1" data-star="1" data-name="'+title+'"><h4>'+title+'</h4><div class="f">Исходная формула $x^2$.</div><div class="pf"><p>Доказательство.</p></div></article>';
const practice='const R=String.raw;\nconst P=[{id:"A1",short:"Условие"}];\nconst S=[];\nconst X=[];';
const legacy=html+'<script>'+practice+'</script>';
const raw=(markup=html)=>'const DU_THEORY_HTML=String.raw`'+markup+'`;\n// End DU theory HTML.\n'+practice;
test('DU theory cards preserve old history labels, field semantics and all article metadata',()=>{
 const source=raw();
 verifyMigration('diffeq',legacy,source);
 const parsed=cards.scan(source,'diffeq');
 assert.deepEqual(JSON.parse(JSON.stringify(parsed.map(c=>[c.key,c.fields.map(f=>[f.label,f.kind])]))),[['A1',[['Кратко','text']]],['К1',[['Название','title'],['Формулировка · HTML','html'],['Доказательство · HTML','html']]]]);
 const changed=source.replace('data-star="1"','data-star="0"');
 assert.equal(JSON.stringify(manifest(source,'diffeq')),JSON.stringify(manifest(changed,'diffeq')));
 assert.throws(()=>verifyMigration('diffeq',legacy,changed),/literal records or metadata/);
 assert.equal(JSON.stringify(manifest(source,'diffeq')),JSON.stringify(manifest(legacy,'diffeq')));
});
test('DU migrated title updates its data-name and HTML text remains a live-only data change',()=>{
 const source=raw(),parsed=cards.scan(source,'diffeq'),theorem=parsed.find(c=>c.key==='К1'),[name,formula]=theorem.fields;
 const next=cards.patch(source,'diffeq',parsed,new Map([[name,'Новое название'],[formula,'Новая формула $x^2$.']]));
 assert.ok(next.includes('data-name="Новое название"'));
 assert.ok(next.includes('<h4>Новое название</h4>'));
 const before=live.inspect(source,'diffeq'),after=live.inspect(next,'diffeq');
 assert.equal(before.shape,after.shape);
 const changes=live.mapChanges(live.safeManifest(before.list),after.list);
 assert.equal(changes.length,2);
 assert.equal(changes[0][1].format,'html');
 assert.equal(changes[1][1].format,'html');
});
test('DU raw theory templates reject execution boundary edits and malformed declarations',()=>{
 const source=raw(),parsed=cards.scan(source,'diffeq'),theorem=parsed.find(c=>c.key==='К1'),name=theorem.fields[0];
 for(const attack of ['`;', '${globalThis.pwn=true}$', '\r']){
  assert.throws(()=>cards.patch(source,'diffeq',parsed,new Map([[name,name.value+attack]])),/границы шаблона/);
  assert.throws(()=>cards.scan(source.replace(title,title+attack),'diffeq'),/шаблон теории/);
 }
 assert.throws(()=>cards.scan(source.replace('const DU_THEORY_HTML',' const DU_THEORY_HTML'),'diffeq'),/шаблон теории/);
 assert.throws(()=>cards.scan(source.replace('// End DU theory HTML.','// altered'),'diffeq'),/шаблон теории/);
});
test('actual migrated DU route has one empty theory slot and one classic bank preceding the adapter',()=>{
 const index=fs.readFileSync(path.join(root,'diffeq/index.html'),'utf8');
 const name=cards.sourcePath('diffeq',index);
 assert.equal(name,'diffeq/bank.js');
 const bank=fs.readFileSync(path.join(root,name),'utf8'),block=cards.diffeqTheoryBlock(bank);
 assert.ok(block.html.startsWith('<article class="q"'));
 assert.ok(block.html.endsWith('</article>'));
 assert.ok(!index.includes('<article class="q"'));
 assert.equal(index.split('<div id="theorySource" hidden></div>').length,2);
 assert.ok(index.indexOf('<script src="bank.js"></script>')<index.indexOf('<script data-trainer-adapter>'));
 const runtime=new vm.Script(bank+'\n;[P,S,X,DU_THEORY_HTML]');
 const [p,s,x,rendered]=runtime.runInNewContext({});
 assert.equal(rendered,block.html,'String.raw round-trips exact HTML bytes');
 assert.ok(p.length&&s.length&&x.length);
 // One canonical complete answer is shared by the separate answer and the final solution block.
 const tasks=[...p,...s,...x];
 assert.equal(tasks.length,27);
 for(const task of tasks){
  assert.match(task.cond,/Найти|найти/,task.id+' has an explicit instruction');
  assert.equal(task.steps.at(-1)[0],'Ответ',task.id+' final answer');
  assert.ok(task.steps.at(-1)[1].length>20,task.id+' final answer is nonempty');
  assert.equal(task.steps.filter(step=>step[0]==='Ответ').length,1,task.id+' unique result');
 }

 const parsed=cards.scan(bank,'diffeq');
 assert.equal(parsed.filter(c=>c.key.startsWith('К')||c.key.startsWith('СДО ')).length,(block.html.match(/<article class="q"/g)||[]).length);
});
test('DU HTML heading and formula edits are byte-identical in browser, server and Python',async()=>{
 const cp=require('node:child_process'),{pathToFileURL}=require('node:url');
 const server=await import(pathToFileURL(path.join(root,'supabase/functions/study-editor-broker/cards-parser.js')).href);
 const source=fs.readFileSync(path.join(root,'diffeq/bank.js'),'utf8');
 const changes={
  'Название':'Проверка названия 🧮',
  'Формулировка · HTML':'Проверка формулы 🧮 '+cards.scan(source,'diffeq').find(c=>c.key==='К1').fields.find(f=>f.label==='Формулировка · HTML').value
 };
 const apply=(parser,raw,values)=>{
  const parsed=parser.scan(raw,'diffeq'),theorem=parsed.find(c=>c.key==='К1');
  return parser.patch(raw,'diffeq',parsed,new Map(Object.entries(values).map(([label,v])=>[theorem.fields.find(f=>f.label===label),v])));
 };
 const expected=apply(cards,source,changes);
 assert.equal(apply(server,source,changes),expected,'bundled parser twin');
 const py=`
import sys,json
sys.dont_write_bytecode=True
sys.path.insert(0,"tools")
import cards
raw,changes,bad=json.load(sys.stdin)
raw=cards.to_units(raw)
parsed=cards.scan(raw,"diffeq")
theorem=next(c for c in parsed if c.key=="К1")
edits={next(f for f in theorem.fields if f.label==label):cards.to_units(v) for label,v in changes.items()}
if bad:
    try:
        cards.patch(raw,"diffeq",parsed,edits)
    except cards.CardError:
        print("rejected",end="")
    else:
        raise AssertionError("Python accepted an unsafe theory-template edit")
else:
    print(cards.from_units(cards.patch(raw,"diffeq",parsed,edits)),end="")
`;
 const python=(changes,bad=false)=>cp.execFileSync('python3',['-c',py],{cwd:root,input:JSON.stringify([source,changes,bad]),encoding:'utf8',maxBuffer:2e6});
 assert.equal(python(changes),expected,'Python editor patch bytes');
 for(const bad of ['`;', '${globalThis.BAD_DU=true}$','\r']){
  const values={'Название':changes['Название']+bad};
  assert.throws(()=>apply(server,source,values),/границы шаблона/);
  assert.equal(python(values,true),'rejected');
 }
});
