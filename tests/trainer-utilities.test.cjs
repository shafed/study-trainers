const test=require('node:test'),assert=require('node:assert/strict');
const escape=require('../shared/escape.js'),storage=require('../shared/storage.js'),dom=require('../shared/dom.js'),labels=require('../shared/labels.js');
const makeStorage=()=>{const map=new Map();return {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,String(v)),removeItem:k=>map.delete(k)}};
test('экранирование сохраняет прежние контракты текста и атрибутов в двойных кавычках',()=>{
  assert.equal(escape.html("&<>\"'"),'&amp;&lt;&gt;&quot;&#39;');
  assert.equal(escape.text("&<>\"'"),`&amp;&lt;&gt;"'`);
  assert.equal(escape.doubleQuoted("&<>\"'"),`&amp;&lt;&gt;&quot;'`);
  assert.equal(escape.html(null),'');assert.equal(escape.doubleQuoted(null),'null');
});
test('общее хранилище сохраняет ошибки адаптера, а позиции остаются локальными',()=>{
  const localStorage=makeStorage(),TrainerSync=makeStorage(),env={localStorage,TrainerSync};
  assert.equal(storage.synced(env),TrainerSync);assert.equal(storage.synced({localStorage}),localStorage);
  storage.writeJSON(TrainerSync,'canonical',{grade:2});assert.deepEqual(storage.readJSON(TrainerSync,'canonical'),{grade:2});
  const p=storage.position('study-position-fixture-v1',env);
  assert.deepEqual(p.read(),{});assert.equal(p.save('tab','theory'),true);p.save('card','D31');
  assert.deepEqual(p.read(),{tab:'theory',card:'D31'});assert.equal(TrainerSync.getItem('study-position-fixture-v1'),null);
  TrainerSync.setItem('bad','{');assert.throws(()=>storage.readJSON(TrainerSync,'bad',{}),SyntaxError);
  const broken={getItem:()=>null,setItem:()=>{throw Error('quota')}};
  assert.throws(()=>storage.writeJSON(broken,'canonical',{}),/quota/);
  assert.equal(storage.position('position',{localStorage:broken}).save('tab','x'),false);
});
test('повреждённая запись не затирается обычным сохранением и уходит в копию при замене',()=>{
  const localStorage=makeStorage(),env={localStorage},store=storage.guarded('progress',{env,now:()=>7});
  assert.deepEqual(store.read({fresh:1}),{fresh:1});assert.equal(store.damaged(),false);
  store.write({a:1});assert.deepEqual(store.read({}),{a:1});store.replace({a:2});assert.equal(localStorage.getItem('progress:damaged:7'),null);
  for(const raw of ['{"a":','[]','5','"text"']){
    localStorage.setItem('progress',raw);localStorage.removeItem('progress:damaged:7');
    assert.equal(store.damaged(),true,raw);assert.deepEqual(store.read({fresh:1}),{fresh:1});
    assert.throws(()=>store.write({a:3}));assert.equal(localStorage.getItem('progress'),raw,'обычная запись не трогает данные');
    store.replace({a:3});assert.deepEqual(store.read({}),{a:3});assert.equal(localStorage.getItem('progress:damaged:7'),raw,'прежний текст сохранён в копии');
  }
  for(const raw of ['','null']){localStorage.setItem('progress',raw);assert.equal(store.damaged(),false);store.write({a:4});assert.deepEqual(store.read({}),{a:4})}
  const strict=storage.guarded('progress',{env,valid:v=>Array.isArray(v.events)});assert.equal(strict.damaged(),true);
});
test('форма записи: перечисленные поля отсутствуют или сами обычные объекты',()=>{
  const valid=storage.shape('p','study');
  for(const good of [{},{p:{}},{p:null,study:{notes:[]}},{other:[]}])assert.equal(valid(good),true,JSON.stringify(good));
  for(const bad of [null,[],'text',5,{p:[]},{p:'text'},{p:{},study:7}])assert.equal(valid(bad),false,JSON.stringify(bad));
});
test('несколько записей заменяются вместе или хранилище остаётся прежним, включая правки другой вкладки',()=>{
  const localStorage=makeStorage(),write=localStorage.setItem,accepted=[];
  // Another tab has already saved "other"; combine() keeps it, as TrainerSync does.
  const TrainerSync={getItem:localStorage.getItem,combine:(key,text)=>key==='a'?JSON.stringify({...JSON.parse(text),other:1}):text,accept:(...args)=>accepted.push(args)};
  const env={localStorage,TrainerSync},[a,b,c]=['a','b','c'].map(key=>storage.guarded(key,{env,now:()=>7}));
  const saved=()=>['a','b','c','b:damaged:7'].map(key=>localStorage.getItem(key)),before=['{"old":1,"other":1}','{broken',null,null];
  write('a',before[0]);write('b',before[1]);
  const refuse=match=>{localStorage.setItem=(key,value)=>{if(match(key,value))throw Error('quota');write(key,value)}};
  for(const order of [[[a,{n:1}],[b,{n:2}],[c,{n:3}]],[[c,{n:3}],[b,{n:2}],[a,{n:1}]]]){
    refuse((key,value)=>value.includes(order[2][0]===c?'"n":3':'"n":1'));
    assert.throws(()=>storage.replaceAll(order,env),error=>error.lost===false&&/quota/.test(error.cause.message));
    assert.deepEqual(saved(),before);assert.deepEqual(accepted,[],'TrainerSync не запоминает неудачную попытку');
  }
  refuse(key=>key.includes(':damaged:'));assert.throws(()=>b.replace({n:2}));assert.deepEqual(saved(),before,'без копии замены нет');
  localStorage.setItem=write;storage.replaceAll([[a,{n:1}],[b,{n:2}],[c,{n:3}]],env);
  assert.deepEqual(saved(),['{"n":1,"other":1}','{"n":2}','{"n":3}','{broken']);
  assert.deepEqual(accepted,[['a','{"n":1}',true],['b','{"n":2}',true],['c','{"n":3}',true]]);
});
test('если не удался и сам возврат, об этом сообщается отдельно, а копия повреждённой записи остаётся',()=>{
  const localStorage=makeStorage(),write=localStorage.setItem,env={localStorage};
  const [a,b]=['a','b'].map(key=>storage.guarded(key,{env,now:()=>7}));
  write('a','{broken');let writes=0;
  localStorage.setItem=(key,value)=>{if(++writes>2)throw Error('quota');write(key,value)};
  assert.throws(()=>storage.replaceAll([[a,{n:1}],[b,{n:2}]],env),error=>error.lost===true);
  assert.deepEqual(['a','a:damaged:7','b'].map(localStorage.getItem),['{"n":1}','{broken',null]);
});
test('отказ обычной записи виден вызывающему коду',()=>{
  const localStorage=makeStorage(),TrainerSync={getItem:localStorage.getItem,setItem(){throw Error('quota')}},env={localStorage,TrainerSync};
  assert.throws(()=>storage.guarded('progress',{env}).write({a:1}),/quota/);assert.equal(localStorage.getItem('progress'),null);
});
test('DOM-утилиты различают id и селектор и принимают готовые элементы',()=>{
  const e={},doc={getElementById:id=>id==='a'?e:null,querySelector:q=>q==='#a'?e:null};
  assert.equal(dom.byId('a',doc),e);assert.equal(dom.resolveId('a',doc),e);
  assert.equal(dom.query('#a',doc),e);assert.equal(dom.resolve('#a',doc),e);assert.equal(dom.resolve(e,doc),e);
});
test('оценки, навигация и раскрытия берут подписи из общего словаря',()=>{
  assert.equal(require('../shared/trainer-assessment.js').labels,labels.grades);
  assert.equal(require('../shared/trainer-variants.js').labels,labels.variant);
  assert.equal(require('../shared/trainer-card.js').labels,labels.folds);
  assert.equal(require('../shared/trainer-shell.js').labels,labels.tabs);
  assert.ok(Object.isFrozen(labels));assert.ok(Object.isFrozen(labels.grades));
});
test('модули инициализируются как обычные скрипты без require',()=>{
  const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
  const root={},context=vm.createContext({window:root});
  for(const name of ['escape','storage','dom','labels','trainer-assessment','trainer-card','trainer-clipboard','trainer-journal','trainer-shell','trainer-picker','trainer-variants']){
    vm.runInContext(fs.readFileSync(path.join(__dirname,'../shared',name+'.js'),'utf8'),context,{filename:name+'.js'});
  }
  assert.equal(root.TrainerCard.labels,root.TrainerLabels.folds);
  assert.equal(root.TrainerVariants.labels,root.TrainerLabels.variant);
  assert.match(root.TrainerShell.variantHeader(),/История вариантов/);
});
